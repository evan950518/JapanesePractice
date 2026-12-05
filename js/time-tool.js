// 時間頁：分成「時鐘」、「星期與日子」（js/time-days.js）與「月曆」（js/time-calendar.js）三個分頁。
// 時鐘：拖指針或拉時間軸，顯示該時刻的漢字、假名、羅馬拼音與中文，並標出音變；附時鐘練習。
// 入口是主題目錄文法一覽旁的卡片，網址 #/topics/time（時鐘）、#/topics/time/days、#/topics/time/calendar；第 4、5 課相關單元有捷徑（子單元資料的 timeTool）。
// 念法由 getClockReading 產生（之後隨機例句、考卷也可以共用）。
// 練習紀錄記在第 4 課「時刻」子單元（topic: minna-lesson-4、topicLesson: clock-time），熟悉度一起算。
// 排在 js/grammar-list.js 之後、js/router.js 之前載入；頂層不呼叫其他檔案的函式（setupTimeTool 在 init 呼叫）。

const timeToolSettingsKey = 'kana-time-tool-v1';
const timeToolPracticeTopic = { topicId: 'minna-lesson-4', lessonId: 'clock-time' };
const timeToolPracticeLength = 10;

const timeToolTabs = {
  clock: {
    description: '拖動指針或時間軸，看看那個時刻怎麼念；音變的部分會標上顏色。',
    topicId: 'minna-lesson-4',
    lessonId: 'clock-time',
    lessonLabel: '第 4 課 · 時刻'
  },
  days: {
    description: '星期幾、前天到後天，以及「けさ、今晩、夕べ、毎朝」這些要另外記的說法。',
    topicId: 'minna-lesson-4',
    lessonId: 'days',
    lessonLabel: '第 4 課 · 前天到後天'
  },
  calendar: {
    description: '幾月幾號怎麼念：月曆上念法特別的日子會標紅，點一天看念法與例句；也可以設定自己的生日。',
    topicId: 'minna-lesson-5',
    lessonId: 'dates',
    lessonLabel: '第 5 課 · 日期'
  }
};

const timeToolState = {
  tab: 'clock',
  hour: 9, // 0～23
  minute: 0,
  step: 5, // 拖曳與 −/+ 的分鐘間隔：1 或 5
  hourMode: '12', // '12'：午前／午後；'24'：24 小時制
  dragging: null, // 'hour'／'minute'
  practice: null
};

// ---------- 念法產生器 ----------

const clockDigits = [
  null,
  ['一', 'いち', 'ichi'], ['二', 'に', 'ni'], ['三', 'さん', 'san'], ['四', 'よん', 'yon'], ['五', 'ご', 'go'],
  ['六', 'ろく', 'roku'], ['七', 'なな', 'nana'], ['八', 'はち', 'hachi'], ['九', 'きゅう', 'kyuu']
];

// 時：4、7、9 有特別念法（よじ、しちじ、くじ），十幾點、二十幾點也一樣。
const clockHourOnes = {
  4: { kana: 'よ', romaji: 'yo', naiveKana: 'よん', naiveRomaji: 'yon', note: '4 點念「よじ」，不念「よんじ」。' },
  7: { kana: 'しち', romaji: 'shichi', naiveKana: 'なな', naiveRomaji: 'nana', note: '7 點課本念「しちじ」；口語也有人說「ななじ」（不會當成錯誤選項）。' },
  9: { kana: 'く', romaji: 'ku', naiveKana: 'きゅう', naiveRomaji: 'kyuu', note: '9 點念「くじ」，不念「きゅうじ」。' }
};

// 分：個位數接「分」時的念法。changed 是音變的部分（畫面上標色）。
const clockMinuteOnes = {
  1: { base: 'い', changed: 'っぷん', romaji: 'ippun', naive: ['いちふん', 'ichifun'], note: 'いち＋ふん → いっぷん（いち 變成促音 いっ，ふん 變成 ぷん）。' },
  2: { base: 'にふん', changed: '', romaji: 'nifun', naive: ['にぷん', 'nipun'] },
  3: { base: 'さん', changed: 'ぷん', romaji: 'sanpun', naive: ['さんふん', 'sanfun'], note: 'さん＋ふん → さんぷん（ん 後面的 ふん 變成 ぷん）。' },
  4: { base: 'よん', changed: 'ぷん', romaji: 'yonpun', naive: ['よんふん', 'yonfun'], note: 'よん＋ふん → よんぷん（4 分念 よん，ふん 變成 ぷん）；也有人念「よんふん」。' },
  5: { base: 'ごふん', changed: '', romaji: 'gofun', naive: ['ごぷん', 'gopun'] },
  6: { base: 'ろ', changed: 'っぷん', romaji: 'roppun', naive: ['ろくふん', 'rokufun'], note: 'ろく＋ふん → ろっぷん（ろく 變成 ろっ，ふん 變成 ぷん）。' },
  7: { base: 'ななふん', changed: '', romaji: 'nanafun', naive: ['ななぷん', 'nanapun'] },
  8: { base: 'は', changed: 'っぷん', romaji: 'happun', naive: ['はちふん', 'hachifun'], note: 'はち＋ふん → はっぷん（はち 變成 はっ，ふん 變成 ぷん）；口語也常念「はちふん」。' },
  9: { base: 'きゅうふん', changed: '', romaji: 'kyuufun', naive: ['きゅうぷん', 'kyuupun'] }
};
const clockPlainMinuteNote = '2、5、7、9 後面的「分」念「ふん」，不變音。';
const clockTensMinuteNote = 'じゅう＋ふん → じゅっぷん（じゅう 變成 じゅっ，ふん 變成 ぷん）；也可以念「じっぷん」。';

function getClockTensKanji(tens) {
  if (!tens) return '';
  return `${tens === 1 ? '' : clockDigits[tens][0]}十`;
}

