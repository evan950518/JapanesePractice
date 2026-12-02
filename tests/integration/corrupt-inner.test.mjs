// 內層資料損壞（健檢 D-02）：外部把某個鍵的內層寫壞（[null]、該是陣列的地方是數字、缺欄位）時，
// 網站仍要完成初始化，走過主要畫面也不丟例外。完整的 51 種情況在 tests/audit/corrupt-storage-inner.mjs。
// 執行：node tests/integration/corrupt-inner.test.mjs（約 1 分鐘）
import { launchBrowser, sleep } from '../lib/browser.mjs';
import { initCompleted, openPage } from './walk.mjs';
import { createReport } from '../lib/report.mjs';

const report = createReport();
const T = Date.parse('2026-11-29T10:00:00+08:00');
const conv = (o) => ({ characterId: 'sunglasses_fish', date: '2026-11-29', startedAt: T, cursor: 'start', delivered: true, log: [], done: false, ...o });
// 2026-11-29 健檢時會讓 init 中斷或丟例外的情況
const cases = {
  'attempts-features': { 'kana-practice-attempts-v1': [{ timestamp: T, correct: true, questionId: '[]', features: 'voiced', kanaTargets: 5 }] },
  'achievements-time': { 'kana-achievements-v1': { unlocked: { 'deleted-ach': T, 'kana-correct-50': 'abc' }, unseen: ['deleted-ach', 5] } },
  'counters-visitDates': { 'kana-achievement-counters-v1': { initialized: true, visitDates: 5, flags: {}, fortuneDrawsByDate: {} } },
  'usage-day': { 'kana-usage-v1': { days: { '2026-11-29': { tabs: [1, 2], idle: 'x', hours: Array(24).fill('5'), firstOpen: 'abc' }, '2026-11-28': null, 'garbage-key': { tabs: {} } } } },
  'exam-results-inner': { 'kana-exam-results-v1': { deleted: [{ date: 'x', score: 5 }], numbers: 'abc', greetings: { a: 1 } } },
  'exam-results-null': { 'kana-exam-results-v1': { numbers: [{ date: '2099-01-01', score: 'abc', parts: 5, seconds: -10 }, null] } },
  'major-results': { 'kana-major-exam-results-v1': { 'lessons-1-2': [{ date: '2026-11-20T10:00:00.000Z', score: 90 }, null], deleted: [{ score: 5 }] } },
  'major-reviews': { 'kana-major-exam-reviews-v1': [{ examId: 'lessons-1-2', date: '2026-11-20T10:00:00.000Z' }, { examId: 'deleted' }, null] },
  'major-drafts-fields': { 'kana-major-exam-drafts-v1': { 'lessons-1-2': { questions: [{}, { type: 'romaji' }, { type: 'dialog' }, null], startedAt: '2026-11-20T10:00:00.000Z', elapsed: -5, sessions: 'x' } } },
  'major-drafts-array': { 'kana-major-exam-drafts-v1': { 'lessons-1-2': { questions: 5 } } },
  'fishing-null': { 'kana-fishing-records-v1': { fish: { 'deleted-fish': { count: 3, first: 'x' }, x2: null }, casts: 'abc', misses: -1 }, 'kana-fishing-unseen-v1': ['deleted-fish', 5] },
  'chat-no-log': { 'kana-chat-state-v2': { conversations: { sunglasses_intro_01: { characterId: 'sunglasses_fish', done: true } } } },
  'chat-null': { 'kana-chat-state-v2': { conversations: { sunglasses_intro_01: null } } },
  'chat-log-items': { 'kana-chat-state-v2': { conversations: { sunglasses_intro_01: conv({ log: [null, { type: 'in', node: 'nope' }, 5], done: true }) } } },
};
const routes = ['#/practice', '#/topics', '#/stats/practice', '#/stats/exam', '#/stats/usage', '#/other/fishing', '#/other/achievements', '#/chart'];

const browser = await launchBrowser();
try {
  for (const [name, storage] of Object.entries(cases)) {
    const page = await openPage(browser, { hash: '#/chart', now: T, storage });
    const init = await initCompleted(page);
    for (const route of routes) {
      await page.evaluate((hash) => { location.hash = hash; }, route);
      await sleep(80);
    }
    await page.click('#chatToggle').catch(() => {});
    await sleep(300);
    const errors = page.errors.slice(0, 2).map((error) => String(error).slice(0, 160));
    report.check(`D-02-${name}`, init && errors.length === 0, `內層損壞（${name}）時網站完成初始化、走過主要畫面沒有例外`, JSON.stringify({ init, errors }));
    await page.close();
  }

  // [D-06] 計數器是壞值時，加一後要是數字，不能寫回 "abc1"、"NaN1"
  // [D-07] 「已解鎖成就數」不算已刪除的成就 id
  {
    const page = await openPage(browser, {
      hash: '#/chart', now: T,
      storage: {
        'kana-achievement-counters-v1': { initialized: true, flags: {}, fortuneDrawsByDate: {}, statsViews: 'abc', audioPlays: null, categoryDraws: { a: 'x' } },
        'kana-fishing-records-v1': { fish: { 'f-0': { count: 'abc' } }, casts: 'abc', misses: 'NaN' },
        'kana-drift-bottles-v1': { found: 'abc', letters: {} },
        'kana-achievements-v1': { unlocked: { 'deleted-ach-1': T, 'deleted-ach-2': T }, unseen: [] },
      },
    });
    await initCompleted(page);
    const r = await page.evaluate(() => {
      bumpAchievementCounter('statsViews');
      updateFishingRecords((records) => { records.casts += 1; records.misses += 1; });
      const counters = JSON.parse(localStorage.getItem('kana-achievement-counters-v1'));
      const fishing = loadFishingRecords();
      return {
        statsViews: counters.statsViews,
        categoryDraws: counters.categoryDraws,
        casts: fishing.casts,
        misses: fishing.misses,
        bottles: loadDriftBottleRecords().found,
        unlockedValue: computeAchievementValues().achievementsUnlocked,
        definedUnlocked: achievementData.achievements.filter((a) => loadAchievementState().unlocked[a.id]).length,
      };
    });
    report.check('D-06', r.statsViews === 1 && r.casts === 1 && r.misses === 1 && r.bottles === 0 && !('a' in (r.categoryDraws || {})), '計數器遇到壞值時當 0，加一後寫回數字', JSON.stringify(r));
    report.check('D-07', r.unlockedValue === r.definedUnlocked, '已解鎖成就數不算已刪除的成就 id', JSON.stringify(r));
    await page.close();
  }
} finally {
  await browser.close();
}
report.finish();
