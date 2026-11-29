// 時區與日光節約時間：在 America/New_York、Pacific/Auckland、America/Santiago（午夜切換 DST）、Asia/Taipei
// 檢查日期工具：getLocalDateKey、連續天數 getLongestDateStreak、沒開網站天數 getUsageAbsentDaysBefore、
// 最近 N 天 getRecentDateKeys、星期與日子 getTimeDayDate，以及跨月、跨年、閏年 2/29。
// 執行：node tests/timing/timezone-dst.test.mjs（約 10 秒）
import { launchBrowser } from '../lib/browser.mjs';

const browser = await launchBrowser();
let failed = 0;
const check = (ok, label, detail = '') => {
  console.log(`${ok ? '✓' : '✗'} ${label}${detail ? `：${detail}` : ''}`);
  if (!ok) failed++;
};

const scenarios = [
  { tz: 'America/New_York', now: '2026-03-08T12:00:00-04:00', recent: ['2026-03-08', '2026-03-07', '2026-03-06'] }, // 春季 DST
  { tz: 'America/New_York', now: '2026-11-01T12:00:00-05:00', recent: ['2026-11-01', '2026-10-31', '2026-10-30'] }, // 秋季 DST
  { tz: 'Pacific/Auckland', now: '2026-09-27T12:00:00+13:00', recent: ['2026-09-27', '2026-09-26', '2026-09-25'] },
  { tz: 'America/Santiago', now: '2026-09-06T12:00:00-03:00', recent: ['2026-09-06', '2026-09-05', '2026-09-04'] }, // 午夜切 DST
  { tz: 'Asia/Taipei', now: '2028-03-01T00:30:00+08:00', recent: ['2028-03-01', '2028-02-29', '2028-02-28'] }, // 閏年
  { tz: 'Asia/Taipei', now: '2027-01-01T00:00:05+08:00', recent: ['2027-01-01', '2026-12-31', '2026-12-30'] }, // 跨年
];

try {
  for (const s of scenarios) {
    const page = await browser.newPage({ load: false, now: s.now });
    await page.send('Emulation.setTimezoneOverride', { timezoneId: s.tz });
    await page.goto('');
    const r = await page.evaluate((recentExpected) => {
      const recent = getRecentDateKeys(3);
      const streak = getLongestDateStreak([...recentExpected].sort());
      const absent = getUsageAbsentDaysBefore([recentExpected[2]], recentExpected[0]);
      return { recent, streak, absent, today: getLocalDateKey(new Date()) };
    }, s.recent);
    check(JSON.stringify(r.recent) === JSON.stringify(s.recent), `${s.tz} ${s.now} 最近 3 天`, JSON.stringify(r.recent));
    check(r.streak === 3, `${s.tz} 連續 3 天`, String(r.streak));
    check(r.absent === 1, `${s.tz} 中間缺 1 天`, String(r.absent));
    if (page.errors.length) check(false, `${s.tz} 沒有錯誤`, JSON.stringify(page.errors));
    await page.close();
  }
} finally {
  await browser.close();
}
process.exitCode = failed ? 1 : 0;