// 時的念法（0～23）。回傳 { kanji, pieces: [{ text, changed }], romaji, naive, note }。
function getClockHourPart(hour) {
  if (hour === 0) {
    return { kanji: '零時', pieces: [{ text: 'れい' }, { text: 'じ' }], romaji: 'reiji', naive: null, note: '0 點念「れいじ」。' };
  }
  const tens = Math.floor(hour / 10);
  const ones = hour % 10;
  const tensKana = tens ? `${tens === 1 ? '' : clockDigits[tens][1]}じゅう` : '';
  const tensRomaji = tens ? `${tens === 1 ? '' : clockDigits[tens][2]}juu` : '';
  const kanji = `${getClockTensKanji(tens)}${ones ? clockDigits[ones][0] : ''}時`;
  const special = clockHourOnes[ones];
  if (special) {
    return {
      kanji,
      pieces: [...(tensKana ? [{ text: tensKana }] : []), { text: special.kana, changed: true }, { text: 'じ' }],
      romaji: `${tensRomaji}${special.romaji}ji`,
      naive: { kana: `${tensKana}${special.naiveKana}じ`, romaji: `${tensRomaji}${special.naiveRomaji}ji` },
      note: special.note
    };
  }
  const onesKana = ones ? clockDigits[ones][1] : '';
  const onesRomaji = ones ? clockDigits[ones][2] : '';
  return { kanji, pieces: [{ text: `${tensKana}${onesKana}じ` }], romaji: `${tensRomaji}${onesRomaji}ji`, naive: null, note: '' };
}

// 分的念法（1～59）。alternate 是另一種也對的念法（〜じっぷん）。
function getClockMinutePart(minute) {
  const tens = Math.floor(minute / 10);
  const ones = minute % 10;
  const tensKanaBase = tens ? `${tens === 1 ? '' : clockDigits[tens][1]}じゅ` : '';
  const tensRomajiBase = tens ? `${tens === 1 ? '' : clockDigits[tens][2]}ju` : '';
  const kanji = `${getClockTensKanji(tens)}${ones ? clockDigits[ones][0] : ''}分`;

  if (!ones) {
    const prefix = tens === 1 ? '' : clockDigits[tens][1];
    const prefixRomaji = tens === 1 ? '' : clockDigits[tens][2];
    return {
      kanji,
      pieces: [{ text: `${prefix}じゅ` }, { text: 'っぷん', changed: true }],
      romaji: `${prefixRomaji}juppun`,
      alternate: { kana: `${prefix}じっぷん`, romaji: `${prefixRomaji}jippun` },
      naive: { kana: `${prefix}じゅうふん`, romaji: `${prefixRomaji}juufun` },
      note: clockTensMinuteNote
    };
  }
  const tensKana = tens ? `${tensKanaBase}う` : '';
  const tensRomaji = tens ? `${tensRomajiBase}u` : '';
  const rule = clockMinuteOnes[ones];
  return {
    kanji,
    pieces: [{ text: `${tensKana}${rule.base}` }, ...(rule.changed ? [{ text: rule.changed, changed: true }] : [])],
    romaji: `${tensRomaji}${rule.romaji}`,
    alternate: null,
    naive: { kana: `${tensKana}${rule.naive[0]}`, romaji: `${tensRomaji}${rule.naive[1]}` },
    note: rule.note || clockPlainMinuteNote
  };
}

function getClockPeriod(hour) {
  return hour < 12
    ? { kanji: '午前', kana: 'ごぜん', romaji: 'gozen', zh: '上午' }
    : { kanji: '午後', kana: 'ごご', romaji: 'gogo', zh: '下午' };
}

// 12 小時制時鐘上的時（0 點 → 零時、12 點 → 十二時、13 點 → 一時）。
function getClockDisplayHour(hour, hourMode) {
  if (hourMode === '24') return hour;
  if (hour === 0 || hour === 12) return hour;
  return hour % 12;
}

function joinClockSegments(segments) {
  return {
    kanji: segments.map((segment) => segment.kanji).join(''),
    kana: segments.map((segment) => segment.kana).join(''),
    romaji: segments.map((segment) => segment.romaji).join(' ')
  };
}

// 組出一個時刻的念法。
// options.hourMode：'12'（加 午前／午後）或 '24'；options.withPeriod：12 小時制時要不要加 午前／午後；
// options.han：30 分要不要說「半」。
function getClockReading(hour, minute, { hourMode = '12', withPeriod = true, han = true, noAlternates = false } = {}) {
  const segments = [];
  const notes = [];
  const period = getClockPeriod(hour);
  const usePeriod = hourMode === '12' && withPeriod;
  if (usePeriod) segments.push({ ...period, pieces: [{ text: period.kana }] });

  const displayHour = getClockDisplayHour(hour, hourMode);
  const hourPart = getClockHourPart(displayHour);
  segments.push({ kanji: hourPart.kanji, kana: hourPart.pieces.map((piece) => piece.text).join(''), romaji: hourPart.romaji, pieces: hourPart.pieces });
  if (hourPart.note) notes.push(hourPart.note);

  let minutePart = null;
  if (minute === 30 && han) {
    segments.push({ kanji: '半', kana: 'はん', romaji: 'han', pieces: [{ text: 'はん' }] });
    notes.push('30 分可以說「半（はん）」，也可以說「さんじゅっぷん」。');
  } else if (minute > 0) {
    minutePart = getClockMinutePart(minute);
    segments.push({ kanji: minutePart.kanji, kana: minutePart.pieces.map((piece) => piece.text).join(''), romaji: minutePart.romaji, pieces: minutePart.pieces });
    notes.push(minutePart.note);
  }
  if (hourMode === '12' && hour === 0) notes.push('半夜 12 點寫「午前零時」，口語也常說「十二時」。');
  if (hourMode === '12' && hour === 12) notes.push('中午 12 點一般說「十二時」；時刻表等正式寫法也有「午後零時」。');

  const joined = joinClockSegments(segments);
  const zhHour = `${displayHour} 點`;
  const zhMinute = minute === 30 && han ? '半' : minute > 0 ? ` ${minute} 分` : '';
  const zh = `${usePeriod ? `${period.zh} ` : ''}${zhHour}${zhMinute}`;

  // 也算對的念法：〜じっぷん、半 ↔ 三十分。
  const alternates = [];
  const prefixSegments = segments.slice(0, -1);
  if (!noAlternates && minutePart?.alternate) {
    alternates.push(joinClockSegments([...prefixSegments, { kanji: minutePart.kanji, kana: minutePart.alternate.kana, romaji: minutePart.alternate.romaji }]));
  }
  if (!noAlternates && minute === 30) {
    const other = getClockReading(hour, minute, { hourMode, withPeriod, han: !han, noAlternates: true });
    alternates.push({ kanji: other.kanji, kana: other.kana, romaji: other.romaji });
    // 主念法是「半」時，另一種「三十分」還有「さんじっぷん」。
    if (han) {
      const thirty = getClockMinutePart(30);
      alternates.push(joinClockSegments([...other.segments.slice(0, -1), { kanji: thirty.kanji, ...thirty.alternate }]));
    }
  }
  return { ...joined, zh, segments, notes, alternates, hour, minute, withPeriod: usePeriod, hourMode };
}

