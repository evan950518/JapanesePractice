// 長時間使用的資源累積：反覆開關對話框、切換畫面與主題、進出釣魚分頁，
// 量測前後的 DOM 節點數、事件監聽數、JS heap（都先強制 GC）、存活的計時器／rAF／Observer，
// 以及同一段程式對「常駐目標」（window、document、頁面上固定存在的元素）重複 addEventListener 的次數。
// 執行：node tests/structure/resource-growth.test.mjs   （約 1～2 分鐘）
// 環境變數 ROUNDS 可調整次數（預設對話框 50 次、畫面 100 次、釣魚 30 次）。
// 判定：每輪成長超過門檻（節點 > 2/輪、監聽 > 1/輪、存活 interval 或 rAF 增加、常駐目標重複綁定）即失敗。
import { launchBrowser, sleep } from '../lib/browser.mjs';

const ROUNDS = Number(process.env.ROUNDS || 1);
const DIALOG_ROUNDS = 50 * ROUNDS;
const ROUTE_ROUNDS = 100 * ROUNDS;
const FISHING_ROUNDS = 30 * ROUNDS;

// 包裝計時器、rAF、Observer 與 addEventListener，記錄存活數量與綁定位置。
const initScript = `(() => {
  const live = { intervals: new Map(), timeouts: new Set(), raf: new Set(), observers: 0, listenerAdds: new Map(), rafCalls: 0 };
  const where = () => { const s = (new Error().stack || '').split('\\n').slice(3).find((l) => /\\.js/.test(l) && !/initScript/.test(l)) || ''; return s.replace(/^\\s*at\\s*/, '').replace(/^.*\\/(初級日文一|%E5%88%9D%E7%B4%9A%E6%97%A5%E6%96%87%E4%B8%80)\\//, ''); };
  const si = window.setInterval, st = window.setTimeout, ci = window.clearInterval, ct = window.clearTimeout;
  const ra = window.requestAnimationFrame, ca = window.cancelAnimationFrame;
  window.setInterval = function (fn, ms, ...a) { const id = si.call(window, fn, ms, ...a); live.intervals.set(id, where()); return id; };
  window.setTimeout = function (fn, ms, ...a) { let id; id = st.call(window, function () { live.timeouts.delete(id); return typeof fn === 'function' ? fn.apply(this, arguments) : undefined; }, ms, ...a); live.timeouts.add(id); return id; };
  window.clearInterval = function (id) { live.intervals.delete(id); live.timeouts.delete(id); return ci.call(window, id); };
  window.clearTimeout = function (id) { live.intervals.delete(id); live.timeouts.delete(id); return ct.call(window, id); };
  window.requestAnimationFrame = function (fn) { let id; live.rafCalls++; id = ra.call(window, function (t) { live.raf.delete(id); return fn(t); }); live.raf.add(id); return id; };
  window.cancelAnimationFrame = function (id) { live.raf.delete(id); return ca.call(window, id); };
  for (const name of ['MutationObserver', 'ResizeObserver', 'IntersectionObserver']) {
    const Orig = window[name]; if (!Orig) continue;
    window[name] = class extends Orig {
      observe(...a) { if (!this.__on) { this.__on = true; live.observers++; } return super.observe(...a); }
      disconnect() { if (this.__on) { this.__on = false; live.observers--; } return super.disconnect(); }
    };
  }
  const ael = EventTarget.prototype.addEventListener;
  EventTarget.prototype.addEventListener = function (type, fn, opts) {
    // 只記錄常駐目標：window、document 與 index.html 原本就有 id 的元素
    let target = null;
    if (this === window) target = 'window';
    else if (this === document) target = 'document';
    else if (this instanceof Element && this.id && window.__staticIds && window.__staticIds.has(this.id)) target = '#' + this.id;
    if (target) { const key = target + ' ' + type + ' @ ' + where(); live.listenerAdds.set(key, (live.listenerAdds.get(key) || 0) + 1); }
    return ael.call(this, type, fn, opts);
  };
  document.addEventListener('readystatechange', () => {
    if (document.readyState === 'interactive' && !window.__staticIds) window.__staticIds = new Set([...document.querySelectorAll('[id]')].map((e) => e.id));
  });
  // index.html 的 script 在 interactive 之前就執行完了，所以在第一個 script 之前先收集靜態 id
  new MutationObserver((list, obs) => { if (document.querySelector('script[src="data/daily-words.js"]')) { window.__staticIds = new Set([...document.querySelectorAll('[id]')].map((e) => e.id)); obs.disconnect(); } }).observe(document, { childList: true, subtree: true });
  window.__res = live;
})();`;

