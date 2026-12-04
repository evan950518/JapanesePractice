// 時間頁的「月曆」分頁（第 5 課日期）：月曆（念法特別的日子標紅）、選一天看念法與例句、月份一覽、我的生日，以及練習。
// 念法由 getDateReading 產生（之後隨機例句、考卷也可以共用）。
// 練習紀錄記在第 5 課「日期」子單元（topic: minna-lesson-5、topicLesson: dates）。
// 排在 js/time-days.js 之後載入（共用 timeWeekdays、getTimeWeekday、timeRelativeDays，以及 js/time-tool.js 的 createClockRuby、createKanaPieces）；
// 頂層不呼叫其他檔案的函式（setupTimeCalendar 由 setupTimeTool 呼叫）。

const timeCalendarSettingsKey = 'kana-time-calendar-v1';
const timeCalendarLessonTopicId = 'minna-lesson-5';
const timeCalendarPracticeLength = 10;

const timeCalendarState = {
  year: 2026,
  month: 1, // 1～12，目前顯示的月份
  selectedDay: 1,
  showReadings: false,
  birthday: null, // { month, day }
  practice: null
};

// ---------- 念法產生器 ----------

const calendarDigits = [
  null,
  ['一', 'いち', 'ichi'], ['二', 'に', 'ni'], ['三', 'さん', 'san'], ['四', 'よん', 'yon'], ['五', 'ご', 'go'],
  ['六', 'ろく', 'roku'], ['七', 'なな', 'nana'], ['八', 'はち', 'hachi'], ['九', 'きゅう', 'kyuu']
];

// 月：4、7、9 月有特別念法。
const calendarMonthSpecial = {
  4: { kana: 'し', romaji: 'shi', note: '4 月念「しがつ」，不念「よんがつ」。' },
  7: { kana: 'しち', romaji: 'shichi', note: '7 月念「しちがつ」，不念「なながつ」。' },
  9: { kana: 'く', romaji: 'ku', note: '9 月念「くがつ」，不念「きゅうがつ」。' }
};

// 日：1～10、14、20、24 號有特別念法（14、24 只有後半特別）。
const calendarDaySpecial = {
  1: { kana: 'ついたち', romaji: 'tsuitachi' },
  2: { kana: 'ふつか', romaji: 'futsuka' },
  3: { kana: 'みっか', romaji: 'mikka' },
  4: { kana: 'よっか', romaji: 'yokka' },
  5: { kana: 'いつか', romaji: 'itsuka' },
  6: { kana: 'むいか', romaji: 'muika' },
  7: { kana: 'なのか', romaji: 'nanoka' },
  8: { kana: 'ようか', romaji: 'youka' },
  9: { kana: 'ここのか', romaji: 'kokonoka' },
  10: { kana: 'とおか', romaji: 'tooka' },
  20: { kana: 'はつか', romaji: 'hatsuka' }
};
const calendarDayCountZh = ['', '一', '兩', '三', '四', '五', '六', '七', '八', '九', '十'];

// 個位數接「日」時的念法（十幾號、二十幾號、三十幾號）。7、9 照課本念 しち、く，另一種念法列為也算對。
const calendarDayOnes = {
  1: ['いち', 'ichi'], 2: ['に', 'ni'], 3: ['さん', 'san'], 5: ['ご', 'go'], 6: ['ろく', 'roku'],
  7: ['しち', 'shichi', ['なな', 'nana']], 8: ['はち', 'hachi'], 9: ['く', 'ku', ['きゅう', 'kyuu']]
};
const calendarTens = { 1: ['十', 'じゅう', 'juu'], 2: ['二十', 'にじゅう', 'nijuu'], 3: ['三十', 'さんじゅう', 'sanjuu'] };

function getCalendarNumberKanji(number) {
  const tens = Math.floor(number / 10);
  const ones = number % 10;
  return `${tens ? calendarTens[tens][0] : ''}${ones ? calendarDigits[ones][0] : ''}`;
}

function getCalendarMonthPart(month) {
  const kanji = `${getCalendarNumberKanji(month)}月`;
  const special = calendarMonthSpecial[month];
  if (special) {
    return {
      kanji, romaji: `${special.romaji}gatsu`, note: special.note,
      pieces: [{ text: special.kana, changed: true }, { text: 'がつ' }],
      naive: { kana: `${calendarDigits[month][1]}がつ`, romaji: `${calendarDigits[month][2]}gatsu` }
    };
  }
  const tens = month >= 10 ? calendarTens[1] : null;
  const ones = month % 10 ? calendarDigits[month % 10] : null;
  return {
    kanji,
    romaji: `${tens ? tens[2] : ''}${ones ? ones[2] : ''}gatsu`,
    note: '',
    pieces: [{ text: `${tens ? tens[1] : ''}${ones ? ones[1] : ''}がつ` }],
    naive: null
  };
}

