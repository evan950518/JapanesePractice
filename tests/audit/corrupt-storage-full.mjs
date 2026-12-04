// 【稽核】完整版損壞資料：每個 localStorage 鍵 × 10 種損壞值（441 次載入），每次走過全部畫面並操作。
// 執行：node tests/audit/corrupt-storage-full.mjs [quick] [key=鍵名]（完整約 40 分鐘，只在全面健檢跑）；結果寫到 tests/results/。
// 平時的抽樣版是 tests/integration/corrupt-storage.test.mjs（約 2.5 分鐘）。
// 一次性：每個 localStorage 鍵 × 損壞值，載入並走過網站，記錄錯誤與 init 是否中斷。
// node fuzz.mjs [quick] [keyFilter]
const base = new URL('../', import.meta.url).href;
const { launchBrowser, sleep } = await import(new URL(base + 'lib/browser.mjs').href);
const { walkSite, initCompleted, openPage } = await import(new URL(base + 'integration/walk.mjs').href);
import { writeFileSync, mkdirSync } from 'node:fs';
mkdirSync(new URL('../results/', import.meta.url), { recursive: true });

const quick = process.argv.includes('quick');
const filter = process.argv.find((a) => a.startsWith('key='))?.slice(4);
const keys = `kana-practice-attempts-v1 kana-practice-theme kana-nav-collapsed-v1 kana-settings-v1 kana-fishing-weather-v1 kana-fishing-location-v1
kana-furigana-visible-v1 kana-topic-examples-visible-v1 kana-pitch-accent-visible-v1 kana-topic-last-visit-v1 kana-grammar-examples-visible-v1
kana-site-nav-collapsed-v1 kana-time-tool-v1 kana-time-calendar-v1 kana-grammar-toolbar-pinned-v1 kana-vocab-examples-visible-v1 kana-vocab-toolbar-pinned-v1
kana-topic-stats-new-v1 kana-daily-word-dismissed-date-v1 kana-daily-word-v1 kana-other-tab-visited-date-v1 kana-announcement-messages-v1
kana-fortune-collection-v1 kana-fortune-collection-started-v1 kana-fortune-collection-unseen-v1 kana-achievements-v1 kana-achievement-counters-v1
kana-usage-v1 kana-usage-comment-v1 kana-usage-event-seen-v1 kana-usage-lock-v1 kana-exam-results-v1 kana-exam-reviews-v1
kana-major-exam-results-v1 kana-major-exam-reviews-v1 kana-major-exam-drafts-v1 kana-fishing-records-v1 kana-fishing-unseen-v1
kana-drift-bottles-v1 kana-chat-state-v2 kana-chat-state-v1 kana-chat-prefs-v1 kana-chat-endings-v1 kana-chat-gifts-v1 kana-pond-life-v1`.split(/\s+/).filter(Boolean)
  .filter((k) => !filter || k.includes(filter));
const variants = (process.env.VARIANTS ? JSON.parse(process.env.VARIANTS) : ['{', 'null', '', '[]', '{}', '"x"', '42', '-1', '[null,1,"x",{}]', '{"a":1}']);

const browser = await launchBrowser();
const results = [];
async function runCase(key, value) {
  const storage = { [key]: value };
  if (key !== 'kana-settings-v1') storage['kana-settings-v1'] = { dailyWordAutoOpen: false };
  const page = await openPage(browser, { storage, hash: '#/topics' });
  const r = { key, value, init: false, errors: [], log: [] };
  try {
    for (let i = 0; i < 20 && !(r.init = await initCompleted(page)); i++) await sleep(100);
    r.log = await walkSite(page, { quick });
    r.errors = [...new Set(page.errors.map((e) => `${e.type}: ${(e.text || '').split('\n').slice(0, 2).join(' | ')}`.slice(0, 300)))];
    try { r.after = await page.evaluate((k) => localStorage.getItem(k), key); } catch {}
  } finally { await page.close(); }
  return r;
}
const cases = [];
cases.push(['(none)', null]);
for (const key of keys) for (const v of variants) cases.push([key, v]);
let idx = 0;
async function worker() {
  while (idx < cases.length) {
    const [k, v] = cases[idx++];
    const r = k === '(none)' ? await runCase('kana-dummy', 'x') : await runCase(k, v);
    results.push(r);
    if (!r.init || r.errors.length || r.log.length) console.log(JSON.stringify({ key: r.key, value: r.value, init: r.init, errors: r.errors, log: r.log }));
  }
}
try {
  await Promise.all(Array.from({ length: Number(process.env.CONC || 5) }, worker));
} finally { await browser.close(); }
writeFileSync(new URL('../results/corrupt-storage-full' + (filter ? '-' + filter : '') + '.json', import.meta.url), JSON.stringify(results, null, 1));
console.log('done', results.length);
