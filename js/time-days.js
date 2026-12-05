// 時間頁的「星期與日子」分頁：以今天為中心的週曆條、星期一覽、「日子 × 時段」表（けさ、今晩、夕べ、毎朝…），以及練習。
// 練習紀錄依題目記到第 4 課的「前天到後天」「星期」「一天的時段」「動詞（ます形）」「時刻」子單元。
// 排在 js/time-tool.js 之後載入（共用 getClockReading、時鐘練習的版面樣式）；頂層不呼叫其他檔案的函式。

const timeDaysLessonTopicId = 'minna-lesson-4';
const timeDaysPracticeLength = 10;

const timeDaysState = {
  shift: 0, // 「隨機換一天」時，假設的今天和真正今天差幾天
  selectedOffset: 0, // 週曆條上選到的日子（相對今天）
  selectedCell: 'kyou-asa',
  practice: null
};

// 曜日：漢字的意思幫助記憶。sentenceValue 和第 4 課資料一致（月＝1 … 日＝7）。
const timeWeekdays = [
  { value: 1, kanji: '月曜日', kana: 'げつようび', romaji: 'getsuyoubi', zh: '星期一', hint: '月：月亮' },
  { value: 2, kanji: '火曜日', kana: 'かようび', romaji: 'kayoubi', zh: '星期二', hint: '火：火' },
  { value: 3, kanji: '水曜日', kana: 'すいようび', romaji: 'suiyoubi', zh: '星期三', hint: '水：水' },
  { value: 4, kanji: '木曜日', kana: 'もくようび', romaji: 'mokuyoubi', zh: '星期四', hint: '木：樹木' },
  { value: 5, kanji: '金曜日', kana: 'きんようび', romaji: "kin'youbi", zh: '星期五', hint: '金：金屬' },
  { value: 6, kanji: '土曜日', kana: 'どようび', romaji: 'doyoubi', zh: '星期六', hint: '土：土' },
  { value: 7, kanji: '日曜日', kana: 'にちようび', romaji: 'nichiyoubi', zh: '星期天', hint: '日：太陽' }
];

// 卡片照講義只寫假名（おととい…あさって）。tense：這一天的事用哪種時態。
const timeRelativeDays = [
  { id: 'ototoi', offset: -2, text: 'おととい', kana: 'おととい', romaji: 'ototoi', zh: '前天', tense: 'past' },
  { id: 'kinou', offset: -1, text: 'きのう', kana: 'きのう', romaji: 'kinou', zh: '昨天', tense: 'past' },
  { id: 'kyou', offset: 0, text: 'きょう', kana: 'きょう', romaji: 'kyou', zh: '今天', tense: 'future' },
  { id: 'ashita', offset: 1, text: 'あした', kana: 'あした', romaji: 'ashita', zh: '明天', tense: 'future' },
  { id: 'asatte', offset: 2, text: 'あさって', kana: 'あさって', romaji: 'asatte', zh: '後天', tense: 'future' }
];
const timeEveryDay = { id: 'mai', text: '毎日', kana: 'まいにち', romaji: 'mainichi', zh: '每天', tense: 'habit' };

const timePeriods = [
  { id: 'asa', text: '朝', kana: 'あさ', romaji: 'asa', zh: '早上' },
  { id: 'ban', text: '晩', kana: 'ばん', romaji: 'ban', zh: '晚上' },
  { id: 'yoru', text: '夜', kana: 'よる', romaji: 'yoru', zh: '夜裡' }
];

