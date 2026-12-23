// ---- 大考 ----
// 跨多個主題的大型考試，資料在 data/major-exams.js，主題目錄最上方的橫幅進入。
// 題目與作答都是純資料（不含 DOM），作答中隨時暫存到 localStorage，關掉視窗或重新整理後可以接著寫。
// 判分、斷詞、作答格與統計長條共用 js/exam.js 的函式；排在 js/exam.js 之後、app.js 之前載入。
const majorExamResultsKey = 'kana-major-exam-results-v1';
// 改完的考卷，所有大考合計只留最近 10 份（同主題考卷的作答紀錄）。
const majorExamReviewsKey = 'kana-major-exam-reviews-v1';
// 還沒交卷的作答：{ 大考 id: { questions, startedAt, elapsed, sessions } }。
const majorExamDraftsKey = 'kana-major-exam-drafts-v1';
const majorExamBlankCount = 3;
const majorExamChoicePoints = 2;
const majorExamParticles = ['は', 'が', 'の', 'も', 'か', 'を', 'に', 'へ', 'で', 'と', 'から', 'まで', 'でも'];
// 各題型的名稱與說明；題數、配分、扣分寫在每份大考的 parts（沒寫就用 majorExamDefaultParts）。
// 統計表也照這個順序列出各題型。
const majorExamPartInfo = {
  romaji: { title: '羅馬拼音轉假名', short: '假名辨識', note: () => '選出羅馬拼音對應的假名' },
  convert: { title: '平假名／片假名轉換', short: '假名轉換', note: () => '逐字轉換，長音照原本的字寫' },
  word: { title: '單字中翻日', short: '單字', note: (part) => `錯一個字扣 ${part.penalty} 分` },
  dialog: {
    title: '填空與翻譯',
    short: '填空與翻譯',
    note: (part, exam) => `每格 1 分＋中文 2 分；（　）填助詞${hasMajorExamNothingBlanks(exam) ? '，不用填助詞的寫 X' : ''}，＿＿填其他詞`
  },
  translate: { title: '句子中翻日', short: '中翻日', note: (part) => `錯一個詞扣 ${part.penalty} 分` }
};
const majorExamPartTypes = Object.keys(majorExamPartInfo);
// 第 1～2 課大考的題型（之前所有大考共用）。
const majorExamDefaultParts = [
  { type: 'romaji', count: 10, points: 2 },
  { type: 'convert', count: 10, points: 2 },
  { type: 'word', count: 10, points: 3, penalty: 2 },
  { type: 'dialog', count: 4 },
  { type: 'translate', count: 2, points: 5, penalty: 1 }
];
const majorExamNumerals = ['一', '二', '三', '四', '五', '六', '七', '八'];

// 這份大考的各部分，加上標題（一、二…依順序編號）與說明。填空題每題固定 3 格＋中文。
function getMajorExamParts(exam) {
  return (exam?.parts || majorExamDefaultParts).map((part, index) => {
    const info = majorExamPartInfo[part.type];
    const filled = { ...part, points: part.type === 'dialog' ? majorExamBlankCount + majorExamChoicePoints : part.points };
    return { ...filled, title: `${majorExamNumerals[index]}、${info.title}`, short: info.short, note: info.note(filled, exam) };
  });
}