// 錯誤念法（沒有音變），練習的干擾選項用。
function getClockNaiveReadings(hour, minute, options) {
  const reading = getClockReading(hour, minute, options);
  const displayHour = getClockDisplayHour(hour, options.hourMode || '12');
  const hourPart = getClockHourPart(displayHour);
  const minutePart = minute > 0 && !(minute === 30 && options.han !== false) ? getClockMinutePart(minute) : null;
  const period = reading.withPeriod ? reading.segments[0].kana : '';
  const hourKana = hourPart.pieces.map((piece) => piece.text).join('');
  const minuteKana = minutePart ? minutePart.pieces.map((piece) => piece.text).join('') : (minute === 30 && options.han !== false ? 'はん' : '');
  // ななじ、〜よんふん、〜はちふん 是口語也會用的念法，不拿來當錯誤選項（健檢 C-10，2026-12-02 使用者決定）；
  // 正解仍只收課本念法。
  const hourNaive = displayHour % 10 === 7 ? null : hourPart.naive;
  const minuteNaive = [4, 8].includes(minute % 10) ? null : minutePart?.naive;
  const results = [];
  if (hourNaive) results.push(`${period}${hourNaive.kana}${minuteKana}`);
  if (minuteNaive) results.push(`${period}${hourKana}${minuteNaive.kana}`);
  if (hourNaive && minuteNaive) results.push(`${period}${hourNaive.kana}${minuteNaive.kana}`);
  return results;
}

// 一天的時段（參考用；時段的界線本來就模糊，不拿來出題）。
function getClockTimeOfDay(hour) {
  if (hour >= 5 && hour < 11) return { kanji: '朝', kana: 'あさ', zh: '早上' };
  if (hour >= 11 && hour < 17) return { kanji: '昼', kana: 'ひる', zh: '白天' };
  return { kanji: '晩・夜', kana: 'ばん・よる', zh: '晚上' };
}

function formatClockDigital(hour, minute, hourMode, withPeriod = true) {
  const mm = String(minute).padStart(2, '0');
  if (hourMode === '24') return `${hour}:${mm}`;
  const display = getClockDisplayHour(hour, '12');
  return `${withPeriod ? `${getClockPeriod(hour).kanji} ` : ''}${display}:${mm}`;
}

// ---------- 設定 ----------

function loadTimeToolSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(timeToolSettingsKey) || '{}');
    if (saved.step === 1 || saved.step === 5) timeToolState.step = saved.step;
    if (saved.hourMode === '12' || saved.hourMode === '24') timeToolState.hourMode = saved.hourMode;
  } catch {}
}

function saveTimeToolSettings() {
  try {
    localStorage.setItem(timeToolSettingsKey, JSON.stringify({ step: timeToolState.step, hourMode: timeToolState.hourMode }));
  } catch {}
}

// ---------- 時鐘畫面 ----------

const svgNamespace = 'http://www.w3.org/2000/svg';

function createSvgElement(tag, attributes = {}) {
  const element = document.createElementNS(svgNamespace, tag);
  Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
  return element;
}

function buildClockFace() {
  const svg = document.getElementById('timeClockFace');
  svg.replaceChildren();
  svg.append(createSvgElement('circle', { class: 'time-clock-rim', cx: 100, cy: 100, r: 94 }));
  for (let index = 0; index < 60; index += 1) {
    const major = index % 5 === 0;
    const angle = (index * 6 * Math.PI) / 180;
    const outer = 88;
    const inner = major ? 78 : 83;
    svg.append(createSvgElement('line', {
      class: major ? 'time-clock-tick is-major' : 'time-clock-tick',
      x1: 100 + inner * Math.sin(angle), y1: 100 - inner * Math.cos(angle),
      x2: 100 + outer * Math.sin(angle), y2: 100 - outer * Math.cos(angle)
    }));
  }
  for (let number = 1; number <= 12; number += 1) {
    const angle = (number * 30 * Math.PI) / 180;
    const label = createSvgElement('text', {
      class: 'time-clock-number',
      x: 100 + 66 * Math.sin(angle), y: 100 - 66 * Math.cos(angle)
    });
    label.textContent = number;
    svg.append(label);
  }
  // 午前／午後畫在指針上面（加底色描邊），分針指到 6 附近時才不會被蓋住。
  const period = createSvgElement('text', { id: 'timeClockPeriod', class: 'time-clock-period', x: 100, y: 136 });

  const hourHand = createSvgElement('g', { id: 'timeHourHand', class: 'time-clock-hand is-hour' });
  hourHand.append(
    createSvgElement('line', { class: 'time-clock-hand-hit', x1: 100, y1: 108, x2: 100, y2: 52 }),
    createSvgElement('line', { class: 'time-clock-hand-line', x1: 100, y1: 110, x2: 100, y2: 54 })
  );
  const minuteHand = createSvgElement('g', { id: 'timeMinuteHand', class: 'time-clock-hand is-minute' });
  minuteHand.append(
    createSvgElement('line', { class: 'time-clock-hand-hit', x1: 100, y1: 112, x2: 100, y2: 20 }),
    createSvgElement('line', { class: 'time-clock-hand-line', x1: 100, y1: 114, x2: 100, y2: 22 })
  );
  svg.append(hourHand, minuteHand, period, createSvgElement('circle', { class: 'time-clock-center', cx: 100, cy: 100, r: 5 }));
}