// 固定說法與特別說明。fixed：不是「〜の朝」這種組合，要另外記。
const timeCellOverrides = {
  'kyou-asa': {
    text: 'けさ', kana: 'けさ', romaji: 'kesa', zh: '今天早上', fixed: true, tense: 'past',
    note: '今天早上說「けさ」（漢字寫作 今朝），一般不說「きょうの朝」。說けさ時通常已經是早上之後，所以多半配過去式。'
  },
  'kyou-ban': {
    text: '今晩', kana: 'こんばん', romaji: 'konban', zh: '今晚', fixed: true,
    note: '今天晚上說「今晩」。晚上的招呼語「こんばんは」就是從這裡來的。'
  },
  'kyou-yoru': {
    note: '口語可以說「きょうの夜」。另有「今夜（こんや）」的說法，之後的課才會學。'
  },
  'kinou-ban': {
    text: '夕べ', kana: 'ゆうべ', romaji: 'yuube', zh: '昨天晚上', fixed: true,
    alternates: [{ text: 'きのうの晩', kana: 'きのうのばん', romaji: 'kinou no ban' }],
    note: '昨天晚上常說「夕べ（ゆうべ）」，也可以說「きのうの晩」。'
  },
  'kinou-yoru': {
    alternates: [{ text: '夕べ', kana: 'ゆうべ', romaji: 'yuube' }],
    note: '「夕べ」也可以指昨天夜裡。'
  },
  'mai-asa': {
    text: '毎朝', kana: 'まいあさ', romaji: 'maiasa', zh: '每天早上', fixed: true,
    note: '每天早上說「毎朝」，不說「毎日の朝」。'
  },
  'mai-ban': {
    text: '毎晩', kana: 'まいばん', romaji: 'maiban', zh: '每天晚上', fixed: true,
    note: '每天晚上說「毎晩」，不說「毎日の晩」。'
  },
  'mai-yoru': {
    text: '毎晩', kana: 'まいばん', romaji: 'maiban', zh: '每天晚上', fixed: true, practice: false,
    note: '「每天晚上」一般都說「毎晩」，夜這一欄也一樣。'
  }
};

const timePeriodColumnNote = '晩：天黑到睡前（吃晚餐那段）；夜：天黑以後，比較偏深夜。很多時候可以互換。';

// 例句用的動作：依時段挑合理的動作與時刻。
const timeCellVerbs = {
  asa: [
    { stem: '起き', kana: 'おき', romaji: 'oki', zh: '起床', hours: [6, 7], minute: [0, 30] },
    { stem: '勉強し', kana: 'べんきょうし', romaji: 'benkyou shi', zh: '念書', hours: [7, 8], minute: [0, 30] }
  ],
  ban: [
    { stem: '勉強し', kana: 'べんきょうし', romaji: 'benkyou shi', zh: '念書', hours: [20, 21], minute: [0] },
    { stem: '寝', kana: 'ね', romaji: 'ne', zh: '睡覺', hours: [22, 23], minute: [0, 30] }
  ],
  yoru: [
    { stem: '寝', kana: 'ね', romaji: 'ne', zh: '睡覺', hours: [23, 0], minute: [0, 30] },
    { stem: '働き', kana: 'はたらき', romaji: 'hataraki', zh: '工作', hours: null }
  ]
};

const timeVerbForms = {
  masu: { text: 'ます', romaji: 'masu', label: '〜ます' },
  masen: { text: 'ません', romaji: 'masen', label: '〜ません' },
  mashita: { text: 'ました', romaji: 'mashita', label: '〜ました' },
  masendeshita: { text: 'ませんでした', romaji: 'masen deshita', label: '〜ませんでした' }
};

function getTimeCell(dayId, periodId) {
  const day = dayId === 'mai' ? timeEveryDay : timeRelativeDays.find((item) => item.id === dayId);
  const period = timePeriods.find((item) => item.id === periodId);
  const override = timeCellOverrides[`${dayId}-${periodId}`] || {};
  const base = {
    id: `${dayId}-${periodId}`,
    day,
    period,
    text: `${day.text}の${period.text}`,
    kana: `${day.kana}の${period.kana}`,
    romaji: `${day.romaji} no ${period.romaji}`,
    zh: `${day.zh}${period.zh}`,
    fixed: false,
    alternates: [],
    note: '',
    tense: day.tense,
    practice: true
  };
  return { ...base, ...override };
}

function getAllTimeCells() {
  return [...timeRelativeDays, timeEveryDay].flatMap((day) => timePeriods.map((period) => getTimeCell(day.id, period.id)));
}

function getTimeDayDate(offset) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + timeDaysState.shift + offset);
  return date;
}

function getTimeWeekday(date) {
  const day = date.getDay();
  return timeWeekdays[(day + 6) % 7];
}

