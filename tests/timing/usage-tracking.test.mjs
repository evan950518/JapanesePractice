// 使用時間計時（recordUsageTick）的時間邊界：
//  1. 背景分頁不計時；回到前景後繼續計時。
//  2. 模擬電腦睡眠 3 小時後喚醒（Date 往前跳、分頁維持可見）：那段不計入。
//  3. 兩個分頁同時可見：只有一個分頁計時（不重複累計）。
//  4. 時間倒退：別的分頁留下「未來時間」的計時鎖（例如當掉沒觸發 pagehide 後，把電腦時間調回去）時，
//     這個分頁應該還能計時，不應被擋住直到真實時間追上。
// 執行：node tests/timing/usage-tracking.test.mjs（約 60 秒）
import { launchBrowser, sleep } from '../lib/browser.mjs';

const browser = await launchBrowser();
let failed = 0;
const check = (ok, label, detail = '') => {
  console.log(`${ok ? '✓' : '✗'} ${label}${detail ? `：${detail}` : ''}`);
  if (!ok) failed++;
};
const total = (page) => page.evaluate(() => {
  const record = JSON.parse(localStorage.getItem('kana-usage-v1') || '{}');
  return Object.values(record.days || {}).reduce((sum, day) => sum + Object.values(day.tabs || {}).reduce((a, b) => a + b, 0) + (day.idle || 0), 0);
});
const poke = (page) => page.evaluate(() => window.dispatchEvent(new Event('pointermove')));

try {
  // 1 + 2
  {
    const page = await browser.newPage({ now: '2026-12-01T10:00:00+08:00' });
    await poke(page);
    await sleep(11000);
    const visible = await total(page);
    await page.setVisible(false);
    await sleep(11000);
    const hidden = await total(page);
    await page.setVisible(true);
    await poke(page);
    await sleep(6000);
    const back = await total(page);
    check(visible >= 5, '可見時有計時', `${visible} 秒`);
    check(hidden - visible <= 5, '背景時不計時', `背景 11 秒增加 ${hidden - visible} 秒`);
    check(back > hidden, '回到前景後繼續計時', `${hidden} → ${back}`);
    await page.advance(3 * 3600e3); // 睡眠 3 小時
    await sleep(5500);
    const afterSleep = await total(page);
    check(afterSleep - back <= 10, '睡眠喚醒後那段不計入', `增加 ${afterSleep - back} 秒`);
    await page.close();
  }

  // 3. 兩個分頁
  {
    const a = await browser.newPage({ now: '2026-12-01T10:00:00+08:00' });
    const b = await browser.newPage({ context: a.context, clearStorage: false });
    await poke(a); await poke(b);
    const start = await total(a);
    await sleep(15500);
    const gained = (await total(a)) - start;
    check(gained <= 21, '兩個分頁同時開著不重複累計', `15.5 秒內增加 ${gained} 秒`);
    await a.close(); await b.close();
  }

  // 4. 未來時間的計時鎖
  {
    const now = new Date('2026-12-01T10:00:00+08:00').getTime();
    const page = await browser.newPage({
      now,
      storage: { 'kana-usage-lock-v1': { id: 'crashed-tab', at: now + 3600e3 }, 'kana-settings-v1': { dailyWordAutoOpen: false } },
    });
    await poke(page);
    await sleep(11000);
    const gained = await total(page);
    check(gained > 0, '留下未來時間的計時鎖時仍能計時', `11 秒內記到 ${gained} 秒（鎖要等真實時間過 1 小時才失效）`);
    await page.close();
  }
} finally {
  await browser.close();
}
process.exitCode = failed ? 1 : 0;