// 「不用填」的空格：題庫寫 {X}（或 {は;X} 這類分號後的 X），作答寫 X、x、×、✕ 都算。
const majorExamNothingMark = 'X';
const isMajorExamNothingAnswer = (text) => /^[xX×✕✖]$/u.test(normalizeExamAnswer(text));
const hasMajorExamNothingBlanks = (exam) => Boolean(exam?.dialogs?.some((dialog) => /[{;]X[;#|}]/u.test(`${dialog.a}${dialog.b}`)));
// 第一部分的干擾項：把詞裡的一個音換成長得像或容易念混的寫法。
const majorExamSpecialSwaps = {
  ファ: ['ハ', 'フア'], フィ: ['ヒ', 'フイ'], フェ: ['ヘ', 'フエ'], フォ: ['ホ', 'フオ'],
  ティ: ['チ', 'テイ'], ディ: ['ジ', 'デイ'], デュ: ['ジュ', 'デユ'], トゥ: ['ツ', 'トウ'],
  ウィ: ['イ', 'ウイ'], ウェ: ['エ', 'ウエ'], ウォ: ['オ', 'ウオ'],
  シェ: ['セ', 'シエ'], ジェ: ['ゼ', 'ジエ'], チェ: ['テ', 'チエ'], ヴァ: ['バ', 'ブア'], ツァ: ['サ', 'ツア']
};
const majorExamLookalikes = [
  ['シ', 'ツ'], ['ソ', 'ン'], ['ク', 'ワ', 'ウ'], ['ナ', 'メ'], ['チ', 'テ'], ['コ', 'ユ'], ['ル', 'レ'], ['ヌ', 'ス'],
  ['マ', 'ア'], ['セ', 'ヤ'], ['ロ', 'コ'], ['ド', 'ト'], ['ジ', 'シ'], ['バ', 'パ'], ['ビ', 'ピ'], ['ブ', 'プ'], ['ベ', 'ペ'], ['ボ', 'ポ'],
  ['ぬ', 'め'], ['ね', 'れ', 'わ'], ['る', 'ろ'], ['さ', 'ち'], ['き', 'さ'], ['は', 'ほ'], ['い', 'り'], ['あ', 'お'],
  ['ま', 'も'], ['こ', 'に'], ['し', 'つ'], ['ど', 'と'], ['じ', 'し'], ['ば', 'ぱ'], ['び', 'ぴ'], ['ぶ', 'ぷ'], ['べ', 'ぺ'], ['ぼ', 'ぽ']
];

const majorExamState = {
  exam: null,
  questions: [],
  submitted: false,
  reviewing: false,
  date: null,
  startedAt: null,
  // 作答時間只算視窗開著的時間（毫秒）；分好幾次寫完時逐次累加。
  elapsed: 0,
  sessionStart: null,
  sessions: 1,
  resultIndex: -1,
  // 這個分頁最後讀到或寫入的暫存版本（暫存的 savedAt）；被動存檔時用來判斷別的分頁有沒有改過。
  draftSavedAt: null
};

const toMajorExamKatakana = (text) => text.replace(/[ぁ-ゖ]/gu, (char) => String.fromCharCode(char.charCodeAt(0) + 0x60));
const toMajorExamHiragana = (text) => text.replace(/[ァ-ヶ]/gu, (char) => String.fromCharCode(char.charCodeAt(0) - 0x60));
// 拆成「音」：小寫的ャュョァィゥェォ併入前一個字；っ、ー各自算一個。
const splitMajorExamMorae = (text) => text.match(/.[ぁぃぅぇぉゃゅょゎァィゥェォャュョヮ]?/gu) || [];

function getMajorExamTopics(exam, topicIds = exam.topicIds) {
  return topicIds.map((id) => topicModules.find((topic) => topic.id === id)).filter(Boolean);
}

// 數字上限：第 1～2 課大考最多兩位數（沒寫 maxNumber 時是 99）；文字裡的阿拉伯數字（1,000 去掉逗號）都不能超過。
const getMajorExamMaxNumber = (exam) => (Number.isFinite(exam?.maxNumber) ? exam.maxNumber : 99);
const isMajorExamSmallNumber = (text = '', max = 99) => (text.match(/\d[\d,]*/g) || []).every((digits) => Number(digits.replace(/,/g, '')) <= max);

function getMajorExamItems(exam, topicIds = exam.topicIds) {
  const max = getMajorExamMaxNumber(exam);
  return getMajorExamTopics(exam, topicIds).flatMap((topic) => topic.lessons.flatMap((lesson) => lesson.items
    .filter((item) => isMajorExamSmallNumber(item.meaning, max))
    .map((item) => ({ item, topic }))));
}

function getMajorExamKanaVariants(word) {
  const morae = splitMajorExamMorae(word);
  const variants = new Set();
  morae.forEach((mora, index) => {
    const options = [...(majorExamSpecialSwaps[mora] || [])];
    // 小字寫成大字（シャ→シヤ、ッ→ツ）：小寫假名的字碼都比大寫少 1。
    if (mora.length === 2 && !majorExamSpecialSwaps[mora]) options.push(mora[0] + String.fromCharCode(mora.charCodeAt(1) + 1));
    if (mora === 'っ' || mora === 'ッ') options.push(String.fromCharCode(mora.charCodeAt(0) + 1));
    if (mora === 'ー') options.push('');
    majorExamLookalikes.filter((group) => group.includes(mora[0])).forEach((group) => {
      group.filter((other) => other !== mora[0]).forEach((other) => options.push(other + mora.slice(1)));
    });
    options.forEach((option) => variants.add([...morae.slice(0, index), option, ...morae.slice(index + 1)].join('')));
  });
  variants.delete(word);
  return [...variants];
}

// 一、羅馬拼音轉假名：片假名特殊音詞 4 題、範圍內的片假名詞 3 題、平假名詞 3 題，都是選擇題。
function buildMajorExamRomajiQuestions(exam, usedReadings) {
  const items = getMajorExamItems(exam);
  const unique = (list) => [...new Map(list.map((entry) => [entry.word, entry])).values()];
  const special = shuffleArray(katakanaSpecialSounds).map((sound) => shuffleArray(sound.words)[0]);
  const katakana = unique(items.filter(({ item }) => /^[ァ-ヶー]+$/u.test(item.reading)).map(({ item }) => ({ word: item.reading, romaji: item.romaji })));
  // 平假名詞不取數字主題，免得大半都是數字。
  const hiragana = unique(items
    .filter(({ item, topic }) => topic.id !== 'numbers' && /^[ぁ-ゖ]{3,8}$/u.test(item.reading))
    .map(({ item }) => ({ word: item.reading, romaji: item.romaji })));
  const questions = [];
  [[special, 4], [shuffleArray(katakana), 3], [shuffleArray(hiragana), 3]].forEach(([source, count]) => {
    let added = 0;
    source.forEach((entry) => {
      if (added >= count || usedReadings.has(entry.word)) return;
      const variants = getMajorExamKanaVariants(entry.word);
      if (variants.length < 3) return;
      usedReadings.add(entry.word);
      added += 1;
      questions.push({
        type: 'romaji',
        romaji: entry.romaji.toLowerCase(),
        answer: entry.word,
        script: /[ァ-ヶ]/u.test(entry.word) ? '片假名' : '平假名',
        choices: shuffleArray([entry.word, ...shuffleArray(variants).slice(0, 3)]),
        selected: null,
        points: 2,
        score: 0
      });
    });
  });
  return questions;
}

// 二、平假名／片假名轉換：各 5 題。片假名轉平假名不出有「ー」或特殊音小字的詞（轉成平假名不自然）。
function buildMajorExamConvertQuestions(exam, usedReadings) {
  const readings = [...new Set(getMajorExamItems(exam)
    .filter(({ topic }) => topic.id !== 'numbers')
    .map(({ item }) => item.reading))];
  const hiragana = shuffleArray(readings.filter((reading) => /^[ぁ-ゖ]{2,7}$/u.test(reading)));
  const katakana = shuffleArray(readings.filter((reading) => /^[ァ-ヶ]{2,8}$/u.test(reading) && !/[ァィゥェォヮ]/u.test(reading)));
  const pick = (source, count, toKatakana) => source.filter((reading) => !usedReadings.has(reading)).slice(0, count).map((reading) => {
    usedReadings.add(reading);
    return {
      type: 'convert',
      direction: toKatakana ? '片假名' : '平假名',
      prompt: reading,
      answer: toKatakana ? toMajorExamKatakana(reading) : toMajorExamHiragana(reading),
      input: '',
      points: 2,
      score: 0
    };
  });
  return shuffleArray([...pick(hiragana, 5, true), ...pick(katakana, 5, false)]);
}

// 單字中翻日：規則同主題考卷（中文相同的詞都算對），已在前面部分出現的讀音不出。
// 範圍是大考的 wordTopicIds（沒寫就是 topicIds）。
function buildMajorExamWordQuestions(exam, usedReadings, part) {
  const allItems = topicModules.flatMap((topic) => topic.lessons.flatMap((lesson) => lesson.items));
  const usedMeanings = new Set();
  const questions = [];
  shuffleArray(getMajorExamItems(exam, exam.wordTopicIds || exam.topicIds)).forEach(({ item, topic }) => {
    if (questions.length >= part.count || usedReadings.has(item.reading) || usedMeanings.has(item.meaning)) return;
    if (/[〜～]/u.test(item.japanese)) return;
    if (!topic.examAllowLongWords && (/[。？?！!]/u.test(item.japanese) || item.reading.length > 8)) return;
    usedReadings.add(item.reading);
    usedMeanings.add(item.meaning);
    questions.push({
      type: 'word',
      meaning: item.meaning,
      japanese: item.japanese,
      reading: item.reading,
      accepted: [...new Set(allItems
        .filter((other) => other.meaning === item.meaning)
        .flatMap((other) => [other.japanese, other.reading])
        .map(normalizeExamAnswer)
        .filter(Boolean))],
      writings: allItems.filter((other) => other.meaning === item.meaning).map((other) => [other.japanese, other.reading]),
      input: '',
      points: part.points,
      penalty: part.penalty,
      score: 0
    });
  });
  return questions;
}

// 對話文字拆成片段：一般文字、[漢字|かな] 標音、{答案} 空格（結尾 #標籤 見 buildMajorExamDialogQuestions）。
function parseMajorExamDialogText(text) {
  const pieces = [];
  let lastIndex = 0;
  text.replace(/\[([^|\]]+)\|([^\]]+)\]|\{([^}]+)\}/g, (match, rubyText, rubyReading, blank, offset) => {
    if (offset > lastIndex) pieces.push({ text: text.slice(lastIndex, offset) });
    if (blank) {
      const [, body, group = ''] = blank.match(/^(.*?)(?:#(\w+))?$/u);
      const [main, others = ''] = body.split('|');
      const [reading, ...alternatives] = others.split(';');
      const [first, ...rest] = main.split(';');
      // {X}：這裡不用填任何字。沒挖空時什麼都不顯示，挖空時顯示成助詞的（　），答案寫 X。
      const nothing = first === majorExamNothingMark;
      pieces.push({
        text: nothing ? '' : first,
        reading: reading || '',
        accepted: [first, reading, ...rest, ...alternatives].filter(Boolean),
        isBlank: true,
        group,
        ...(nothing ? { nothing: true } : {})
      });
    } else {
      pieces.push({ text: rubyText, reading: rubyReading });
    }
    lastIndex = offset + match.length;
    return match;
  });
  if (lastIndex < text.length) pieces.push({ text: text.slice(lastIndex) });
  return pieces;
}

// 名詞替換：dialog.swap 是幾組完整的替換值（'漢字|かな|中文'），每次抽一組。
// <key> 在空格裡換成「漢字|かな」，其他日文換成標音，中文與干擾選項換成中文。
function applyMajorExamSwap(dialog) {
  if (!dialog.swap) return dialog;
  const values = Object.fromEntries(Object.entries(shuffleArray(dialog.swap)[0]).map(([key, value]) => {
    const [japanese, reading = '', zh = japanese] = value.split('|');
    return [key, { japanese, reading, zh }];
  }));
  const ja = (text) => text
    .replace(/\{<(\w+)>/g, (match, key) => `{${values[key].japanese}${values[key].reading ? `|${values[key].reading}` : ''}`)
    .replace(/<(\w+)>/g, (match, key) => (values[key].reading ? `[${values[key].japanese}|${values[key].reading}]` : values[key].japanese));
  const zh = (text) => text.replace(/<(\w+)>/g, (match, key) => values[key].zh);
  return { ...dialog, a: ja(dialog.a), b: ja(dialog.b), zh: zh(dialog.zh), wrong: dialog.wrong.map(zh) };
}

// 上一次交卷的考卷出過哪幾組對話（題庫的索引）。
function getRecentMajorExamDialogs(exam) {
  const latest = loadMajorExamReviews()
    .filter((review) => review.examId === exam.id)
    .sort((first, second) => String(second.date).localeCompare(String(first.date)))[0];
  return new Set((latest ? latest.questions : []).filter((question) => question.type === 'dialog' && Number.isInteger(question.source)).map((question) => question.source));
}

// 填空與翻譯：從題庫抽題（優先抽上次沒出過的），在 A、B 的可挖空格中隨機挖 3 格，其餘照常顯示。
// 標籤相同的空格互為線索（例如 A 的も與 B 的も），最多只挖其中一個，確保每格都推敲得出來。
function buildMajorExamDialogQuestions(exam, usedReadings, part) {
  const recent = getRecentMajorExamDialogs(exam);
  const indexes = shuffleArray(exam.dialogs.map((dialog, index) => index));
  const picked = [...indexes.filter((index) => !recent.has(index)), ...indexes.filter((index) => recent.has(index))].slice(0, part.count);
  return picked.map((source) => {
    const dialog = applyMajorExamSwap(exam.dialogs[source]);
    const lines = [parseMajorExamDialogText(dialog.a), parseMajorExamDialogText(dialog.b)];
    const usedGroups = new Set();
    const chosen = new Set();
    shuffleArray(lines.flat().filter((piece) => piece.isBlank)).forEach((piece) => {
      if (chosen.size >= majorExamBlankCount || (piece.group && usedGroups.has(piece.group))) return;
      chosen.add(piece);
      if (piece.group) usedGroups.add(piece.group);
    });
    const [a, b] = lines.map((pieces) => pieces.map((piece) => {
      if (!piece.isBlank) return piece;
      if (!chosen.has(piece)) return { text: piece.text, reading: piece.reading };
      return {
        text: piece.text,
        reading: piece.reading,
        accepted: piece.accepted,
        isBlank: true,
        particle: Boolean(piece.nothing) || majorExamParticles.includes(piece.text),
        ...(piece.nothing ? { nothing: true } : {}),
        input: '',
        correct: false
      };
    }));
    return {
      type: 'dialog',
      source,
      a,
      b,
      zh: dialog.zh,
      choices: shuffleArray([dialog.zh, ...dialog.wrong]),
      selected: null,
      points: majorExamBlankCount + majorExamChoicePoints,
      score: 0
    };
  });
}

// 對話的兩行片段。舊的暫存考卷 B 是字串（沒有空格），在這裡轉成片段。
function getMajorExamDialogLines(question) {
  if (typeof question.b === 'string') question.b = parseMajorExamDialogText(question.b);
  return [['A', question.a], ['B', question.b]];
}

const getMajorExamDialogBlanks = (question) => getMajorExamDialogLines(question).flatMap(([, pieces]) => pieces.filter((piece) => piece.isBlank));

// 樣板去掉標音與可省略部分後的長度（欄位算 2 個字）。
const getMajorExamPatternLength = (template) => template.replace(/\([^)]*\)/g, '').replace(/\[([^|\]]+)\|[^\]]+\]/g, '$1').replace(/\{\w+(?::\w+)?\}/g, '〇〇').length;
// 句子種類：對話（有「」）、長句（14 字以上）、短句。
const getMajorExamPatternKind = (pattern) => (pattern.ja.includes('「') ? 'dialog' : getMajorExamPatternLength(pattern.ja) >= 14 ? 'long' : 'short');

// 填好樣板；金額等隨機數字可能超過上限，多抽幾次，抽不到回傳 null。
function fillMajorExamPattern(pattern, pool, max) {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    const values = fillSentencePattern(pattern, pool);
    if (values && Object.values(values).every((word) => isMajorExamSmallNumber(word.zh, max))) return values;
  }
  return null;
}