// 例句：依時態與時段組出「〜、〜時に〜ます。」。variant 讓同一格每次看到的例句可以不同。
function buildTimeCellSentence(cell, { variant = 0, form = null } = {}) {
  const verbs = timeCellVerbs[cell.period.id];
  const verb = verbs[variant % verbs.length];
  const tense = form || (cell.tense === 'past' ? 'mashita' : 'masu');
  const verbForm = timeVerbForms[tense];
  let timePart = null;
  if (verb.hours) {
    const hour = verb.hours[variant % verb.hours.length];
    const minute = verb.minute[Math.floor(variant / 2) % verb.minute.length];
    const reading = getClockReading(hour, minute, { withPeriod: false });
    timePart = { text: reading.kanji, kana: reading.kana, romaji: reading.romaji, zh: reading.zh };
  }
  const japanese = `${cell.text}、${timePart ? `${timePart.text}に` : ''}${verb.stem}${verbForm.text}。`;
  const reading = `${cell.kana}、${timePart ? `${timePart.kana}に` : ''}${verb.kana}${verbForm.text}。`;
  const romajiBody = `${cell.romaji}, ${timePart ? `${timePart.romaji} ni ` : ''}${verb.romaji}${verbForm.romaji}`;
  const romaji = `${romajiBody.charAt(0).toUpperCase()}${romajiBody.slice(1)}.`;
  const negative = tense === 'masen' || tense === 'masendeshita';
  const past = tense === 'mashita' || tense === 'masendeshita';
  const zhVerb = negative ? `${past ? '沒有' : '不'}${verb.zh}` : `${verb.zh}${past ? '了' : ''}`;
  const zh = `${cell.zh}${timePart ? ` ${timePart.zh}` : ''}${zhVerb}。`;
  return { japanese, reading, romaji, zh, verb, tense, timePart };
}

// ---------- 畫面 ----------

function renderTimeDays() {
  renderTimeDayStrip();
  renderTimeWeekdayList();
  renderTimeCellTable();
  renderTimeCellDetail();
}

function renderTimeDayStrip() {
  const todayWeekday = getTimeWeekday(getTimeDayDate(0));
  const headline = document.getElementById('timeTodayHeadline');
  headline.replaceChildren();
  const sentence = document.createElement('span');
  sentence.lang = 'ja';
  renderFurigana(sentence, `きょうは${todayWeekday.kanji}です。`, `きょうは${todayWeekday.kana}です。`);
  const zh = document.createElement('span');
  zh.className = 'time-today-zh';
  zh.textContent = `${timeDaysState.shift ? '假設' : ''}今天是${todayWeekday.zh}`;
  headline.append(sentence, createSpeakerButton('播放', `きょうは${todayWeekday.kana}です。`), zh);
  document.getElementById('timeDaysResetShift').classList.toggle('hidden', !timeDaysState.shift);

  const strip = document.getElementById('timeDayStrip');
  strip.replaceChildren(...timeRelativeDays.map((day) => {
    const date = getTimeDayDate(day.offset);
    const weekday = getTimeWeekday(date);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'time-day-card';
    if (day.offset === 0) button.classList.add('is-today');
    button.setAttribute('aria-pressed', String(day.offset === timeDaysState.selectedOffset));
    const relative = document.createElement('span');
    relative.className = 'time-day-relative';
    relative.lang = 'ja';
    relative.textContent = day.text;
    const relativeZh = document.createElement('span');
    relativeZh.className = 'time-day-relative-zh';
    relativeZh.textContent = day.zh;
    const weekdayText = document.createElement('span');
    weekdayText.className = 'time-day-weekday';
    weekdayText.lang = 'ja';
    weekdayText.textContent = weekday.kanji.replace('曜日', '');
    const dateText = document.createElement('span');
    dateText.className = 'time-day-date';
    // 手機上只留日期（曜日漢字已在上面），週幾的中文用 CSS 隱藏。
    const weekdayZh = document.createElement('span');
    weekdayZh.className = 'time-day-date-weekday';
    // 「星期天」縮成「週日」，不是「週天」（健檢 A-11）
    weekdayZh.textContent = weekday.zh.replace('星期', '週').replace('週天', '週日');
    if (timeDaysState.shift) dateText.append(weekdayZh);
    else {
      dateText.classList.add('has-date');
      dateText.append(`${date.getMonth() + 1}/${date.getDate()} `, weekdayZh);
    }
    button.append(relative, relativeZh, weekdayText, dateText);
    button.addEventListener('click', () => {
      timeDaysState.selectedOffset = day.offset;
      renderTimeDayStrip();
      playText(`${day.kana}は${weekday.kana}です。`);
    });
    return button;
  }));

  const selected = timeRelativeDays.find((day) => day.offset === timeDaysState.selectedOffset);
  const weekday = getTimeWeekday(getTimeDayDate(selected.offset));
  const detail = document.getElementById('timeDayDetail');
  detail.replaceChildren();
  const japanese = document.createElement('p');
  japanese.className = 'time-day-detail-japanese';
  japanese.lang = 'ja';
  // 外層是 flex，標音文字先包一層，不然每段 ruby 會被拆開排列。
  const japaneseText = document.createElement('span');
  renderFurigana(japaneseText, `${selected.text}は${weekday.kanji}です。`, `${selected.kana}は${weekday.kana}です。`);
  japanese.append(japaneseText, createSpeakerButton('播放', `${selected.kana}は${weekday.kana}です。`));
  const romaji = document.createElement('p');
  romaji.className = 'time-reading-romaji';
  const romajiText = `${selected.romaji} wa ${weekday.romaji} desu.`;
  romaji.textContent = romajiText.charAt(0).toUpperCase() + romajiText.slice(1);
  const meaning = document.createElement('p');
  meaning.className = 'time-sentence-meaning';
  meaning.textContent = `${selected.zh}是${weekday.zh}。`;
  detail.append(japanese, romaji, meaning);
}

