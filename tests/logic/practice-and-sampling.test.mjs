// 練習出題與隨機抽樣的回歸測試（規格：docs/features.md「練習」「出題與摘要」「時鐘」「星期與日子」「今日詞卡」「今日運勢」「釣魚」）。
// - 練習分頁 buildQuestionPool／buildChoices：各種假名類型、音類、題型、詞語範圍組合下，題目不含沒勾的音類、選項含正解、不重複、
//   數量 = min(4, 候選數)、純聽力／看音辨字不放同音（羅馬拼音相同）的選項；混合題型單字符與詞語各 5 題。
// - 主題加權出題 pickWeightedTopicQuestions：第一題被抽中的機率 = 權重 ÷ 權重和（權重 1/(次數+1)，最近答錯 ×2），誤差 < 4 個標準差。
// - 時鐘練習：選項 4 個且只有一個正解；星期與日子：選說法、星期推算只有一個正解。
// - 今日詞卡：同一天同一張、數字詞不連續兩天、長期比例；運勢：等級分數對照沒有缺口；釣魚：稀有度抽樣比例與出沒條件。
// - 「已知問題」區塊對應健檢報告 C 的發現；修好之前這幾項會失敗。
// 執行：node tests/logic/practice-and-sampling.test.mjs（約 1 分鐘）
import { runLogicTest } from './check.mjs';