// 第 1～2 課大考：只從範圍內的長句（對話或 14 字以上）出題，盡量來自不同主題。
function pickMajorExamLongSentences(exam, part, topics, pool) {
  const max = getMajorExamMaxNumber(exam);
  const candidates = shuffleArray(topics.flatMap((topic) => (topic.sentencePatterns || [])
    .filter((pattern) => getMajorExamPatternKind(pattern) !== 'short')
    .map((pattern) => ({ pattern, topic }))));
  const picked = [];
  const ordered = [...candidates.filter((candidate, index) => candidates.findIndex((other) => other.topic === candidate.topic) === index), ...candidates];
  for (const { pattern } of ordered) {
    if (picked.length >= part.count) break;
    if (picked.some((question) => question.pattern === pattern)) continue;
    const values = fillMajorExamPattern(pattern, pool, max);
    if (values) picked.push({ pattern, values });
  }
  return picked;
}

// 長短句混合（parts 的 translate 寫了 kinds 時）：
//   kinds        各種句子的題數，例如 { dialog: 2, long: 4, short: 4 }
//   mainTopicIds 主要範圍（例如第 3～5 課），至少出 mainCount 題，其餘來自 topicIds 裡較早的主題
//   required     必出題 [{ slot, category }]，例如五位數金額（同主題考卷的 examRequiredSentences）
// 短句少於 8 個字的不出（太簡單）。同一主題最多出 perTopic 題。湊不滿時放寬限制補齊。
function pickMajorExamMixedSentences(exam, part, topics, pool) {
  const max = getMajorExamMaxNumber(exam);
  const mainIds = new Set(part.mainTopicIds || exam.topicIds);
  const candidates = shuffleArray(topics.flatMap((topic) => (topic.sentencePatterns || [])
    .filter((pattern) => getMajorExamPatternLength(pattern.ja) >= 8)
    .map((pattern) => ({ pattern, topic, kind: getMajorExamPatternKind(pattern), main: mainIds.has(topic.id) }))));
  const mainCount = part.mainCount ?? part.count;
  const perTopic = part.perTopic ?? part.count;
  const picked = [];
  const counts = { kind: {}, topic: new Map(), main: 0, other: 0 };
  const add = (candidate, values) => {
    picked.push({ pattern: candidate.pattern, values });
    counts.kind[candidate.kind] = (counts.kind[candidate.kind] || 0) + 1;
    counts.topic.set(candidate.topic, (counts.topic.get(candidate.topic) || 0) + 1);
    counts[candidate.main ? 'main' : 'other'] += 1;
  };
  const fits = (candidate) => (counts.kind[candidate.kind] || 0) < (part.kinds[candidate.kind] || 0)
    && (counts.topic.get(candidate.topic) || 0) < perTopic
    && (candidate.main ? true : counts.other < part.count - mainCount);

  (part.required || []).forEach((requirement) => {
    const options = candidates.filter((candidate) => candidate.pattern.slots[requirement.slot]);
    for (const candidate of [...options.filter(fits), ...options]) {
      const override = { ...candidate.pattern, slots: { ...candidate.pattern.slots, [requirement.slot]: requirement.category } };
      const values = fillSentencePattern(override, pool);
      if (values && !picked.some((item) => item.pattern === candidate.pattern)) {
        add(candidate, values);
        return;
      }
    }
  });
  // 第一輪照所有限制挑；第二輪只限制「非主要範圍」的題數；第三輪什麼都不限，補滿為止。
  const passes = [fits, (candidate) => candidate.main || counts.other < part.count - mainCount, () => true];
  passes.forEach((accept) => {
    candidates.forEach((candidate) => {
      if (picked.length >= part.count || picked.some((item) => item.pattern === candidate.pattern) || !accept(candidate)) return;
      const values = fillMajorExamPattern(candidate.pattern, pool, max);
      if (values) add(candidate, values);
    });
  });
  return shuffleArray(picked);
}