function renderTimeWeekdayList() {
  const todayValue = getTimeWeekday(getTimeDayDate(0)).value;
  const list = document.getElementById('timeWeekdayList');
  list.replaceChildren(...timeWeekdays.map((weekday) => {
    const item = document.createElement('li');
    item.className = 'time-weekday-item';
    if (weekday.value === todayValue) item.classList.add('is-today');
    const kanji = document.createElement('span');
    kanji.className = 'time-weekday-kanji';
    kanji.lang = 'ja';
    renderFurigana(kanji, weekday.kanji, weekday.kana);
    const zh = document.createElement('span');
    zh.className = 'time-weekday-zh';
    zh.textContent = weekday.zh;
    const hint = document.createElement('span');
    hint.className = 'time-weekday-hint';
    hint.textContent = weekday.hint;
    item.append(kanji, zh, hint, createSpeakerButton(`播放${weekday.kanji}`, weekday.kana));
    return item;
  }));
}

function renderTimeCellTable() {
  const table = document.getElementById('timeCellTable');
  const head = document.createElement('thead');
  const headRow = document.createElement('tr');
  headRow.appendChild(document.createElement('td'));
  timePeriods.forEach((period) => {
    const th = document.createElement('th');
    th.scope = 'col';
    th.lang = 'ja';
    renderFurigana(th, period.text, period.kana);
    const zh = document.createElement('span');
    zh.textContent = period.zh;
    th.appendChild(zh);
    headRow.appendChild(th);
  });
  head.appendChild(headRow);

  const body = document.createElement('tbody');
  [...timeRelativeDays, timeEveryDay].forEach((day) => {
    const row = document.createElement('tr');
    const th = document.createElement('th');
    th.scope = 'row';
    th.lang = 'ja';
    renderFurigana(th, day.text, day.kana);
    const zh = document.createElement('span');
    zh.textContent = day.zh;
    th.appendChild(zh);
    row.appendChild(th);
    timePeriods.forEach((period) => {
      const cell = getTimeCell(day.id, period.id);
      const td = document.createElement('td');
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'time-cell-button';
      button.lang = 'ja';
      if (cell.fixed) button.classList.add('is-fixed');
      button.setAttribute('aria-pressed', String(cell.id === timeDaysState.selectedCell));
      button.setAttribute('aria-label', `${cell.zh}：${cell.kana}${cell.fixed ? '（固定說法）' : ''}`);
      renderFurigana(button, cell.text, cell.kana);
      button.addEventListener('click', () => {
        timeDaysState.selectedCell = cell.id;
        renderTimeCellTable();
        renderTimeCellDetail();
        playText(cell.kana);
      });
      td.appendChild(button);
      row.appendChild(td);
    });
    body.appendChild(row);
  });
  table.replaceChildren(head, body);
}