function getCalendarDayPart(day) {
  const kanji = `${getCalendarNumberKanji(day)}日`;
  const special = calendarDaySpecial[day];
  if (special) {
    const plainKana = day === 10 ? 'じゅう' : day === 20 ? 'にじゅう' : calendarDigits[day][1];
    const plainRomaji = day === 10 ? 'juu' : day === 20 ? 'nijuu' : calendarDigits[day][2];
    const count = day === 20 ? '二十' : calendarDayCountZh[day];
    return {
      kanji, romaji: special.romaji,
      pieces: [{ text: special.kana, changed: true }],
      note: day === 1
        ? '1 號念「ついたち」，是特別的念法；「いちにち」是「一天」的意思，不是 1 號。'
        : `${day} 號念「${special.kana}」，是特別的念法（不念「${plainKana}にち」）；也可以表示「${count}天」。`,
      naive: [{ kana: `${plainKana}にち`, romaji: `${plainRomaji}nichi` }],
      alternates: []
    };
  }
  const tens = calendarTens[Math.floor(day / 10)];
  const onesDigit = day % 10;
  if (onesDigit === 4) {
    return {
      kanji, romaji: `${tens[2]}yokka`,
      pieces: [{ text: tens[1] }, { text: 'よっか', changed: true }],
      note: `${day} 號念「${tens[1]}よっか」：後半和 4 號（よっか）一樣，不念「${tens[1]}よんにち」。`,
      naive: [{ kana: `${tens[1]}よんにち`, romaji: `${tens[2]}yonnichi` }],
      alternates: []
    };
  }
  const ones = onesDigit ? calendarDayOnes[onesDigit] : null;
  if (ones && ones[2]) {
    // 7、9：課本念 しち、く；なな、きゅう 也算對。
    const [altKana, altRomaji] = ones[2];
    return {
      kanji, romaji: `${tens[2]}${ones[1]}nichi`,
      pieces: [{ text: tens[1] }, { text: ones[0], changed: true }, { text: 'にち' }],
      note: `${day} 號課本念「${tens[1]}${ones[0]}にち」，也有人念「${tens[1]}${altKana}にち」。`,
      naive: [],
      alternates: [{ kana: `${tens[1]}${altKana}にち`, romaji: `${tens[2]}${altRomaji}nichi` }]
    };
  }
  return {
    kanji,
    romaji: `${tens[2]}${ones ? ones[1] : ''}nichi`,
    pieces: [{ text: `${tens[1]}${ones ? ones[0] : ''}にち` }],
    note: '',
    naive: [],
    alternates: []
  };
}

// 回傳 { kanji, kana, romaji, zh, segments, notes, alternates, naive }。
// segments：月、日兩段（給 createClockRuby、createKanaPieces 用）；naive：沒有特別念法的錯誤念法（練習的干擾項）。
function getDateReading(month, day) {
  const monthPart = getCalendarMonthPart(month);
  const dayPart = getCalendarDayPart(day);
  const joinKana = (part) => part.pieces.map((piece) => piece.text).join('');
  const monthKana = joinKana(monthPart);
  const dayKana = joinKana(dayPart);
  const kana = `${monthKana}${dayKana}`;
  const notes = [monthPart.note, dayPart.note].filter(Boolean);
  if (!notes.length) notes.push('月照數字念，後面加「がつ」；日照數字念，後面加「にち」。');
  const alternates = dayPart.alternates.map((item) => ({ kana: `${monthKana}${item.kana}`, romaji: `${monthPart.romaji} ${item.romaji}` }));
  const naiveSet = new Set();
  const monthOptions = [monthKana, ...(monthPart.naive ? [monthPart.naive.kana] : [])];
  const dayOptions = [dayKana, ...dayPart.naive.map((item) => item.kana)];
  monthOptions.forEach((m) => dayOptions.forEach((d) => naiveSet.add(`${m}${d}`)));
  naiveSet.delete(kana);
  alternates.forEach((item) => naiveSet.delete(item.kana));
  return {
    month,
    day,
    kanji: `${monthPart.kanji}${dayPart.kanji}`,
    kana,
    romaji: `${monthPart.romaji} ${dayPart.romaji}`,
    zh: `${month} 月 ${day} 號`,
    segments: [
      { kanji: monthPart.kanji, kana: monthKana, romaji: monthPart.romaji, pieces: monthPart.pieces },
      { kanji: dayPart.kanji, kana: dayKana, romaji: dayPart.romaji, pieces: dayPart.pieces }
    ],
    notes,
    alternates,
    naive: [...naiveSet],
    special: Boolean(calendarMonthSpecial[month]) || isCalendarSpecialDay(day)
  };
}

function isCalendarSpecialDay(day) {
  return Boolean(calendarDaySpecial[day]) || day % 10 === 4 || day % 10 === 7 || day % 10 === 9;
}

// 有特別念法的日子（月曆上標紅）：1～10、14、20、24；17、19、27、29 是兩種念法，另外標。
function getCalendarDayMark(day) {
  if (calendarDaySpecial[day] || day === 14 || day === 24) return 'special';
  if (day > 10 && (day % 10 === 7 || day % 10 === 9)) return 'alternate';
  return '';
}

// ---------- 日期工具 ----------

function getCalendarDaysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

// 母の日：5 月的第二個星期日（日本、台灣都一樣）。
function getMothersDay(year) {
  const firstWeekday = new Date(year, 4, 1).getDay();
  return 1 + ((7 - firstWeekday) % 7) + 7;
}

function getCalendarRelativeDay(year, month, day) {
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const target = new Date(year, month - 1, day, 12);
  const offset = Math.round((target - today) / 86400000);
  return timeRelativeDays.find((item) => item.offset === offset) || null;
}

function getCalendarEvents(year, month, day) {
  const events = [];
  const { birthday } = timeCalendarState;
  if (birthday && birthday.month === month && birthday.day === day) events.push({ id: 'birthday', text: '誕生日', kana: 'たんじょうび', zh: '你的生日' });
  if (month === 5 && day === getMothersDay(year)) events.push({ id: 'mothers-day', text: '母の日', kana: 'ははのひ', zh: '母親節' });
  return events;
}

