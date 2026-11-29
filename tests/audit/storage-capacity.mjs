// 【稽核】localStorage 實際容量：只放練習紀錄時能存幾筆、總字元數，以及 1.5 萬筆時作答一題的耗時。
// 執行：node tests/audit/storage-capacity.mjs（約 1 分鐘）。見健檢報告 R1。
const base = new URL('../', import.meta.url).href;
const { launchBrowser, sleep } = await import(new URL(base + 'lib/browser.mjs').href);
const browser = await launchBrowser();
try {
  const p = await browser.newPage({ hash: '#/practice' });
  const r = await p.evaluate(() => {
    const e = {"timestamp":1795918621526,"correct":false,"questionId":"[\"minna-lesson-3\",\"here-and-there\",\"topic\",\"topic\",\"どこ\",\"ja-to-zh\"]","selectedAnswer":"那裡（離說話者、聽者都遠的場所）","kind":"topic","family":"topic","mode":"ja-to-zh","topic":"minna-lesson-3","topicLesson":"here-and-there","features":[],"kanaTargets":[]};
    let lo = 1000, hi = 60000;
    while (hi - lo > 200) { const mid = (lo + hi) >> 1; try { localStorage.setItem('kana-practice-attempts-v1', JSON.stringify(Array(mid).fill(e))); lo = mid; } catch { hi = mid; } }
    localStorage.setItem('kana-practice-attempts-v1', JSON.stringify(Array(15000).fill(e).map((x, i) => ({ ...x, timestamp: x.timestamp - i * 60000 }))));
    const s = performance.now(); checkAchievements(); const c = performance.now() - s;
    return { maxEntries: lo, chars: JSON.stringify(Array(lo).fill(e)).length, checkMs15k: Math.round(c) };
  });
  console.log(JSON.stringify(r));
  await p.click('#startPractice'); await sleep(100);
  const t = await p.evaluate(async () => { const s = performance.now(); document.querySelector('#answerOptions button').click(); return Math.round(performance.now() - s); });
  console.log('one answer ms at 15k', t);
} finally { await browser.close(); }