function renderTimeCellDetail() {
  const [dayId, periodId] = timeDaysState.selectedCell.split('-');
  const cell = getTimeCell(dayId, periodId);
  const detail = document.getElementById('timeCellDetail');
  detail.replaceChildren();

  const head = document.createElement('div');
  head.className = 'time-cell-detail-head';
  const word = document.createElement('p');
  word.className = 'time-cell-detail-word';
  word.lang = 'ja';
  renderFurigana(word, cell.text, cell.kana);
  head.append(word, createSpeakerButton(`播放${cell.text}`, cell.kana));
  if (cell.fixed) {
    const badge = document.createElement('span');
    badge.className = 'time-cell-fixed-badge';
    badge.textContent = '固定說法';
    head.appendChild(badge);
  }
  const kana = document.createElement('p');
  kana.className = 'time-cell-detail-kana';
  kana.lang = 'ja';
  kana.textContent = cell.kana;
  const romaji = document.createElement('p');
  romaji.className = 'time-reading-romaji';
  romaji.textContent = cell.romaji;
  const meaning = document.createElement('p');
  meaning.className = 'time-reading-meaning';
  meaning.textContent = cell.zh;
  detail.append(head, kana, romaji, meaning);

  if (cell.alternates.length) {
    const alt = document.createElement('p');
    alt.className = 'time-cell-detail-alt';
    alt.lang = 'ja';
    alt.append('也可以說：');
    cell.alternates.forEach((item, index) => {
      if (index) alt.append('、');
      const ruby = document.createElement('span');
      renderFurigana(ruby, item.text, item.kana);
      alt.appendChild(ruby);
    });
    detail.appendChild(alt);
  }
  if (cell.note) {
    const note = document.createElement('p');
    note.className = 'time-cell-detail-note';
    note.textContent = cell.note;
    detail.appendChild(note);
  }

  // 例句：時態跟著日子走。
  const sentence = buildTimeCellSentence(cell, { variant: randomInteger(0, 3) });
  const example = document.createElement('div');
  example.className = 'time-sentence';
  const copy = document.createElement('div');
  const japanese = document.createElement('p');
  japanese.className = 'time-sentence-japanese';
  japanese.lang = 'ja';
  renderFurigana(japanese, sentence.japanese, sentence.reading);
  const exampleRomaji = document.createElement('p');
  exampleRomaji.className = 'time-reading-romaji';
  exampleRomaji.textContent = sentence.romaji;
  const exampleMeaning = document.createElement('p');
  exampleMeaning.className = 'time-sentence-meaning';
  exampleMeaning.textContent = sentence.zh;
  copy.append(japanese, exampleRomaji, exampleMeaning);
  example.append(copy, createSpeakerButton('播放例句', sentence.reading));
  const tenseNote = document.createElement('p');
  tenseNote.className = 'time-cell-tense-note';
  tenseNote.textContent = cell.tense === 'past'
    ? '過去的事 → 動詞用「〜ました」（否定「〜ませんでした」）。'
    : cell.tense === 'habit'
      ? '每天的習慣 → 動詞用「〜ます」（否定「〜ません」）。'
      : '今天之後要做的事 → 動詞用「〜ます」（否定「〜ません」）。';
  const exampleTitle = document.createElement('h3');
  exampleTitle.textContent = '例句';
  const section = document.createElement('div');
  section.className = 'time-reading-section';
  section.append(exampleTitle, example, tenseNote);
  detail.appendChild(section);
}

// ---------- 練習 ----------

const timeDaysPracticeTypeLabels = {
  relative: '星期推算',
  expression: '選說法',
  tense: '選時態',
  particle: '要不要加に',
  listen: '聽星期'
};

function pickDistinct(pool, count, exclude = []) {
  return shuffleArray(pool.filter((item) => !exclude.includes(item))).slice(0, count);
}

