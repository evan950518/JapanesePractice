// 快速重複操作（50ms 內點 2～10 次，用 element.click()）：不應重複計分、重複寫紀錄或狀態錯亂。
//  - 抽運勢 10 連點 → 只抽一次
//  - 練習作答 5 連點不同選項 → 只記一筆
//  - 主題考卷交卷 5 連點 → 只記一筆成績
//  - 大考交卷（直接呼叫 submitMajorExam 5 次）→ 只記一筆
//  - 聊天送出回覆 5 連點 → 只送一次
//  - 今日詞卡、設定按鈕 5 連點 → 對話框開著、沒有例外
//  - 分頁按鈕 10 連點切換 → 最後停在最後點的分頁、網址一致
// 釣魚拋竿按鈕連點兩下＝拋竿＋馬上收竿（空竿），這是規格（拋竿後隨時能收竿），不列為失敗，只印出結果。
// 執行：node tests/timing/rapid-clicks.test.mjs（約 20 秒）
import { launchBrowser, sleep } from '../lib/browser.mjs';

const browser = await launchBrowser();
let failed = 0;
const check = (ok, label, detail = '') => {
  console.log(`${ok ? '✓' : '✗'} ${label}${detail ? `：${detail}` : ''}`);
  if (!ok) failed++;
};
const burst = (page, selector, times) => page.evaluate((sel, n) => {
  for (let i = 0; i < n; i++) document.querySelectorAll(sel)[i % document.querySelectorAll(sel).length]?.click();
}, selector, times);

try {
  const page = await browser.newPage({
    storage: { 'kana-settings-v1': { dailyWordAutoOpen: false }, 'kana-fishing-records-v1': { casts: 10, misses: 0, fish: {} }, 'kana-chat-prefs-v1': { speed: 'instant' } },
  });

  // 抽運勢
  await page.evaluate(() => { location.hash = '#/other/fortune'; });
  await sleep(200);
  const drawsBefore = await page.evaluate(() => loadAchievementCounters().fortuneDraws || 0);
  await burst(page, '#drawFortune', 10);
  await sleep(2500);
  const draws = (await page.evaluate(() => loadAchievementCounters().fortuneDraws || 0)) - drawsBefore;
  check(draws === 1, '抽運勢 10 連點只抽一次', `${draws} 次`);

  // 釣魚
  await page.evaluate(() => { location.hash = '#/other/fishing'; });
  await sleep(300);
  await burst(page, '#fishingAction', 2);
  const fish = await page.evaluate(() => ({ ...loadFishingRecords(), phase: fishingState.phase }));
  console.log(`  （資訊）拋竿連點兩下：casts=${fish.casts} misses=${fish.misses} phase=${fish.phase}`);

  // 練習作答
  await page.evaluate(() => { location.hash = '#/practice'; });
  await sleep(200);
  await page.evaluate(() => document.getElementById('startPractice')?.click());
  await sleep(200);
  const before = await page.evaluate(() => loadPracticeHistory().length);
  await burst(page, '#answerOptions .answer-button', 5);
  const after = await page.evaluate(() => ({ n: loadPracticeHistory().length, answers: state.answers.length }));
  check(after.n - before === 1 && after.answers === 1, '練習作答 5 連點只記一筆', `紀錄 +${after.n - before}，state.answers=${after.answers}`);

  // 主題考卷
  const route = await page.evaluate(() => `#/topics/${topicModules[1].id}/${topicModules[1].lessons[0].id}`);
  await page.evaluate((r) => { location.hash = r; }, route);
  await sleep(300);
  await page.evaluate(() => document.getElementById('startTopicExam')?.click());
  await sleep(300);
  await burst(page, '#submitTopicExam', 5);
  await sleep(300);
  const examCount = await page.evaluate(() => Object.values(JSON.parse(localStorage.getItem('kana-exam-results-v1') || '{}')).flat().length);
  check(examCount === 1, '主題考卷交卷 5 連點只記一筆', `${examCount} 筆`);
  await page.evaluate(() => document.getElementById('topicExamDialog')?.close());

  // 大考
  await page.evaluate(() => { startMajorExam(majorExams[0]); for (let i = 0; i < 5; i++) submitMajorExam(); document.getElementById('majorExamDialog').close(); });
  const majorCount = await page.evaluate(() => Object.values(JSON.parse(localStorage.getItem('kana-major-exam-results-v1') || '{}')).flat().length);
  check(majorCount === 1, '大考交卷 5 次只記一筆', `${majorCount} 筆`);

  // 聊天送出
  await page.evaluate(() => { location.hash = '#/topics'; });
  await sleep(200);
  await page.click('#chatToggle');
  await sleep(1200);
  await burst(page, '#chatChoices .chat-choice', 5);
  await sleep(1500);
  const outs = await page.evaluate(() => Object.values(loadChatState().conversations)[0]?.log.filter((e) => e.type === 'out').length);
  const outsDom = await page.evaluate(() => document.querySelectorAll('#chatLog .chat-group--out .chat-bubble').length);
  check(outs === 1 && outsDom === 1, '聊天回覆 5 連點只送一次', `紀錄 ${outs} 則、畫面 ${outsDom} 個泡泡`);
  await page.evaluate(() => document.getElementById('chatDialog').close());

  // 對話框按鈕
  await burst(page, '#dailyWordToggle', 5);
  const dw = await page.evaluate(() => document.getElementById('dailyWordDialog').open);
  await page.evaluate(() => document.getElementById('dailyWordDialog').close());
  await burst(page, '#settingsToggle', 5);
  const st = await page.evaluate(() => document.getElementById('settingsDialog').open);
  await page.evaluate(() => document.getElementById('settingsDialog').close());
  check(dw && st, '今日詞卡、設定按鈕連點後對話框正常開著', `詞卡=${dw} 設定=${st}`);

  // 分頁連點
  await page.evaluate(() => {
    const tabs = ['chart', 'practice', 'topics', 'stats', 'other', 'chart', 'topics', 'other', 'stats', 'practice'];
    tabs.forEach((t) => document.querySelector(`.tab-button[data-tab="${t}"]`).click());
  });
  await sleep(300);
  const tab = await page.evaluate(() => ({ tab: state.currentTab, hash: location.hash }));
  check(tab.tab === 'practice' && tab.hash.startsWith('#/practice'), '分頁 10 連點後停在最後一個分頁', JSON.stringify(tab));

  check(page.errors.length === 0, '整段沒有例外', JSON.stringify(page.errors));
  await page.close();
} finally {
  await browser.close();
}
process.exitCode = failed ? 1 : 0;