function setClockTime(hour, minute) {
  timeToolState.hour = ((hour % 24) + 24) % 24;
  timeToolState.minute = ((minute % 60) + 60) % 60;
  renderTimeTool();
}

// 加減分鐘，跨過整點時自動進位或退位。
function shiftClockMinutes(delta) {
  const total = (timeToolState.hour * 60 + timeToolState.minute + delta + 1440) % 1440;
  setClockTime(Math.floor(total / 60), total % 60);
}

function getClockPointerAngle(event) {
  const svg = document.getElementById('timeClockFace');
  const rect = svg.getBoundingClientRect();
  const x = event.clientX - (rect.left + rect.width / 2);
  const y = event.clientY - (rect.top + rect.height / 2);
  return (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360;
}

function handleClockDrag(event) {
  if (!timeToolState.dragging) return;
  const angle = getClockPointerAngle(event);
  const { hour, minute, step } = timeToolState;
  if (timeToolState.dragging === 'minute') {
    let next = Math.round(angle / 6 / step) * step % 60;
    let nextHour = hour;
    // 分針轉過 12 時，時跟著進退。
    if (minute >= 45 && next < 15) nextHour += 1;
    else if (minute < 15 && next >= 45) nextHour -= 1;
    if (next !== minute || nextHour !== hour) setClockTime(nextHour, next);
  } else {
    // 時針：依角度決定是幾點（分鐘不變）；轉過 12 時切換午前／午後。
    const twelve = Math.floor(((angle - minute / 2 + 360) % 360) / 30 + 0.5) % 12;
    const isPm = hour >= 12;
    const current = hour % 12;
    let nextHour = (isPm ? 12 : 0) + twelve;
    if (current >= 9 && twelve <= 2) nextHour = (isPm ? 0 : 12) + twelve;
    else if (current <= 2 && twelve >= 9) nextHour = (isPm ? 0 : 12) + twelve;
    if (nextHour !== hour) setClockTime(nextHour, minute);
  }
}

function setupClockDragging() {
  const svg = document.getElementById('timeClockFace');
  svg.addEventListener('pointerdown', (event) => {
    if (svg.classList.contains('is-locked')) return;
    event.preventDefault();
    timeToolState.dragging = event.target.closest('#timeHourHand') ? 'hour' : 'minute';
    svg.setPointerCapture(event.pointerId);
    svg.classList.add('is-dragging');
    handleClockDrag(event);
  });
  svg.addEventListener('pointermove', handleClockDrag);
  const stop = () => {
    timeToolState.dragging = null;
    svg.classList.remove('is-dragging');
  };
  svg.addEventListener('pointerup', stop);
  svg.addEventListener('pointercancel', stop);
}

function createKanaPieces(element, segments) {
  element.replaceChildren(...segments.map((segment) => {
    const part = document.createElement('span');
    part.className = 'time-reading-part';
    segment.pieces.forEach((piece) => {
      if (piece.changed) {
        const mark = document.createElement('mark');
        mark.textContent = piece.text;
        part.appendChild(mark);
      } else {
        part.append(piece.text);
      }
    });
    return part;
  }));
}

function createClockRuby(element, segments) {
  element.replaceChildren(...segments.map((segment) => {
    const ruby = document.createElement('ruby');
    const annotation = document.createElement('rt');
    annotation.textContent = segment.kana;
    ruby.append(segment.kanji, annotation);
    return ruby;
  }));
}

function renderClockHands() {
  const { hour, minute, hourMode } = timeToolState;
  document.getElementById('timeHourHand').setAttribute('transform', `rotate(${(hour % 12) * 30 + minute / 2} 100 100)`);
  document.getElementById('timeMinuteHand').setAttribute('transform', `rotate(${minute * 6} 100 100)`);
  const practice = timeToolState.practice;
  const hidePeriod = hourMode === '24' || (practice?.current && !practice.current.withPeriod && !practice.answered);
  document.getElementById('timeClockPeriod').textContent = hidePeriod ? '' : getClockPeriod(hour).kanji;
}

function renderTimeTool() {
  const { hour, minute, hourMode, step } = timeToolState;
  renderClockHands();

  const slider = document.getElementById('timeDaySlider');
  slider.step = String(step);
  slider.value = String(hour * 60 + minute);
  const reading = getClockReading(hour, minute, { hourMode });
  slider.setAttribute('aria-valuetext', reading.zh);

  const digital = document.getElementById('timeDigital');
  digital.textContent = formatClockDigital(hour, minute, hourMode);
  // 練習「看時鐘選念法」「聽語音」時，數字時鐘會直接洩漏答案，先遮住。
  const practice = timeToolState.practice;
  digital.classList.toggle('is-masked', Boolean(practice && !practice.answered && practice.current?.type !== 'set'));
  document.querySelectorAll('#timePeriodToggle [data-period]').forEach((button) => {
    button.setAttribute('aria-pressed', String((button.dataset.period === 'pm') === (hour >= 12)));
  });
  document.getElementById('timePeriodToggle').classList.toggle('hidden', hourMode === '24');
  document.querySelectorAll('#timeStepToggle [data-step]').forEach((button) => {
    button.setAttribute('aria-pressed', String(Number(button.dataset.step) === step));
  });
  document.querySelectorAll('#timeHourModeToggle [data-mode]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.mode === hourMode));
  });

  if (timeToolState.practice) return;
  renderClockReading(reading);
}