function buildTimeDaysQuestion(type) {
  const base = { type, topic: timeDaysLessonTopicId, mode: `days-${type}` };

  if (type === 'relative') {
    const today = timeWeekdays[randomInteger(0, 6)];
    const day = shuffleArray(timeRelativeDays.filter((item) => item.offset !== 0))[0];
    const answer = timeWeekdays[(today.value - 1 + day.offset + 7) % 7];
    const others = pickDistinct(timeWeekdays, 3, [answer]);
    return {
      ...base,
      topicLesson: 'days',
      japanese: day.text,
      prompt: `如果今天是 ${today.kanji}（${today.zh}），那「${day.text}」是星期幾？`,
      promptSpeak: `きょうは${today.kana}です。${day.kana}は？`,
      choices: shuffleArray([answer, ...others]).map((item) => ({ label: item.kanji, ja: true, correct: item === answer })),
      answerLabel: answer.kanji,
      explanation: `${day.zh}是今天${day.offset > 0 ? '往後' : '往前'} ${Math.abs(day.offset)} 天：${day.text}は${answer.kanji}（${answer.kana}）です。`
    };
  }

  if (type === 'expression') {
    // 只問 朝、晩；同一天的 晩 與 夜 都算對（中文分不太出來）。
    const cells = getAllTimeCells().filter((cell) => cell.practice && cell.period.id !== 'yoru');
    const cell = shuffleArray(cells)[0];
    const yoru = getTimeCell(cell.day.id, 'yoru');
    const accepted = new Set([cell.text, ...cell.alternates.map((item) => item.text)]);
    if (cell.period.id === 'ban') [yoru.text, ...yoru.alternates.map((item) => item.text)].forEach((text) => accepted.add(text));
    const wrongPool = [...new Set(getAllTimeCells().map((item) => item.text))].filter((text) => !accepted.has(text));
    // 干擾選項優先挑同一天或同一時段的說法，比較有鑑別度。
    const related = wrongPool.filter((text) => text.includes(cell.day.text) || text.includes(cell.period.text) || ['けさ', '今晩', '夕べ', '毎朝', '毎晩'].includes(text));
    const wrong = [...new Set([...shuffleArray(related), ...shuffleArray(wrongPool)])].slice(0, 3);
    return {
      ...base,
      topicLesson: 'times-of-day',
      japanese: cell.text,
      prompt: `「${cell.zh}」日文怎麼說？`,
      choices: shuffleArray([cell.text, ...wrong]).map((text) => ({ label: text, ja: true, correct: accepted.has(text) })),
      answerLabel: [...accepted].join('／'),
      explanation: cell.note || `${cell.day.text}＋の＋${cell.period.text} → ${cell.text}（${cell.kana}）。`
    };
  }

  if (type === 'tense') {
    const cells = getAllTimeCells().filter((cell) => cell.practice && !(cell.day.id === 'kyou' && cell.period.id === 'yoru'));
    const cell = shuffleArray(cells)[0];
    const negative = Math.random() < 0.35;
    const form = cell.tense === 'past' ? (negative ? 'masendeshita' : 'mashita') : (negative ? 'masen' : 'masu');
    const sentence = buildTimeCellSentence(cell, { variant: randomInteger(0, 3), form });
    const blank = sentence.japanese.replace(`${sentence.verb.stem}${timeVerbForms[form].text}。`, '＿＿。');
    return {
      ...base,
      topicLesson: 'verbs',
      japanese: `${sentence.verb.stem}${timeVerbForms[form].text}`,
      prompt: `選出正確的動詞形：「${sentence.zh}」`,
      promptJapanese: blank,
      choices: shuffleArray(Object.keys(timeVerbForms)).map((key) => ({
        label: `${sentence.verb.stem}${timeVerbForms[key].text}`, ja: true, correct: key === form
      })),
      answerLabel: `${sentence.verb.stem}${timeVerbForms[form].text}`,
      sentence,
      explanation: `${cell.tense === 'past' ? '過去的事用「〜ました」，否定「〜ませんでした」' : cell.tense === 'habit' ? '每天的習慣用「〜ます」，否定「〜ません」' : '還沒發生的事用「〜ます」，否定「〜ません」'}。`
    };
  }

  if (type === 'particle') {
    // 具體的時刻要加に；おととい～あさって、けさ、今晩、毎朝 等不加。星期可加可不加，不出。
    const useTime = Math.random() < 0.5;
    // 句子的時態跟著日子走（おととい、きのう、けさ、夕べ 用「〜ました」），動詞也配合時段：
    // 早上不配「寝ます」、晚上不配「起きます」（健檢 C-04）。
    let target;
    let lessonId;
    if (useTime) {
      const reading = getClockReading(randomInteger(5, 11) + (Math.random() < 0.5 ? 0 : 12), [0, 30, 15, 10][randomInteger(0, 3)], { withPeriod: false });
      target = { text: reading.kanji, kana: reading.kana, needsNi: true, tense: 'future', period: null };
      lessonId = 'clock-time';
    } else {
      const words = [...timeRelativeDays, timeEveryDay].map((day) => ({ text: day.text, kana: day.kana, tense: day.tense, period: null, lessonId: day.id === 'mai' ? 'times-of-day' : 'days' }))
        .concat(['kyou-asa', 'kyou-ban', 'kinou-ban', 'mai-asa', 'mai-ban'].map((id) => {
          const [dayId, periodId] = id.split('-');
          const cell = getTimeCell(dayId, periodId);
          return { text: cell.text, kana: cell.kana, tense: cell.tense, period: periodId, lessonId: 'times-of-day' };
        }));
      const word = shuffleArray(words)[0];
      target = { ...word, needsNi: false };
      lessonId = word.lessonId;
    }
    const verbs = [['起き', '起床'], ['寝', '睡覺'], ['勉強し', '念書'], ['働き', '工作']]
      .filter(([verb]) => !(target.period === 'asa' && verb === '寝') && !(target.period === 'ban' && verb === '起き'));
    const verb = shuffleArray(verbs)[0];
    const ending = target.tense === 'past' ? 'ました' : 'ます';
    return {
      ...base,
      topicLesson: lessonId,
      japanese: target.text,
      prompt: '括號裡要不要加「に」？',
      promptJapanese: `${target.text}（　）${verb[0]}${ending}。`,
      choices: [
        { label: '加「に」', ja: false, correct: target.needsNi },
        { label: '不加', ja: false, correct: !target.needsNi }
      ],
      answerLabel: target.needsNi ? `${target.text}に${verb[0]}${ending}。` : `${target.text}、${verb[0]}${ending}。`,
      explanation: target.needsNi
        ? '具體的時刻（幾點幾分）是動作發生的時間點，要加「に」。'
        : '「おととい～あさって、けさ、今晩、毎朝、毎晩、毎日」等不是具體的時間點，不加「に」。（星期則是可加可不加。）'
    };
  }

  // listen：聽曜日選中文。
  const answer = timeWeekdays[randomInteger(0, 6)];
  return {
    ...base,
    topicLesson: 'weekdays',
    japanese: answer.kanji,
    prompt: '聽語音，選出是星期幾。',
    speak: answer.kana,
    choices: shuffleArray([answer, ...pickDistinct(timeWeekdays, 3, [answer])]).map((item) => ({ label: item.zh, ja: false, correct: item === answer })),
    answerLabel: `${answer.kanji}（${answer.kana}）＝${answer.zh}`,
    explanation: `${answer.hint}。`
  };
}