// 句子中翻日。
function buildMajorExamTranslateQuestions(exam, usedReadings, part) {
  const topics = getMajorExamTopics(exam);
  const pool = getSentenceWordPool(topics[topics.length - 1]);
  const picked = part.kinds ? pickMajorExamMixedSentences(exam, part, topics, pool) : pickMajorExamLongSentences(exam, part, topics, pool);
  return picked.map(({ pattern, values }) => {
    const zh = renderSentenceChinese(pattern.zh, values);
    const synonyms = getExamSlotSynonyms(pattern, values, pool);
    const lines = buildExamSentenceLines(pattern.ja, values, synonyms);
    const zhLines = zh.match(/「[^」]*」/g);
    const prompts = lines.length > 1 && zhLines && zhLines.length === lines.length ? zhLines.map((line) => line.slice(1, -1)) : [zh];
    const grouped = lines.length === prompts.length ? lines : [lines.flat()];
    const alternatives = getExamAlternativeLines(pattern, values, synonyms, grouped.length);
    return {
      type: 'translate',
      pattern,
      zh,
      lines: grouped.map((tokens, index) => ({ tokens, prompt: prompts[index], input: '', wrong: [], alternatives: alternatives.map((alternative) => alternative[index]) })),
      points: part.points,
      penalty: part.penalty,
      score: 0
    };
  });
}

const majorExamBuilders = {
  romaji: buildMajorExamRomajiQuestions,
  convert: buildMajorExamConvertQuestions,
  word: buildMajorExamWordQuestions,
  dialog: buildMajorExamDialogQuestions,
  translate: buildMajorExamTranslateQuestions
};

// 依大考的各部分依序出題；前面部分用過的讀音記在 usedReadings，後面不重複出。
function buildMajorExam(exam) {
  const usedReadings = new Set();
  return getMajorExamParts(exam).flatMap((part) => majorExamBuilders[part.type](exam, usedReadings, part));
}

function loadMajorExamStore(key, fallback) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || 'null');
    return parsed && typeof parsed === 'object' && Array.isArray(parsed) === Array.isArray(fallback) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function saveMajorExamStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

// 內層壞掉的紀錄在讀取時略過（健檢 D-02）。暫存作答的題目格式複雜，用實際計數試一次，丟出例外就不接著寫。
const loadMajorExamResults = () => Object.fromEntries(Object.entries(loadMajorExamStore(majorExamResultsKey, {}))
  .filter(([, results]) => Array.isArray(results))
  .map(([examId, results]) => [examId, results.filter((result) => isPlainObject(result) && Number.isFinite(result.score))]));
const loadMajorExamReviews = () => loadMajorExamStore(majorExamReviewsKey, [])
  .filter((review) => isPlainObject(review) && typeof review.examId === 'string' && Array.isArray(review.questions));
const loadMajorExamDrafts = () => filterObjectEntries(loadMajorExamStore(majorExamDraftsKey, {}), (draft) => {
  if (!isPlainObject(draft) || !Array.isArray(draft.questions) || !draft.questions.every(isPlainObject)) return false;
  try {
    countMajorExamAnswers(draft.questions);
    countMajorExamFields(draft.questions);
    return true;
  } catch {
    return false;
  }
});

// 這次開著的時間在電腦時間往回調過時當 0，不讓作答時間變成負數（健檢 E-05）。
function getMajorExamElapsed() {
  return Math.max(0, majorExamState.elapsed) + (majorExamState.sessionStart ? Math.max(0, Date.now() - majorExamState.sessionStart) : 0);
}

// 暫存作答：每次作答都存，關掉分頁也不會掉。
// passive：關視窗、關分頁這類不是使用者在作答的存檔。這時如果暫存已經被刪掉（交卷或放棄重考，可能在別的分頁），
// 或別的分頁存過比較新的作答，就不寫，免得把已交卷的考卷寫回暫存，或用舊作答蓋掉新的。
function saveMajorExamDraft({ passive = false } = {}) {
  if (!majorExamState.exam || majorExamState.submitted) return;
  const drafts = loadMajorExamDrafts();
  const stored = drafts[majorExamState.exam.id];
  if (passive) {
    if (!stored && majorExamState.draftSavedAt) return;
    if (stored && (Number(stored.savedAt) || 0) > (majorExamState.draftSavedAt || 0)) return;
  }
  const savedAt = Date.now();
  drafts[majorExamState.exam.id] = {
    questions: serializeMajorExamQuestions(majorExamState.questions),
    startedAt: majorExamState.startedAt,
    elapsed: getMajorExamElapsed(),
    sessions: majorExamState.sessions,
    savedAt
  };
  saveMajorExamStore(majorExamDraftsKey, drafts);
  majorExamState.draftSavedAt = savedAt;
}

function removeMajorExamDraft(examId) {
  const drafts = loadMajorExamDrafts();
  delete drafts[examId];
  saveMajorExamStore(majorExamDraftsKey, drafts);
}

function countMajorExamAnswers(questions) {
  return questions.reduce((count, question) => {
    if (question.type === 'romaji') return count + (question.selected ? 1 : 0);
    if (question.type === 'dialog') {
      return count + getMajorExamDialogBlanks(question).filter((piece) => piece.input.trim()).length + (question.selected ? 1 : 0);
    }
    if (question.type === 'translate') return count + question.lines.filter((line) => line.input.trim()).length;
    return count + (question.input.trim() ? 1 : 0);
  }, 0);
}

function countMajorExamFields(questions) {
  return questions.reduce((count, question) => {
    if (question.type === 'dialog') return count + getMajorExamDialogBlanks(question).length + 1;
    if (question.type === 'translate') return count + question.lines.length;
    return count + 1;
  }, 0);
}

// ---- 畫面 ----

function renderMajorExamDialogText(container, pieces, { wrongIndexes = new Set(), markBlanks = false, kana = false } = {}) {
  pieces.forEach((piece, index) => {
    const span = document.createElement('span');
    if (markBlanks && piece.isBlank) span.className = `topic-exam-token major-exam-filled${wrongIndexes.has(index) ? ' is-wrong' : ''}`;
    // 不用填的空格：原句裡顯示成（X），讓人看得出這格答案是「不填」。
    if (markBlanks && piece.isBlank && piece.nothing) {
      span.classList.add('is-nothing');
      span.textContent = `（${majorExamNothingMark}）`;
    } else if (piece.reading && kana) span.textContent = piece.reading;
    else if (piece.reading) renderFurigana(span, piece.text, piece.reading);
    else span.textContent = piece.text;
    container.appendChild(span);
  });
}

function createMajorExamChoices(question, number, labelForChoice = (choice) => choice) {
  const choices = document.createElement('div');
  choices.className = `topic-exam-choices${question.type === 'romaji' ? ' major-exam-kana-choices' : ''}`;
  question.choiceInputs = question.choices.map((choice) => {
    const label = document.createElement('label');
    label.className = 'topic-exam-choice';
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = `major-exam-choice-${number}`;
    radio.value = choice;
    radio.checked = question.selected === choice;
    radio.addEventListener('change', () => {
      question.selected = choice;
      saveMajorExamDraft();
    });
    const text = document.createElement('span');
    if (question.type === 'romaji') text.lang = 'ja';
    text.textContent = labelForChoice(choice);
    label.append(radio, text);
    choices.appendChild(label);
    return radio;
  });
  return choices;
}

function bindMajorExamInput(input, target, key = 'input') {
  input.value = target[key] || '';
  // 接著寫的暫存裡有阿拉伯數字時也要提醒；作答框放進畫面後才加得上提示。
  if (hasExamArabicDigits(input.value)) requestAnimationFrame(() => updateExamDigitHint(input));
  input.addEventListener('input', () => {
    target[key] = input.value;
    saveMajorExamDraft();
  });
  return input;
}