function renderClockReading(reading) {
  createClockRuby(document.getElementById('timeReadingKanji'), reading.segments);
  createKanaPieces(document.getElementById('timeReadingKana'), reading.segments);
  document.getElementById('timeReadingRomaji').textContent = reading.romaji;
  document.getElementById('timeReadingMeaning').textContent = reading.zh;
  document.getElementById('timeReadingPlay').onclick = () => playText(reading.kana);

  const timeOfDay = getClockTimeOfDay(reading.hour);
  const tag = document.getElementById('timeOfDayTag');
  tag.replaceChildren();
  const tagJapanese = document.createElement('span');
  tagJapanese.lang = 'ja';
  tagJapanese.textContent = `${timeOfDay.kanji}（${timeOfDay.kana}）`;
  tag.append(tagJapanese, ` ${timeOfDay.zh}`);
  tag.title = '大約的時段，界線因人而異，僅供參考';

  const alternates = document.getElementById('timeReadingAlternates');
  alternates.replaceChildren();
  reading.alternates.forEach((item) => {
    const row = document.createElement('li');
    const text = document.createElement('span');
    text.lang = 'ja';
    text.textContent = item.kana;
    const romaji = document.createElement('span');
    romaji.className = 'time-reading-alt-romaji';
    romaji.textContent = item.romaji;
    row.append(text, romaji, createSpeakerButton(`播放${item.kana}`, item.kana));
    alternates.appendChild(row);
  });
  document.getElementById('timeReadingAlternateSection').classList.toggle('hidden', !reading.alternates.length);

  const notes = document.getElementById('timeReadingNotes');
  notes.replaceChildren(...reading.notes.map((note) => {
    const item = document.createElement('li');
    item.textContent = note;
    return item;
  }));
  document.getElementById('timeReadingNoteSection').classList.toggle('hidden', !reading.notes.length);

  // 套進第 4 課的句型：「今 〜です。」
  const sentence = document.getElementById('timeReadingSentence');
  sentence.replaceChildren();
  const ima = document.createElement('ruby');
  const imaReading = document.createElement('rt');
  imaReading.textContent = 'いま';
  ima.append('今', imaReading);
  const body = document.createElement('span');
  createClockRuby(body, reading.segments);
  sentence.append(ima, '、', ...body.childNodes, 'です。');
  document.getElementById('timeSentenceRomaji').textContent = `Ima, ${reading.romaji} desu.`;
  document.getElementById('timeSentenceMeaning').textContent = `現在是${reading.zh}。`;
  document.getElementById('timeSentencePlay').onclick = () => playText(`いま、${reading.kana}です。`);
}

// ---------- 練習 ----------

// 出題用的時刻：特殊念法（4、7、9 點；1、3、4、6、8、0 結尾的分）出現機率較高。
function pickPracticeClockTime() {
  const hourRoll = Math.random();
  const hour12 = hourRoll < 0.4 ? [4, 7, 9][randomInteger(0, 2)] : randomInteger(1, 12);
  const minuteRoll = Math.random();
  let minute;
  if (minuteRoll < 0.1) minute = 0;
  else if (minuteRoll < 0.2) minute = 30;
  else if (minuteRoll < 0.65) minute = randomInteger(0, 5) * 10 + [1, 3, 4, 6, 8, 0][randomInteger(0, 5)];
  else minute = randomInteger(1, 59);
  if (minute === 0 && minuteRoll >= 0.1) minute = 10 * randomInteger(1, 5);
  const isPm = Math.random() < 0.5;
  const hour = hour12 === 12 ? (isPm ? 12 : 0) : hour12 + (isPm ? 12 : 0);
  return { hour, minute };
}

function getAcceptedClockReadings(reading) {
  return new Set([reading.kana, ...reading.alternates.map((item) => item.kana)]);
}

function getNearbyClockTimes(hour, minute) {
  const tens = Math.floor(minute / 10);
  const ones = minute % 10;
  const candidates = [
    [hour, (minute + 1) % 60], [hour, (minute + 59) % 60], [hour + 1, minute], [hour + 11, minute],
    [hour, ones * 10 + tens], [hour, (minute + 10) % 60],
    [(hour % 12 === 7 ? hour - 6 : hour % 12 === 1 ? hour + 6 : hour + 3), minute], // しち／いち 聽起來像
    [hour, ((ones || 1) + 5) % 10 + tens * 10]
  ];
  if (minute >= 1 && minute <= 12) candidates.push([minute % 12 === 0 ? 12 : minute, (hour % 12) || 12]);
  return shuffleArray(candidates.map(([h, m]) => ({ hour: ((h % 24) + 24) % 24, minute: ((m % 60) + 60) % 60 })))
    .filter((time) => !(time.hour % 12 === hour % 12 && time.minute === minute));
}

function buildClockPracticeQuestion(type) {
  const picked = pickPracticeClockTime();
  const { minute } = picked;
  // 12 小時制時約三分之一的題目加上 午前／午後。
  const withPeriod = timeToolState.hourMode === '12' && Math.random() < 0.35;
  // 12 小時制沒有午前／午後時，時鐘上看不出 0 點和 12 點，0 點一律改出 12 點（健檢 C-03，2026-12-02 使用者決定）。
  const fixMidnight = (time) => (timeToolState.hourMode === '12' && !withPeriod && time.hour === 0 ? { ...time, hour: 12 } : time);
  const hour = fixMidnight(picked).hour;
  const nearbyTimes = () => getNearbyClockTimes(hour, minute).map(fixMidnight);
  const options = { hourMode: timeToolState.hourMode, withPeriod };
  const reading = getClockReading(hour, minute, options);
  const accepted = getAcceptedClockReadings(reading);
  const question = {
    type,
    hour,
    minute,
    withPeriod: reading.withPeriod,
    reading,
    accepted,
    // savePracticeAttempt 用的欄位：記在第 4 課「時刻」單元。
    topic: timeToolPracticeTopic.topicId,
    topicLesson: timeToolPracticeTopic.lessonId,
    japanese: reading.kana,
    mode: `clock-${type}`
  };

  if (type === 'read') {
    const wrong = new Set(getClockNaiveReadings(hour, minute, options));
    nearbyTimes().forEach((time) => wrong.add(getClockReading(time.hour, time.minute, options).kana));
    const choices = [...wrong].filter((kana) => !accepted.has(kana));
    question.choices = shuffleArray([reading.kana, ...shuffleArray(choices.slice(0, 5)).slice(0, 3)]);
  } else if (type === 'listen') {
    const seen = new Set([formatClockDigital(hour, minute, options.hourMode, reading.withPeriod)]);
    const choices = [];
    nearbyTimes().forEach((time) => {
      const label = formatClockDigital(time.hour, time.minute, options.hourMode, reading.withPeriod);
      if (seen.has(label) || choices.length >= 3) return;
      seen.add(label);
      choices.push({ ...time, label });
    });
    question.choices = shuffleArray([{ hour, minute, label: formatClockDigital(hour, minute, options.hourMode, reading.withPeriod) }, ...choices]);
  }
  return question;
}

