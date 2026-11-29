// 版面測試：320／390／768 寬（桌面與手機觸控模擬）走過所有 #/… 畫面，檢查頁面是否被撐出水平捲動。
// 手機模擬時 innerWidth 會跟著內容變寬，所以拿「裝置寬度」比，不拿 innerWidth 比。
// 失敗時列出超出畫面、且沒有被可捲動祖先裁切的元素。
// 執行：node tests/runtime/layout-overflow.test.mjs（約 1 分鐘）
import { launchBrowser, sleep } from '../lib/browser.mjs';

const browser = await launchBrowser();
let failed = 0;
try {
  for (const width of [320, 390, 768]) {
    for (const mobile of [false, true]) {
      const page = await browser.newPage({ viewport: { width, height: 800, mobile } });
      const routes = await page.evaluate(() => {
        const list = ['#/chart', '#/practice', '#/topics', '#/topics/grammar', '#/topics/vocab', '#/topics/time', '#/topics/time/days',
          '#/stats/practice', '#/stats/exam', '#/stats/usage', '#/other/fortune', '#/other/fishing', '#/other/achievements'];
        for (const topic of topicModules) for (const lesson of topic.lessons) list.push(`#/topics/${topic.id}/${lesson.id}`);
        return list;
      });
      const groups = new Map();
      for (const route of routes) {
        await page.evaluate((r) => { location.hash = r; window.scrollTo(0, 0); }, route);
        await sleep(150);
        const result = await page.evaluate((w) => {
          const scrollWidth = document.scrollingElement.scrollWidth;
          if (scrollWidth <= w) return null;
          const clipped = (el) => {
            for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
              if (/(auto|scroll|hidden|clip)/.test(getComputedStyle(a).overflowX)) return true;
            }
            return false;
          };
          // 成就通知是滑入動畫中的暫時元素，不算
          const culprits = [...document.body.querySelectorAll('*')]
            .filter((el) => !el.closest('#achievementToasts'))
            .filter((el) => { const r = el.getBoundingClientRect(); return r.width && (r.right > w + 0.5 || r.left < -0.5) && !clipped(el); })
            .slice(0, 3)
            .map((el) => `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}.${String(el.className).split(' ')[0]}`);
          return culprits.length ? `${scrollWidth}px：${culprits.join('、')}` : null;
        }, width);
        if (result) {
          if (!groups.has(result)) groups.set(result, []);
          groups.get(result).push(route);
        }
      }
      for (const [detail, list] of groups) {
        failed++;
        console.log(`✗ ${width}px${mobile ? '（手機）' : ''} 頁寬 ${detail}\n    ${list.length > 3 ? `${list.slice(0, 3).join(' ')} …共 ${list.length} 個畫面` : list.join(' ')}`);
      }
      if (page.errors.length) { failed++; console.log('錯誤', page.errors); }
      await page.close();
    }
  }
} finally {
  await browser.close();
}
console.log(failed ? `水平溢出 ${failed} 組` : '沒有水平溢出');
process.exitCode = failed ? 1 : 0;