function renderMajorExam() {
  const body = document.getElementById('majorExamBody');
  body.replaceChildren();
  let number = 0;
  getMajorExamParts(majorExamState.exam).forEach((part) => {
    const questions = majorExamState.questions.filter((question) => question.type === part.type);
    if (!questions.length) return;
    const { section } = createExamSection(part.title, `${questions.length} 題 · 每題 ${part.points} 分；${part.note}`);
    questions.forEach((question) => {
      number += 1;
      const element = document.createElement('div');
      element.className = `topic-exam-question topic-exam-question--${question.type}`;
      const marker = document.createElement('span');
      marker.className = 'topic-exam-number';
      marker.textContent = String(number);
      const content = document.createElement('div');
      content.className = 'topic-exam-question-content';
      const result = document.createElement('div');
      result.className = 'topic-exam-result hidden';
      element.append(marker, content);
      question.element = element;
      question.resultElement = result;
      renderMajorExamQuestion(question, content, number);
      content.appendChild(result);
      section.appendChild(element);
    });
    body.appendChild(section);
  });
}

function renderMajorExamQuestion(question, content, number) {
  const prompt = document.createElement('p');
  prompt.className = 'topic-exam-prompt';

  if (question.type === 'romaji') {
    const romaji = document.createElement('span');
    romaji.className = 'major-exam-romaji';
    romaji.textContent = question.romaji;
    const tag = document.createElement('span');
    tag.className = 'topic-exam-source';
    tag.textContent = question.script;
    prompt.append(romaji, tag);
    content.append(prompt, createMajorExamChoices(question, number));
    return;
  }

  if (question.type === 'convert') {
    const kana = document.createElement('span');
    kana.className = 'major-exam-kana-prompt';
    kana.lang = 'ja';
    kana.textContent = question.prompt;
    const tag = document.createElement('span');
    tag.className = 'topic-exam-source';
    tag.textContent = `寫成${question.direction}`;
    prompt.append(kana, tag);
    question.inputElement = bindMajorExamInput(createExamInput(`第 ${number} 題作答`), question);
    content.append(prompt, question.inputElement);
    return;
  }

  if (question.type === 'word') {
    prompt.textContent = question.meaning;
    question.inputElement = bindMajorExamInput(createExamInput(`第 ${number} 題作答`), question);
    content.append(prompt, question.inputElement);
    return;
  }

  if (question.type === 'dialog') {
    const lines = document.createElement('div');
    lines.className = 'major-exam-dialog-lines furigana-always';
    lines.lang = 'ja';
    let blankNumber = 0;
    // 題庫可設 kana: true（第 3～5 課大考）：作答時日文全部寫假名、不寫漢字，日期、時間要自己念得懂才選得出中文；交卷後的原句照樣是漢字加標音。
    const kana = getMajorExamParts(majorExamState.exam).find((part) => part.type === 'dialog')?.kana === true;
    getMajorExamDialogLines(question).forEach(([speaker, pieces]) => {
      const line = document.createElement('div');
      line.className = 'topic-exam-line';
      const text = document.createElement('p');
      text.className = 'major-exam-dialog-text';
      pieces.forEach((piece) => {
        if (!piece.isBlank) {
          renderMajorExamDialogText(text, [piece], { kana });
          return;
        }
        blankNumber += 1;
        const input = createExamInput(`第 ${number} 題第 ${blankNumber} 格（${piece.particle ? '助詞' : '詞彙'}）`);
        input.classList.add('major-exam-blank', piece.particle ? 'is-particle' : 'is-word');
        input.style.width = `${Math.max(piece.particle ? 1.6 : 3, Array.from(kana && piece.reading ? piece.reading : piece.text).length * 1.15 + 1.2)}em`;
        piece.inputElement = bindMajorExamInput(input, piece);
        if (piece.particle) text.append('（', input, '）');
        else text.append(input);
      });
      const badge = document.createElement('span');
      badge.className = 'topic-exam-speaker';
      badge.textContent = speaker;
      line.append(badge, text);
      lines.appendChild(line);
    });
    const hint = document.createElement('p');
    hint.className = 'major-exam-hint';
    hint.textContent = '這段對話的中文意思是：';
    content.append(lines, hint, createMajorExamChoices(question, number));
    return;
  }

  question.lines.forEach((line, index) => {
    const row = document.createElement('div');
    row.className = 'topic-exam-line';
    if (question.lines.length > 1) {
      const speaker = document.createElement('span');
      speaker.className = 'topic-exam-speaker';
      speaker.textContent = String.fromCharCode(65 + index);
      row.appendChild(speaker);
    }
    const lineBody = document.createElement('div');
    lineBody.className = 'topic-exam-line-body';
    const linePrompt = document.createElement('p');
    linePrompt.className = 'topic-exam-prompt';
    linePrompt.textContent = line.prompt;
    line.inputElement = bindMajorExamInput(createExamInput(`第 ${number} 題${question.lines.length > 1 ? ` ${String.fromCharCode(65 + index)} 欄` : ''}作答`), line);
    lineBody.append(linePrompt, line.inputElement);
    row.appendChild(lineBody);
    content.appendChild(row);
  });
}

// ---- 判分 ----

function gradeMajorExamQuestion(question) {
  if (question.type === 'romaji') {
    question.score = question.selected === question.answer ? question.points : 0;
  } else if (question.type === 'convert') {
    question.score = normalizeExamAnswer(question.input) === question.answer ? question.points : 0;
  } else if (question.type === 'word') {
    const answer = normalizeExamAnswer(question.input);
    // 舊的暫存考卷沒有 writings，用題目本身的寫法。
    const writings = question.writings || [[question.japanese, question.reading]];
    const errors = !answer || hasExamArabicDigits(answer) ? Infinity : isExamMixedWord(answer, writings) ? 0 : Math.min(...question.accepted.map((form) => {
      const distance = getExamEditDistance(answer, form);
      return distance >= Array.from(form).length ? Infinity : distance;
    }));
    // 舊的暫存考卷沒有 penalty，用第 1～2 課大考的扣分。
    question.score = Math.max(0, question.points - errors * (question.penalty ?? examWordCharacterPenalty));
  } else if (question.type === 'dialog') {
    getMajorExamDialogBlanks(question).forEach((piece) => {
      const answer = normalizeExamAnswer(piece.input);
      piece.correct = Boolean(answer) && piece.accepted.some((form) => (form === majorExamNothingMark
        ? isMajorExamNothingAnswer(answer)
        : normalizeExamAnswer(form) === answer));
    });
    question.blankScore = getMajorExamDialogBlanks(question).filter((piece) => piece.correct).length;
    question.choiceScore = question.selected === question.zh ? majorExamChoicePoints : 0;
    question.score = question.blankScore + question.choiceScore;
  } else {
    let deduction = 0;
    let scorable = 0;
    question.lines.forEach((line) => {
      const grade = normalizeExamAnswer(line.input)
        ? gradeExamLineWithAlternatives(line, line.input)
        : { wrong: new Set(line.tokens.map((_, index) => index)), deduction: Infinity };
      line.wrong = [...grade.wrong];
      deduction += grade.deduction;
      scorable += countExamScorableTokens(line.tokens);
    });
    if (deduction >= scorable) deduction = Infinity;
    question.score = Math.max(0, question.points - deduction * (question.penalty ?? 1));
  }
}

function getMajorExamTotals(questions = majorExamState.questions, exam = majorExamState.exam) {
  const parts = Object.fromEntries(getMajorExamParts(exam).map((part) => {
    const list = questions.filter((question) => question.type === part.type);
    return [part.type, [list.reduce((total, question) => total + question.score, 0), list.reduce((total, question) => total + question.points, 0)]];
  }));
  return { parts, score: Object.values(parts).reduce((total, [earned]) => total + earned, 0) };
}

function renderMajorExamScore() {
  const { parts, score } = getMajorExamTotals();
  const labels = Object.fromEntries(getMajorExamParts(majorExamState.exam).map((part, index) => [part.type, majorExamNumerals[index]]));
  document.getElementById('majorExamScore').textContent =
    `總分 ${score} / 100 · ${Object.entries(parts).map(([type, [earned, max]]) => `${labels[type]} ${earned}/${max}`).join(' · ')}`;
}