function capitalizeRomaji(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// 例句：都只用第 5 課以前的句型（〜は〜です）。
function getCalendarSentences(year, month, day) {
  const reading = getDateReading(month, day);
  const weekday = getTimeWeekday(new Date(year, month - 1, day, 12));
  const sentences = [];
  const relative = getCalendarRelativeDay(year, month, day);
  if (relative && relative.offset >= 0) {
    sentences.push({
      japanese: `${relative.text}は${reading.kanji}です。`,
      reading: `${relative.kana}は${reading.kana}です。`,
      romaji: `${capitalizeRomaji(relative.romaji)} wa ${reading.romaji} desu.`,
      zh: `${relative.zh}是 ${reading.zh}。`
    });
  }
  getCalendarEvents(year, month, day).forEach((event) => {
    if (event.id === 'birthday') {
      sentences.push({
        japanese: `わたしの誕生日は${reading.kanji}です。`,
        reading: `わたしのたんじょうびは${reading.kana}です。`,
        romaji: `Watashi no tanjoubi wa ${reading.romaji} desu.`,
        zh: `我的生日是 ${reading.zh}。`
      });
    }
    if (event.id === 'mothers-day') {
      const yearWord = { '-1': ['去年', 'きょねん', 'kyonen', '去年'], 0: ['ことし', 'ことし', 'kotoshi', '今年'], 1: ['来年', 'らいねん', 'rainen', '明年'] }[year - new Date().getFullYear()];
      if (yearWord) {
        sentences.push({
          japanese: `${yearWord[0]}の母の日は${reading.kanji}です。`,
          reading: `${yearWord[1]}のははのひは${reading.kana}です。`,
          romaji: `${capitalizeRomaji(yearWord[2])} no haha no hi wa ${reading.romaji} desu.`,
          zh: `${yearWord[3]}的母親節是 ${reading.zh}。`
        });
      }
    }
  });
  sentences.push({
    japanese: `${reading.kanji}は${weekday.kanji}です。`,
    reading: `${reading.kana}は${weekday.kana}です。`,
    romaji: `${capitalizeRomaji(reading.romaji)} wa ${weekday.romaji} desu.`,
    zh: `${reading.zh}是${weekday.zh}。`
  });
  return sentences;
}

// ---------- 設定 ----------

function isValidCalendarBirthday(value) {
  return isPlainObject(value) && Number.isInteger(value.month) && value.month >= 1 && value.month <= 12
    && Number.isInteger(value.day) && value.day >= 1 && value.day <= getCalendarDaysInMonth(2024, value.month);
}

function loadTimeCalendarSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(timeCalendarSettingsKey) || '{}');
    if (!isPlainObject(saved)) return;
    if (typeof saved.showReadings === 'boolean') timeCalendarState.showReadings = saved.showReadings;
    if (isValidCalendarBirthday(saved.birthday)) timeCalendarState.birthday = { month: saved.birthday.month, day: saved.birthday.day };
  } catch (error) {
    console.error('無法讀取月曆設定', error);
  }
}

function saveTimeCalendarSettings() {
  try {
    localStorage.setItem(timeCalendarSettingsKey, JSON.stringify({ showReadings: timeCalendarState.showReadings, birthday: timeCalendarState.birthday }));
  } catch (error) {
    console.error('無法儲存月曆設定', error);
  }
}

// ---------- 畫面 ----------

function renderTimeCalendar() {
  renderTimeCalendarGrid();
  renderTimeCalendarDetail();
  renderTimeMonthList();
  renderTimeBirthday();
}

function renderTimeCalendarGrid() {
  const { year, month } = timeCalendarState;
  const today = new Date();
  const isThisMonth = today.getFullYear() === year && today.getMonth() + 1 === month;
  const monthReading = getDateReading(month, 1).segments[0];

  const label = document.getElementById('timeCalendarMonthLabel');
  label.replaceChildren();
  const yearText = document.createElement('span');
  yearText.className = 'time-calendar-year';
  yearText.textContent = `${year} 年`;
  const monthText = document.createElement('span');
  monthText.className = 'time-calendar-month-name';
  monthText.lang = 'ja';
  renderFurigana(monthText, monthReading.kanji, monthReading.kana);
  label.append(yearText, monthText, createSpeakerButton(`播放${monthReading.kanji}`, monthReading.kana));
  document.getElementById('timeCalendarToday').classList.toggle('hidden', isThisMonth && timeCalendarState.selectedDay === today.getDate());

  const table = document.getElementById('timeCalendarGrid');
  table.classList.toggle('show-readings', timeCalendarState.showReadings);
  const head = document.createElement('thead');
  const headRow = document.createElement('tr');
  // 星期日開頭（日本月曆常見的排法）。
  [7, 1, 2, 3, 4, 5, 6].forEach((value) => {
    const weekday = timeWeekdays.find((item) => item.value === value);
    const th = document.createElement('th');
    th.scope = 'col';
    th.lang = 'ja';
    th.textContent = weekday.kanji.charAt(0);
    th.title = `${weekday.kanji}（${weekday.zh}）`;
    if (value === 7) th.className = 'is-sunday';
    if (value === 6) th.className = 'is-saturday';
    headRow.appendChild(th);
  });
  head.appendChild(headRow);

  const body = document.createElement('tbody');
  const firstWeekday = new Date(year, month - 1, 1).getDay();
  const daysInMonth = getCalendarDaysInMonth(year, month);
  let row = document.createElement('tr');
  for (let i = 0; i < firstWeekday; i += 1) row.appendChild(document.createElement('td'));
  for (let day = 1; day <= daysInMonth; day += 1) {
    const cell = document.createElement('td');
    cell.appendChild(createTimeCalendarDayButton(year, month, day, isThisMonth && day === today.getDate()));
    row.appendChild(cell);
    if (row.children.length === 7) {
      body.appendChild(row);
      row = document.createElement('tr');
    }
  }
  if (row.children.length) {
    while (row.children.length < 7) row.appendChild(document.createElement('td'));
    body.appendChild(row);
  }
  table.replaceChildren(head, body);
}

