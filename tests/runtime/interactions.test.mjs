// 執行時互動測試：實際操作各畫面的主要互動（五十音表點字與筆順、練習四種題型答完、每個主題單元練習、
// 主題考卷交卷、大考暫存與交卷、文法一覽與單字索引篩選、時鐘拖曳與練習、星期練習、統計小分頁、運勢抽籤、
// 釣魚拋竿收竿、圖鑑、設定每個控制項、今日詞卡、大喇叭插播、聊天、快速前往），收集例外與 console.error。
// 另外對每個畫面的可見按鈕逐一點擊（略過 confirm/reset/clear 開頭的 id）。
// 執行：node tests/runtime/interactions.test.mjs [dark|light] [wide|narrow]（預設 dark wide，約 3 分鐘）
import { launchBrowser, sleep } from '../lib/browser.mjs';

const scheme = process.argv[2] || 'dark';
const vpArg = process.argv[3] || 'wide';
const viewport = vpArg === 'wide' ? { width: 1440, height: 900 } : { width: 390, height: 844, mobile: true, deviceScaleFactor: 2 };
const browser = await launchBrowser();
const log = [];
let page;
async function step(name, fn) {
  const before = page.errors.length;
  try { await fn(); } catch (e) { log.push({ name, harness: String(e.message).slice(0, 300) }); }
  const errs = page.errors.slice(before);
  if (errs.length) log.push({ name, errors: errs });
}
// 點畫面中所有可見按鈕（略過重置確認之類），點完關掉對話框
async function monkey(name, rootSel) {
  await step(`monkey ${name}`, async () => {
    const n = await page.evaluate((sel) => {
      const root = document.querySelector(sel) || document.body;
      const list = [...root.querySelectorAll('button, [role="button"], summary, input[type=checkbox], input[type=radio], select')]
        .filter((b) => b.offsetParent !== null && !b.disabled);
      window.__monkeyList = list;
      return list.length;
    }, rootSel);
    for (let i = 0; i < n; i++) {
      await page.evaluate((i) => {
        const b = window.__monkeyList[i];
        if (!b || !b.isConnected || b.offsetParent === null || b.disabled) return;
        if (/^confirm|reset|clear/i.test(b.id)) return;
        if (b.tagName === 'SELECT') { if (b.options.length > 1) { b.selectedIndex = b.options.length - 1; b.dispatchEvent(new Event('change', { bubbles: true })); } return; }
        b.click();
      }, i);
      await sleep(40);
      await page.evaluate(() => { document.querySelectorAll('dialog[open]').forEach((d) => { if (!/topicExam|majorExam/.test(d.id)) d.close(); }); });
    }
  });
}
async function go(hash) { await page.evaluate((h) => { document.querySelectorAll('dialog[open]').forEach((d) => d.close()); location.hash = h; }, hash); await sleep(200); }