function markMajorExamChoices(question, correctValue) {
  (question.choiceInputs || []).forEach((radio) => {
    radio.disabled = true;
    const label = radio.parentElement;
    label.classList.toggle('correct', radio.value === correctValue);
    label.classList.toggle('wrong', radio.checked && radio.value !== correctValue);
  });
}

function renderMajorExamResult(question) {
  const result = question.resultElement;
  result.replaceChildren();
  result.classList.remove('hidden');
  question.element.classList.toggle('is-full', question.score === question.points);
  [question.inputElement, ...(question.lines || []).map((line) => line.inputElement), ...(question.type === 'dialog' ? getMajorExamDialogBlanks(question) : []).map((piece) => piece.inputElement)]
    .filter(Boolean)
    .forEach((input) => {
      input.disabled = true;
    });

  const scoreLine = document.createElement('p');
  scoreLine.className = 'topic-exam-points';
  scoreLine.textContent = `${question.score} / ${question.points} 分${question.overridden ? '（已改判）' : ''}`;
  result.appendChild(scoreLine);

  const addAnswer = (labelText, fill, lang = 'ja') => {
    const answer = document.createElement('p');
    answer.className = 'topic-exam-answer furigana-always';
    if (lang) answer.lang = lang;
    const label = document.createElement('span');
    label.className = 'topic-exam-answer-label';
    label.textContent = labelText;
    const value = document.createElement('span');
    fill(value);
    answer.append(label, value);
    result.appendChild(answer);
  };

  if (question.type === 'romaji') {
    markMajorExamChoices(question, question.answer);
  } else if (question.type === 'convert') {
    addAnswer('正確答案', (value) => { value.textContent = question.answer; });
  } else if (question.type === 'word') {
    addAnswer('正確答案', (value) => renderFurigana(value, question.japanese, question.reading));
  } else if (question.type === 'dialog') {
    getMajorExamDialogBlanks(question).forEach((piece) => {
      if (piece.inputElement) piece.inputElement.classList.toggle('is-wrong', !piece.correct && !question.overridden);
    });
    // 有挖空的那一行才顯示原句。
    getMajorExamDialogLines(question).filter(([, pieces]) => pieces.some((piece) => piece.isBlank)).forEach(([speaker, pieces]) => {
      const wrongIndexes = new Set(question.overridden ? [] : pieces.map((piece, index) => (piece.isBlank && !piece.correct ? index : -1)).filter((index) => index >= 0));
      addAnswer(`${speaker} 原句`, (value) => renderMajorExamDialogText(value, pieces, { wrongIndexes, markBlanks: true }));
    });
    markMajorExamChoices(question, question.zh);
  } else {
    question.lines.forEach((line, index) => {
      addAnswer(question.lines.length > 1 ? `${String.fromCharCode(65 + index)} 欄` : '正確答案', (value) => {
        renderExamTokens(value, line.tokens, new Set(question.overridden ? [] : line.wrong));
      });
    });
  }

  // 選擇題（第一部分、第四部分的中文）不能改判；查看舊紀錄時也不能改判。
  const canOverride = question.type === 'dialog' ? question.blankScore < majorExamBlankCount : question.type !== 'romaji';
  if (canOverride && question.score < question.points && !majorExamState.reviewing && !question.overridden) {
    const override = document.createElement('button');
    override.type = 'button';
    override.className = 'topic-exam-override';
    override.textContent = question.type === 'dialog' ? '我覺得填空都對' : '我覺得這題對';
    override.addEventListener('click', () => overrideMajorExamQuestion(question));
    result.appendChild(override);
  }
}

function overrideMajorExamQuestion(question) {
  question.overridden = true;
  if (question.type === 'dialog') {
    question.blankScore = majorExamBlankCount;
    question.score = question.blankScore + question.choiceScore;
  } else {
    question.score = question.points;
  }
  renderMajorExamResult(question);
  renderMajorExamScore();
  const results = loadMajorExamResults();
  // 用交卷時間找這次的成績，不用索引（健檢 C-12）。
  const entry = majorExamState.resultIndex >= 0 ? (results[majorExamState.exam.id] || []).find((item) => item.date === majorExamState.date) : null;
  if (entry) {
    const { score, parts } = getMajorExamTotals();
    Object.assign(entry, { score, parts, overrides: (entry.overrides || 0) + 1 });
    saveMajorExamStore(majorExamResultsKey, results);
  }
  saveMajorExamReview();
  renderMajorExamDirectory();
  checkAchievements();
}

// 存作答紀錄時拿掉 DOM 參照。
function serializeMajorExamQuestions(questions) {
  return JSON.parse(JSON.stringify(questions, (key, value) => (['element', 'resultElement', 'inputElement', 'choiceInputs'].includes(key) ? undefined : value)));
}

function saveMajorExamReview() {
  const review = { examId: majorExamState.exam.id, date: majorExamState.date, questions: serializeMajorExamQuestions(majorExamState.questions) };
  const reviews = loadMajorExamReviews().filter((item) => !(item.examId === review.examId && item.date === review.date));
  reviews.push(review);
  reviews.sort((first, second) => new Date(first.date) - new Date(second.date));
  saveMajorExamStore(majorExamReviewsKey, reviews.slice(-examReviewLimit));
}

function countMajorExamNothingBlanks(questions) {
  const blanks = questions.filter((question) => question.type === 'dialog').flatMap(getMajorExamDialogBlanks).filter((piece) => piece.nothing);
  return [blanks.filter((piece) => piece.correct).length, blanks.length];
}

function submitMajorExam() {
  if (majorExamState.submitted) return;
  const seconds = Math.round(getMajorExamElapsed() / 1000);
  majorExamState.submitted = true;
  majorExamState.sessionStart = null;
  majorExamState.questions.forEach((question) => {
    gradeMajorExamQuestion(question);
    renderMajorExamResult(question);
  });
  renderMajorExamScore();

  const exam = majorExamState.exam;
  const { score, parts } = getMajorExamTotals();
  const results = loadMajorExamResults();
  const list = results[exam.id] = (results[exam.id] || []).slice(-49);
  majorExamState.date = new Date().toISOString();
  list.push({
    date: majorExamState.date,
    startedAt: majorExamState.startedAt,
    score,
    parts,
    seconds,
    sessions: majorExamState.sessions,
    answered: countMajorExamAnswers(majorExamState.questions),
    overrides: 0,
    // 答案是 X（不用填）的空格：[答對, 總數]；成就「無聲勝有聲」用。
    nothing: countMajorExamNothingBlanks(majorExamState.questions)
  });
  majorExamState.resultIndex = list.length - 1;
  saveMajorExamStore(majorExamResultsKey, results);
  saveMajorExamReview();
  removeMajorExamDraft(exam.id);
  renderMajorExamDirectory();
  updateMajorExamReminder();
  if (score === 100) broadcastAnnouncement(`🎓 「${exam.title}」滿分！`, 'major-exam-perfect');
  checkAchievements();
  document.getElementById('submitMajorExam').classList.add('hidden');
  document.getElementById('retakeMajorExam').classList.remove('hidden');
  document.getElementById('majorExamSaveNote').classList.add('hidden');
  document.getElementById('majorExamBody').scrollTop = 0;
}

function requestSubmitMajorExam() {
  const remaining = countMajorExamFields(majorExamState.questions) - countMajorExamAnswers(majorExamState.questions);
  if (remaining <= 0) {
    submitMajorExam();
    return;
  }
  document.getElementById('majorExamSubmitMessage').textContent = `還有 ${remaining} 格沒有作答，交卷後就不能再修改。`;
  document.getElementById('majorExamSubmitDialog').showModal();
}

function openMajorExamDialog() {
  const dialog = document.getElementById('majorExamDialog');
  if (!dialog.open) dialog.showModal();
  document.getElementById('majorExamBody').scrollTop = 0;
}

