// 【稽核】效能：載入時間、各畫面 DOM 數、閒置 CPU（TaskDuration）、大量練習紀錄下的作答與統計耗時、塞滿 localStorage 後再作答。
// 執行：node tests/audit/perf.mjs > tests/results/perf.json（約 3 分鐘）。只輸出數字，不判對錯；2026-11-29 的數字見健檢報告 A-01、A-04、A-08。
// 效能探查：載入時間、資源大小、DOM 節點數、閒置 CPU、大量歷史資料下的渲染時間與 localStorage 用量
const { launchBrowser, sleep } = await import('../lib/browser.mjs');
const browser = await launchBrowser();
const out = {};
const ROUTES = ['#/chart', '#/practice', '#/topics', '#/topics/grammar', '#/topics/vocab', '#/topics/time', '#/topics/time/days', '#/stats/practice', '#/stats/exam', '#/stats/usage', '#/other/fortune', '#/other/fishing', '#/other/achievements'];
try {
  // 1. 載入
  const loads = [];
  for (let i = 0; i < 3; i++) {
    const page = await browser.newPage({ hash: '#/topics', viewport: { width: 1440, height: 900 } });
    loads.push(await page.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0];
      const res = performance.getEntriesByType('resource');
      return { domContentLoaded: Math.round(nav.domContentLoadedEventEnd), load: Math.round(nav.loadEventEnd), fcp: Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0), resources: res.length, scripts: res.filter((r) => r.initiatorType === 'script').length, longest: res.sort((a, b) => b.duration - a.duration).slice(0, 4).map((r) => `${r.name.split('/').slice(-2).join('/')} ${Math.round(r.duration)}ms`) };
    }));
    if (i === 0) {
      // 各畫面 DOM 節點數
      out.dom = {};
      for (const r of ROUTES) { await page.evaluate((r) => { location.hash = r; }, r); await sleep(200); out.dom[r] = await page.evaluate(() => ({ all: document.getElementsByTagName('*').length, visible: [...document.body.getElementsByTagName('*')].filter((e) => e.getClientRects().length).length })); }
      const topicsRoutes = await page.evaluate(() => topicModules.flatMap((t) => t.lessons.map((l) => `#/topics/${t.id}/${l.id}`)));
      let max = { r: null, n: 0 };
      for (const r of topicsRoutes) { await page.evaluate((r) => { location.hash = r; }, r); await sleep(120); const n = await page.evaluate(() => [...document.body.getElementsByTagName('*')].filter((e) => e.getClientRects().length).length); if (n > max.n) max = { r, n }; }
      out.dom.maxLesson = max;
      out.fontsLoaded = await page.evaluate(() => [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family));
      out.imagesRequested = await page.evaluate(() => performance.getEntriesByType('resource').filter((r) => /png|ttf|woff/.test(r.name)).map((r) => decodeURIComponent(r.name.split('/').slice(-2).join('/'))));
    }
    await page.close();
  }
  out.loads = loads;

  // 2. 閒置 CPU：各畫面閒置 10 秒的 TaskDuration
  out.idle = {};
  const idlePage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await idlePage.send('Performance.enable');
  for (const r of ['#/topics', '#/other/fishing', '#/chart', '#/stats/usage']) {
    await idlePage.evaluate((r) => { location.hash = r; }, r); await sleep(1500);
    const a = await idlePage.metrics();
    await sleep(10000);
    const b = await idlePage.metrics();
    out.idle[r] = { taskMsPerSec: +((b.TaskDuration - a.TaskDuration) * 1000 / 10).toFixed(1), scriptMsPerSec: +((b.ScriptDuration - a.ScriptDuration) * 1000 / 10).toFixed(1), layoutPerSec: +((b.LayoutCount - a.LayoutCount) / 10).toFixed(1), styleRecalcPerSec: +((b.RecalcStyleCount - a.RecalcStyleCount) / 10).toFixed(1) };
  }
  // 背景分頁時
  await idlePage.evaluate(() => { location.hash = '#/other/fishing'; }); await sleep(800);
  await idlePage.setVisible(false);
  { const a = await idlePage.metrics(); await sleep(10000); const b = await idlePage.metrics(); out.idle['fishing (hidden)'] = { taskMsPerSec: +((b.TaskDuration - a.TaskDuration) * 100).toFixed(1) }; }
  // 大喇叭固定在頂端 + 翻頁模式
  await idlePage.close();

  // 3. 取得真實紀錄樣本
  const sp = await browser.newPage({ hash: '#/practice', viewport: { width: 1440, height: 900 } });
  await sp.click('#startPractice');
  for (let q = 0; q < 10; q++) { await sp.evaluate(() => { [...document.querySelectorAll('#answerOptions button')].find((x) => !x.disabled)?.click(); const n = document.getElementById('nextQuestion'); if (n && n.offsetParent) n.click(); }); await sleep(40); }
  const topicIds = await sp.evaluate(() => topicModules.map((t) => t.id));
  for (const t of topicIds.slice(1, 4)) {
    await sp.evaluate((t) => { location.hash = `#/topics/${t}/${topicModules.find((x) => x.id === t).lessons[0].id}`; }, t); await sleep(200);
    await sp.click('#startTopicPractice');
    for (let q = 0; q < 10; q++) { await sp.evaluate(() => { [...document.querySelectorAll('#topicAnswerOptions button')].find((x) => !x.disabled)?.click(); const n = document.getElementById('nextTopicQuestion'); if (n && n.offsetParent) n.click(); }); await sleep(40); }
  }
  await sleep(5500);
  const sample = await sp.storage();
  await sp.close();
  const attempts = JSON.parse(sample['kana-practice-attempts-v1']);
  out.sampleAttempts = attempts.length;
  out.avgAttemptChars = Math.round(sample['kana-practice-attempts-v1'].length / attempts.length);
  const usage = JSON.parse(sample['kana-usage-v1'] || '{"days":{}}');
  out.sampleUsageDay = JSON.stringify(Object.values(usage.days)[0]).slice(0, 300);

  // 4. 預寫大量資料
  const dayMs = 86400e3;
  const now = Date.parse('2026-11-29T12:00:00+08:00');
  function bigStorage(nAttempts) {
    const list = [];
    for (let i = 0; i < nAttempts; i++) { const a = { ...attempts[i % attempts.length] }; a.timestamp = now - Math.floor((nAttempts - i) / nAttempts * 365 * dayMs); a.correct = Math.random() < 0.8; list.push(a); }
    const dayTemplate = Object.values(usage.days)[0] || {};
    const days = {};
    for (let d = 0; d < 365; d++) { const k = new Date(now - d * dayMs + 8 * 3600e3).toISOString().slice(0, 10); days[k] = JSON.parse(JSON.stringify(dayTemplate)); }
    const s = { ...sample, 'kana-practice-attempts-v1': JSON.stringify(list), 'kana-usage-v1': JSON.stringify({ ...usage, days }) };
    delete s['kana-usage-lock-v1'];
    return s;
  }
  out.heavy = {};
  for (const n of [0, 2000, 10000, 13000]) {
    const storage = n ? bigStorage(n) : { 'kana-settings-v1': { dailyWordAutoOpen: false } };
    const total = Object.entries(storage).reduce((s, [k, v]) => s + k.length + (typeof v === 'string' ? v : JSON.stringify(v)).length, 0);
    let page;
    const t0 = Date.now();
    try { page = await browser.newPage({ hash: '#/topics', storage, now, viewport: { width: 1440, height: 900 } }); } catch (e) { out.heavy[n] = { error: e.message }; continue; }
    const res = { totalChars: total, loadMs: Date.now() - t0 };
    res.storedAttempts = await page.evaluate(() => loadPracticeHistory().length);
    for (const r of ['#/stats/practice', '#/stats/usage', '#/stats/exam', '#/other/achievements', '#/topics', '#/practice']) {
      const ms = await page.evaluate(async (r) => { location.hash = '#/chart'; await new Promise((x) => setTimeout(x, 50)); const t = performance.now(); location.hash = r; await new Promise((x) => requestAnimationFrame(() => setTimeout(x, 0))); return Math.round(performance.now() - t); }, r);
      res[r] = ms;
    }
    // 統計頁切換期間篩選
    res.statsFilter = await page.evaluate(async () => { location.hash = '#/stats/practice'; await new Promise((x) => setTimeout(x, 100)); const s = document.getElementById('statsPeriod'); const t = performance.now(); for (let i = 0; i < s.options.length; i++) { s.selectedIndex = i; s.dispatchEvent(new Event('change', { bubbles: true })); } return Math.round(performance.now() - t); });
    // 作答一次的時間（含整份紀錄重寫）
    res.answerMs = await page.evaluate(async () => {
      location.hash = '#/practice'; await new Promise((x) => setTimeout(x, 100));
      document.getElementById('startPractice').click(); await new Promise((x) => setTimeout(x, 100));
      const times = [];
      for (let i = 0; i < 5; i++) {
        const b = [...document.querySelectorAll('#answerOptions button')].find((x) => !x.disabled);
        const t = performance.now(); b?.click(); times.push(performance.now() - t);
        document.getElementById('nextQuestion').click(); await new Promise((x) => setTimeout(x, 30));
      }
      return Math.round(times.reduce((a, b) => a + b) / times.length);
    });
    res.nextQuestionMs = await page.evaluate(async () => { const t = performance.now(); [...document.querySelectorAll('#answerOptions button')].find((x) => !x.disabled)?.click(); document.getElementById('nextQuestion').click(); return Math.round(performance.now() - t); });
    res.after = await page.evaluate(() => ({ attempts: loadPracticeHistory().length, totalChars: Object.keys(localStorage).reduce((s, k) => s + k.length + localStorage.getItem(k).length, 0) }));
    res.errors = page.errors.slice(0, 3);
    out.heavy[n] = res;
    await page.close();
  }
  // 5. 逼近上限：寫到滿之後作答，紀錄是否靜默遺失
  {
    const page = await browser.newPage({ hash: '#/practice', storage: bigStorage(2000), now, viewport: { width: 1440, height: 900 } });
    const r = await page.evaluate(async () => {
      // 塞一個佔位鍵把空間吃到幾乎滿
      let size = 1 << 20; let filler = '';
      const free = () => { try { localStorage.setItem('__probe', 'x'); localStorage.removeItem('__probe'); return true; } catch { return false; } };
      while (size > 64) { try { localStorage.setItem('__fill', filler + 'x'.repeat(size)); filler += 'x'.repeat(size); } catch { size >>= 1; } }
      const before = loadPracticeHistory().length;
      document.getElementById('startPractice').click(); await new Promise((x) => setTimeout(x, 100));
      [...document.querySelectorAll('#answerOptions button')].find((x) => !x.disabled)?.click();
      const after = loadPracticeHistory().length;
      const fillerLen = localStorage.getItem('__fill').length;
      localStorage.removeItem('__fill');
      return { before, after, fillerLen, freeAfterRemove: free() };
    });
    r.errors = page.errors.slice(0, 5);
    out.quotaFull = r;
    await page.close();
  }
} finally { await browser.close(); }
console.log(JSON.stringify(out, null, 1));
