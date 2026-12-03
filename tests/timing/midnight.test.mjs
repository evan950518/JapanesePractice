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

  // 4. [E-07] 跨日時「其他」分頁紅點亮起、今日詞卡自動跳出；跨日當下有別的對話框開著時，等它關掉再跳
  {
    const page = await browser.newPage({
      load: false, now: '2026-12-31T23:59:55+08:00',
      storage: {
        'kana-settings-v1': { dailyWordAutoOpen: true },
        'kana-daily-word-dismissed-date-v1': '2026-12-31',
        'kana-other-tab-visited-date-v1': '2026-12-31',
      },
    });
    await page.send('Emulation.setTimezoneOverride', { timezoneId: 'Asia/Taipei' });
    await page.goto('#/practice');
    const state = () => page.evaluate(() => ({
      dot: !document.querySelector('.tab-button[data-tab="other"] .tab-reminder-dot').classList.contains('hidden'),
      dailyWord: document.getElementById('dailyWordDialog').open,
    }));
    const before = await state();
    await page.evaluate(() => document.getElementById('settingsToggle').click());
    await sleep(11000);
    const whileSettings = await state();
    await page.evaluate(() => document.getElementById('settingsDialog').close());
    await sleep(6000);
    const after = await state();
    check(!before.dot && !before.dailyWord && whileSettings.dot, '[E-07] 跨日後「其他」分頁的每日紅點亮起', JSON.stringify({ before, whileSettings }));
    check(!whileSettings.dailyWord && after.dailyWord, '[E-07] 跨日時設定視窗開著，今日詞卡等它關掉才自動跳出', JSON.stringify({ whileSettings, after }));
    if (page.errors.length) check(false, '沒有錯誤', JSON.stringify(page.errors));
    await page.close();
  }

  // [E-07] 四種練習作答中都不跳出，結束後才跳出（假名、單元練習走完一回合到結算；時鐘、星期按「結束練習」）
  {
    const finishRound = (options, next) => `(() => { for (let i = 0; i < 20; i += 1) {
      const option = [...document.querySelectorAll('${options} button')].find((button) => !button.disabled);
      if (!option) break; option.click(); document.getElementById('${next}').click(); } })()`;
    const practices = [
      ['假名練習', '#/practice', 'startPractice', '#practiceContent', finishRound('#answerOptions', 'nextQuestion')],
      ['單元練習', '#/topics/minna-lesson-1/responses', 'startTopicPractice', '#topicPracticeContent', finishRound('#topicAnswerOptions', 'nextTopicQuestion')],
      ['時鐘練習', '#/topics/time', 'timePracticeStart', '#timePracticeQuestion', "document.getElementById('timePracticeQuit').click()"],
      ['星期練習', '#/topics/time/days', 'timeDaysPracticeStart', '#timeDaysPracticeQuestion', "document.getElementById('timeDaysPracticeQuit').click()"],
    ];
    await Promise.all(practices.map(async ([name, hash, start, content, finish]) => {
      const page = await browser.newPage({
        load: false, now: '2026-12-31T23:59:55+08:00',
        storage: { 'kana-settings-v1': { dailyWordAutoOpen: true }, 'kana-daily-word-dismissed-date-v1': '2026-12-31' },
      });
      await page.send('Emulation.setTimezoneOverride', { timezoneId: 'Asia/Taipei' });
      await page.goto(hash);
      await sleep(300);
      await page.click(`#${start}`);
      const read = () => page.evaluate((selector) => ({
        crossed: getLocalDateKey(new Date()) === '2027-01-01',
        answering: document.querySelector(selector).getClientRects().length > 0,
        dailyWord: document.getElementById('dailyWordDialog').open,
      }), content);
      await sleep(12000);
      const during = await read();
      await page.evaluate(finish);
      await sleep(6000);
      const after = await read();
      check(during.crossed && during.answering && !during.dailyWord && !after.answering && after.dailyWord,
        `[E-07] ${name}作答中跨日不跳出今日詞卡，結束後才跳出`, JSON.stringify({ during, after }));
      if (page.errors.length) check(false, '沒有錯誤', JSON.stringify(page.errors));
      await page.close();
    }));
  }

  // 5. [E-06] 電腦時間往回調一天又調回來：今日詞卡同一天不換詞、聊天不多派送對話
  // [D-05] 重置成就時保留開網站的日期
  {
    const page = await browser.newPage({
      load: false, now: '2026-12-02T10:00:00+08:00',
      storage: { 'kana-fishing-records-v1': { casts: 10, misses: 0, fish: {} } },
    });
    await page.send('Emulation.setTimezoneOverride', { timezoneId: 'Asia/Taipei' });
    await page.goto('#/practice');
    const snapshot = () => page.evaluate(() => {
      const word = getDailyWord(new Date()).key;
      ensureTodayChat();
      const chat = loadChatState();
      return { word, conversations: Object.keys(chat.conversations).length, lastPickDate: chat.lastPickDate };
    });
    const first = await snapshot();
    // 把今天的對話標成聊完，否則沒聊完的對話本來就會擋住新對話，測不出時間倒退的問題
    await page.evaluate(() => {
      const raw = JSON.parse(localStorage.getItem('kana-chat-state-v2'));
      Object.values(raw.conversations).forEach((conversation) => { conversation.done = true; });
      localStorage.setItem('kana-chat-state-v2', JSON.stringify(raw));
    });
    await page.setNow(Date.parse('2026-12-01T10:00:00+08:00'));
    const rolledBack = await snapshot();
    await page.setNow(Date.parse('2026-12-02T10:05:00+08:00'));
    const restored = await snapshot();
    check(rolledBack.word === first.word && restored.word === first.word, '[E-06] 時間往回調再調回來，今日詞卡同一天不換詞', JSON.stringify({ first, rolledBack, restored }));
    check(rolledBack.conversations === first.conversations && restored.conversations === first.conversations, '[E-06] 時間往回調時聊天不多派送對話', JSON.stringify({ first, rolledBack, restored }));

    const visitsBefore = await page.evaluate(() => loadAchievementCounters().visitDates || []);
    await page.evaluate(() => document.getElementById('confirmAchievementReset').click());
    const visitsAfter = await page.evaluate(() => loadAchievementCounters().visitDates || []);
    check(visitsBefore.length > 0 && JSON.stringify(visitsAfter) === JSON.stringify(visitsBefore), '[D-05] 重置成就時保留開網站的日期', JSON.stringify({ visitsBefore, visitsAfter }));
    if (page.errors.length) check(false, '沒有錯誤', JSON.stringify(page.errors));
    await page.close();
  }
} finally {
  await browser.close();
}
process.exitCode = failed ? 1 : 0;