// 有暫存就接著寫，沒有就出一份新的。
function startMajorExam(exam, { fresh = false } = {}) {
  const draft = fresh ? null : loadMajorExamDrafts()[exam.id];
  majorExamState.exam = exam;
  majorExamState.submitted = false;
  majorExamState.reviewing = false;
  majorExamState.resultIndex = -1;
  majorExamState.date = null;
  majorExamState.draftSavedAt = draft ? Number(draft.savedAt) || 0 : null;
  if (draft && Array.isArray(draft.questions)) {
    majorExamState.questions = draft.questions;
    majorExamState.startedAt = draft.startedAt;
    majorExamState.elapsed = draft.elapsed || 0;
    majorExamState.sessions = (draft.sessions || 1) + 1;
  } else {
    majorExamState.questions = buildMajorExam(exam);
    majorExamState.startedAt = new Date().toISOString();
    majorExamState.elapsed = 0;
    majorExamState.sessions = 1;
  }
  majorExamState.sessionStart = Date.now();
  saveMajorExamDraft();
  renderMajorExamDirectory();
  updateMajorExamReminder();

  document.getElementById('majorExamEyebrow').textContent = draft ? '大考 · 接續作答' : '大考';
  document.getElementById('majorExamDialogTitle').textContent = exam.title;
  document.getElementById('majorExamScore').textContent = `滿分 100 分 · ${exam.description}`;
  document.getElementById('submitMajorExam').classList.remove('hidden');
  document.getElementById('retakeMajorExam').classList.add('hidden');
  document.getElementById('majorExamSaveNote').classList.remove('hidden');
  renderMajorExam();
  openMajorExamDialog();
}

function openMajorExamReview(review) {
  const exam = majorExams.find((item) => item.id === review.examId);
  if (!exam) return;
  majorExamState.exam = exam;
  majorExamState.questions = review.questions;
  majorExamState.submitted = true;
  majorExamState.reviewing = true;
  majorExamState.date = review.date;
  majorExamState.sessionStart = null;
  const date = new Intl.DateTimeFormat('zh-TW', { year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false })
    .format(new Date(review.date));
  document.getElementById('majorExamEyebrow').textContent = `作答紀錄 · ${date}`;
  document.getElementById('majorExamDialogTitle').textContent = exam.title;
  document.getElementById('submitMajorExam').classList.add('hidden');
  document.getElementById('retakeMajorExam').classList.add('hidden');
  document.getElementById('majorExamSaveNote').classList.add('hidden');
  renderMajorExam();
  majorExamState.questions.forEach(renderMajorExamResult);
  renderMajorExamScore();
  openMajorExamDialog();
}

// ---- 主題目錄橫幅、紅點 ----

// 最新的大考（majorExams 的最後一份）置頂；較早的收在「以往的大考」裡，預設收合。
// 以往的大考有作答中的暫存時，摘要列顯示紅點並自動展開。展開狀態在重畫時保留（這次開著網頁期間）。
let majorExamArchiveOpen = null;

function renderMajorExamDirectory() {
  const container = document.getElementById('majorExamDirectory');
  if (!container) return;
  const results = loadMajorExamResults();
  const drafts = loadMajorExamDrafts();
  const createCard = (exam) => createMajorExamCard(exam, results[exam.id] || [], drafts[exam.id]);
  const latest = majorExams[majorExams.length - 1];
  const older = majorExams.slice(0, -1).reverse();
  if (!latest) {
    container.replaceChildren();
    return;
  }
  if (!older.length) {
    container.replaceChildren(createCard(latest));
    return;
  }
  const archive = document.createElement('details');
  archive.className = 'major-exam-archive';
  const olderDraft = older.some((exam) => drafts[exam.id]);
  archive.open = majorExamArchiveOpen ?? olderDraft;
  archive.addEventListener('toggle', () => {
    majorExamArchiveOpen = archive.open;
  });
  const summary = document.createElement('summary');
  summary.append(`以往的大考（${older.length}）`);
  if (olderDraft) {
    const dot = document.createElement('span');
    dot.className = 'tab-reminder-dot';
    dot.setAttribute('aria-hidden', 'true');
    summary.append(dot, Object.assign(document.createElement('span'), { className: 'visually-hidden', textContent: '（有作答中的大考）' }));
  }
  const list = document.createElement('div');
  list.className = 'major-exam-archive-list';
  list.append(...older.map(createCard));
  archive.append(summary, list);
  container.replaceChildren(createCard(latest), archive);
}

function createMajorExamCard(exam, list, draft) {
  const card = document.createElement('article');
  card.className = 'major-exam-card';
  card.dataset.examId = exam.id;

  const copy = document.createElement('div');
  copy.className = 'major-exam-copy';
  const eyebrow = document.createElement('p');
  eyebrow.className = 'major-exam-eyebrow';
  eyebrow.textContent = '大考';
  const title = document.createElement('h3');
  title.textContent = exam.title;
  const description = document.createElement('p');
  description.className = 'major-exam-description';
  description.textContent = exam.description;
  const parts = document.createElement('ul');
  parts.className = 'major-exam-parts';
  parts.setAttribute('aria-label', '題型與配分');
  getMajorExamParts(exam).forEach((part) => {
    const item = document.createElement('li');
    item.textContent = `${part.short} ${part.count * part.points}`;
    parts.appendChild(item);
  });
  copy.append(eyebrow, title, description, parts);

  const side = document.createElement('div');
  side.className = 'major-exam-side';
  const record = document.createElement('p');
  record.className = 'major-exam-record';
  record.textContent = list.length
    ? `最高 ${Math.max(...list.map((entry) => entry.score))} 分 · 上次 ${list[list.length - 1].score} 分 · 共考 ${list.length} 次`
    : '尚未考過';
  side.appendChild(record);
  if (draft) {
    const status = document.createElement('p');
    status.className = 'major-exam-status';
    const dot = document.createElement('span');
    dot.className = 'tab-reminder-dot';
    dot.setAttribute('aria-hidden', 'true');
    status.append(dot, `作答中 · 已寫 ${countMajorExamAnswers(draft.questions)} / ${countMajorExamFields(draft.questions)} 格`);
    side.appendChild(status);
  }
  const actions = document.createElement('div');
  actions.className = 'major-exam-actions';
  const start = document.createElement('button');
  start.type = 'button';
  start.className = 'major-exam-start';
  start.textContent = draft ? '繼續作答' : '開始考試';
  start.addEventListener('click', () => startMajorExam(exam));
  actions.appendChild(start);
  if (draft) {
    const discard = document.createElement('button');
    discard.type = 'button';
    discard.className = 'major-exam-discard';
    discard.textContent = '放棄重考';
    discard.addEventListener('click', () => {
      majorExamState.pendingDiscard = exam;
      document.getElementById('majorExamDiscardDialog').showModal();
    });
    actions.appendChild(discard);
  }
  side.appendChild(actions);
  card.append(copy, side);
  return card;
}

// 目錄重畫後原本的按鈕已經不在，對話框關閉時焦點會掉到 body；改放回該份大考的開始按鈕（健檢 A-06）。
function focusMajorExamStart(exam) {
  if (!exam || (document.activeElement && document.activeElement !== document.body)) return;
  const card = [...document.querySelectorAll('#majorExamDirectory .major-exam-card')].find((item) => item.dataset.examId === exam.id);
  card?.querySelector('.major-exam-start')?.focus({ preventScroll: true });
}

// 有還沒交卷的大考時，「主題」分頁按鈕顯示紅點。
function updateMajorExamReminder() {
  const button = document.querySelector('.tab-button[data-tab="topics"]');
  const dot = button?.querySelector('.tab-reminder-dot');
  if (!dot) return;
  const pending = Object.keys(loadMajorExamDrafts()).length > 0;
  dot.classList.toggle('hidden', !pending);
  if (pending) button.setAttribute('aria-label', '主題（有未完成的大考）');
  else button.removeAttribute('aria-label');
}

// ---- 統計與成就 ----

