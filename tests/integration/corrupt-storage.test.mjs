// 損壞的 localStorage：每個鍵分別寫入損壞 JSON、錯誤型別、含 null 的陣列，載入網站並走過所有畫面，
// 檢查 init 有跑完（快速前往側欄有內容、網址是 #/…）且沒有例外。另測 localStorage 寫入失敗／被停用。
// 執行：node tests/integration/corrupt-storage.test.mjs（約 3～5 分鐘）；只測某個鍵：加參數，例如 chat-state
import { launchBrowser, sleep } from '../lib/browser.mjs';
import { walkSite, initCompleted, openPage } from './walk.mjs';

const keys = `kana-practice-attempts-v1 kana-practice-theme kana-nav-collapsed-v1 kana-settings-v1 kana-fishing-weather-v1 kana-fishing-location-v1
kana-furigana-visible-v1 kana-topic-examples-visible-v1 kana-pitch-accent-visible-v1 kana-topic-last-visit-v1 kana-grammar-examples-visible-v1
kana-site-nav-collapsed-v1 kana-time-tool-v1 kana-time-calendar-v1 kana-grammar-toolbar-pinned-v1 kana-vocab-examples-visible-v1 kana-vocab-toolbar-pinned-v1
kana-topic-stats-new-v1 kana-daily-word-dismissed-date-v1 kana-daily-word-v1 kana-other-tab-visited-date-v1 kana-announcement-messages-v1
kana-fortune-collection-v1 kana-fortune-collection-started-v1 kana-fortune-collection-unseen-v1 kana-achievements-v1 kana-achievement-counters-v1
kana-usage-v1 kana-usage-comment-v1 kana-usage-event-seen-v1 kana-usage-lock-v1 kana-exam-results-v1 kana-exam-reviews-v1
kana-major-exam-results-v1 kana-major-exam-reviews-v1 kana-major-exam-drafts-v1 kana-fishing-records-v1 kana-fishing-unseen-v1
kana-drift-bottles-v1 kana-chat-state-v2 kana-chat-state-v1 kana-chat-prefs-v1 kana-chat-endings-v1 kana-chat-gifts-v1 kana-pond-life-v1`
  .split(/\s+/).filter((k) => k && (!process.argv[2] || k.includes(process.argv[2])));
const variants = ['{', '"x"', '5', '[null]'];
// 讀取時捕捉、刻意 console.error 的訊息不算失敗
const ignorable = (e) => e.type === 'console.error' && /^無法(讀取|儲存)/.test(e.text);

let failed = 0;
const cases = [];
for (const key of keys) for (const value of variants) cases.push({ key, value });
if (!process.argv[2]) {
  cases.push({ label: 'setItem 丟 QuotaExceededError', initScript: "Storage.prototype.setItem = function () { throw new DOMException('full', 'QuotaExceededError'); };" });
  cases.push({ label: 'localStorage 被停用', initScript: "Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('denied', 'SecurityError'); } });" });
}
const browser = await launchBrowser();
let next = 0;
async function worker() {
  while (next < cases.length) {
    const c = cases[next++];
    const storage = { 'kana-settings-v1': { dailyWordAutoOpen: false } };
    if (c.key) storage[c.key] = c.value;
    const page = await openPage(browser, { hash: '#/topics', storage, initScript: c.initScript });
    try {
      let ok = false;
      for (let i = 0; i < 30 && !(ok = await initCompleted(page)); i++) await sleep(100);
      if (ok) await walkSite(page, { quick: true });
      const errors = page.errors.filter((e) => !ignorable(e));
      if (!ok || errors.length) {
        failed++;
        console.log(`✗ ${c.label || `${c.key} = ${c.value}`}：init ${ok ? '完成' : '中斷'}`, errors.slice(0, 2).map((e) => (e.text || '').split('\n').slice(0, 2).join(' | ').replace(/file:\/\/\/\S*?%E4%B8%80\//g, '')));
      }
    } finally {
      await page.close();
    }
  }
}
try {
  await Promise.all(Array.from({ length: 4 }, worker));
} finally {
  await browser.close();
}
console.log(`${cases.length} 個情況，失敗 ${failed}`);
process.exitCode = failed ? 1 : 0;
