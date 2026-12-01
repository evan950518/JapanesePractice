// 跨過午夜（網頁一直開著、不重新整理）：使用時間要記到新的一天，「開過網站的天數」（成就 visitDays／
// longestVisitStreak 用的 counters.visitDates）也應該算進新的一天；日期鍵用本地時間（台灣早上 8 點前不能變成前一天）。
// 執行：node tests/timing/midnight.test.mjs（約 35 秒）
import { launchBrowser, sleep } from '../lib/browser.mjs';

const browser = await launchBrowser();
let failed = 0;
const check = (ok, label, detail = '') => {
  console.log(`${ok ? '✓' : '✗'} ${label}${detail ? `：${detail}` : ''}`);
  if (!ok) failed++;
};

try {
  // 1. 台灣時區早上 7:30：日期鍵應該是當天（toISOString 會變前一天）
  {
    const page = await browser.newPage({ load: false, now: '2026-12-01T07:30:00+08:00' });
    await page.send('Emulation.setTimezoneOverride', { timezoneId: 'Asia/Taipei' });
    await page.goto('');
    const keys = await page.evaluate(() => {
      const usage = JSON.parse(localStorage.getItem('kana-usage-v1') || '{}');
      getDailyWord(new Date());
      const daily = JSON.parse(localStorage.getItem('kana-daily-word-v1') || '{}');
      const chat = JSON.parse(localStorage.getItem('kana-chat-state-v2') || '{}');
      const counters = JSON.parse(localStorage.getItem('kana-achievement-counters-v1') || '{}');
      return { usage: Object.keys(usage.days || {}), daily: daily.date, visit: counters.visitDates };
    });
    check(keys.usage.includes('2026-12-01'), '07:30 使用時間日期鍵是當天', JSON.stringify(keys.usage));
    check(keys.daily === '2026-12-01', '07:30 今日詞卡日期鍵是當天', keys.daily);
    check((keys.visit || []).includes('2026-12-01'), '07:30 visitDates 是當天', JSON.stringify(keys.visit));
    await page.close();
  }

  // 2. 23:59:52 打開，網頁一直開著跨過午夜
  {
    const page = await browser.newPage({ load: false, now: '2026-12-31T23:59:52+08:00' });
    await page.send('Emulation.setTimezoneOverride', { timezoneId: 'Asia/Taipei' });
    await page.goto('');
    await page.evaluate(() => window.dispatchEvent(new Event('pointermove')));
    await sleep(16000); // 至少跑 3 次 recordUsageTick
    const result = await page.evaluate(() => {
      const usage = JSON.parse(localStorage.getItem('kana-usage-v1') || '{}');
      const counters = JSON.parse(localStorage.getItem('kana-achievement-counters-v1') || '{}');
      return {
        today: getLocalDateKey(new Date()),
        usageDays: Object.keys(usage.days || {}),
        newDayFirstOpen: usage.days?.['2027-01-01']?.firstOpen,
        visitDates: counters.visitDates || [],
        visitDays: computeAchievementValues().visitDays,
        streakOnUsagePage: getCurrentVisitStreak(loadUsageRecord()),
      };
    });
    check(result.today === '2027-01-01', '假時鐘已跨年', result.today);
    check(result.usageDays.includes('2027-01-01'), '使用時間記到新的一天', JSON.stringify(result.usageDays));
    check(result.newDayFirstOpen === 0, '新的一天首次開啟時刻是 00:00', String(result.newDayFirstOpen));
    check(result.visitDates.includes('2027-01-01'),
      '跨日沒重新整理，visitDates（成就「開網站天數」）也要有新的一天',
      `visitDates=${JSON.stringify(result.visitDates)} visitDays=${result.visitDays}，使用時間頁的連續天數=${result.streakOnUsagePage}`);
    if (page.errors.length) check(false, '沒有錯誤', JSON.stringify(page.errors));
    await page.close();
  }

  // 3. 放在背景跨過午夜：背景時不算開網站，切回來時才記新的一天（健檢 E-02）
  {
    const page = await browser.newPage({ load: false, now: '2026-12-31T23:59:55+08:00' });
    await page.send('Emulation.setTimezoneOverride', { timezoneId: 'Asia/Taipei' });
    await page.goto('');
    await page.setVisible(false);
    await sleep(11000);
    const visits = () => page.evaluate(() => JSON.parse(localStorage.getItem('kana-achievement-counters-v1') || '{}').visitDates || []);
    const hidden = await visits();
    await page.setVisible(true);
    await sleep(300);
    const shown = await visits();
    check(!hidden.includes('2027-01-01') && shown.includes('2027-01-01'), '[E-02-hidden] 背景跨日不記，切回網頁時記下新的一天', JSON.stringify({ hidden, shown }));
    await page.close();
  }
} finally {
  await browser.close();
}
process.exitCode = failed ? 1 : 0;