function startTimeDaysPractice() {
  const types = shuffleArray(['relative', 'relative', 'expression', 'expression', 'expression', 'tense', 'tense', 'particle', 'listen', 'listen']);
  timeDaysState.practice = {
    questions: types.slice(0, timeDaysPracticeLength).map(buildTimeDaysQuestion),
    index: 0,
    answers: [],
    answered: false,
    startedAt: Date.now()
  };
  document.getElementById('timeDaysPracticeIntro').classList.add('hidden');
  document.getElementById('timeDaysPracticeSummary').classList.add('hidden');
  document.getElementById('timeDaysPracticeQuestion').classList.remove('hidden');
  showTimeDaysQuestion();
  document.getElementById('timeDaysPracticeCard').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function endTimeDaysPractice({ showIntro = true } = {}) {
  if (!timeDaysState.practice) return;
  timeDaysState.practice = null;
  document.getElementById('timeDaysPracticeQuestion').classList.add('hidden');
  if (showIntro) document.getElementById('timeDaysPracticeIntro').classList.remove('hidden');
}

function showTimeDaysQuestion() {
  const practice = timeDaysState.practice;
  const question = practice.questions[practice.index];
  practice.answered = false;
  document.getElementById('timeDaysPracticeProgress').textContent = `第 ${practice.index + 1} / ${practice.questions.length} 題`;
  document.getElementById('timeDaysPracticeType').textContent = timeDaysPracticeTypeLabels[question.type];
  document.getElementById('timeDaysPracticePrompt').textContent = question.prompt;
  const promptJapanese = document.getElementById('timeDaysPracticePromptJapanese');
  promptJapanese.textContent = question.promptJapanese || '';
  promptJapanese.classList.toggle('hidden', !question.promptJapanese);
  document.getElementById('timeDaysPracticeReplay').classList.toggle('hidden', question.type !== 'listen');
  document.getElementById('timeDaysPracticeFeedback').className = 'time-practice-feedback hidden';
  document.getElementById('timeDaysPracticeNext').classList.add('hidden');
  const choices = document.getElementById('timeDaysPracticeChoices');
  choices.classList.toggle('is-two', question.choices.length === 2);
  choices.replaceChildren(...question.choices.map((choice) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'time-practice-choice';
    if (choice.ja) button.lang = 'ja';
    button.textContent = choice.label;
    button.addEventListener('click', () => answerTimeDaysQuestion(choice, button));
    return button;
  }));
  if (question.type === 'listen') playText(question.speak);
}

