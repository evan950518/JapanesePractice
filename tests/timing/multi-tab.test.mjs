// 同一份 localStorage 開兩個分頁（網站沒有處理 storage 事件）：
//  1. 設定：A 改音量、B 之後改語速 → A 的音量不應被 B 舊的記憶體值蓋回去。
//  2. 聊天：兩個分頁都打開同一段還沒送達的對話 → 角色訊息不應在紀錄裡出現兩次；
//     兩邊各選一個回覆 → 紀錄不應同時有兩個回覆（劇情分歧）。
//  3. 練習紀錄：兩邊輪流作答，紀錄不互相覆蓋（每次寫入前重新讀取，預期通過）。
// 執行：node tests/timing/multi-tab.test.mjs（約 15 秒）
import { launchBrowser, sleep } from '../lib/browser.mjs';

const browser = await launchBrowser();
let failed = 0;
const check = (ok, label, detail = '') => {
  console.log(`${ok ? '✓' : '✗'} ${label}${detail ? `：${detail}` : ''}`);
  if (!ok) failed++;
};
const setRange = (page, id, value) => page.evaluate((i, v) => {
  const input = document.getElementById(i); input.value = String(v); input.dispatchEvent(new Event('input'));
}, id, value);

try {
  // 1. 設定
  {
    const a = await browser.newPage();
    const b = await browser.newPage({ context: a.context, clearStorage: false });
    await setRange(a, 'settings-volume', 0.3);
    await sleep(500); // 跨分頁的 localStorage 同步需要一點時間
    await setRange(b, 'settings-rate', 1.2);
    await sleep(500);
    const saved = await a.evaluate(() => JSON.parse(localStorage.getItem('kana-settings-v1')));
    check(saved.volume === 0.3 && saved.rate === 1.2, '兩個分頁改不同設定都保留', `存下 volume=${saved.volume} rate=${saved.rate}（預期 0.3 / 1.2）`);
    await a.close(); await b.close();
  }

  // 2. 聊天
  {
    const storage = {
      'kana-settings-v1': { dailyWordAutoOpen: false },
      'kana-fishing-records-v1': { casts: 10, misses: 0, fish: {} },
      'kana-chat-prefs-v1': { speed: 'instant' },
    };
    const a = await browser.newPage({ storage });
    const b = await browser.newPage({ context: a.context, clearStorage: false });
    const picked = await a.evaluate(() => Object.keys(loadChatState().conversations));
    await a.click('#chatToggle');
    await b.click('#chatToggle');
    await sleep(1500);
    const log1 = await a.evaluate(() => Object.values(loadChatState().conversations)[0]?.log || []);
    const inCount = log1.filter((entry) => entry.type === 'in').length;
    check(picked.length === 1, '今天派送一段對話', JSON.stringify(picked));
    check(inCount === 1, '兩個分頁同時打開，同一則訊息只記一次', `log=${JSON.stringify(log1.map((e) => `${e.type}:${e.node}`))}`);
    const choices = [await a.evaluate(() => document.querySelectorAll('#chatChoices .chat-choice').length),
      await b.evaluate(() => document.querySelectorAll('#chatChoices .chat-choice').length)];
    if (choices[0] && choices[1]) {
      await a.evaluate(() => document.querySelectorAll('#chatChoices .chat-choice')[0].click());
      await sleep(800);
      await b.evaluate(() => { const list = document.querySelectorAll('#chatChoices .chat-choice'); list[list.length - 1].click(); });
      await sleep(1500);
      const { log2, invalid } = await a.evaluate(() => {
        const [scriptId, conversation] = Object.entries(loadChatState().conversations)[0];
        const script = getChatScript(scriptId);
        const log = conversation.log || [];
        // 每個回覆都必須是該節點的選項之一
        const bad = log.filter((e) => e.type === 'out' && !(script.nodes[e.node]?.choices || []).some((c) => c.id === e.choice));
        return { log2: log, invalid: bad.map((e) => `${e.node}/${e.choice}`) };
      });
      const outNodes = log2.filter((entry) => entry.type === 'out').map((e) => e.node);
      check(new Set(outNodes).size === outNodes.length && invalid.length === 0, '另一個分頁用舊畫面回覆，不應記下不屬於該節點的選項',
        `log=${JSON.stringify(log2.map((e) => `${e.type}:${e.node}${e.choice ? `/${e.choice}` : ''}`))}，不屬於該節點的回覆=${JSON.stringify(invalid)}`);
    } else {
      console.log('（略過回覆比較：其中一邊沒有選項）', choices);
    }
    await a.close(); await b.close();
  }

  // 3. 練習紀錄
  {
    const a = await browser.newPage();
    const b = await browser.newPage({ context: a.context, clearStorage: false });
    for (const page of [a, b, a, b]) {
      await page.evaluate(() => savePracticeAttempt({ answer: 'あ', mode: 'read', kind: 'char', family: 'seion' }, true, 'a'));
      await sleep(400);
    }
    const count = await a.evaluate(() => loadPracticeHistory().length);
    check(count === 4, '兩個分頁輪流作答，練習紀錄不互相覆蓋', `${count} 筆`);
    await a.close(); await b.close();
  }

  // 4. [C-12] 考卷改判：A 交卷後，B 也交了 50 份（A 那筆被擠到別的索引），A 再改判要改到自己那筆
  {
    const a = await browser.newPage({ hash: '#/topics/minna-lesson-1' });
    const b = await browser.newPage({ context: a.context, clearStorage: false, hash: '#/topics/minna-lesson-1' });
    await a.evaluate(() => { startTopicExam(); submitTopicExam(); });
    await sleep(400);
    await b.evaluate(() => {
      for (let i = 0; i < 50; i += 1) {
        const results = loadTopicExamResults();
        const list = results['minna-lesson-1'] = (results['minna-lesson-1'] || []).slice(-49);
        list.splice(list.length - 1, 0, { date: `2026-01-01T00:00:${String(i).padStart(2, '0')}.000Z`, score: 1, parts: {}, overrides: 0 });
        saveTopicExamResults(results);
      }
    });
    await sleep(400);
    const r = await a.evaluate(() => {
      document.querySelector('#topicExamBody .topic-exam-override').click();
      const list = loadTopicExamResults()['minna-lesson-1'];
      return { mine: list.find((item) => item.date === topicExamState.date)?.overrides, others: list.filter((item) => item.date !== topicExamState.date && item.overrides).length };
    });
    check(r.mine === 1 && r.others === 0, '[C-12] 另一個分頁加了成績後改判，改到的是自己這次的成績', JSON.stringify(r));
    await a.close(); await b.close();
  }
} finally {
  await browser.close();
}
process.exitCode = failed ? 1 : 0;
