// 【稽核】各色調 × 深淺的文字對比（4.5:1，大字 3:1）。只輸出數字；加截圖資料夾參數時另存設定視窗與主題頁的截圖。
// 執行：node tests/audit/palettes.mjs [截圖資料夾]（約 1 分鐘）
import { launchBrowser, sleep } from '../lib/browser.mjs';
import { contrastAudit } from './contrast.mjs';

const shots = process.argv[2];
const ROUTES = ['#/chart', '#/practice', '#/topics', '#/topics/minna-lesson-1', '#/topics/grammar', '#/topics/vocab', '#/topics/time', '#/topics/time/days', '#/stats/practice', '#/stats/exam', '#/stats/usage', '#/other/fortune', '#/other/fishing', '#/other/achievements'];
const DIALOGS = [['#settingsToggle', 'settings'], ['#dailyWordToggle', 'dailyWord'], ['#chatToggle', 'chat']];
const browser = await launchBrowser();
try {
  for (const id of ['default', 'sakura', 'matcha', 'fuji', 'kohaku', 'umi', 'sumi']) {
    for (const scheme of ['light', 'dark']) {
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, storage: { 'kana-practice-theme': scheme, 'kana-settings-v1': { dailyWordAutoOpen: false, palette: id } } });
      let total = 0;
      const lines = new Set();
      const audit = async (where) => {
        const result = await page.evaluate(contrastAudit);
        total += result.failCount;
        result.fails.forEach((fail) => lines.add(`   ${where} ${fail}`));
      };
      for (const route of ROUTES) {
        await page.evaluate((r) => { location.hash = r; }, route);
        await sleep(350);
        await audit(route);
        if (shots && route === '#/topics') await page.screenshot(`${shots}/${id}-${scheme}-topics.png`);
      }
      for (const [button, name] of DIALOGS) {
        await page.click(button);
        await sleep(1200);
        await audit(name);
        if (shots && name === 'settings') await page.screenshot(`${shots}/${id}-${scheme}-settings.png`);
        await page.evaluate(() => document.querySelectorAll('dialog[open]').forEach((dialog) => dialog.close()));
      }
      console.log(`${id} ${scheme}: ${total}`);
      [...lines].slice(0, 15).forEach((text) => console.log(text));
      await page.close();
    }
  }
} finally {
  await browser.close();
}