await runLogicTest('練習出題與隨機抽樣', async ({ page, check }) => {
  const r = await page.evaluate(() => {
    const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z]/g, '');
    const setValue = (id, v) => { document.getElementById(id).value = v; };
    const features = ['includeVoiced', 'includeHalfVoiced', 'includeLongVowel', 'includeSokuon', 'includeYoon', 'includeSpecial'];
    const practice = [];
    for (const family of ['hiragana', 'katakana']) for (const allOn of [true, false]) for (const mode of ['listen', 'read', 'hear']) for (const type of ['char', 'word']) for (const src of ['all', 'topics']) {
      const radio = document.querySelector(`input[name="kanaFamily"][value="${family}"]`);
      radio.checked = true;
      radio.dispatchEvent(new Event('change', { bubbles: true }));
      features.forEach((id) => { document.getElementById(id).checked = allOn; });
      setValue('questionMode', mode); setValue('questionType', type); setValue('questionWordSource', src);
      const pool = buildQuestionPool();
      const enabled = getEnabledFeatures();
      const sound = new Map(pool.map((p) => [p.answer, norm(p.altAnswer)]));
      pool.forEach((q) => {
        if (!q.features.every((f) => enabled.has(f))) practice.push(['feature', family, q.answer]);
        const choices = buildChoices(q, pool);
        const correct = mode === 'read' ? q.altAnswer : q.answer;
        const candidates = new Set(pool.filter((p) => p.kind === q.kind).map((p) => (mode === 'read' ? p.altAnswer : p.answer)));
        if (!choices.includes(correct) || new Set(choices).size !== choices.length || choices.length < Math.min(4, candidates.size)) practice.push(['choices', q.answer, choices]);
        if (mode !== 'read' && choices.some((c) => c !== correct && sound.get(c) === norm(q.altAnswer))) practice.push(['homophone', q.answer, choices]);
      });
    }
    document.querySelector('input[name="kanaFamily"][value="hiragana"]').checked = true;
    setValue('questionMode', 'mixed'); setValue('questionType', 'mixed'); setValue('questionWordSource', 'all');
    let mixedOk = true;
    for (let i = 0; i < 50; i += 1) { startPractice(); if (state.questionList.filter((q) => q.kind === 'char').length !== 5 || state.questionList.length !== 10) mixedOk = false; }
    document.getElementById('practiceCard').classList.add('hidden');

    const qs = Array.from({ length: 12 }, (_, i) => ({ topic: 'T', topicLesson: 'L', japanese: `w${i}` }));
    const stats = new Map([['T::L::w1', { count: 1, lastCorrect: false }], ['T::L::w2', { count: 1, lastCorrect: true }], ['T::L::w3', { count: 3, lastCorrect: true }], ['T::L::w4', { count: 9, lastCorrect: true }]]);
    const weights = qs.map((q) => getTopicQuestionWeight(q, stats));
    const W = weights.reduce((a, b) => a + b, 0);
    const N = 40000;
    const first = Array(12).fill(0);
    for (let i = 0; i < N; i += 1) {
      const keyed = qs.map((q) => ({ q, key: Math.random() ** (1 / getTopicQuestionWeight(q, stats)) })).sort((a, b) => b.key - a.key);
      first[qs.indexOf(keyed[0].q)] += 1;
    }
    const zScores = first.map((c, i) => { const p = weights[i] / W; return (c / N - p) / Math.sqrt(p * (1 - p) / N); });
    const inclusion = Array(12).fill(0);
    for (let i = 0; i < 5000; i += 1) pickWeightedTopicQuestions(qs, 6, stats).forEach((q) => { inclusion[qs.indexOf(q)] += 1; });

    const clockBad = [];
    const colloquialWrong = [];
    const midnightNoPeriod = [];
    for (const hourMode of ['12', '24']) {
      timeToolState.hourMode = hourMode;
      for (let i = 0; i < 3000; i += 1) {
        const q = buildClockPracticeQuestion(['read', 'listen'][i % 2]);
        const correctCount = q.type === 'read' ? q.choices.filter((c) => q.accepted.has(c)).length : q.choices.filter((c) => isClockPracticeCorrect(q, c)).length;
        if (q.choices.length !== 4 || correctCount !== 1) clockBad.push([hourMode, q.type, q.hour, q.minute]);
        if (q.type === 'read' && q.choices.some((c) => !q.accepted.has(c) && /ななじ|はちふん|よんふん/.test(c))) colloquialWrong.push([hourMode, q.reading.kana, q.choices]);
        if (hourMode === '12' && !q.withPeriod && (q.hour === 0 || (q.type === 'read' && q.choices.some((c) => c.startsWith('れいじ'))))) midnightNoPeriod.push([q.type, q.hour, q.minute, q.choices]);
      }
    }
    // 已知問題 C-01：24 小時制撥時鐘差 12 小時也判對
    timeToolState.hourMode = '24';
    const q24 = { ...buildClockPracticeQuestion('set'), hour: 19, minute: 30, withPeriod: false };
    const set24Wrong = isClockPracticeCorrect(q24, { hour: 7, minute: 30 });
    const set24Right = isClockPracticeCorrect(q24, { hour: 19, minute: 30 });
    timeToolState.hourMode = '12';
    // 12 小時制：沒有午前／午後時只看幾點（規格），有午前／午後時要分上下午。
    const q12 = { ...buildClockPracticeQuestion('set'), hour: 19, minute: 30, withPeriod: false };
    q12.reading = { ...q12.reading, hourMode: '12' };
    const set12NoPeriod = isClockPracticeCorrect(q12, { hour: 7, minute: 30 });
    const set12PeriodWrong = isClockPracticeCorrect({ ...q12, withPeriod: true }, { hour: 7, minute: 30 });

    const daysBad = [];
    for (let i = 0; i < 2000; i += 1) {
      ['expression', 'relative', 'listen'].forEach((type) => { const q = buildTimeDaysQuestion(type); if (q.choices.filter((c) => c.correct).length !== 1 || q.choices.length !== 4) daysBad.push(type); });
    }
    const pastWithMasu = new Set();
    const tenseOrVerbBad = new Set();
    for (let i = 0; i < 2000; i += 1) {
      const q = buildTimeDaysQuestion('particle');
      if (/^(おととい|きのう|けさ|夕べ)（/.test(q.promptJapanese) && /ます。$/.test(q.promptJapanese)) pastWithMasu.add(q.promptJapanese);
      if (!/^(おととい|きのう|けさ|夕べ)（/.test(q.promptJapanese) && /ました。$/.test(q.promptJapanese)) tenseOrVerbBad.add(q.promptJapanese);
      if (/^(けさ|毎朝)（）寝/.test(q.promptJapanese.replace('　', '')) || /^(今晩|夕べ|毎晩)（）起き/.test(q.promptJapanese.replace('　', ''))) tenseOrVerbBad.add(q.promptJapanese);
    }

    const pool = getDailyWordPool();
    let st = { date: '', key: '', seen: [] };
    let numbers = 0; let consecutive = 0; let prev = null;
    const D = 20000;
    for (let i = 0; i < D; i += 1) {
      const { word, seen } = pickDailyWord(st, pool);
      st = { date: `d${i}`, key: word.key, seen };
      if (word.source === 'numbers') { numbers += 1; if (prev?.source === 'numbers') consecutive += 1; }
      prev = word;
    }
    localStorage.removeItem('kana-daily-word-v1');
    const sameDay = getDailyWord(new Date(2026, 10, 29, 8)).key === getDailyWord(new Date(2026, 10, 29, 23, 59)).key;
    // [F-07] 依課程進度挑選：沒練習時只有招呼語；練過第 2 課時只到第 2 課（含數字、招呼語、第 1 課）
    const followProgress = siteSettings.dailyWordFollowProgress;
    siteSettings.dailyWordFollowProgress = true;
    const history = localStorage.getItem('kana-practice-attempts-v1');
    const summary = localStorage.getItem('kana-practice-summary-v1');
    localStorage.removeItem('kana-practice-attempts-v1'); localStorage.removeItem('kana-practice-summary-v1');
    const progressEmpty = [...new Set(getDailyWordProgressPool(pool).map((item) => item.source))];
    const lesson2 = topicModules.find((topic) => topic.id === 'minna-lesson-2');
    savePracticeAttempt({ ...lesson2.lessons[0].items[0], kind: 'topic', family: 'topic', topic: 'minna-lesson-2', topicLesson: lesson2.lessons[0].id, direction: 'ja-to-zh' }, true, 'x');
    const progressLesson2 = [...new Set(getDailyWordProgressPool(pool).map((item) => item.source))].sort();
    siteSettings.dailyWordFollowProgress = false;
    const progressOff = getDailyWordProgressPool(pool).length === pool.length;
    siteSettings.dailyWordFollowProgress = followProgress;
    localStorage.removeItem('kana-practice-attempts-v1');
    if (history !== null) localStorage.setItem('kana-practice-attempts-v1', history);
    if (summary !== null) localStorage.setItem('kana-practice-summary-v1', summary);
   

    const tiers = [];
    for (let s = 3; s <= 15; s += 1) tiers.push(window.fortuneData.fortuneTiers.filter((t) => s >= t.min && s <= t.max).length);
    const levelOf = (s) => window.fortuneData.fortuneTiers.find((t) => s >= t.min && s <= t.max).name;

    const fishing = [];
    for (const [timeOfDay, lunarDay, weather] of [['day', 5, 'clear'], ['night', 1, 'rain']]) {
      Object.assign(fishingState, { timeOfDay, lunarDay, weather });
      const available = window.fishData.fish.filter(isFishAvailable);
      const rarities = window.fishData.rarities.filter((rarity) => available.some((f) => f.rarity === rarity.id));
      const total = rarities.reduce((s, rarity) => s + rarity.weight, 0);
      const counts = {};
      const M = 60000;
      let outside = 0;
      for (let i = 0; i < M; i += 1) { const f = pickFishingFish(); counts[f.rarity] = (counts[f.rarity] || 0) + 1; if (!available.includes(f)) outside += 1; }
      rarities.forEach((rarity) => {
        const p = rarity.weight / total;
        const z = ((counts[rarity.id] || 0) / M - p) / Math.sqrt(p * (1 - p) / M);
        if (Math.abs(z) > 4) fishing.push([timeOfDay, rarity.id, z.toFixed(1)]);
      });
      if (outside) fishing.push([timeOfDay, 'outside', outside]);
    }
    return {
      practice: practice.slice(0, 5), mixedOk, zScores, inclusion, weights, clockBad: clockBad.slice(0, 5), progressEmpty, progressLesson2, progressOff, familiarity39of49: getTopicFamiliarity({ total: 49, correct: 39 }), familiarity40of50: getTopicFamiliarity({ total: 50, correct: 40 }), colloquialWrong: colloquialWrong.slice(0, 3), midnightNoPeriod: midnightNoPeriod.slice(0, 3), set24Wrong, set24Right, set12NoPeriod, set12PeriodWrong,
      daysBad: daysBad.slice(0, 5), pastWithMasu: [...pastWithMasu].slice(0, 4), tenseOrVerbBad: [...tenseOrVerbBad].slice(0, 4),
      numberShare: numbers / D, consecutive, sameDay, poolSize: pool.length,
      tiers, levels: [3, 5, 6, 7, 8, 9, 10, 11, 12, 15].map(levelOf), fishing,
      moonBright: Array.from({ length: 30 }, (_, i) => i + 1).filter((day) => getFishingMoonLight(day) > 0.85)
    };
  });
  check('練習：題目不含沒勾的音類、選項含正解、不重複、數量足夠、不放同音選項', r.practice.length === 0, r.practice);
  check('練習：混合題型單字符、詞語各 5 題', r.mixedOk);
  check('加權出題：第一題抽中機率符合 權重 ÷ 權重和（|z| < 4）', r.zScores.every((z) => Math.abs(z) < 4), r.zScores.map((z) => z.toFixed(1)));
  const [unseen, wrong1, right1, right3, right9] = [r.inclusion[0], r.inclusion[1], r.inclusion[2], r.inclusion[3], r.inclusion[4]];
  check('加權出題：沒考過 ≈ 答錯 1 次 > 答對 1 次 > 答對 3 次 > 答對 9 次', Math.abs(unseen - wrong1) < 300 && wrong1 > right1 && right1 > right3 && right3 > right9, r.inclusion);
  check('時鐘練習：看時鐘選念法、聽語音選時間 4 個選項、只有一個正解', r.clockBad.length === 0, r.clockBad);
  check('星期與日子：選說法、星期推算、聽星期 4 個選項、只有一個正解', r.daysBad.length === 0, r.daysBad);
  check('今日詞卡：詞卡池 415 個（重複詞已合併）、同一天同一張、數字詞不連續兩天', r.poolSize === 415 && r.sameDay && r.consecutive === 0, r);
  check('今日詞卡：數字詞長期比例約 1/8（每 1/7 機率但不連續）', Math.abs(r.numberShare - 0.125) < 0.01, r.numberShare);
  check('運勢：3～15 分每個分數剛好對到一個等級', r.tiers.every((n) => n === 1), r.tiers);
  check('運勢：等級對照 大凶 3–5、凶 6–7、末吉 8、小吉 9、中吉 10、吉 11、大吉 12–15', JSON.stringify(r.levels) === JSON.stringify(['大凶', '大凶', '凶', '凶', '末吉', '小吉', '中吉', '吉', '大吉', '大吉']), r.levels);
  check('釣魚：稀有度抽樣比例符合權重（|z| < 4），不會抽到不符出沒條件的魚', r.fishing.length === 0, r.fishing);
  check('月相：十五日最亮，月光倒影的日子連續且包含 13～18 日', [13, 14, 15, 16, 17, 18].every((d) => r.moonBright.includes(d)), r.moonBright);
  console.log('  -- 已知問題（健檢 C 的發現；修好之前會失敗） --');
  check('[F-07] 今日詞卡依課程進度：沒練習只出招呼語、練到第 2 課只到第 2 課、關閉時用整個詞卡池', JSON.stringify(r.progressEmpty) === '["greetings"]' && JSON.stringify(r.progressLesson2) === JSON.stringify(['greetings', 'minna-lesson-1', 'minna-lesson-2', 'numbers']) && r.progressOff, [r.progressEmpty, r.progressLesson2, r.progressOff]);
  check('[C-08] 熟悉度顯示和門檻一致：39/49 顯示 79%「學習中」，40/50 顯示 80%「熟悉」', r.familiarity39of49.accuracy === 79 && r.familiarity39of49.level === 'ok' && r.familiarity40of50.level === 'good', [r.familiarity39of49.label, r.familiarity40of50.label]);
  check('[C-10] 時鐘題的錯誤選項不用口語也會用的念法（ななじ、〜はちふん、〜よんふん）', r.colloquialWrong.length === 0, r.colloquialWrong);
  check('[C-03] 12 小時制沒有午前／午後時不出 0 點題，選項也沒有「れいじ」', r.midnightNoPeriod.length === 0, r.midnightNoPeriod);
  check('[C-01] 24 小時制撥時鐘：題目 十九時半，撥到 7:30 應判錯', r.set24Wrong === false, r.set24Wrong);
  check('[logic-clock-set-24-right] 24 小時制撥時鐘：題目 十九時半，撥到 19:30 判對', r.set24Right === true, r.set24Right);
  check('[logic-clock-set-12-noperiod] 12 小時制沒有午前／午後：十九時半撥到 7:30 判對（念法分不出上下午）', r.set12NoPeriod === true, r.set12NoPeriod);
  check('[logic-clock-set-12-period] 12 小時制有午前／午後：午後七時半撥到 7:30 判錯', r.set12PeriodWrong === false, r.set12PeriodWrong);
  check('[C-04] 要不要加に：過去的日子（おととい、きのう、けさ、夕べ）不該配「〜ます」', r.pastWithMasu.length === 0, r.pastWithMasu);
  check('[logic-days-particle-sentence] 要不要加に：其他日子不配「〜ました」、早上不配「寝ます」、晚上不配「起きます」', r.tenseOrVerbBad.length === 0, r.tenseOrVerbBad);
  // 週曆條只顯示前後兩天，和今天是星期幾有關；用頁面的「假設今天」位移讓今天變成星期日再檢查
  const weekdays = await page.evaluate(() => {
    const shift = timeDaysState.shift;
    timeDaysState.shift = (7 - new Date().getDay()) % 7;
    renderTimeDayStrip();
    const labels = [...document.querySelectorAll('.time-day-date-weekday')].map((element) => element.textContent);
    timeDaysState.shift = shift;
    renderTimeDayStrip();
    return labels;
  });
  check('[A-11] 星期與日子週曆條：星期天縮寫成「週日」，不是「週天」', weekdays.includes('週日') && !weekdays.includes('週天'), weekdays);
  // 詞少的單元（第 1 課「回應」只有 2 個詞、第 4 課「助詞」3 個）也要有 4 個不重複的選項
  const smallLessons = [];
  for (const hash of ['#/topics/minna-lesson-1/responses', '#/topics/minna-lesson-4/particles']) {
    await page.evaluate((h) => { location.hash = h; }, hash);
    await new Promise((resolve) => setTimeout(resolve, 500));
    for (const direction of ['ja-to-zh', 'zh-to-ja']) {
      smallLessons.push(await page.evaluate((d) => {
        const select = document.getElementById('topicDirection');
        if (select) select.value = d;
        document.querySelectorAll('input[name="topicDirection"]').forEach((radio) => { radio.checked = radio.value === d; });
        document.getElementById('startTopicPractice').click();
        const texts = [...document.querySelectorAll('#topicAnswerOptions button')].map((button) => button.textContent);
        document.getElementById('endTopicPractice')?.click();
        return { lesson: topicPracticeState.lessonId, texts };
      }, direction));
    }
  }
  check('[C-09] 詞少的單元也有 4 個不重複的選項（從同主題其他單元或前面的課補）', smallLessons.every((item) => item.texts.length === 4 && new Set(item.texts).size === 4), smallLessons);
}, { hash: '#/practice' });