function createTimeCalendarDayButton(year, month, day, isToday) {
  const reading = getDateReading(month, day);
  const dayReading = reading.segments[1];
  const mark = getCalendarDayMark(day);
  const events = getCalendarEvents(year, month, day);
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'time-calendar-day';
  if (mark === 'special') button.classList.add('is-special');
  if (mark === 'alternate') button.classList.add('is-alternate');
  if (isToday) button.classList.add('is-today');
  button.setAttribute('aria-pressed', String(day === timeCalendarState.selectedDay));
  const labelParts = [`${month} 月 ${day} 號`, dayReading.kana];
  if (mark === 'special') labelParts.push('念法特別');
  if (mark === 'alternate') labelParts.push('有兩種念法');
  if (isToday) labelParts.push('今天');
  events.forEach((event) => labelParts.push(event.zh));
  button.setAttribute('aria-label', labelParts.join('，'));

  const number = document.createElement('span');
  number.className = 'time-calendar-day-number';
  number.textContent = day;
  const kana = document.createElement('span');
  kana.className = 'time-calendar-day-reading';
  kana.lang = 'ja';
  kana.textContent = dayReading.kana;
  button.append(number, kana);
  events.forEach((event) => {
    const tag = document.createElement('span');
    tag.className = `time-calendar-day-tag is-${event.id}`;
    tag.lang = 'ja';
    tag.textContent = event.text;
    button.appendChild(tag);
  });
  button.addEventListener('click', () => {
    timeCalendarState.selectedDay = day;
    renderTimeCalendarGrid();
    renderTimeCalendarDetail();
    playText(reading.kana);
  });
  return button;
}

function renderTimeCalendarDetail() {
  const { year, month, selectedDay } = timeCalendarState;
  const reading = getDateReading(month, selectedDay);
  const weekday = getTimeWeekday(new Date(year, month - 1, selectedDay, 12));
  const detail = document.getElementById('timeCalendarDetail');
  detail.replaceChildren();

  const tags = document.createElement('div');
  tags.className = 'time-calendar-detail-tags';
  const relative = getCalendarRelativeDay(year, month, selectedDay);
  if (relative) {
    const chip = document.createElement('span');
    chip.className = 'time-calendar-chip is-relative';
    chip.lang = 'ja';
    chip.textContent = `${relative.text}（${relative.zh}）`;
    tags.appendChild(chip);
  }
  getCalendarEvents(year, month, selectedDay).forEach((event) => {
    const chip = document.createElement('span');
    chip.className = `time-calendar-chip is-${event.id}`;
    chip.lang = 'ja';
    chip.textContent = `${event.text}（${event.zh}）`;
    tags.appendChild(chip);
  });
  if (tags.children.length) detail.appendChild(tags);

  const head = document.createElement('div');
  head.className = 'time-calendar-detail-head';
  const kanji = document.createElement('p');
  kanji.className = 'time-reading-kanji time-calendar-detail-kanji';
  kanji.lang = 'ja';
  const dateRuby = document.createElement('span');
  createClockRuby(dateRuby, reading.segments);
  const weekdayRuby = document.createElement('span');
  weekdayRuby.className = 'time-calendar-detail-weekday';
  renderFurigana(weekdayRuby, weekday.kanji, weekday.kana);
  kanji.append(dateRuby, ' ', weekdayRuby);
  head.append(kanji, createSpeakerButton(`播放${reading.kanji}`, `${reading.kana}、${weekday.kana}`));

  const kana = document.createElement('p');
  kana.className = 'time-reading-kana';
  kana.lang = 'ja';
  createKanaPieces(kana, [...reading.segments, { pieces: [{ text: weekday.kana }] }]);
  const romaji = document.createElement('p');
  romaji.className = 'time-reading-romaji';
  romaji.textContent = `${reading.romaji} (${weekday.romaji})`;
  const meaning = document.createElement('p');
  meaning.className = 'time-reading-meaning';
  meaning.textContent = `${reading.zh}（${weekday.zh}）`;
  detail.append(head, kana, romaji, meaning);

  if (reading.alternates.length) {
    const alt = document.createElement('p');
    alt.className = 'time-cell-detail-alt time-calendar-detail-alt';
    alt.lang = 'ja';
    alt.append('也可以念：');
    reading.alternates.forEach((item) => alt.append(item.kana, createSpeakerButton(`播放${item.kana}`, item.kana)));
    detail.appendChild(alt);
  }
  const notes = document.createElement('ul');
  notes.className = 'time-calendar-notes';
  reading.notes.forEach((text) => {
    const item = document.createElement('li');
    item.textContent = text;
    notes.appendChild(item);
  });
  detail.appendChild(notes);

  const section = document.createElement('div');
  section.className = 'time-reading-section';
  const title = document.createElement('h3');
  title.textContent = '例句';
  section.appendChild(title);
  getCalendarSentences(year, month, selectedDay).forEach((sentence) => {
    const example = document.createElement('div');
    example.className = 'time-sentence';
    const copy = document.createElement('div');
    const japanese = document.createElement('p');
    japanese.className = 'time-sentence-japanese';
    japanese.lang = 'ja';
    renderFurigana(japanese, sentence.japanese, sentence.reading);
    const sentenceRomaji = document.createElement('p');
    sentenceRomaji.className = 'time-reading-romaji';
    sentenceRomaji.textContent = sentence.romaji;
    const sentenceMeaning = document.createElement('p');
    sentenceMeaning.className = 'time-sentence-meaning';
    sentenceMeaning.textContent = sentence.zh;
    copy.append(japanese, sentenceRomaji, sentenceMeaning);
    example.append(copy, createSpeakerButton('播放例句', sentence.reading));
    section.appendChild(example);
  });
  detail.appendChild(section);
}

