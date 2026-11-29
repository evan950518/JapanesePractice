# 測試

網站沒有建置步驟，測試也不需要安裝套件：只要 Node 24 以上與 Chrome（或 Edge）。

```
node tests/smoke.test.mjs     # 冒煙測試：全新使用者走過所有畫面，收集錯誤
node tests/run-all.mjs        # 依序跑 tests/ 下所有 *.test.mjs
```

## 無頭瀏覽器工具 `tests/lib/browser.mjs`

```js
import { launchBrowser, sleep } from './lib/browser.mjs';
const browser = await launchBrowser();            // CHROME_PATH 可指定瀏覽器
const page = await browser.newPage({
  hash: '#/topics',                               // 開哪個畫面
  storage: { 'kana-settings-v1': { ... } },       // 載入前寫進 localStorage（值可為物件）
  now: '2026-12-31T23:59:50+08:00',               // 假的現在時間（只改 Date，計時器照真實時間）
  viewport: { width: 390, height: 844, mobile: true },
  colorScheme: 'light', offline: true,
});
await page.evaluate(() => state.currentTab);      // 在頁面裡執行（函式不能用外部變數，參數用第二個引數傳）
await page.click('#themeToggle');                 // element.click()
await page.mouseClick('.tab-button[data-tab="other"]'); // 真實滑鼠（會受遮擋影響）
await page.advance(24 * 3600e3);                  // 時間往後推
await page.setVisible(false);                     // 模擬切到背景分頁
await page.reload();
page.errors;                                      // 例外、console.error、載入失敗
page.requests;                                    // 被擋下的外部請求（預設擋掉所有 http(s)）
await browser.close();
```

- 每個 `newPage` 預設是獨立的瀏覽器環境（localStorage 隔離），不會碰到平常瀏覽器的資料。
- 多分頁：`browser.newPage({ context: page.context, clearStorage: false })` 共用同一份 localStorage。
- 預設 `quiet: true`：寫入「今日詞卡不自動跳出」，否則全新使用者一進站就有對話框，對話框開著時網址切換會被擋下（設計如此）。測試自動跳出時傳 `quiet: false`。
- 測試檔命名 `*.test.mjs`，失敗時把 `process.exitCode` 設為 1。
