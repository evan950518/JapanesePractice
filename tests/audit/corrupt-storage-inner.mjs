// 【稽核】內層損壞、舊格式、不存在的 id、極端值（約 51 種情況）。
// 執行：node tests/audit/corrupt-storage-inner.mjs [關鍵字]；結果寫到 tests/results/。見健檢報告 D-02、D-06～D-08。
// 一次性：各鍵的「內層」損壞、舊格式、不存在的 id、極端值。node fuzz2.mjs [filter]
const base = new URL('../', import.meta.url).href;
const { launchBrowser, sleep } = await import(new URL(base + 'lib/browser.mjs').href);
const { walkSite, initCompleted, openPage } = await import(new URL(base + 'integration/walk.mjs').href);
import { writeFileSync, mkdirSync } from 'node:fs';
mkdirSync(new URL('../results/', import.meta.url), { recursive: true });
const filter = process.argv[2];
const T = Date.parse('2026-11-29T10:00:00+08:00');
const future = Date.parse('2099-01-01T00:00:00+08:00');
const conv = (o) => ({ characterId: 'sunglasses_fish', date: '2026-11-29', startedAt: T, cursor: 'start', delivered: true, log: [], done: false, ...o });
const cases = {
  'attempts: 缺欄位物件': { 'kana-practice-attempts-v1': [{}, { correct: true }] },
  'attempts: timestamp 字串/未來/NaN': { 'kana-practice-attempts-v1': [{ timestamp: 'abc', correct: true, questionId: 'x' }, { timestamp: future, correct: false, questionId: 'y', topic: 'numbers' }, { timestamp: null, correct: true }] },
  'attempts: 已刪主題': { 'kana-practice-attempts-v1': [{ timestamp: T, correct: true, questionId: '[]', topic: 'deleted-topic', topicLesson: 'gone', features: 'voiced' }] },
  'attempts: features 非陣列': { 'kana-practice-attempts-v1': [{ timestamp: T, correct: true, questionId: '[]', features: 'voiced', kanaTargets: 5 }] },
  'topic-stats-new: 已刪主題': { 'kana-topic-stats-new-v1': ['deleted-topic'] },
  'last-visit: 已刪主題': { 'kana-topic-last-visit-v1': { topicId: 'deleted', lessonId: 'x', time: T } },
  'last-visit: 已刪單元': { 'kana-topic-last-visit-v1': { topicId: 'numbers', lessonId: 'deleted', time: T } },
  'daily-word: 不存在的詞/seen 非字串': { 'kana-daily-word-v1': { date: '2026-11-29', key: 'nope:none', seen: [1, null, 'nope:x'] } },
  'daily-word: 未來日期': { 'kana-daily-word-v1': { date: '2099-01-01', key: 'nope', seen: [] } },
  'announcement: 非字串與超多': { 'kana-announcement-messages-v1': [1, null, { a: 1 }, ...Array(2000).fill('長公告'.repeat(50))] },
  'fortune: 不存在的詞條': { 'kana-fortune-collection-v1': ['nosuch::x', 5], 'kana-fortune-collection-unseen-v1': ['nosuch::x'], 'kana-fortune-collection-started-v1': 'not-a-date' },
  'achievements: 不存在的 id / 值字串': { 'kana-achievements-v1': { unlocked: { 'deleted-ach': T, 'kana-correct-50': 'abc' }, unseen: ['deleted-ach', 5] } },
  'achievements: unlocked 陣列': { 'kana-achievements-v1': { unlocked: ['a'], unseen: 'x' } },
  'counters: visitDates 數字': { 'kana-achievement-counters-v1': { initialized: true, visitDates: 5, flags: {}, fortuneDrawsByDate: {} } },
  'counters: visitDates 字串': { 'kana-achievement-counters-v1': { initialized: true, visitDates: '2026-11-01', flags: [], fortuneDrawsByDate: { '2026-11-29': 'x' } } },
  'counters: 負數/NaN/超大/未來': { 'kana-achievement-counters-v1': { initialized: true, kanaSessions: -5, fortuneDraws: 'NaN', audioPlays: 1e308, visitDates: ['2099-01-01', 'garbage'], flags: {}, fortuneDrawsByDate: {}, categoryDraws: 5 } },
  'usage: day 內欄位錯型': { 'kana-usage-v1': { days: { '2026-11-29': { tabs: [1, 2], idle: 'x', hours: Array(24).fill('5'), firstOpen: 'abc' }, '2026-11-28': null, 'garbage-key': { tabs: {} } } } },
  'usage: 未來日期與超大': { 'kana-usage-v1': { days: { '2099-12-31': { tabs: { topics: 1e12 }, idle: -50, hours: Array(24).fill(1e9) }, '2026-11-29': { tabs: { topics: NaN, chart: -100 } } } } },
  'usage: days 陣列': { 'kana-usage-v1': { days: [1, 2] } },
  'usage-comment: 欄位錯型': { 'kana-usage-comment-v1': { slot: 5, signature: null, text: 123 } },
  'usage-lock: 他人鎖/未來': { 'kana-usage-lock-v1': { id: 'other', at: future } },
  'exam-results: 舊格式 {date,score}': { 'kana-exam-results-v1': { numbers: [{ date: '2026-10-20T10:00:00.000Z', score: 80 }], 'minna-lesson-1': [{ date: '2026-10-21T10:00:00.000Z', score: 100 }] } },
  'exam-results: 已刪主題/內層非陣列': { 'kana-exam-results-v1': { deleted: [{ date: 'x', score: 5 }], numbers: 'abc', greetings: { a: 1 } } },
  'exam-results: score 字串/NaN/未來日期': { 'kana-exam-results-v1': { numbers: [{ date: '2099-01-01', score: 'abc', parts: 5, seconds: -10 }, null] } },
  'exam-reviews: 缺 questions / 已刪主題': { 'kana-exam-reviews-v1': [{ topicId: 'deleted', date: '2026-10-20T10:00:00.000Z' }, { topicId: 'numbers', date: '2026-10-20T10:00:00.000Z', questions: 'x' }, null] },
  'major-results: 缺欄位/已刪大考': { 'kana-major-exam-results-v1': { 'lessons-1-2': [{ date: '2026-11-20T10:00:00.000Z', score: 90 }, null], deleted: [{ score: 5 }] } },
  'major-reviews: 缺欄位': { 'kana-major-exam-reviews-v1': [{ examId: 'lessons-1-2', date: '2026-11-20T10:00:00.000Z' }, { examId: 'deleted' }, null] },
  'major-drafts: 已刪大考': { 'kana-major-exam-drafts-v1': { deleted: { questions: [], startedAt: 'x', elapsed: 5 } } },
  'major-drafts: questions 內容缺欄位': { 'kana-major-exam-drafts-v1': { 'lessons-1-2': { questions: [{}, { type: 'romaji' }, { type: 'dialog' }, null], startedAt: '2026-11-20T10:00:00.000Z', elapsed: -5, sessions: 'x' } } },
  'major-drafts: questions 非陣列': { 'kana-major-exam-drafts-v1': { 'lessons-1-2': { questions: 5 } } },
  'fishing: 不存在魚種/錯型': { 'kana-fishing-records-v1': { fish: { 'deleted-fish': { count: 3, first: 'x' }, 'x2': null }, casts: 'abc', misses: -1 }, 'kana-fishing-unseen-v1': ['deleted-fish', 5] },
  'fishing: fish 陣列/count 字串': { 'kana-fishing-records-v1': { fish: [1], casts: 1e308 } },
  'fishing-weather: 未來/錯碼': { 'kana-fishing-weather-v1': { code: 9999, fetchedAt: future }, 'kana-settings-v1': { dailyWordAutoOpen: false, fishingWeather: true } },
  'fishing-location: 數字座標': { 'kana-fishing-location-v1': { latitude: 25, longitude: 121 }, 'kana-settings-v1': { dailyWordAutoOpen: false, fishingWeather: true } },
  'bottles: 不存在信/錯型': { 'kana-drift-bottles-v1': { found: 'abc', letters: { deleted: { count: 'x' }, y: null } } },
  'bottles: letters 陣列': { 'kana-drift-bottles-v1': { found: -5, letters: [1, 2] } },
  'pond: 負數/字串': { 'kana-pond-life-v1': { frogs: -10, ducks: 'abc' } },
  'chat: 已刪劇本且未完成': { 'kana-chat-state-v2': { conversations: { deleted_script: conv({ delivered: false }) }, lastPickDate: '2026-11-28', lastCharacterId: 'deleted_char' } },
  'chat: cursor 不存在': { 'kana-chat-state-v2': { conversations: { sunglasses_intro_01: conv({ cursor: 'no-such-node', delivered: false }) }, lastPickDate: '2026-11-29' } },
  'chat: conversation 缺 log': { 'kana-chat-state-v2': { conversations: { sunglasses_intro_01: { characterId: 'sunglasses_fish', done: true } } } },
  'chat: conversation null': { 'kana-chat-state-v2': { conversations: { sunglasses_intro_01: null } } },
  'chat: log 項目錯型': { 'kana-chat-state-v2': { conversations: { sunglasses_intro_01: conv({ log: [null, { type: 'in', node: 'nope' }, 5], done: true }) } } },
  'chat: 已刪角色': { 'kana-chat-state-v2': { conversations: { sunglasses_intro_01: conv({ characterId: 'deleted_char', done: true, log: [{ type: 'in', node: 'start' }] }) } } },
  'chat: 未來日期': { 'kana-chat-state-v2': { conversations: {}, lastPickDate: '2099-01-01' } },
  'chat-v1 舊鍵': { 'kana-chat-state-v1': { conversations: { a: 1 } } },
  'chat-prefs: 錯值': { 'kana-chat-prefs-v1': { layout: 'nope', font: 5, speed: null, translation: 'x', furigana: 5 } },
  'chat-endings: 值非陣列': { 'kana-chat-endings-v1': { sunglasses_intro_01: 'abc', deleted: [1], x: null } },
  'chat-gifts: 不存在贈禮/錯型': { 'kana-chat-gifts-v1': { deleted_gift: { receivedOn: 'x' }, ghost_letter_to_today: null, gift_bottle_seventh_letter: 'abc' } },
  'settings: 超出範圍': { 'kana-settings-v1': { voiceURI: 5, volume: 99, rate: -3, announcementSpeed: 'x', announcementFlip: 'true', dailyWordAutoOpen: false } },
  'time-tool: 錯值': { 'kana-time-tool-v1': { step: 7, hourMode: 12 } },
  'time-calendar: 錯值': { 'kana-time-calendar-v1': { showReadings: 'yes', birthday: { month: 2, day: 31 } } },
  'other-visited 未來': { 'kana-other-tab-visited-date-v1': '2099-01-01' },
};
const browser = await launchBrowser();
const out = [];
const entries = Object.entries(cases).filter(([n]) => !filter || n.includes(filter));
let i = 0;
async function worker() {
  while (i < entries.length) {
    const [name, storage] = entries[i++];
    const seed = { 'kana-settings-v1': { dailyWordAutoOpen: false }, ...storage };
    const page = await openPage(browser, { storage: seed, hash: '#/topics', now: T });
    const r = { name };
    try {
      for (let k = 0; k < 20 && !(r.init = await initCompleted(page)); k++) await sleep(100);
      r.log = await walkSite(page);
      r.errors = [...new Set(page.errors.map((e) => `${e.type}: ${(e.text || '').split('\n').slice(0, 2).join(' | ')}`.replace(/file:\/\/\/\S*?%E4%B8%80\//g, '').slice(0, 260)))];
      r.after = await page.evaluate((keys) => Object.fromEntries(keys.map((k) => [k, (localStorage.getItem(k) || 'null').slice(0, 300)])), Object.keys(storage)).catch(() => null);
    } finally { await page.close(); }
    out.push(r);
    console.log(JSON.stringify(r));
  }
}
try { await Promise.all(Array.from({ length: 5 }, worker)); } finally { await browser.close(); }
writeFileSync(new URL('../results/corrupt-storage-inner.json', import.meta.url), JSON.stringify(out, null, 1));