function renderTimeMonthList() {
  const currentMonth = new Date().getMonth() + 1;
  const list = document.getElementById('timeMonthList');
  list.replaceChildren(...Array.from({ length: 12 }, (_, index) => {
    const month = index + 1;
    const part = getDateReading(month, 1).segments[0];
    const item = document.createElement('li');
    item.className = 'time-weekday-item time-month-item';
    if (calendarMonthSpecial[month]) item.classList.add('is-special');
    if (month === currentMonth) item.classList.add('is-today');
    const kanji = document.createElement('span');
    kanji.className = 'time-weekday-kanji';
    kanji.lang = 'ja';
    renderFurigana(kanji, part.kanji, part.kana);
    const zh = document.createElement('span');
    zh.className = 'time-weekday-zh';
    zh.textContent = `${month} 月`;
    const hint = document.createElement('span');
    hint.className = 'time-weekday-hint';
    hint.lang = 'ja';
    hint.textContent = calendarMonthSpecial[month] ? `不念「${calendarDigits[month][1]}がつ」` : part.romaji;
    item.append(kanji, zh, hint, createSpeakerButton(`播放${part.kanji}`, part.kana));
    return item;
  }));
}

function renderTimeBirthday() {
  const { birthday } = timeCalendarState;
  const monthSelect = document.getElementById('timeBirthdayMonth');
  const daySelect = document.getElementById('timeBirthdayDay');
  if (!monthSelect.options.length) {
    monthSelect.append(...Array.from({ length: 12 }, (_, index) => new Option(`${index + 1} 月`, String(index + 1))));
  }
  if (birthday && document.activeElement !== monthSelect && document.activeElement !== daySelect) {
    monthSelect.value = String(birthday.month);
  }
  updateTimeBirthdayDayOptions(birthday && document.activeElement !== daySelect ? birthday.day : null);
  document.getElementById('timeBirthdayClear').classList.toggle('hidden', !birthday);

  const output = document.getElementById('timeBirthdaySentence');
  output.replaceChildren();
  if (!birthday) {
    const empty = document.createElement('p');
    empty.className = 'time-birthday-empty';
    empty.textContent = '還沒設定生日。設定後會在月曆上標出「誕生日」。';
    output.appendChild(empty);
    return;
  }
  const reading = getDateReading(birthday.month, birthday.day);
  const japanese = document.createElement('p');
  japanese.className = 'time-sentence-japanese';
  japanese.lang = 'ja';
  const text = document.createElement('span');
  renderFurigana(text, `わたしの誕生日は${reading.kanji}です。`, `わたしのたんじょうびは${reading.kana}です。`);
  japanese.append(text, createSpeakerButton('播放', `わたしのたんじょうびは${reading.kana}です。`));
  const romaji = document.createElement('p');
  romaji.className = 'time-reading-romaji';
  romaji.textContent = `Watashi no tanjoubi wa ${reading.romaji} desu.`;
  const meaning = document.createElement('p');
  meaning.className = 'time-sentence-meaning';
  meaning.textContent = `我的生日是 ${reading.zh}。`;
  const show = document.createElement('button');
  show.type = 'button';
  show.className = 'time-now-button';
  show.textContent = '在月曆上看';
  show.addEventListener('click', () => {
    timeCalendarState.month = birthday.month;
    timeCalendarState.selectedDay = Math.min(birthday.day, getCalendarDaysInMonth(timeCalendarState.year, birthday.month));
    renderTimeCalendarGrid();
    renderTimeCalendarDetail();
    document.getElementById('timeCalendarGrid').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
  output.append(japanese, romaji, meaning, show);
}

// 2 月一律給 29 天（生日可以是 2 月 29 日，非閏年的月曆上就不標）。
function updateTimeBirthdayDayOptions(selectDay = null) {
  const month = Number(document.getElementById('timeBirthdayMonth').value) || 1;
  const daySelect = document.getElementById('timeBirthdayDay');
  const previous = selectDay || Number(daySelect.value) || 1;
  const max = getCalendarDaysInMonth(2024, month);
  if (daySelect.options.length !== max) {
    daySelect.replaceChildren(...Array.from({ length: max }, (_, index) => new Option(`${index + 1} 日`, String(index + 1))));
  }
  daySelect.value = String(Math.min(previous, max));
}

function shiftTimeCalendarMonth(delta) {
  let { year, month } = timeCalendarState;
  month += delta;
  if (month < 1) { month = 12; year -= 1; }
  if (month > 12) { month = 1; year += 1; }
  timeCalendarState.year = year;
  timeCalendarState.month = month;
  const today = new Date();
  timeCalendarState.selectedDay = today.getFullYear() === year && today.getMonth() + 1 === month ? today.getDate() : 1;
  renderTimeCalendarGrid();
  renderTimeCalendarDetail();
}

function resetTimeCalendarToToday() {
  const today = new Date();
  timeCalendarState.year = today.getFullYear();
  timeCalendarState.month = today.getMonth() + 1;
  timeCalendarState.selectedDay = today.getDate();
}

// ---------- 練習 ----------

const timeCalendarPracticeTypeLabels = {
  read: '選念法',
  listen: '聽日期',
  pick: '找日子'
};

// 容易混淆的日子與月份，當干擾項。
const calendarConfusingDays = {
  1: [7], 2: [20, 10], 3: [6], 4: [8, 14], 5: [4], 6: [3], 7: [1, 17], 8: [4, 18], 9: [19, 10], 10: [20, 9],
  14: [4, 24], 17: [7, 27], 19: [9, 29], 20: [2, 10], 24: [14, 4], 27: [17, 7], 29: [19, 9]
};
const calendarConfusingMonths = { 1: [7], 4: [7, 8], 7: [4, 1], 9: [10, 4], 10: [9] };

function pickTimeCalendarPracticeDate(year, used) {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    const month = Math.random() < 0.45 ? [4, 7, 9][randomInteger(0, 2)] : randomInteger(1, 12);
    const max = getCalendarDaysInMonth(year, month);
    const roll = Math.random();
    let day;
    if (roll < 0.6) day = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 20, 24][randomInteger(0, 12)];
    else if (roll < 0.7) day = [17, 19, 27, 29][randomInteger(0, 3)];
    else day = randomInteger(1, max);
    if (day > max || used.has(`${month}-${day}`)) continue;
    used.add(`${month}-${day}`);
    return { month, day };
  }
  const month = randomInteger(1, 12);
  return { month, day: randomInteger(1, getCalendarDaysInMonth(year, month)) };
}