const clockPracticeTypeLabels = {
  read: '看時鐘選念法',
  set: '看念法撥時鐘',
  listen: '聽語音選時間'
};

function startClockPractice() {
  const types = shuffleArray(['read', 'read', 'read', 'read', 'set', 'set', 'set', 'listen', 'listen', 'listen']);
  timeToolState.practice = {
    questions: types.slice(0, timeToolPracticeLength).map(buildClockPracticeQuestion),
    index: 0,
    answers: [],
    answered: false,
    current: null,
    startedAt: Date.now(),
    savedStep: timeToolState.step
  };
  document.getElementById('timeToolPage').classList.add('is-practicing');
  document.getElementById('timePracticeIntro').classList.add('hidden');
  document.getElementById('timePracticeSummary').classList.add('hidden');
  document.getElementById('timePracticeQuestion').classList.remove('hidden');
  showClockPracticeQuestion();
  document.getElementById('timePracticeCard').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function endClockPractice({ showIntro = true } = {}) {
  const practice = timeToolState.practice;
  if (!practice) return;
  timeToolState.step = practice.savedStep;
  timeToolState.practice = null;
  document.getElementById('timeToolPage').classList.remove('is-practicing', 'is-listening');
  document.getElementById('timeClockFace').classList.remove('is-locked');
  setClockControlsDisabled(false);
  document.getElementById('timePracticeQuestion').classList.add('hidden');
  if (showIntro) document.getElementById('timePracticeIntro').classList.remove('hidden');
  renderTimeTool();
}

// 時鐘下方的控制項（時間軸、−/+、午前午後、現在時刻）。只有「撥時鐘」題可以操作。
function setClockControlsDisabled(disabled) {
  document.getElementById('timeToolPage').classList.toggle('is-controls-locked', disabled);
  document.querySelectorAll('#timeClockControls button, #timeClockControls input').forEach((control) => {
    control.disabled = disabled;
  });
}

function showClockPracticeQuestion() {
  const practice = timeToolState.practice;
  const question = practice.questions[practice.index];
  practice.current = question;
  practice.answered = false;
  setClockControlsDisabled(question.type !== 'set');
  const page = document.getElementById('timeToolPage');
  const face = document.getElementById('timeClockFace');

  document.getElementById('timePracticeProgress').textContent = `第 ${practice.index + 1} / ${practice.questions.length} 題`;
  document.getElementById('timePracticeType').textContent = clockPracticeTypeLabels[question.type];
  document.getElementById('timePracticeFeedback').replaceChildren();
  document.getElementById('timePracticeFeedback').className = 'time-practice-feedback hidden';
  document.getElementById('timePracticeNext').classList.add('hidden');
  const prompt = document.getElementById('timePracticePrompt');
  const promptReading = document.getElementById('timePracticePromptReading');
  const choices = document.getElementById('timePracticeChoices');
  const confirm = document.getElementById('timePracticeConfirm');
  const replay = document.getElementById('timePracticeReplay');
  choices.replaceChildren();
  promptReading.replaceChildren();
  promptReading.classList.add('hidden');
  confirm.classList.add('hidden');
  replay.classList.add('hidden');
  page.classList.toggle('is-listening', question.type === 'listen');

  if (question.type === 'read') {
    prompt.textContent = question.withPeriod ? '時鐘上是幾點？（含午前／午後）選出正確的念法。' : '時鐘上是幾點？選出正確的念法。';
    face.classList.add('is-locked');
    timeToolState.hour = question.hour;
    timeToolState.minute = question.minute;
    question.choices.forEach((kana) => choices.appendChild(createClockChoiceButton(kana, kana, true)));
  } else if (question.type === 'set') {
    prompt.textContent = question.withPeriod
      ? '把時鐘撥到這個時間（午前／午後也要選對）。'
      : '把時鐘撥到這個時間。';
    promptReading.lang = 'ja';
    promptReading.textContent = question.reading.kana;
    promptReading.appendChild(createSpeakerButton('播放題目', question.reading.kana));
    promptReading.classList.remove('hidden');
    face.classList.remove('is-locked');
    timeToolState.step = 1;
    // 從一個和答案無關的時間開始撥。
    const start = pickPracticeClockTime();
    timeToolState.hour = start.hour;
    timeToolState.minute = start.minute === question.minute ? (start.minute + 17) % 60 : start.minute;
    confirm.classList.remove('hidden');
  } else {
    prompt.textContent = question.withPeriod ? '聽語音，選出聽到的時間（含午前／午後）。' : '聽語音，選出聽到的時間。';
    face.classList.add('is-locked');
    replay.classList.remove('hidden');
    question.choices.forEach((choice) => choices.appendChild(createClockChoiceButton(choice.label, choice, false)));
    playText(question.reading.kana);
  }
  renderTimeTool();
}

function createClockChoiceButton(label, value, isJapanese) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'time-practice-choice';
  if (isJapanese) button.lang = 'ja';
  button.textContent = label;
  button.addEventListener('click', () => answerClockPractice(value, button));
  return button;
}

