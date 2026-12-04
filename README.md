# 日文練習小工具

給初學者用的日文練習網站，範圍是假名與初級日文第 1～5 課。介面使用繁體中文。

## 功能

- **五十音表**：清音、濁音、拗音與片假名特殊音，點一下就會念出發音；清音附筆順動畫。
- **假名練習**：自選要練的音類，用選擇題練讀音，練完會列出答題摘要。
- **主題學習**：涵蓋數字、招呼語與第 1～5 課的單字、常用說法和例句，可以做單元練習、考卷與大考。另有文法一覽、單字索引、時間念法（時鐘、星期與日子、月曆）。
- **統計**：主題熟悉度、練習答對率、考卷成績與使用時間。
- **其他**：今日運勢、釣魚（附魚類圖鑑與漂流瓶）、成就、聊天、今日詞卡。

## 使用方式

不需要安裝，也沒有建置步驟。下載或 clone 這個 repo 後，直接用瀏覽器打開 `index.html` 就能使用。

- 日文發音使用瀏覽器內建的語音合成（ja-JP），聽起來會因瀏覽器和作業系統而不同，可以在設定中切換語音。
- 練習紀錄與設定都存在瀏覽器的 `localStorage`，只留在你自己的裝置上，不會上傳。
- 唯一需要連網的功能是釣魚的即時天氣。這個功能預設關閉，開啟後會查詢 [Open-Meteo](https://open-meteo.com/)。

## 技術

只用原生 HTML、CSS、JavaScript，沒有用到任何框架或套件。

| 位置 | 內容 |
|---|---|
| `index.html`、`styles.css`、`app.js` | 頁面結構、樣式與主要程式 |
| `js/` | 各系統的程式（考卷、釣魚、聊天、設定等） |
| `data/` | 詞彙、主題、公告、成就、魚種、聊天劇本等資料 |
| `assets/` | 圖示、圖片與字型 |
| `docs/features.md` | 各功能的詳細規格 |
| `tests/` | 無頭瀏覽器測試（Node 24 以上＋Chrome，不需安裝套件）：`node tests/run-all.mjs`，說明見 `tests/README.md` |

## 授權

本專案保留所有權利（見 `LICENSE`）；下列第三方素材依各自的授權。

## 第三方素材

- 假名筆順資料：[KanjiVG](https://kanjivg.tagaini.net)，作者 Ulrich Apel，授權 [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)。
- 字型 [Mochiy Pop One](https://github.com/fontdasu/Mochiypop)：授權 SIL Open Font License 1.1，見 `assets/fonts/MochiyPopOne-OFL.txt`。
- 字型 [jf open 粉圓](https://github.com/justfont/open-huninn-font)（justfont）：授權 SIL Open Font License 1.1，見 `assets/fonts/jf-openhuninn-LICENSE.txt`。其中漢字部分衍生自 Kosugi Maru（MOTOYA），採 [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0)。