// 相近的日期（同月混淆的日子、同日混淆的月份），再用同月其他日子補滿。
function getConfusingCalendarDates(year, month, day, count) {
  const max = getCalendarDaysInMonth(year, month);
  const near = [
    ...(calendarConfusingDays[day] || []).map((other) => ({ month, day: other })),
    ...(calendarConfusingMonths[month] || []).map((other) => ({ month: other, day }))
  ].filter((item) => item.day <= getCalendarDaysInMonth(year, item.month));
  const filler = shuffleArray(Array.from({ length: max }, (_, index) => ({ month, day: index + 1 })));
  const result = [];
  const seen = new Set([`${month}-${day}`]);
  [...shuffleArray(near), ...filler].forEach((item) => {
    const key = `${item.month}-${item.day}`;
    if (result.length < count && !seen.has(key)) {
      seen.add(key);
      result.push(item);
    }
  });
  return result;
}

function formatCalendarKana(reading) {
  return reading.segments.map((segment) => segment.kana).join(' ');
}

function buildTimeCalendarQuestion(type, year, used) {
  const { month, day } = pickTimeCalendarPracticeDate(year, used);
  const reading = getDateReading(month, day);
  const base = {
    type,
    topic: timeCalendarLessonTopicId,
    topicLesson: 'dates',
    mode: `calendar-${type}`,
    japanese: reading.kanji,
    month,
    day,
    reading,
    answerLabel: `${reading.kanji}（${reading.kana}）＝${reading.zh}`,
    explanation: reading.notes.join(' ')
  };

  if (type === 'read') {
    // 錯誤選項：沒有特別念法的念法優先，再用容易混淆的日期的念法補滿；也算對的念法不當錯誤選項。
    const excluded = new Set([reading.kana, ...reading.alternates.map((item) => item.kana)]);
    const wrong = [];
    const add = (kana) => {
      if (wrong.length < 3 && !excluded.has(kana) && !wrong.includes(kana)) wrong.push(kana);
    };
    shuffleArray(reading.naive).forEach(add);
    getConfusingCalendarDates(year, month, day, 8).forEach((item) => add(getDateReading(item.month, item.day).kana));
    const spaced = (kana) => {
      const monthKana = reading.segments[0].kana;
      return kana.startsWith(monthKana) ? `${monthKana} ${kana.slice(monthKana.length)}` : kana.replace(/(がつ)/, '$1 ');
    };
    return {
      ...base,
      prompt: '這一天怎麼念？',
      promptJapanese: reading.kanji,
      choices: shuffleArray([reading.kana, ...wrong]).map((kana) => ({ label: spaced(kana), ja: true, correct: kana === reading.kana }))
    };
  }

  if (type === 'listen') {
    const others = getConfusingCalendarDates(year, month, day, 3);
    return {
      ...base,
      prompt: '聽語音，選出是幾月幾號。',
      speak: reading.kana,
      choices: shuffleArray([{ month, day }, ...others]).map((item) => ({
        label: `${item.month} 月 ${item.day} 號`, ja: false, correct: item.month === month && item.day === day
      }))
    };
  }

  // pick：看念法，在月曆上找出那一天（先選月份）。
  return {
    ...base,
    prompt: '在月曆上找出這一天：先切到正確的月份，再點日子。',
    promptJapanese: formatCalendarKana(reading),
    speak: reading.kana,
    choices: []
  };
}