function isClockPracticeCorrect(question, answer) {
  if (question.type === 'read') return question.accepted.has(answer);
  // 有午前／午後、或 24 小時制（念法本身分得出 7 時和 19 時）時要比對完整的小時；
  // 12 小時制又沒有午前／午後時念法分不出上下午，只看幾點。
  const fullHour = question.withPeriod || question.reading.hourMode === '24';
  const sameHour = fullHour ? answer.hour === question.hour : answer.hour % 12 === question.hour % 12;
  return sameHour && answer.minute === question.minute;
}

function answerClockPractice(answer, button = null) {
  const practice = timeToolState.practice;
  if (!practice || practice.answered) return;
  const question = practice.current;
  const correct = isClockPracticeCorrect(question, answer);
  practice.answered = true;
  const selectedText = question.type === 'read'
    ? answer
    : formatClockDigital(answer.hour, answer.minute, question.reading.hourMode, question.withPeriod);
  practice.answers.push({ question, correct, selected: selectedText });
  savePracticeAttempt(question, correct, selectedText);

  document.querySelectorAll('#timePracticeChoices .time-practice-choice').forEach((choice) => {
    choice.disabled = true;
    const isAnswer = question.type === 'read'
      ? question.accepted.has(choice.textContent)
      : choice.textContent === formatClockDigital(question.hour, question.minute, question.reading.hourMode, question.withPeriod);
    if (isAnswer) choice.classList.add('is-correct');
  });
  if (button && !correct) button.classList.add('is-wrong');
  document.getElementById('timePracticeConfirm').classList.add('hidden');
  document.getElementById('timeClockFace').classList.add('is-locked');
  setClockControlsDisabled(true);
  document.getElementById('timeToolPage').classList.remove('is-listening');

  // 顯示正解：時鐘撥到答案，並列出念法。
  timeToolState.hour = question.hour;
  timeToolState.minute = question.minute;
  renderTimeTool();

  const feedback = document.getElementById('timePracticeFeedback');
  feedback.className = `time-practice-feedback ${correct ? 'is-correct' : 'is-wrong'}`;
  const verdict = document.createElement('strong');
  verdict.textContent = correct ? '答對了！' : `答錯了，你的答案是「${selectedText}」`;
  const answerLine = document.createElement('p');
  answerLine.className = 'time-practice-answer';
  answerLine.lang = 'ja';
  createClockRuby(answerLine, question.reading.segments);
  answerLine.appendChild(createSpeakerButton('播放正確念法', question.reading.kana));
  const kana = document.createElement('p');
  kana.className = 'time-practice-answer-kana';
  kana.lang = 'ja';
  createKanaPieces(kana, question.reading.segments);
  const detail = document.createElement('p');
  detail.className = 'time-practice-answer-detail';
  detail.textContent = `${question.reading.romaji} · ${question.reading.zh}`;
  feedback.append(verdict, answerLine, kana, detail);
  if (question.reading.alternates.length) {
    const alt = document.createElement('p');
    alt.className = 'time-practice-answer-detail';
    alt.textContent = `也可以念：${question.reading.alternates.map((item) => item.kana).join('、')}`;
    feedback.appendChild(alt);
  }
  if (question.reading.notes.length) {
    const notes = document.createElement('ul');
    notes.className = 'time-practice-notes';
    question.reading.notes.forEach((note) => {
      const item = document.createElement('li');
      item.textContent = note;
      notes.appendChild(item);
    });
    feedback.appendChild(notes);
  }
  const next = document.getElementById('timePracticeNext');
  next.textContent = practice.index + 1 < practice.questions.length ? '下一題' : '看結果';
  next.classList.remove('hidden');
  next.focus();
}

function goToNextClockQuestion() {
  const practice = timeToolState.practice;
  if (!practice) return;
  if (practice.index + 1 < practice.questions.length) {
    practice.index += 1;
    showClockPracticeQuestion();
    return;
  }
  const { answers, startedAt } = practice;
  endClockPractice({ showIntro: false });
  recordPracticeSessionComplete('topic', answers, startedAt, { timeTool: 'clock' });
  renderClockPracticeSummary(answers);
}

function renderClockPracticeSummary(answers) {
  const summary = document.getElementById('timePracticeSummary');
  const correct = answers.filter((answer) => answer.correct).length;
  document.getElementById('timePracticeScore').textContent = `答對 ${correct} / ${answers.length} 題`;
  const rows = document.getElementById('timePracticeSummaryRows');
  rows.replaceChildren(...answers.map(({ question, correct: isCorrect, selected }) => {
    const row = document.createElement('tr');
    const type = document.createElement('td');
    type.textContent = clockPracticeTypeLabels[question.type];
    const time = document.createElement('td');
    time.lang = 'ja';
    createClockRuby(time, question.reading.segments);
    const meaning = document.createElement('td');
    meaning.textContent = question.reading.zh;
    const answer = document.createElement('td');
    answer.lang = question.type === 'read' ? 'ja' : '';
    answer.textContent = selected;
    const result = document.createElement('td');
    result.textContent = isCorrect ? '✓' : '✗';
    result.className = isCorrect ? 'is-correct' : 'is-wrong';
    row.append(type, time, meaning, answer, result);
    return row;
  }));
  summary.classList.remove('hidden');
}

// ---------- 入口與頁面切換 ----------

const timeToolIconPath = 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM12 7.5V12l3 2';

function renderTimeToolEntry() {
  const container = document.getElementById('timeToolEntry');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'grammar-entry-card time-entry-card';
  button.setAttribute('aria-label', '開啟時間（時鐘、星期與日子）');
  const icon = document.createElement('span');
  icon.className = 'grammar-entry-icon';
  icon.appendChild(createSvgIcon(timeToolIconPath));
  const copy = document.createElement('span');
  copy.className = 'grammar-entry-copy';
  const title = document.createElement('strong');
  title.textContent = '時間';
  const summary = document.createElement('span');
  summary.textContent = '時鐘、星期與前天到後天，附念法說明與練習';
  copy.append(title, summary);
  const meta = document.createElement('span');
  meta.className = 'grammar-entry-meta';
  meta.textContent = '第 4 課起';
  button.append(icon, copy, meta, createSvgIcon('M5 12h14m-6-6 6 6-6 6', 'topic-directory-arrow'));
  button.addEventListener('click', () => openTimeTool());
  container.replaceChildren(button);
}