try {
  page = await browser.newPage({ viewport, colorScheme: scheme, storage: scheme === 'light' ? { 'kana-practice-theme': 'light', 'kana-settings-v1': { dailyWordAutoOpen: false } } : undefined });

  // 五十音表：點字 → 筆順視窗
  await go('#/chart');
  await step('chart click kana + stroke', async () => {
    const count = await page.evaluate(() => document.querySelectorAll('.kana-card button').length);
    for (const idx of [0, 5, 20, 46, 60, 100, count - 1]) {
      await page.evaluate((i) => document.querySelectorAll('.kana-card button')[i]?.click(), idx);
      await sleep(150);
      await page.evaluate(() => { document.getElementById('replayKanaStroke')?.click(); document.getElementById('playKanaStroke')?.click(); });
      await sleep(100);
      await page.press('Escape');
      await sleep(50);
    }
  });
  await monkey('chart', '#chart');

  // 練習：各種模式開始並答完
  await go('#/practice');
  for (const mode of ['kana', 'romaji', 'listening', 'word']) {
    await step(`practice ${mode}`, async () => {
      await page.evaluate(() => { ['includeVoiced', 'includeHalfVoiced', 'includeYoon', 'includeSpecial', 'includeLongVowel', 'includeSokuon'].forEach((id) => { const c = document.getElementById(id); if (c && !c.checked) c.click(); }); });
      await page.evaluate((m) => {
        for (const sel of ['questionMode', 'questionType', 'questionWordSource']) {
          const s = document.getElementById(sel); if (!s) continue;
          if (s.tagName === 'SELECT') { const idx = [...s.options].findIndex((o) => o.value.includes(m)); if (idx >= 0) { s.selectedIndex = idx; s.dispatchEvent(new Event('change', { bubbles: true })); } }
        }
      }, mode);
      await page.click('#startPractice');
      for (let q = 0; q < 40; q++) {
        const done = await page.evaluate(() => {
          if (!document.getElementById('sessionSummary').hidden && document.getElementById('sessionSummary').offsetParent) return true;
          const b = [...document.querySelectorAll('#answerOptions button')].find((x) => !x.disabled); b?.click();
          document.getElementById('playPrompt')?.click();
          const n = document.getElementById('nextQuestion'); if (n && !n.hidden && n.offsetParent) n.click();
          return false;
        });
        if (done) break;
        await sleep(40);
      }
      await page.evaluate(() => document.getElementById('restartPractice')?.click());
    });
  }
  await monkey('practice', '#practice');

  // 主題：每個主題的每個單元，開單元練習答完；全課總練習；考卷交卷
  const topics = await page.evaluate(() => topicModules.map((t) => ({ id: t.id, lessons: t.lessons.map((l) => l.id) })));
  for (const t of topics) {
    for (const l of t.lessons) {
      await go(`#/topics/${t.id}/${l}`);
      await step(`topic ${t.id}/${l} practice`, async () => {
        await page.evaluate(() => { document.getElementById('nextTopicSentence')?.click(); document.getElementById('topicSentenceReveal')?.click(); });
        await page.evaluate(() => { ['showFurigana', 'showTopicExamples', 'showPitchAccent'].forEach((id) => document.getElementById(id)?.click()); });
        await page.evaluate(() => { document.querySelectorAll('#numberLessonItems button, #numberPatternList button').forEach((b, i) => { if (i < 6) b.click(); }); });
        const dirs = await page.evaluate(() => document.querySelectorAll('#topicDirectionGroup input, #topicDirectionGroup button').length);
        for (let d = 0; d < Math.max(1, dirs); d++) {
          await page.evaluate((d) => { const el = document.querySelectorAll('#topicDirectionGroup input, #topicDirectionGroup button')[d]; el?.click(); }, d);
          await page.click('#startTopicPractice');
          for (let q = 0; q < 40; q++) {
            const done = await page.evaluate(() => {
              const sum = document.getElementById('topicSessionSummary'); if (sum && !sum.hidden && sum.offsetParent) return true;
              const b = [...document.querySelectorAll('#topicAnswerOptions button')].find((x) => !x.disabled); b?.click();
              const inp = document.querySelector('#topicAnswerOptions input'); if (inp) { inp.value = 'a'; inp.dispatchEvent(new Event('input', { bubbles: true })); inp.form?.requestSubmit?.(); }
              const n = document.getElementById('nextTopicQuestion'); if (n && !n.hidden && n.offsetParent) n.click();
              return false;
            });
            if (done) break;
            await sleep(30);
          }
        }
      });
    }
    await step(`topic ${t.id} whole + exam`, async () => {
      await go(`#/topics/${t.id}/${t.lessons[0]}`);
      await page.evaluate(() => document.getElementById('startTopicWholePractice')?.click());
      await sleep(80);
      await page.evaluate(() => document.getElementById('startTopicExam')?.click());
      await sleep(200);
      const open = await page.evaluate(() => document.getElementById('topicExamDialog').open);
      if (!open) return;
      await page.evaluate(() => {
        document.querySelectorAll('#topicExamBody input[type=text], #topicExamBody input:not([type])').forEach((i, n) => { i.value = n % 2 ? 'a' : 'わたし'; i.dispatchEvent(new Event('input', { bubbles: true })); });
        document.querySelectorAll('#topicExamBody input[type=radio]').forEach((r) => r.click());
        document.querySelectorAll('#topicExamBody button').forEach((b, i) => { if (i < 30 && !/submit/.test(b.id)) b.click(); });
      });
      await page.click('#submitTopicExam');
      await sleep(200);
      await page.evaluate(() => document.querySelectorAll('#topicExamBody button').forEach((b, i) => { if (i < 10) b.click(); }));
      await page.evaluate(() => document.getElementById('retakeTopicExam')?.click());
      await sleep(100);
      await page.evaluate(() => { document.getElementById('closeTopicExam')?.click(); });
      await sleep(80);
      await page.evaluate(() => { document.getElementById('confirmTopicExamQuit')?.offsetParent && document.getElementById('confirmTopicExamQuit').click(); document.querySelectorAll('dialog[open]').forEach((d) => d.close()); });
    });
  }

  // 大考
  await go('#/topics');
  await step('major exam', async () => {
    const n = await page.evaluate(() => document.querySelectorAll('.major-exam-start').length);
    for (let i = 0; i < n; i++) {
      await page.evaluate((i) => document.querySelectorAll('.major-exam-start')[i].click(), i);
      await sleep(250);
      await page.evaluate(() => {
        document.querySelectorAll('#majorExamBody input[type=text], #majorExamBody input:not([type]), #majorExamBody textarea').forEach((inp, k) => { inp.value = k % 2 ? 'ka' : 'か'; inp.dispatchEvent(new Event('input', { bubbles: true })); });
        document.querySelectorAll('#majorExamBody input[type=radio]').forEach((r) => r.click());
      });
      await page.click('#closeMajorExam'); await sleep(150);
      await page.evaluate(() => document.querySelectorAll('dialog[open]').forEach((d) => d.close()));
      await page.evaluate((i) => document.querySelectorAll('.major-exam-start')[i].click(), i); // 接著寫
      await sleep(250);
      await page.click('#submitMajorExam'); await sleep(150);
      await page.evaluate(() => document.getElementById('confirmMajorExamSubmit')?.click()); await sleep(250);
      await page.evaluate(() => document.querySelectorAll('#majorExamBody button').forEach((b, k) => { if (k < 10) b.click(); }));
      await page.evaluate(() => document.getElementById('retakeMajorExam')?.click()); await sleep(150);
      await page.evaluate(() => document.querySelectorAll('dialog[open]').forEach((d) => d.close()));
    }
  });
  await monkey('topics landing', '#topicsLanding');

  // 文法一覽、單字索引篩選
  await go('#/topics/grammar');
  await step('grammar filters', async () => {
    for (const q of ['です', 'desu', 'は', 'zzz', '<img src=x>', '']) {
      await page.evaluate((q) => { const s = document.getElementById('grammarSearch'); s.value = q; s.dispatchEvent(new Event('input', { bubbles: true })); }, q); await sleep(60);
    }
    await page.evaluate(() => { for (const id of ['grammarTopicFilter', 'grammarTypeFilter']) { const el = document.getElementById(id); el.querySelectorAll('button, input').forEach((b) => b.click()); if (el.tagName === 'SELECT') for (let i = 0; i < el.options.length; i++) { el.selectedIndex = i; el.dispatchEvent(new Event('change', { bubbles: true })); } } });
    await page.click('#grammarShowExamples'); await page.click('#grammarPinToggle');
  });
  await monkey('grammar', '#grammarListPage');
  await go('#/topics/vocab');
  await step('vocab filters', async () => {
    for (const q of ['watashi', 'ワタシ', 'sensei', 'shi', 'tsu', 'ん', '先生', 'zzz', '']) {
      await page.evaluate((q) => { const s = document.getElementById('vocabSearch'); s.value = q; s.dispatchEvent(new Event('input', { bubbles: true })); }, q); await sleep(60);
    }
    await page.evaluate(() => { document.querySelectorAll('#vocabJumpBar button, #vocabJumpBar a').forEach((b) => b.click()); const el = document.getElementById('vocabTopicFilter'); el.querySelectorAll('button, input').forEach((b) => b.click()); if (el.tagName === 'SELECT') for (let i = 0; i < el.options.length; i++) { el.selectedIndex = i; el.dispatchEvent(new Event('change', { bubbles: true })); } });
  });
  await monkey('vocab', '#vocabIndexPage');

  // 時鐘：拖曳與練習
  await go('#/topics/time');
  await step('clock drag', async () => {
    const box = await page.evaluate(() => { const r = document.getElementById('timeClockFace').getBoundingClientRect(); document.getElementById('timeClockFace').scrollIntoView({ block: 'center' }); const r2 = document.getElementById('timeClockFace').getBoundingClientRect(); return { x: r2.x, y: r2.y, w: r2.width, h: r2.height }; });
    const cx = box.x + box.w / 2, cy = box.y + box.h / 2, rad = box.w * 0.35;
    // 拖分針：從 12 點附近繞一圈多
    await page.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: cx, y: cy - rad, button: 'left', clickCount: 1 });
    for (let a = 0; a <= 720; a += 15) {
      const t = (a - 90) * Math.PI / 180;
      await page.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: cx + rad * Math.cos(t), y: cy + rad * Math.sin(t), button: 'left', buttons: 1 });
    }
    await page.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: cx, y: cy - rad, button: 'left', clickCount: 1 });
    // 時針
    await page.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: cx + rad * 0.4, y: cy, button: 'left', clickCount: 1 });
    for (let a = 0; a <= 360; a += 20) { const t = a * Math.PI / 180; await page.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: cx + rad * 0.5 * Math.cos(t), y: cy + rad * 0.5 * Math.sin(t), button: 'left', buttons: 1 }); }
    await page.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: cx, y: cy, button: 'left', clickCount: 1 });
    for (const id of ['timeHourDown', 'timeHourUp', 'timeMinuteDown', 'timeMinuteUp', 'timePeriodToggle', 'timeNowButton', 'timeStepToggle', 'timeHourModeToggle', 'timeReadingPlay', 'timeSentencePlay']) await page.click('#' + id).catch(() => {});
    await page.evaluate(() => { const s = document.getElementById('timeDaySlider'); if (s) { s.value = s.max || 100; s.dispatchEvent(new Event('input', { bubbles: true })); } });
  });
  await step('clock keyboard', async () => {
    await page.evaluate(() => document.querySelector('#timeClockFace [tabindex], #timeClockFace')?.focus());
    for (const k of ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'PageUp', 'Home', 'End']) await page.press(k);
  });
  async function runPractice(prefix) {
    await page.click(`#${prefix}Start`);
    for (let q = 0; q < 40; q++) {
      const done = await page.evaluate((p) => {
        const sum = document.getElementById(p + 'Summary'); if (sum && !sum.hidden && sum.offsetParent) return true;
        const b = [...document.querySelectorAll(`#${p}Choices button`)].find((x) => !x.disabled); b?.click();
        document.getElementById(p + 'Confirm')?.offsetParent && document.getElementById(p + 'Confirm').click();
        document.getElementById(p + 'Replay')?.offsetParent && document.getElementById(p + 'Replay').click();
        const n = document.getElementById(p + 'Next'); if (n && !n.hidden && n.offsetParent) n.click();
        return false;
      }, prefix);
      if (done) break;
      await sleep(30);
    }
    await page.evaluate((p) => document.getElementById(p + 'Restart')?.click(), prefix);
    await page.evaluate((p) => document.getElementById(p + 'Quit')?.click(), prefix);
  }
  await step('clock practice', () => runPractice('timePractice'));
  await monkey('time clock', '#timeToolPage');
  await go('#/topics/time/days');
  await step('days practice', async () => { await page.evaluate(() => { document.querySelectorAll('#timeDayStrip button, #timeWeekdayList button, #timeCellTable button').forEach((b) => b.click()); document.getElementById('timeDaysRandomShift')?.click(); document.getElementById('timeDaysResetShift')?.click(); }); await runPractice('timeDaysPractice'); });
  await monkey('time days', '#timeToolPage');
  await go('#/topics/time/calendar');
  await step('calendar practice', async () => { await page.evaluate(() => { document.querySelectorAll('#timeCalendarGrid button, #timeMonthList button').forEach((b) => b.click()); document.getElementById('timeCalendarShowReadings')?.click(); document.getElementById('timeCalendarNext')?.click(); document.getElementById('timeCalendarPrev')?.click(); document.getElementById('timeCalendarToday')?.click(); document.getElementById('timeBirthdaySave')?.click(); document.getElementById('timeBirthdayClear')?.click(); }); await runPractice('timeCalendarPractice'); });
  await monkey('time calendar', '#timeToolPage');

  // 統計小分頁
  for (const r of ['#/stats/practice', '#/stats/exam', '#/stats/usage']) { await go(r); await monkey(r, '#stats'); }

  // 運勢
  await go('#/other/fortune');
  await step('fortune draw', async () => { await page.click('#drawFortune'); await sleep(3500); await page.click('#openFortuneCollection'); await sleep(200); await page.press('Escape'); });
  await monkey('fortune', '#otherFortunePanel');

  // 釣魚
  await go('#/other/fishing');
  await step('fishing cast loop', async () => {
    for (let c = 0; c < 4; c++) {
      await page.click('#fishingAction');
      // 等咬鉤
      for (let t = 0; t < 300; t++) {
        const phase = await page.evaluate(() => fishingState.phase);
        if (phase === 'bite') { await page.click('#fishingAction'); break; }
        if (phase === 'idle' || phase === 'missed') break;
        await sleep(100);
      }
      await sleep(800);
      await page.evaluate(() => document.querySelectorAll('dialog[open]').forEach((d) => d.close()));
    }
    await page.click('#openFishDex'); await sleep(200);
    await page.evaluate(() => document.querySelector('#fishDexSections button')?.click()); await sleep(150);
    await page.evaluate(() => document.querySelectorAll('dialog[open]').forEach((d) => d.close()));
    await page.click('#openBottleDex'); await sleep(150); await page.evaluate(() => document.querySelectorAll('dialog[open]').forEach((d) => d.close()));
    await page.click('#openFishWeather'); await sleep(150); await page.evaluate(() => document.querySelectorAll('dialog[open]').forEach((d) => d.close()));
    // 強制漂流瓶與青蛙
    await page.evaluate(() => { const b = document.getElementById('driftBottleButton'); if (b) { b.hidden = false; b.click(); } const p = document.getElementById('pondCritterButton'); if (p) { p.hidden = false; p.click(); } });
    await sleep(800);
    await page.evaluate(() => document.querySelectorAll('dialog[open]').forEach((d) => d.close()));
  });
  await monkey('fishing', '#otherFishingPanel');

  await go('#/other/achievements');
  await monkey('achievements', '#otherAchievementsPanel');

  // 設定對話框每個控制項
  await step('settings', async () => {
    await page.click('#settingsToggle'); await sleep(150);
    await page.evaluate(() => {
      const d = document.getElementById('settingsDialog');
      d.querySelectorAll('select').forEach((s) => { for (let i = 0; i < s.options.length; i++) { s.selectedIndex = i; s.dispatchEvent(new Event('change', { bubbles: true })); } });
      d.querySelectorAll('input[type=range]').forEach((r) => { for (const v of [r.min, r.max, (Number(r.min) + Number(r.max)) / 2]) { r.value = v; r.dispatchEvent(new Event('input', { bubbles: true })); r.dispatchEvent(new Event('change', { bubbles: true })); } });
      d.querySelectorAll('input[type=checkbox]').forEach((c) => { if (c.id !== 'settings-fishingWeather') { c.click(); c.click(); } });
      document.getElementById('playSettingsTest')?.click();
    });
    await sleep(200);
    // 天氣開關（擋網路，geolocation 會失敗）
    await page.evaluate(() => document.getElementById('settings-fishingWeather').click()); await sleep(500);
    await page.evaluate(() => document.getElementById('settingsRelocate')?.click()); await sleep(300);
    await page.evaluate(() => document.getElementById('settings-fishingWeather').click()); await sleep(200);
    await page.press('Escape');
  });

  // 今日詞卡
  await step('daily word', async () => { await page.click('#dailyWordToggle'); await sleep(200); await page.click('#playDailyWord'); await page.click('#playDailyExample'); await page.click('#closeDailyWord'); });

  // 大喇叭插播
  await step('announcement compose', async () => {
    await page.click('#announcementCompose'); await sleep(150);
    await page.evaluate(() => { const i = document.getElementById('announcementInput'); i.value = '<b>測試</b>'.repeat(30); i.dispatchEvent(new Event('input', { bubbles: true })); });
    await page.click('#saveAnnouncement'); await sleep(300);
    await page.evaluate(() => document.querySelectorAll('dialog[open]').forEach((d) => d.close()));
    await page.evaluate(() => document.getElementById('announcementText')?.click());
  });

  // 聊天
  await step('chat', async () => {
    await page.click('#chatToggle'); await sleep(400);
    for (let k = 0; k < 60; k++) {
      await page.evaluate(() => { const c = document.querySelector('#chatChoices button:not([disabled])'); c?.click(); });
      await sleep(120);
    }
    await page.click('#chatAppearanceToggle'); await sleep(100);
    await page.evaluate(() => { document.querySelectorAll('#chatAppearance button, #chatAppearance input').forEach((b) => { if (b.id !== 'chatReset') b.click(); }); });
    await page.click('#chatProfileToggle'); await sleep(100);
    await page.evaluate(() => document.querySelectorAll('#chatContacts button').forEach((b) => b.click()));
    await page.click('#chatClose');
  });

  // 快速前往
  await step('site nav', async () => {
    await page.click('#siteNavRailToggle'); await page.click('#siteNavRailToggle');
    await page.evaluate(() => { const links = [...document.querySelectorAll('#siteNavRailList a, #siteNavRailList button')]; links.forEach((a) => a.click()); });
    await page.setViewport({ width: 900, height: 800 }); await sleep(200);
    await page.evaluate(() => document.getElementById('siteNavOpen')?.click()); await sleep(200);
    await page.evaluate(() => { [...document.querySelectorAll('#siteNavDrawerList a, #siteNavDrawerList button')].slice(0, 3).forEach((a) => a.click()); });
    await page.press('Escape');
    await page.click('#navToggle'); await page.click('#navToggle');
    await page.click('#themeToggle'); await page.click('#themeToggle');
  });
  await sleep(1500);
  for (const entry of log) console.log("✗", JSON.stringify(entry).slice(0, 600));
  console.log(`${scheme} ${vpArg}：錯誤 ${page.errors.length} 筆，步驟問題 ${log.length} 筆`);
  if (log.length || page.errors.length) process.exitCode = 1;
} finally {
  await browser.close();
}