function startTimeCalendarPractice() {
  const year = new Date().getFullYear();
  const used = new Set();
  const types = shuffleArray(['read', 'read', 'read', 'read', 'listen', 'listen', 'listen', 'pick', 'pick', 'pick']);
  timeCalendarState.practice = {
    year,
    questions: types.slice(0, timeCalendarPracticeLength).map((type) => buildTimeCalendarQuestion(type, year, used)),
    index: 0,
    answers: [],
    answered: false,
    pickMonth: null,
    startedAt: Date.now()
  };
  document.getElementById('timeCalendarPracticeIntro').classList.add('hidden');
  document.getElementById('timeCalendarPracticeSummary').classList.add('hidden');
  document.getElementById('timeCalendarPracticeQuestion').classList.remove('hidden');
  showTimeCalendarQuestion();
  document.getElementById('timeCalendarPracticeCard').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function endTimeCalendarPractice({ showIntro = true } = {}) {
  if (!timeCalendarState.practice) return;
  timeCalendarState.practice = null;
  document.getElementById('timeCalendarPracticeQuestion').classList.add('hidden');
  if (showIntro) document.getElementById('timeCalendarPracticeIntro').classList.remove('hidden');
}

function showTimeCalendarQuestion() {
  const practice = timeCalendarState.practice;
  const question = practice.questions[practice.index];
  practice.answered = false;
  practice.pickMonth = new Date().getMonth() + 1; // 找日子：小月曆先顯示這個月

  document.getElementById('timeCalendarPracticeProgress').textContent = `第 ${practice.index + 1} / ${practice.questions.length} 題`;
  document.getElementById('timeCalendarPracticeType').textContent = timeCalendarPracticeTypeLabels[question.type];
  document.getElementById('timeCalendarPracticePrompt').textContent = question.prompt;
  const promptJapanese = document.getElementById('timeCalendarPracticePromptJapanese');
  promptJapanese.textContent = question.promptJapanese || '';
  promptJapanese.classList.toggle('hidden', !question.promptJapanese);
  const replay = document.getElementById('timeCalendarPracticeReplay');
  replay.textContent = question.type === 'listen' ? '再聽一次' : '聽念法';
  replay.classList.toggle('hidden', question.type === 'read');
  document.getElementById('timeCalendarPracticeFeedback').className = 'time-practice-feedback hidden';
  document.getElementById('timeCalendarPracticeNext').classList.add('hidden');

  const months = document.getElementById('timeCalendarPracticeMonths');
  const choices = document.getElementById('timeCalendarPracticeChoices');
  choices.classList.toggle('is-calendar', question.type === 'pick');
  months.classList.toggle('hidden', question.type !== 'pick');
  if (question.type === 'pick') {
    renderTimeCalendarPracticeMonths();
    renderTimeCalendarPracticePicker();
  } else {
    months.replaceChildren();
    choices.replaceChildren(...question.choices.map((choice) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'time-practice-choice';
      if (choice.ja) button.lang = 'ja';
      button.textContent = choice.label;
      button.addEventListener('click', () => answerTimeCalendarQuestion(choice, button));
      return button;
    }));
  }
  if (question.type === 'listen') playText(question.speak);
}

function renderTimeCalendarPracticeMonths() {
  const practice = timeCalendarState.practice;
  const months = document.getElementById('timeCalendarPracticeMonths');
  months.replaceChildren(...Array.from({ length: 12 }, (_, index) => {
    const month = index + 1;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'time-calendar-pick-month';
    button.textContent = `${month} 月`;
    button.setAttribute('aria-pressed', String(practice.pickMonth === month));
    button.disabled = practice.answered;
    button.addEventListener('click', () => {
      if (practice.answered) return;
      practice.pickMonth = month;
      renderTimeCalendarPracticeMonths();
      renderTimeCalendarPracticePicker();
    });
    return button;
  }));
}

// 小月曆：一開始顯示這個月，選月份後切換。
function renderTimeCalendarPracticePicker() {
  const practice = timeCalendarState.practice;
  const question = practice.questions[practice.index];
  const choices = document.getElementById('timeCalendarPracticeChoices');
  const month = practice.pickMonth;
  const grid = document.createElement('div');
  grid.className = 'time-calendar-mini';
  grid.setAttribute('role', 'group');
  grid.setAttribute('aria-label', `${month} 月`);
  ['日', '月', '火', '水', '木', '金', '土'].forEach((text) => {
    const head = document.createElement('span');
    head.className = 'time-calendar-mini-head';
    head.lang = 'ja';
    head.textContent = text;
    grid.appendChild(head);
  });
  const firstWeekday = new Date(practice.year, month - 1, 1).getDay();
  for (let i = 0; i < firstWeekday; i += 1) grid.appendChild(document.createElement('span'));
  const max = getCalendarDaysInMonth(practice.year, month);
  for (let day = 1; day <= max; day += 1) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'time-calendar-mini-day';
    button.textContent = day;
    button.setAttribute('aria-label', `${month} 月 ${day} 號`);
    button.dataset.day = String(day);
    button.disabled = practice.answered;
    if (practice.answered && month === question.month && day === question.day) button.classList.add('is-correct');
    button.addEventListener('click', () => {
      const correct = month === question.month && day === question.day;
      answerTimeCalendarQuestion({ label: `${month} 月 ${day} 號`, correct }, button);
    });
    grid.appendChild(button);
  }
  choices.replaceChildren(grid);
}