// 切換分頁；離開的分頁若有練習進行中就結束。
function showTimeToolTab(tab) {
  if (!timeToolTabs[tab]) tab = 'clock';
  if (tab !== 'clock' && timeToolState.practice) endClockPractice();
  if (tab !== 'days' && timeDaysState.practice) endTimeDaysPractice();
  if (tab !== 'calendar' && timeCalendarState.practice) endTimeCalendarPractice();
  timeToolState.tab = tab;
  document.querySelectorAll('#timeToolTabs [data-time-tab]').forEach((button) => {
    button.setAttribute('aria-selected', String(button.dataset.timeTab === tab));
  });
  document.getElementById('timeClockPanel').classList.toggle('hidden', tab !== 'clock');
  document.getElementById('timeDaysPanel').classList.toggle('hidden', tab !== 'days');
  document.getElementById('timeCalendarPanel').classList.toggle('hidden', tab !== 'calendar');
  document.getElementById('timeToolDescription').textContent = timeToolTabs[tab].description;
  document.getElementById('timeLessonLink').textContent = timeToolTabs[tab].lessonLabel;
  if (tab === 'clock') renderTimeTool();
  else if (tab === 'days') renderTimeDays();
  else renderTimeCalendar();
}

function openTimeTool(tab = timeToolState.tab) {
  document.getElementById('topicsLanding').classList.add('hidden');
  document.getElementById('numberTopicPage').classList.add('hidden');
  document.getElementById('grammarListPage').classList.add('hidden');
  document.getElementById('vocabIndexPage').classList.add('hidden');
  document.getElementById('timeToolPage').classList.remove('hidden');
  showTimeToolTab(tab);
  window.scrollTo({ top: 0 });
  document.getElementById('timeToolTitle').focus();
}

function closeTimeTool() {
  if (timeToolState.practice) endClockPractice();
  if (timeDaysState.practice) endTimeDaysPractice();
  if (timeCalendarState.practice) endTimeCalendarPractice();
  document.getElementById('timeToolPage').classList.add('hidden');
}

function setupTimeTool() {
  loadTimeToolSettings();
  const now = new Date();
  timeToolState.hour = now.getHours();
  timeToolState.minute = now.getMinutes();
  buildClockFace();
  setupClockDragging();
  renderTimeToolEntry();
  renderTimeTool();

  document.getElementById('timeBackButton').addEventListener('click', () => {
    closeTimeTool();
    document.getElementById('topicsLanding').classList.remove('hidden');
    renderTopicDirectory();
    document.getElementById('topicsTitle').focus();
  });
  document.getElementById('timeLessonLink').addEventListener('click', () => {
    closeTimeTool();
    const tab = timeToolTabs[timeToolState.tab];
    const topic = topicModules.find((item) => item.id === tab.topicId);
    if (topic) openTopic(topic, tab.lessonId);
  });
  document.getElementById('numberLessonTimeTool').addEventListener('click', (event) => {
    openTimeTool(event.currentTarget.dataset.tab);
  });
  document.querySelectorAll('#timeToolTabs [data-time-tab]').forEach((button) => {
    button.addEventListener('click', () => showTimeToolTab(button.dataset.timeTab));
  });
  setupTimeDays();
  setupTimeCalendar();

  const slider = document.getElementById('timeDaySlider');
  slider.addEventListener('input', () => {
    const total = Number(slider.value);
    setClockTime(Math.floor(total / 60), total % 60);
  });
  document.getElementById('timeHourDown').addEventListener('click', () => shiftClockMinutes(-60));
  document.getElementById('timeHourUp').addEventListener('click', () => shiftClockMinutes(60));
  document.getElementById('timeMinuteDown').addEventListener('click', () => shiftClockMinutes(timeToolState.practice ? -1 : -timeToolState.step));
  document.getElementById('timeMinuteUp').addEventListener('click', () => shiftClockMinutes(timeToolState.practice ? 1 : timeToolState.step));
  document.getElementById('timeNowButton').addEventListener('click', () => {
    const current = new Date();
    setClockTime(current.getHours(), current.getMinutes());
  });
  document.querySelectorAll('#timePeriodToggle [data-period]').forEach((button) => {
    button.addEventListener('click', () => {
      const wantPm = button.dataset.period === 'pm';
      if (wantPm !== timeToolState.hour >= 12) setClockTime(timeToolState.hour + 12, timeToolState.minute);
    });
  });
  document.querySelectorAll('#timeStepToggle [data-step]').forEach((button) => {
    button.addEventListener('click', () => {
      timeToolState.step = Number(button.dataset.step);
      if (timeToolState.practice) timeToolState.practice.savedStep = timeToolState.step;
      saveTimeToolSettings();
      renderTimeTool();
    });
  });
  document.querySelectorAll('#timeHourModeToggle [data-mode]').forEach((button) => {
    button.addEventListener('click', () => {
      timeToolState.hourMode = button.dataset.mode;
      saveTimeToolSettings();
      renderTimeTool();
    });
  });

  document.getElementById('timePracticeStart').addEventListener('click', startClockPractice);
  document.getElementById('timePracticeRestart').addEventListener('click', startClockPractice);
  document.getElementById('timePracticeQuit').addEventListener('click', () => endClockPractice());
  document.getElementById('timePracticeNext').addEventListener('click', goToNextClockQuestion);
  document.getElementById('timePracticeReplay').addEventListener('click', () => {
    const question = timeToolState.practice?.current;
    if (question) playText(question.reading.kana);
  });
  document.getElementById('timePracticeConfirm').addEventListener('click', () => {
    answerClockPractice({ hour: timeToolState.hour, minute: timeToolState.minute });
  });
}