function getMajorExamAchievementValues() {
  const all = Object.values(loadMajorExamResults()).flat();
  const isFull = (entry, part) => Boolean(entry.parts?.[part] && entry.parts[part][1] > 0 && entry.parts[part][0] === entry.parts[part][1]);
  return {
    majorExamsTaken: all.length,
    majorExamBestScore: Math.max(0, ...all.map((entry) => entry.score)),
    majorExamKanaPerfect: all.some((entry) => isFull(entry, 'romaji') && isFull(entry, 'convert')) ? 1 : 0,
    majorExamDialogPerfect: all.some((entry) => isFull(entry, 'dialog')) ? 1 : 0,
    majorExamMultiDay: all.some((entry) => entry.startedAt && getLocalDateKey(new Date(entry.startedAt)) !== getLocalDateKey(new Date(entry.date))) ? 1 : 0,
    // 考過幾份不同的大考。
    majorExamKinds: Object.values(loadMajorExamResults()).filter((list) => list.length).length,
    // 句子中翻日 10 題以上（滿分 40 分以上）全部滿分。
    majorExamTranslatePerfect: all.some((entry) => isFull(entry, 'translate') && entry.parts.translate[1] >= 40) ? 1 : 0,
    // 同一次大考裡答案是 X 的空格至少 2 格，而且全部答對。
    majorExamNothingPerfect: all.some((entry) => Array.isArray(entry.nothing) && entry.nothing[1] >= 2 && entry.nothing[0] === entry.nothing[1]) ? 1 : 0
  };
}

function hasMajorExamResults() {
  return Object.values(loadMajorExamResults()).some((list) => list.length);
}

function renderMajorExamStatistics() {
  const results = loadMajorExamResults();
  const entries = majorExams.flatMap((exam) => (results[exam.id] || []).map((entry) => ({ ...entry, exam })));
  document.getElementById('majorExamStatsEmpty').classList.toggle('hidden', entries.length > 0);
  document.getElementById('majorExamStatsContent').classList.toggle('hidden', !entries.length);
  if (!entries.length) return;
  const average = (values) => values.reduce((total, value) => total + value, 0) / values.length;

  document.getElementById('majorExamStatList').replaceChildren(...majorExams.map((exam) => {
    const list = entries.filter((entry) => entry.exam === exam);
    if (!list.length) return createExamStatRow(exam.title, '尚未考過', null);
    const scores = list.map((entry) => entry.score);
    const best = Math.max(...scores);
    return createExamStatRow(exam.title, `最高 ${best} · 平均 ${Math.round(average(scores))} · ${scores.length} 次 · 平均 ${formatExamDuration(Math.round(average(list.map((entry) => entry.seconds))))}`, best);
  }));

  document.getElementById('majorExamPartStatistics').replaceChildren(...majorExamPartTypes.map((type) => ({ type, ...majorExamPartInfo[type] })).map((part) => {
    const withPart = entries.filter((entry) => entry.parts?.[part.type]?.[1] > 0);
    const label = part.title;
    if (!withPart.length) return createExamStatRow(label, '尚無資料', null);
    const percent = Math.round((withPart.reduce((total, entry) => total + entry.parts[part.type][0], 0) / withPart.reduce((total, entry) => total + entry.parts[part.type][1], 0)) * 100);
    return createExamStatRow(label, `${percent}%`, percent);
  }));

  const dateFormat = new Intl.DateTimeFormat('zh-TW', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false });
  const reviews = loadMajorExamReviews();
  document.getElementById('majorExamHistoryRows').replaceChildren(...entries
    .sort((first, second) => new Date(second.date) - new Date(first.date))
    .slice(0, 10)
    .map((entry) => {
      const row = document.createElement('tr');
      [
        dateFormat.format(new Date(entry.date)),
        entry.exam.title,
        `${entry.score}${entry.overrides ? '（含改判）' : ''}`,
        ...majorExamPartTypes.map((type) => ({ type })).map((part) => (entry.parts?.[part.type] ? `${entry.parts[part.type][0]} / ${entry.parts[part.type][1]}` : '—')),
        `${formatExamDuration(entry.seconds)}${entry.sessions > 1 ? `（分 ${entry.sessions} 次）` : ''}`
      ].forEach((text, index) => {
        const cell = document.createElement(index === 0 ? 'th' : 'td');
        if (index === 0) cell.scope = 'row';
        if (index === 2) cell.className = `exam-history-score exam-text-${entry.score >= 80 ? 'good' : entry.score >= 60 ? 'ok' : 'low'}`;
        cell.textContent = text;
        row.appendChild(cell);
      });
      const reviewCell = document.createElement('td');
      const review = reviews.find((item) => item.examId === entry.exam.id && item.date === entry.date);
      if (review) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'exam-review-button';
        button.textContent = '查看';
        button.setAttribute('aria-label', `查看 ${dateFormat.format(new Date(entry.date))} ${entry.exam.title}`);
        button.addEventListener('click', () => openMajorExamReview(review));
        reviewCell.appendChild(button);
      } else {
        reviewCell.textContent = '—';
      }
      row.appendChild(reviewCell);
      return row;
    }));
}

// 清除考卷紀錄時一併清除大考成績與作答紀錄（暫存中的作答保留）。
function clearMajorExamResults() {
  try {
    localStorage.removeItem(majorExamResultsKey);
    localStorage.removeItem(majorExamReviewsKey);
  } catch {}
  renderMajorExamDirectory();
}

function setupMajorExam() {
  const dialog = document.getElementById('majorExamDialog');
  const submitDialog = document.getElementById('majorExamSubmitDialog');
  const discardDialog = document.getElementById('majorExamDiscardDialog');
  renderMajorExamDirectory();
  updateMajorExamReminder();

  // 關閉視窗不會放棄作答：先把這次開著的時間加進去再暫存。
  const close = () => {
    if (!majorExamState.submitted && majorExamState.sessionStart) {
      majorExamState.elapsed = getMajorExamElapsed();
      majorExamState.sessionStart = null;
      saveMajorExamDraft({ passive: true });
    }
    dialog.close();
  };
  document.getElementById('closeMajorExam').addEventListener('click', close);
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    close();
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close();
  });
  dialog.addEventListener('close', () => {
    renderMajorExamDirectory();
    updateMajorExamReminder();
    focusMajorExamStart(majorExamState.exam);
  });
  // 關分頁、重新整理時只在大考視窗開著時存（關視窗時已經存過；之後按了放棄重考，不能再寫回來）。
  window.addEventListener('pagehide', () => {
    if (majorExamState.sessionStart) saveMajorExamDraft({ passive: true });
  });
  document.getElementById('submitMajorExam').addEventListener('click', requestSubmitMajorExam);
  document.getElementById('retakeMajorExam').addEventListener('click', () => startMajorExam(majorExamState.exam, { fresh: true }));
  document.getElementById('majorExamBody').addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' || event.isComposing || event.keyCode === 229 || !event.target.matches('.topic-exam-input')) return;
    event.preventDefault();
    const inputs = [...document.querySelectorAll('#majorExamBody .topic-exam-input:not(:disabled)')];
    const next = inputs[inputs.indexOf(event.target) + 1];
    if (next) next.focus();
  });

  document.getElementById('cancelMajorExamSubmit').addEventListener('click', () => submitDialog.close());
  document.getElementById('confirmMajorExamSubmit').addEventListener('click', () => {
    submitDialog.close();
    submitMajorExam();
  });
  document.getElementById('cancelMajorExamDiscard').addEventListener('click', () => discardDialog.close());
  document.getElementById('confirmMajorExamDiscard').addEventListener('click', () => {
    const exam = majorExamState.pendingDiscard;
    if (exam) removeMajorExamDraft(exam.id);
    majorExamState.pendingDiscard = null;
    discardDialog.close();
    renderMajorExamDirectory();
    updateMajorExamReminder();
    focusMajorExamStart(exam);
  });
  [submitDialog, discardDialog].forEach((confirmDialog) => {
    confirmDialog.addEventListener('click', (event) => {
      if (event.target === confirmDialog) confirmDialog.close();
    });
  });
}