function answerTimeCalendarQuestion(choice, button) {
  const practice = timeCalendarState.practice;
  if (!practice || practice.answered) return;
  practice.answered = true;
  const question = practice.questions[practice.index];
  const correct = choice.correct;
  practice.answers.push({ question, correct, selected: choice.label });
  savePracticeAttempt(question, correct, choice.label);

  if (question.type === 'pick') {
    // 選錯月份時，把月曆切到正確的月份並標出正解。
    const wrongMonth = practice.pickMonth !== question.month;
    if (wrongMonth) practice.pickMonth = question.month;
    renderTimeCalendarPracticeMonths();
    renderTimeCalendarPracticePicker();
    if (!correct && !wrongMonth) {
      document.querySelector(`#timeCalendarPracticeChoices [data-day="${button.dataset.day}"]`)?.classList.add('is-wrong');
    }
  } else {
    document.querySelectorAll('#timeCalendarPracticeChoices .time-practice-choice').forEach((item, index) => {
      item.disabled = true;
      if (question.choices[index].correct) item.classList.add('is-correct');
    });
    if (!correct) button.classList.add('is-wrong');
  }

  const feedback = document.getElementById('timeCalendarPracticeFeedback');
  feedback.className = `time-practice-feedback ${correct ? 'is-correct' : 'is-wrong'}`;
  const verdict = document.createElement('strong');
  verdict.textContent = correct ? '答對了！' : `答錯了，你選的是「${choice.label}」`;
  const answer = document.createElement('p');
  answer.className = 'time-days-answer time-calendar-answer';
  answer.lang = 'ja';
  const answerText = document.createElement('span');
  createClockRuby(answerText, question.reading.segments);
  answer.append('正確答案：', answerText, `＝${question.reading.zh}`, createSpeakerButton('播放正確念法', question.reading.kana));
  const kana = document.createElement('p');
  kana.className = 'time-practice-answer-kana';
  kana.lang = 'ja';
  createKanaPieces(kana, question.reading.segments);
  const explanation = document.createElement('p');
  explanation.className = 'time-practice-answer-detail';
  explanation.textContent = question.explanation;
  feedback.replaceChildren(verdict, answer, kana, explanation);

  const next = document.getElementById('timeCalendarPracticeNext');
  next.textContent = practice.index + 1 < practice.questions.length ? '下一題' : '看結果';
  next.classList.remove('hidden');
  next.focus();
}

function goToNextTimeCalendarQuestion() {
  const practice = timeCalendarState.practice;
  if (!practice) return;
  if (practice.index + 1 < practice.questions.length) {
    practice.index += 1;
    showTimeCalendarQuestion();
    return;
  }
  const { answers, startedAt } = practice;
  endTimeCalendarPractice({ showIntro: false });
  recordPracticeSessionComplete('topic', answers, startedAt);

  const correctCount = answers.filter((answer) => answer.correct).length;
  document.getElementById('timeCalendarPracticeScore').textContent = `答對 ${correctCount} / ${answers.length} 題`;
  document.getElementById('timeCalendarPracticeSummaryRows').replaceChildren(...answers.map(({ question, correct, selected }) => {
    const row = document.createElement('tr');
    const cells = [
      timeCalendarPracticeTypeLabels[question.type],
      question.type === 'listen' ? `（語音）${question.reading.kana}` : question.promptJapanese,
      question.answerLabel,
      selected,
      correct ? '✓' : '✗'
    ].map((text) => {
      const td = document.createElement('td');
      td.textContent = text;
      return td;
    });
    cells[4].className = correct ? 'is-correct' : 'is-wrong';
    row.append(...cells);
    return row;
  }));
  document.getElementById('timeCalendarPracticeSummary').classList.remove('hidden');
}

function setupTimeCalendar() {
  loadTimeCalendarSettings();
  resetTimeCalendarToToday();
  const readingsToggle = document.getElementById('timeCalendarShowReadings');
  readingsToggle.checked = timeCalendarState.showReadings;
  readingsToggle.addEventListener('change', () => {
    timeCalendarState.showReadings = readingsToggle.checked;
    saveTimeCalendarSettings();
    renderTimeCalendarGrid();
  });
  document.getElementById('timeCalendarPrev').addEventListener('click', () => shiftTimeCalendarMonth(-1));
  document.getElementById('timeCalendarNext').addEventListener('click', () => shiftTimeCalendarMonth(1));
  document.getElementById('timeCalendarToday').addEventListener('click', () => {
    resetTimeCalendarToToday();
    renderTimeCalendarGrid();
    renderTimeCalendarDetail();
  });
  document.getElementById('timeBirthdayMonth').addEventListener('change', () => updateTimeBirthdayDayOptions());
  document.getElementById('timeBirthdaySave').addEventListener('click', () => {
    const month = Number(document.getElementById('timeBirthdayMonth').value);
    const day = Number(document.getElementById('timeBirthdayDay').value);
    const birthday = { month, day };
    if (!isValidCalendarBirthday(birthday)) return;
    timeCalendarState.birthday = birthday;
    saveTimeCalendarSettings();
    renderTimeCalendar();
  });
  document.getElementById('timeBirthdayClear').addEventListener('click', () => {
    timeCalendarState.birthday = null;
    saveTimeCalendarSettings();
    renderTimeCalendar();
  });
  document.getElementById('timeCalendarPracticeStart').addEventListener('click', startTimeCalendarPractice);
  document.getElementById('timeCalendarPracticeRestart').addEventListener('click', startTimeCalendarPractice);
  document.getElementById('timeCalendarPracticeQuit').addEventListener('click', () => endTimeCalendarPractice());
  document.getElementById('timeCalendarPracticeNext').addEventListener('click', goToNextTimeCalendarQuestion);
  document.getElementById('timeCalendarPracticeReplay').addEventListener('click', () => {
    const question = timeCalendarState.practice?.questions[timeCalendarState.practice.index];
    if (question?.speak) playText(question.speak);
  });
}