async function measure(page) {
  await page.send('HeapProfiler.collectGarbage');
  await sleep(50);
  await page.send('HeapProfiler.collectGarbage');
  const { metrics } = await page.send('Performance.getMetrics');
  const m = Object.fromEntries(metrics.map((x) => [x.name, x.value]));
  const r = await page.evaluate(() => ({
    intervals: window.__res.intervals.size,
    intervalSites: [...window.__res.intervals.values()],
    timeouts: window.__res.timeouts.size,
    raf: window.__res.raf.size,
    rafCalls: window.__res.rafCalls,
    observers: window.__res.observers,
    adds: Object.fromEntries(window.__res.listenerAdds),
    dom: document.getElementsByTagName('*').length,
  }));
  return { nodes: m.Nodes, listeners: m.JSEventListeners, heapMB: +(m.JSHeapUsedSize / 1048576).toFixed(2), ...r };
}

function diffAdds(before, after) {
  const out = [];
  for (const [k, v] of Object.entries(after)) { const d = v - (before[k] || 0); if (d > 0) out.push([k, d]); }
  return out.sort((a, b) => b[1] - a[1]);
}

const results = [];
let failed = 0;
const browser = await launchBrowser();
try {
  const page = await browser.newPage({ hash: '#/chart', initScript });
  await page.send('Performance.enable');
  await sleep(500);
  // 工具自我檢查：靜態 id 清單與常駐目標的綁定紀錄有在運作，否則「重複綁定」的檢查等於沒做
  const probe = await page.evaluate(() => ({ ids: window.__staticIds?.size || 0, elementAdds: [...window.__res.listenerAdds.keys()].filter((k) => k.startsWith('#')).length }));
  console.log(`工具自我檢查：靜態 id ${probe.ids} 個、常駐元素綁定紀錄 ${probe.elementAdds} 筆`);
  if (probe.ids < 100 || probe.elementAdds < 50) { failed++; console.log('✗ 監聽紀錄沒有生效'); }

  async function scenario(name, rounds, step, warm = 2) {
    for (let i = 0; i < warm; i++) await step(i, true); // 暖身：第一次開啟時的延遲初始化不算
    await sleep(300);
    const before = await measure(page);
    for (let i = 0; i < rounds; i++) await step(i);
    await sleep(800);
    const after = await measure(page);
    const perRound = (k) => +((after[k] - before[k]) / rounds).toFixed(2);
    const rebinds = diffAdds(before.adds, after.adds).filter(([, d]) => d >= rounds * 0.5);
    const row = {
      name, rounds,
      nodes: `${before.nodes}→${after.nodes} (${perRound('nodes')}/輪)`,
      listeners: `${before.listeners}→${after.listeners} (${perRound('listeners')}/輪)`,
      heapMB: `${before.heapMB}→${after.heapMB}`,
      intervals: `${before.intervals}→${after.intervals}`,
      raf: `${before.raf}→${after.raf}`,
      observers: `${before.observers}→${after.observers}`,
      rebinds,
    };
    const bad = perRound('nodes') > 2 || perRound('listeners') > 1 || after.intervals > before.intervals || after.raf > before.raf + 1 || after.observers > before.observers || rebinds.length;
    row.ok = !bad;
    if (bad) { failed++; row.intervalSites = after.intervalSites; }
    results.push(row);
    console.log(`${bad ? '✗' : '✓'} ${name}`, JSON.stringify(row, null, 1));
  }

  const click = (sel) => page.evaluate((s) => { const el = document.querySelector(s); if (!el) throw new Error('找不到 ' + s); el.click(); }, sel);
  const closeAll = () => page.evaluate(() => document.querySelectorAll('dialog[open]').forEach((d) => d.close()));

  await scenario('設定對話框', DIALOG_ROUNDS, async () => { await click('#settingsToggle'); await click('#closeSettings'); });
  await scenario('今日詞卡', DIALOG_ROUNDS, async () => { await click('#dailyWordToggle'); await click('#closeDailyWord'); });
  await scenario('聊天', DIALOG_ROUNDS, async () => { await click('#chatToggle'); await sleep(20); await click('#chatClose'); await sleep(20); });
  // 關閉後在同一個工作內立刻重開：dialog 的 close 事件是非同步派送的，handleChatClosed 會晚於第二次 openChat 執行
  {
    const before = (await measure(page)).intervals;
    for (let i = 0; i < 5; i++) {
      await page.evaluate(() => { document.getElementById('chatToggle').click(); document.getElementById('chatClose').click(); document.getElementById('chatToggle').click(); });
      await sleep(50);
      await click('#chatClose');
      await sleep(50);
    }
    const after = await measure(page);
    const ok = after.intervals === before;
    if (!ok) failed++;
    results.push({ name: '聊天：關閉後同一工作內重開', ok, intervals: `${before}→${after.intervals}` });
    console.log(`${ok ? '✓' : '✗'} 聊天：關閉後同一工作內重開 5 次，存活 interval ${before}→${after.intervals}`, ok ? '' : after.intervalSites);
  }
  await scenario('筆順', DIALOG_ROUNDS, async (i) => {
    await page.evaluate((n) => { const list = allKana.filter((k) => kanaStrokeData[k.kana]); openKanaStroke(list[n % list.length]); }, i);
    await sleep(10);
    await click('#closeKanaStroke');
  });
  await page.evaluate(() => { location.hash = '#/topics/minna-lesson-1'; });
  await sleep(300);
  await scenario('主題考卷', DIALOG_ROUNDS, async () => { await click('#startTopicExam'); await click('#closeTopicExam'); await closeAll(); });
  await scenario('大考', DIALOG_ROUNDS, async () => { await page.evaluate(() => startMajorExam(majorExams[0], { fresh: true })); await click('#closeMajorExam'); await closeAll(); });
  await page.evaluate(() => { location.hash = '#/other/fortune'; });
  await sleep(200);
  await scenario('運勢圖鑑', DIALOG_ROUNDS, async () => { await click('#openFortuneCollection'); await click('#closeFortuneCollection'); });
  await page.evaluate(() => { location.hash = '#/other/fishing'; });
  await sleep(300);
  await scenario('魚類圖鑑', DIALOG_ROUNDS, async () => { await click('#openFishDex'); await click('#closeFishDex'); });
  await scenario('漂流瓶水桶', DIALOG_ROUNDS, async () => { await click('#openBottleDex'); await click('#closeBottleDex'); });
  await scenario('漂流瓶信紙（從水桶開）', DIALOG_ROUNDS, async (i) => {
    await page.evaluate((n) => { const list = bottleLetterData.letters; driftBottleState.letterFromBottle = false; showDriftBottleLetter(list[n % list.length], { fromBottle: false, firstTime: false, count: 1 }); }, i).catch(async () => {
      // 沒收集紀錄時 footer 會讀不到日期：改用剛撿到的模式
      await page.evaluate((n) => { const list = bottleLetterData.letters; showDriftBottleLetter(list[n % list.length], { fromBottle: true, firstTime: false, count: 1 }); driftBottleState.letterFromBottle = false; }, i);
    });
    await page.evaluate(() => closeDriftBottleLetter());
    await closeAll();
  });
  await scenario('快速前往抽屜', DIALOG_ROUNDS, async () => {
    await page.evaluate(() => { const d = document.getElementById('siteNavDrawer'); d.showModal(); d.close(); });
  });

  const routes = await page.evaluate(() => {
    const list = ['#/chart', '#/practice', '#/topics', '#/topics/grammar', '#/topics/vocab', '#/topics/time', '#/topics/time/days', '#/stats/practice', '#/stats/exam', '#/stats/usage', '#/other/fortune', '#/other/achievements'];
    for (const topic of topicModules) for (const lesson of topic.lessons) list.push(`#/topics/${topic.id}/${lesson.id}`);
    return list;
  });
  // 暖身先把每個畫面走過一次（各畫面第一次進入時才建立內容），再量之後的 ROUTE_ROUNDS 次
  const routeRounds = Math.max(ROUTE_ROUNDS, routes.length * 2);
  // 暖身每個畫面多等一下：只等 15ms 時，較重的畫面（例如單字索引）第一次建立可能被下一個網址蓋過，
  // 延到正式量測時才建立，被誤算成每輪成長（2026-12-02 偶發失敗兩次）。
  await scenario(`切換畫面與主題（${routes.length} 個畫面輪流）`, routeRounds, async (i, warmup) => {
    await page.evaluate((r) => { location.hash = r; }, routes[i % routes.length]);
    await sleep(warmup ? 250 : 15);
  }, routes.length);
  await scenario('進出釣魚分頁', FISHING_ROUNDS, async () => {
    await page.evaluate(() => { location.hash = '#/other/fishing'; });
    await sleep(120);
    await page.evaluate(() => { location.hash = '#/other/fortune'; });
    await sleep(40);
  });

  // 離開釣魚分頁後，rAF 迴圈應該停下來
  await page.evaluate(() => { location.hash = '#/chart'; });
  await sleep(500);
  const c1 = await page.evaluate(() => window.__res.rafCalls);
  await sleep(1000);
  const c2 = await page.evaluate(() => window.__res.rafCalls);
  const idle = await measure(page);
  console.log(`離開釣魚後 1 秒內 rAF 呼叫 ${c2 - c1} 次；存活 interval ${idle.intervals}：`, idle.intervalSites);
  if (c2 - c1 > 5) { failed++; console.log('✗ 離開釣魚分頁後 rAF 仍在跑'); }

  if (page.errors.length) console.log('頁面錯誤', page.errors.slice(0, 10));
  await page.close();
} finally {
  await browser.close();
}
console.log(failed ? `✗ ${failed} 項有成長` : '✓ 全部沒有持續成長');
process.exitCode = failed ? 1 : 0;
