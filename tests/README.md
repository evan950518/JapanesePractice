# 測試

網站沒有建置步驟，測試也不需要安裝套件：只要 Node 24 以上與 Chrome（或 Edge）。健檢流程見 `docs/health-check-guide.md`。

## 執行

```
node tests/run-all.mjs              # 全部（約 15 分鐘）
node tests/run-all.mjs --quick      # 快速組：smoke、structure/static-structure、logic、content（約 2 分鐘）
node tests/run-all.mjs timing       # 只跑路徑含 timing 的
node tests/run-all.mjs --strict     # 連已知失敗也算失敗
node tests/logic/generators.test.mjs   # 單一檔案
```

`run-all` 會和 `tests/baseline.json` 比對，結果分成三類：

| 類別 | 意思 | 要做的事 |
|---|---|---|
| 新失敗 | baseline 裡沒有，可能是退步 | 查原因 |
| 已知失敗 | 健檢已記錄、還沒修的問題 | 不用處理 |
| 已知失敗卻沒有出現 | 可能已經修好 | 更新健檢報告的追蹤表，並從 baseline 移除 |

沒有新失敗時，結束碼是 0。每次執行的結果會寫到 `tests/results/run-<時間>-<commit>.json`，這個資料夾不進 git。

## 什麼時候跑哪些

| 時機 | 跑什麼 |
|---|---|
| 改了某個系統 | 對照下表，跑相關的資料夾 |
| 一輪工作結束、commit 前 | `--quick` |
| 新增教材（`data/topics/`） | `content`，加上 `logic` |
| 改了聊天劇本 | `content/chat`、`integration/reminders` |
| 改了 localStorage 格式或讀取函式 | `integration`（含 `corrupt-inner`），必要時加跑 `audit/legacy-*`、`audit/corrupt-storage-inner` |
| 健檢、大型重構後、公開 repo 前 | 全部 |

| 改到的檔案 | 相關測試 |
|---|---|
| `js/exam.js`、`js/major-exam.js` | `logic/exam-grading`、`timing/major-exam-draft`、`timing/rapid-clicks` |
| `js/practice-history.js`、`js/storage-notice.js` | `integration/practice-history`、`integration/dataflow`、`timing/usage-tracking`、`logic/` |
| `js/time-tool.js`、`js/time-days.js`、`js/time-calendar.js` | `logic/practice-and-sampling`、`logic/generators` |
| `app.js` 的練習、數字產生器；`js/achievements.js` | `logic/`、`structure/static-structure`、`integration/dataflow` |
| `js/usage-time.js` | `timing/usage-tracking`、`timing/midnight`、`integration/reminders` |
| `js/chat.js`、`data/chat/` | `content/chat`、`timing/multi-tab`、`timing/interrupt`、`integration/reminders` |
| `js/fishing.js`、`js/drift-bottle.js`、`js/pond-life.js` | `timing/weather-network`、`timing/interrupt`、`integration/dataflow` |
| `js/router.js`、`js/site-nav.js` | `smoke`、`integration/reminders` |
| `js/settings.js` | `timing/speech`、`timing/multi-tab` |
| `palettes.css`、`data/palettes.js`、`js/palette.js` | `runtime/palettes`，調顏色時加跑 `audit/palettes` |
| `styles.css`、`index.html` | `runtime/`、`smoke` |
| 新增或拆分檔案、改載入順序 | `structure/` |

## 目錄

| 位置 | 內容 |
|---|---|
| `lib/browser.mjs` | 無頭 Chrome 工具（見下方說明） |
| `lib/report.mjs` | 新測試共用的輸出格式（案例編號） |
| `run-all.mjs` | 依序執行並和 baseline 比對 |
| `baseline.json` | 已知失敗清單，對應健檢報告的問題編號 |
| `smoke.test.mjs` | 全新使用者走過所有畫面（寬、窄螢幕） |
| `runtime/` | 實際操作所有互動、水平溢出、對話框鍵盤與焦點 |
| `structure/` | 語法、全域衝突、載入順序、id、成就接線、主題登記、長時間資源累積 |
| `logic/` | 數字與時鐘產生器全範圍、考卷判分、出題與抽樣統計 |
| `integration/` | localStorage 損壞資料、跨系統資料流、紅點與網址 |
| `timing/` | 跨日、時區、時間倒退、背景、多分頁、連點、中途切換、天氣網路、語音 |
| `content/` | 詞條、例句、超前用詞、標音、聊天劇本、資料檔、assets |
| `audit/` | 稽核腳本，只輸出數字、不判對錯，健檢時判讀（效能、無障礙、CSS、完整版損壞資料、容量、舊版相容） |
| `results/` | 執行結果（不進 git） |

輔助模組不是測試，檔名不以 `.test.mjs` 結尾：`structure/js-scan.mjs`、`logic/check.mjs`、`integration/walk.mjs`、`content/load-data.mjs`、`content/kana-romaji.mjs`。

## 寫測試的規則

- **檔名與結束碼**：檔名用 `*.test.mjs`，失敗時設 `process.exitCode = 1`。
- **輸出格式**：每個案例一行，`✓ [編號] 描述` 或 `✗ [編號] 描述`；需要人工判斷的項目用 `△` 開頭，不算失敗。新測試請用 `lib/report.mjs`。
- **案例編號**：
  - 對應健檢問題的案例，直接用問題編號（例如 `C-01`）；
  - 其他案例用 `資料夾-代稱`（例如 `timing-midnight-datekey`）。
  - 編號建好後不要改，baseline 和健檢報告都靠它對應。
  - 2026-11-29 以前寫的測試，大多還沒有編號，baseline 改用該行的特徵文字比對；修改這些測試的輸出文字時，要一起更新 baseline。
- **修 bug**：先有會失敗的測試，修完轉為通過，並在同一個 commit 從 `baseline.json` 刪掉對應項目。
- **改規格**：測試的預期值和 `docs/features.md` 放在同一個 commit 一起改。
- **不能**為了讓結果變綠而刪除測試、放寬判定，或把新失敗直接加進 baseline。只有使用者決定接受風險時才能加，並在健檢報告的追蹤表註明。
- **時間相關的測試**：盡量用 `waitFor` 等條件，不要只靠固定的 `sleep`。健檢時連跑兩次，結果不一致的在這裡記成 flaky。目前沒有已知的 flaky 測試（2026-11-29 完整連跑兩次，結果一致）。

## 無頭瀏覽器工具 `lib/browser.mjs`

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
- 預設 `quiet: true`：寫入「今日詞卡不自動跳出」。否則全新使用者一進站就有對話框，而對話框開著時網址切換會被擋下（設計如此）。測試自動跳出時傳 `quiet: false`。
- 時區：`page.send('Emulation.setTimezoneOverride', { timezoneId: 'America/New_York' })`（範例見 `timing/timezone-dst.test.mjs`）。
- 用 `file://` 開啟網站。Chrome 的 `file://` 來源，localStorage 是所有本機 HTML 共用的；測試用的是獨立的瀏覽器設定檔，不受影響。
