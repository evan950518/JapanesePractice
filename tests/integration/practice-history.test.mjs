// 練習紀錄上限與彙整（健檢 R1）：明細超過上限時舊紀錄彙整進摘要，統計、成就、熟悉度、使用時間推估的數字不變；
// 儲存空間塞滿時跳出提示。
// 執行：node tests/integration/practice-history.test.mjs（約 30 秒）
import { launchBrowser, sleep } from '../lib/browser.mjs';
import { createReport } from '../lib/report.mjs';

const report = createReport();
const NOW = '2026-12-01T10:00:00+08:00';

// 6,000 筆假紀錄：從 40 天前開始，每天 150 題，假名題與第 1 課主題題交錯，對錯有規律
const seed = () => {
  const topic = topicModules.find((item) => item.id === 'minna-lesson-1');
  const lesson = topic.lessons[0];
  const words = lesson.items.map((item) => item.japanese);
  const start = Date.now() - 40 * 86400000;
  const history = [];
  for (let i = 0; i < 6000; i++) {
    const timestamp = start + Math.floor(i / 150) * 86400000 + (i % 150) * 20000;
    const correct = i % 7 !== 0 && i % 11 !== 3;
    if (i % 3 === 0) {
      const word = words[i % words.length];
      history.push({ timestamp, correct, questionId: JSON.stringify([topic.id, lesson.id, 'topic', 'topic', word, 'ja-to-zh']), selectedAnswer: correct ? 'ok' : 'ng', kind: 'topic', family: 'topic', mode: 'ja-to-zh', topic: topic.id, topicLesson: lesson.id, features: [], kanaTargets: [] });
    } else {
      const kana = ['あ', 'き', 'シャ', 'ファ'][i % 4];
      const family = kana === 'シャ' || kana === 'ファ' ? 'katakana' : 'hiragana';
      const features = kana === 'シャ' ? ['yoon'] : kana === 'ファ' ? ['special'] : ['seion'];
      history.push({ timestamp, correct, questionId: JSON.stringify([null, null, 'kana', family, kana, 'listen']), selectedAnswer: correct ? kana : 'フォ', kind: 'kana', family, mode: 'listen', topic: null, topicLesson: null, features, kanaTargets: [kana] });
    }
  }
  localStorage.setItem('kana-practice-attempts-v1', JSON.stringify(history));
};

// 各系統看到的數字
const snapshot = () => {
  const values = computeAchievementValues();
  document.getElementById('statsPeriod').value = 'all';
  renderStatistics();
  const estimated = estimatePracticeDays();
  const topic = topicModules.find((item) => item.id === 'minna-lesson-1');
  return {
    totalAnswered: values.totalAnswered,
    totalCorrect: values.totalCorrect,
    kanaAnswered: values.kanaAnswered,
    yoonAnswered: values.yoonAnswered,
    longestStreak: values.longestStreak,
    activeDays: values.activeDays,
    topicsStarted: values.topicsStarted,
    overall: document.getElementById('overallCount').textContent,
    topicStat: document.getElementById('topicStatistics').textContent.replace(/\s+/g, ' ').slice(0, 400),
    lessonFamiliarity: document.querySelector('#topicStatistics .topic-stat-row')?.textContent || '',
    estimated: Object.fromEntries(Object.entries(estimated).map(([key, day]) => [key, Math.round((day.tabs.practice || 0) + (day.tabs.topics || 0)) + '@' + day.firstOpen])),
    confusions: document.getElementById('specialConfusionList').textContent,
    detail: loadPracticeHistory().length,
    lessonKey: `${topic.id}`,
  };
};

