// 冒煙測試：用全新的 localStorage 打開網站，走過所有 #/… 畫面（寬／窄螢幕），收集錯誤。
// 執行：node tests/smoke.test.mjs
import { launchBrowser, sleep } from './lib/browser.mjs';

const browser = await launchBrowser();
let failed = 0;
try {
  for (const viewport of [{ width: 1400, height: 900 }, { width: 390, height: 844, mobile: true, deviceScaleFactor: 2 }]) {
    const page = await browser.newPage({ viewport });
    const routes = await page.evaluate(() => {
      const list = ['#/chart', '#/practice', '#/topics', '#/topics/grammar', '#/topics/vocab', '#/topics/time', '#/topics/time/days',
        '#/stats/practice', '#/stats/exam', '#/stats/usage', '#/other/fortune', '#/other/fishing', '#/other/achievements'];
      for (const topic of topicModules) for (const lesson of topic.lessons) list.push(`#/topics/${topic.id}/${lesson.id}`);
      return list;
    });
    for (const route of routes) {
      const before = page.errors.length;
      await page.evaluate((r) => { location.hash = r; }, route);
      await sleep(120);
      const actual = await page.evaluate(() => location.hash);
      const newErrors = page.errors.slice(before);
      if (newErrors.length || actual !== route) {
        failed++;
        console.log(`✗ ${viewport.width}px ${route} → ${actual}`, newErrors);
      }
    }
    // 深色／淺色切換
    await page.evaluate(() => document.getElementById('themeToggle')?.click());
    await sleep(100);
    if (page.errors.length) console.log('累計錯誤', page.errors);
    console.log(`${viewport.width}px：${routes.length} 個畫面，錯誤 ${page.errors.length} 筆，被擋的外部請求 ${page.requests.length} 筆`);
    await page.close();
  }
} finally {
  await browser.close();
}
process.exitCode = failed ? 1 : 0;