function answerTimeDaysQuestion(choice, button) {
  const practice = timeDaysState.practice;
  if (!practice || practice.answered) return;
  practice.answered = true;
  const question = practice.questions[practice.index];
  const correct = choice.correct;
  practice.answers.push({ question, correct, selected: choice.label });
  savePracticeAttempt(question, correct, choice.label);

  document.querySelectorAll('#timeDaysPracticeChoices .time-practice-choice').forEach((item, index) => {
    item.disabled = true;
    if (question.choices[index].correct) item.classList.add('is-correct');
  });
  if (!correct) button.classList.add('is-wrong');

  const feedback = document.getElementById('timeDaysPracticeFeedback');
  feedback.className = `time-practice-feedback ${correct ? 'is-correct' : 'is-wrong'}`;
  const verdict = document.createElement('strong');
  verdict.textContent = correct ? '答對了！' : `答錯了，你選的是「${choice.label}」`;
  const answer = document.createElement('p');
  answer.className = 'time-days-answer';
  answer.lang = 'ja';
  answer.textContent = `正確答案：${question.answerLabel}`;
  const explanation = document.createElement('p');
  explanation.className = 'time-practice-answer-detail';
  explanation.textContent = question.explanation;
  feedback.replaceChildren(verdict, answer);
  if (question.sentence) {
    const sentence = document.createElement('p');
    sentence.className = 'time-sentence-japanese';
    sentence.lang = 'ja';
    const sentenceText = document.createElement('span');
    renderFurigana(sentenceText, question.sentence.japanese, question.sentence.reading);
    sentence.append(sentenceText, createSpeakerButton('播放例句', question.sentence.reading));
    feedback.appendChild(sentence);
  }
  feedback.appendChild(explanation);

  const next = document.getElementById('timeDaysPracticeNext');
  next.textContent = practice.index + 1 < practice.questions.length ? '下一題' : '看結果';
  next.classList.remove('hidden');
  next.focus();
}

function goToNextTimeDaysQuestion() {
  const practice = timeDaysState.practice;
  if (!practice) return;
  if (practice.index + 1 < practice.questions.length) {
    practice.index += 1;
    showTimeDaysQuestion();
    return;
  }
  const { answers, startedAt } = practice;
  endTimeDaysPractice({ showIntro: false });
  recordPracticeSessionComplete('topic', answers, startedAt, { timeTool: 'days' });

  const correctCount = answers.filter((answer) => answer.correct).length;
  document.getElementById('timeDaysPracticeScore').textContent = `答對 ${correctCount} / ${answers.length} 題`;
  document.getElementById('timeDaysPracticeSummaryRows').replaceChildren(...answers.map(({ question, correct, selected }) => {
    const row = document.createElement('tr');
    const cells = [
      timeDaysPracticeTypeLabels[question.type],
      question.promptJapanese || question.prompt,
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
  document.getElementById('timeDaysPracticeSummary').classList.remove('hidden');
}

function setupTimeDays() {
  document.getElementById('timeDaysRandomShift').addEventListener('click', () => {
    // 換成另一個星期幾（不會和目前相同）。
    timeDaysState.shift += randomInteger(1, 6);
    if (getTimeWeekday(getTimeDayDate(0)).value === getTimeWeekday(new Date()).value) timeDaysState.shift = 0;
    renderTimeDays();
  });
  document.getElementById('timeDaysResetShift').addEventListener('click', () => {
    timeDaysState.shift = 0;
    renderTimeDays();
  });
  document.getElementById('timeDaysPracticeStart').addEventListener('click', startTimeDaysPractice);
  document.getElementById('timeDaysPracticeRestart').addEventListener('click', startTimeDaysPractice);
  document.getElementById('timeDaysPracticeQuit').addEventListener('click', () => endTimeDaysPractice());
  document.getElementById('timeDaysPracticeNext').addEventListener('click', goToNextTimeDaysQuestion);
  document.getElementById('timeDaysPracticeReplay').addEventListener('click', () => {
    const question = timeDaysState.practice?.questions[timeDaysState.practice.index];
    if (question?.speak) playText(question.speak);
  });
  document.getElementById('timePeriodColumnNote').textContent = timePeriodColumnNote;
}