const browser = await launchBrowser();
try {
  const page = await browser.newPage({ hash: '#/stats/practice', now: NOW, viewport: { width: 1440, height: 900 } });
  await page.evaluate(seed);
  await page.reload();
  const before = await page.evaluate(snapshot);

  // 在練習分頁答一題（只勾清音），觸發彙整
  await page.goto('#/practice');
  await page.click('#startPractice');
  await sleep(100);
  const answered = await page.evaluate(() => {
    document.querySelector('#answerOptions button').click();
    const last = loadPracticeHistory().at(-1);
    return { correct: last.correct };
  });
  await page.goto('#/stats/practice');
  const after = await page.evaluate(snapshot);
  const stored = await page.evaluate(() => ({
    detail: JSON.parse(localStorage.getItem('kana-practice-attempts-v1')).length,
    summary: Boolean(localStorage.getItem('kana-practice-summary-v1')),
    range: document.getElementById('statsDateRange').textContent,
  }));

  report.check('R1', stored.detail <= 5000 && stored.summary, '明細超過 5,000 筆時彙整舊紀錄，明細不再無限增加', JSON.stringify(stored));
  report.check('R1-totals', after.totalAnswered === before.totalAnswered + 1 &&
    after.totalCorrect === before.totalCorrect + (answered.correct ? 1 : 0) &&
    after.kanaAnswered === before.kanaAnswered + 1 && after.yoonAnswered === before.yoonAnswered &&
    after.activeDays === before.activeDays + 1 && after.topicsStarted === before.topicsStarted &&
    after.longestStreak >= before.longestStreak,
  '彙整後成就數值（總題數、答對、假名題、拗音題、練習天數、連對）延續', JSON.stringify({ before, after }).slice(0, 600));
  report.check('R1-familiarity', after.topicStat === before.topicStat, '彙整後主題熟悉度不變', `${before.topicStat.slice(0, 120)} → ${after.topicStat.slice(0, 120)}`);
  const [beforeCorrect, beforeTotal] = before.overall.split('/').map((text) => Number(text.trim()));
  const [afterCorrect, afterTotal] = after.overall.split('/').map((text) => Number(text.trim()));
  report.check('R1-stats-all', afterTotal === beforeTotal + 1 && afterCorrect === beforeCorrect + (answered.correct ? 1 : 0) && after.confusions === before.confusions,
    '統計頁「全部」期間的答對率與特殊音易混淆含彙整的紀錄', `${before.overall} → ${after.overall}`);
  report.check('R1-stats-note', /彙整/.test(stored.range), '統計區間顯示較早的紀錄已彙整', stored.range);
  const sameEstimate = Object.entries(before.estimated).every(([key, value]) => after.estimated[key] === value);
  report.check('R1-usage-estimate', sameEstimate, '使用時間的歷史推估在彙整前後相同',
    JSON.stringify(Object.entries(before.estimated).filter(([key, value]) => after.estimated[key] !== value).slice(0, 3).map(([key, value]) => [key, value, after.estimated[key]])));

  // 重新整理後仍然一致
  await page.reload();
  const reloaded = await page.evaluate(snapshot);
  report.check('R1-reload', reloaded.totalAnswered === after.totalAnswered && reloaded.topicStat === after.topicStat && reloaded.overall === after.overall,
    '重新整理後彙整結果一致', JSON.stringify({ total: reloaded.totalAnswered, overall: reloaded.overall }));

  // 作答速度：5,000 筆明細時作答一題要夠快
  await page.goto('#/practice');
  await page.click('#startPractice');
  await sleep(100);
  const ms = await page.evaluate(() => {
    const start = performance.now();
    document.querySelector('#answerOptions button').click();
    return Math.round(performance.now() - start);
  });
  report.check('R1-speed', ms < 60, '明細接近上限時作答一題不卡頓（< 60ms）', `${ms}ms`);

  // 儲存空間塞滿：其他資料把空間用完後作答，練習紀錄要先彙整騰出空間再存（這時不必提示）；
  // 之後其他系統存檔失敗時要跳出提示視窗。
  const fill = () => {
    const chunk = 'x'.repeat(256 * 1024);
    let index = Object.keys(localStorage).filter((key) => key.startsWith('test-filler-')).length;
    for (let i = 0; i < 100; i++) { try { localStorage.setItem(`test-filler-${index++}`, chunk); } catch { break; } }
    let small = 'x'.repeat(8 * 1024);
    while (small.length > 16) { try { localStorage.setItem(`test-filler-${index++}`, small); } catch { small = small.slice(0, small.length / 2); } }
    document.getElementById('storageFullDialog')?.close();
    storageNoticeState.shown = false;
  };
  await page.evaluate(fill);
  await page.click('#nextQuestion').catch(() => {});
  await sleep(50);
  const saved = await page.evaluate(() => {
    const before = loadPracticeHistory().at(-1)?.timestamp;
    const count = loadPracticeHistory().length;
    __testClock.advance(1000);
    document.querySelector('#answerOptions button:not(:disabled)')?.click();
    const stored = JSON.parse(localStorage.getItem('kana-practice-attempts-v1'));
    return { count, stored: stored.length, newest: stored.at(-1).timestamp > before, dialog: document.getElementById('storageFullDialog').open };
  });
  report.check('R1-full-save', saved.newest && saved.stored < saved.count && !saved.dialog, '儲存空間塞滿時練習紀錄先彙整騰出空間再存，不跳提示', JSON.stringify(saved));
  await page.evaluate(fill);
  const notice = await page.evaluate(() => {
    try { localStorage.setItem('kana-usage-v1', JSON.stringify({ days: {}, padding: 'y'.repeat(64 * 1024) })); } catch {}
    return document.getElementById('storageFullDialog').open;
  });
  report.check('R1-full-notice', notice, '其他系統因空間不足存檔失敗時跳出提示視窗');
} finally {
  await browser.close();
}
report.finish();
