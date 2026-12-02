// ---- 考卷 ----
// 單字題整詞比對；句子題把正確答案切成「詞」，每個寫錯、漏寫或多寫的詞扣 1 分。姓氏不計分。
const topicExamResultsKey = 'kana-exam-results-v1';
// 改完的考卷（題目、作答、判分）另存一個鍵，只留所有主題合計最近 10 份，供統計頁「最近紀錄」查看。
const topicExamReviewsKey = 'kana-exam-reviews-v1';
const examReviewLimit = 10;
const examWordCount = 12;
const examWordPoints = 5;
// 單字題每錯、漏、多一個字扣 2 分。
const examWordCharacterPenalty = 2;
const examTranslateCount = 3;
const examTranslatePoints = 8;
const examListeningCount = 2;
const examListeningJapanesePoints = 5;
const examListeningChinesePoints = 3;
// 勾「這次不考聽力」時，聽力 2 題（共 16 分）換成 2 題句子題（每題 8 分），滿分仍是 100。
const examNoListeningTranslateCount = 2;
const examIgnoredCharacters = /[\s。、，,.．・？?！!「」『』〜～~…]/gu;
// 中文「那」分不出遠近，それ／あれ等互相算對；否定的ではありません／じゃありません也互相算對。
const examDemonstrativeGroups = [['それ', 'あれ'], ['その', 'あの'], ['そこ', 'あそこ'], ['そちら', 'あちら'], ['ではありません', 'じゃありません']];
// 樣板中標音的詞（[晩|ばん]）可互換的同義詞，各寫成 [漢字, 讀音]：中文同為「晚上」，晩／夜互相算對。
const examRubySynonymGroups = [[['晩', 'ばん'], ['夜', 'よる']]];
// 樣板固定文字依這些詞切開（最長優先），其餘相連的字合成一個詞。
const examFixedWords = [
  'ありがとうございます', 'ではありません', 'じゃありません', 'ませんでした', 'ございます', 'すみません', 'ました', 'ません', 'ます', 'です',
  'から', 'まで', 'こそ', 'だれ', 'いつ', 'いくら', 'そう',
  'これ', 'それ', 'あれ', 'どれ', 'この', 'その', 'あの', 'どの', 'ここ', 'そこ', 'あそこ', 'どこ', 'こちら', 'そちら', 'あちら', 'どちら',
  'は', 'が', 'の', 'も', 'か', 'を', 'に', 'へ', 'で', 'と'
].sort((first, second) => second.length - first.length);
// 這些詞只在句首或標點後才算一個詞，避免「はいくら」被切成「はい／くら」。
const examChunkStartWords = ['あのう', 'いいえ', 'どうも', 'どうぞ', 'あとで', 'はい', 'でも'];
// 漢字後面的送り仮名＋ます形併成一個詞，例如 [分|わ]かりました → 分かりました；以助詞開頭的不併（[何|なに]もしません）。
const examVerbEndingPattern = /^(?![もはをがのへとでに])[ぁ-ゖ]{0,2}?(?:ませんでした|ました|ません|ます|まして)/u;

const topicExamState = {
  topic: null,
  questions: [],
  submitted: false,
  resultIndex: -1,
  reviewing: false,
  date: null,
  // 聽力題與替代的句子題開考時都先出好，切換「這次不考聽力」時只換掉這一組，其他題目和作答保留。
  listeningQuestions: [],
  replacementQuestions: [],
  noListening: false
};

function normalizeExamAnswer(text) {
  return String(text || '').normalize('NFKC').replace(examIgnoredCharacters, '');
}

// 阿拉伯數字（含全形）：單字題寫了就 0 分；作答框打完時也會先提醒（健檢 C-07，2026-12-02 使用者決定）。
const examArabicDigitPattern = /[0-9０-９]/;
const hasExamArabicDigits = (text) => examArabicDigitPattern.test(String(text || ''));

function createExamToken(forms, segments, free = false) {
  return { forms: [...new Set(forms.map(normalizeExamAnswer).filter(Boolean))], segments, free };
}

function findExamFixedWord(text, index, atStart = false) {
  return (atStart && index === 0 && examChunkStartWords.find((candidate) => text.startsWith(candidate)))
    || examFixedWords.find((candidate) => text.startsWith(candidate, index));
}

// 漢字後面的送り仮名：ます形整段併入；其他最多併入 2 個假名（休み、歩いて、夕べ），遇到助詞等固定詞就停。
function getExamOkurigana(text) {
  const ending = text.match(examVerbEndingPattern);
  if (ending) return ending[0];
  let length = 0;
  while (length < 2 && /[ぁ-ゖ]/u.test(text[length] || '') && !findExamFixedWord(text, length)) length += 1;
  return text.slice(0, length);
}

// atStart：這段文字是否在句首或標點後（決定「はい」等詞能不能成立）。
function splitExamFixedText(text, atStart) {
  const tokens = [];
  text.split(examIgnoredCharacters).forEach((chunk, chunkIndex) => {
    const chunkAtStart = chunkIndex > 0 || atStart;
    let pending = '';
    let index = 0;
    while (index < chunk.length) {
      const word = findExamFixedWord(chunk, index, chunkAtStart && !pending);
      if (!word) {
        pending += chunk[index];
        index += 1;
        continue;
      }
      if (pending) tokens.push(pending);
      pending = '';
      tokens.push(word);
      index += word.length;
    }
    if (pending) tokens.push(pending);
  });
  return tokens.map((word) => {
    const group = examDemonstrativeGroups.find((items) => items.includes(word));
    return createExamToken(group || [word], [{ text: word }]);
  });
}

// 漢字與假名混寫（ごじゅう円、かん国）：每個漢字可寫本字或寫它那段讀音，順序要對。
// 一段漢字的讀音沒有逐字資料，所以每個字可分到任意長度（至少 1 個假名）的讀音。
function matchExamMixedRun(chars, reading, input, position, index = 0, used = 0) {
  if (index === chars.length) return used === reading.length ? [position] : [];
  const ends = [];
  for (let length = 1; used + length <= reading.length - (chars.length - index - 1); length += 1) {
    if (input[position] === chars[index]) ends.push(...matchExamMixedRun(chars, reading, input, position + 1, index + 1, used + length));
    const chunk = reading.slice(used, used + length);
    if (input.startsWith(chunk, position)) ends.push(...matchExamMixedRun(chars, reading, input, position + chunk.length, index + 1, used + length));
  }
  return ends;
}

// segments：[{ text, reading? }]，有 reading 的是漢字段。回傳從 start 起能對上的所有結束位置。
function getExamMixedEnds(segments, input, start = 0) {
  return segments.reduce((positions, segment) => [...new Set(positions.flatMap((position) => {
    const text = normalizeExamAnswer(segment.text);
    const reading = normalizeExamAnswer(segment.reading);
    if (!reading || reading === text) return input.startsWith(text, position) ? [position + text.length] : [];
    return matchExamMixedRun(Array.from(text), reading, input, position);
  }))], [start]);
}

// 詞條的漢字寫法對上讀音，拆成漢字段與假名段（初めまして → 初|はじ、めまして）；對不上就回傳 null。
function splitExamRubyWord(japanese, reading) {
  const text = normalizeExamAnswer(japanese);
  const kana = normalizeExamAnswer(reading);
  const parts = text.match(/[ぁ-ゖァ-ヶー]+|[^ぁ-ゖァ-ヶー]+/gu) || [];
  if (!kana || !parts.some((part) => !/^[ぁ-ゖァ-ヶー]+$/u.test(part))) return null;
  const pattern = parts.map((part) => (/^[ぁ-ゖァ-ヶー]+$/u.test(part) ? part : '(.+?)')).join('');
  const match = kana.match(new RegExp(`^${pattern}$`, 'u'));
  if (!match) return null;
  let group = 0;
  return parts.map((part) => (/^[ぁ-ゖァ-ヶー]+$/u.test(part) ? { text: part } : { text: part, reading: match[++group] }));
}

// 單字題：答案是否為某個正確寫法的混寫。writings：[[漢字寫法, 讀音], ...]。
function isExamMixedWord(answer, writings = []) {
  return writings.some(([japanese, reading]) => {
    const segments = splitExamRubyWord(japanese, reading);
    return segments && getExamMixedEnds(segments, answer).includes(answer.length);
  });
}

// 句子題：在作答裡找這個詞的混寫，回傳最長的那段（找不到回傳空字串）。
function findExamMixedWriting(inputText, segments) {
  if (!segments.some((segment) => segment.reading)) return '';
  let best = '';
  for (let start = 0; start < inputText.length; start += 1) {
    getExamMixedEnds(segments, inputText, start).forEach((end) => {
      if (end - start > best.length) best = inputText.slice(start, end);
    });
  }
  return best;
}

// 中文相同的詞互相算對，例如「課」可寫 授業 或 講義、「汽車」可寫 車 或 自動車（只用於中翻日）。
function getExamSlotSynonyms(pattern, values, pool) {
  return Object.fromEntries(Object.entries(pattern.slots).map(([key, definition]) => {
    const rule = typeof definition === 'object' && !Array.isArray(definition) ? definition : { category: definition };
    const word = values[key];
    const synonyms = [].concat(rule.category)
      .flatMap((category) => pool[category] || [])
      .filter((other) => other.zh === word.zh && other.japanese !== word.japanese);
    return [key, synonyms];
  }));
}

// 把樣板與填入的詞轉成作答行（對話每個「」一行），每行是一串詞。
// 樣板裡的 (…) 是可寫可不寫的詞（例如 ([私|わたし]は)），做成 optional 的詞。
// rubySynonyms：標音詞的同義詞（晩／夜）；聽力題考的是聽到的音，不接受（健檢 C-06，2026-12-02 使用者決定）。
function buildExamSentenceLines(template, values, synonyms = {}, { rubySynonyms = true } = {}) {
  const lines = [[]];
  const currentLine = () => lines[lines.length - 1];
  let optional = false;
  const push = (...tokens) => currentLine().push(...tokens.map((token) => (optional ? { ...token, optional: true } : token)));
  const pushText = (text, atStart) => {
    text.split(/([「」])/).forEach((piece, index) => {
      if (piece === '「' || piece === '」') {
        if (currentLine().length) lines.push([]);
        return;
      }
      push(...splitExamFixedText(piece, index > 0 || atStart));
    });
  };

  let previous = '';
  template.split(/(\([^)]*\))/).filter(Boolean).forEach((part) => {
    optional = part.startsWith('(');
    const text = optional ? part.slice(1, -1) : part;
    const partAtStart = !previous || /[\s。、，,.．・？?！!「」]$/u.test(previous);
    previous = text;
    const pattern = /\{(\w+)(?::\w+)?\}|\[([^|\]]+)\|([^\]]+)\]/g;
    let lastIndex = 0;
    let match;
    while ((match = pattern.exec(text))) {
      pushText(text.slice(lastIndex, match.index), lastIndex === 0 && partAtStart);
      lastIndex = pattern.lastIndex;
      const [, key, rubyText, rubyReading] = match;
      if (key) {
        const word = values[key];
        const token = createExamToken(
          [word, ...(synonyms[key] || [])].flatMap((option) => [option.japanese, option.reading]),
          [{ text: word.japanese, reading: word.reading, whole: word.isName }],
          Boolean(word.isName)
        );
        token.fallback = normalizeExamAnswer(word.reading || word.japanese);
        push(token);
        continue;
      }
      const okurigana = getExamOkurigana(text.slice(lastIndex));
      lastIndex += okurigana.length;
      pattern.lastIndex = lastIndex;
      const segments = [{ text: rubyText, reading: rubyReading, whole: true }];
      if (okurigana) segments.push({ text: okurigana });
      const synonymGroup = rubySynonyms && examRubySynonymGroups.find((group) => group.some(([kanji]) => kanji === rubyText));
      const rubyForms = synonymGroup ? synonymGroup.flat() : [rubyText, rubyReading];
      push(createExamToken(rubyForms.map((form) => form + okurigana), segments));
    }
    pushText(text.slice(lastIndex), lastIndex === 0 && partAtStart);
  });
  return lines.filter((line) => line.length);
}

// 可寫可不寫的詞：分別照「有寫」與「沒寫」判一次，取扣分少的。沒寫時這些詞不算錯。
function gradeExamLine(tokens, answer) {
  if (!tokens.some((token) => token.optional)) return gradeExamLineTokens(tokens, answer);
  const withOptional = gradeExamLineTokens(tokens, answer);
  const kept = tokens.map((token, index) => index).filter((index) => !tokens[index].optional);
  const without = gradeExamLineTokens(kept.map((index) => tokens[index]), answer);
  if (withOptional.deduction <= without.deduction) return withOptional;
  return { wrong: new Set([...without.wrong].map((index) => kept[index])), deduction: without.deduction };
}

// 樣板的 examAlternatives：同一句的其他語序（例如時間詞放句首或放在「〇〇さんは」後面）。
// 依本來樣板的分欄方式（lineCount 欄；1 欄時整句合成一欄）組好，欄數對不上的略過。
function getExamAlternativeLines(pattern, values, synonyms, lineCount) {
  return (pattern.examAlternatives || [])
    .map((ja) => {
      const lines = buildExamSentenceLines(ja, values, synonyms);
      return lineCount === 1 ? [lines.flat()] : lines;
    })
    .filter((lines) => lines.length === lineCount);
}

// 一欄作答：本來的語序與各個替代語序各判一次，取扣分最少的；替代語序勝出時改用它當正確答案顯示。
function gradeExamLineWithAlternatives(line, answer) {
  let best = { tokens: line.tokens, grade: gradeExamLine(line.tokens, answer) };
  (line.alternatives || []).forEach((tokens) => {
    const grade = gradeExamLine(tokens, answer);
    if (grade.deduction < best.grade.deduction) best = { tokens, grade };
  });
  line.tokens = best.tokens;
  return best.grade;
}

// 計分的詞數（姓氏、可寫可不寫的詞不算）。
const countExamScorableTokens = (tokens) => tokens.filter((token) => !token.free && !token.optional).length;

// 同一個詞在句中出現多次（まいばん…毎晩）時，照出現順序配對使用者寫的寫法；
// 否則每個都會挑到整句中最長的那種寫法，一次漢字一次假名就被誤判。
// 找到的次數和詞數不同（漏寫或寫錯）時不配對，照一般規則挑。
function getExamRepeatedTokenWritings(tokens, inputText) {
  const groups = new Map();
  tokens.forEach((token, index) => {
    if (token.forms.length < 2) return;
    const key = token.forms.join('|');
    groups.set(key, [...(groups.get(key) || []), index]);
  });
  const writings = new Map();
  groups.forEach((indexes) => {
    if (indexes.length < 2) return;
    const forms = [...tokens[indexes[0]].forms].sort((first, second) => second.length - first.length);
    const found = [];
    for (let position = 0; position < inputText.length;) {
      const form = forms.find((candidate) => inputText.startsWith(candidate, position));
      if (form) found.push(form);
      position += form ? form.length : 1;
    }
    if (found.length === indexes.length) indexes.forEach((tokenIndex, order) => writings.set(tokenIndex, found[order]));
  });
  return writings;
}

// 每個詞挑使用者實際寫的寫法（漢字或假名），再逐字比對，把差異歸到所屬的詞。
function gradeExamLineTokens(tokens, answer) {
  const input = Array.from(normalizeExamAnswer(answer));
  const inputText = input.join('');
  const expected = [];
  const owners = [];
  const repeatedWritings = getExamRepeatedTokenWritings(tokens, inputText);
  const writtenTexts = tokens.map((token, tokenIndex) => {
    const written = repeatedWritings.get(tokenIndex) || token.forms
      .filter((form) => inputText.includes(form))
      .sort((first, second) => second.length - first.length)[0] || findExamMixedWriting(inputText, token.segments);
    const text = written || token.fallback || token.forms[token.forms.length - 1];
    Array.from(text).forEach((character) => {
      expected.push(character);
      owners.push(tokenIndex);
    });
    return text;
  });

  // 多寫的字落在 owners[row - 1] 與 owners[row] 兩個詞之間，要算給相鄰的計分詞，
  // 不然緊鄰姓氏（不計分）的多寫會被濾掉。兩邊都計分時，優先給含有這個字的詞
  // （「先生ですです」算給です），否則給前一個詞；兩邊都不計分時找最近的計分詞。
  const insertionOwner = (row, character) => {
    const before = row > 0 ? owners[row - 1] : -1;
    const after = row < owners.length ? owners[row] : -1;
    const scorable = [before, after].filter((index) => index >= 0 && !tokens[index].free);
    if (scorable.length) return scorable.find((index) => writtenTexts[index].includes(character)) ?? scorable[0];
    for (let distance = 1; distance < tokens.length; distance += 1) {
      const near = [before - distance, (after < 0 ? before : after) + distance]
        .find((index) => index >= 0 && index < tokens.length && !tokens[index].free);
      if (near !== undefined) return near;
    }
    return Math.max(before, after, 0);
  };

  const rows = expected.length + 1;
  const columns = input.length + 1;
  const distance = Array.from({ length: rows }, (_, row) => Array.from({ length: columns }, (_, column) => (row === 0 ? column : column === 0 ? row : 0)));
  for (let row = 1; row < rows; row += 1) {
    for (let column = 1; column < columns; column += 1) {
      const cost = expected[row - 1] === input[column - 1] ? 0 : 1;
      distance[row][column] = Math.min(distance[row - 1][column] + 1, distance[row][column - 1] + 1, distance[row - 1][column - 1] + cost);
    }
  }

  const wrong = new Set();
  let row = expected.length;
  let column = input.length;
  while (row > 0 || column > 0) {
    const same = row > 0 && column > 0 && expected[row - 1] === input[column - 1];
    if (row > 0 && column > 0 && distance[row][column] === distance[row - 1][column - 1] + (same ? 0 : 1)) {
      if (!same) wrong.add(owners[row - 1]);
      row -= 1;
      column -= 1;
    } else if (row > 0 && distance[row][column] === distance[row - 1][column] + 1) {
      wrong.add(owners[row - 1]);
      row -= 1;
    } else {
      wrong.add(insertionOwner(row, input[column - 1]));
      column -= 1;
    }
  }
  const scoredWrong = [...wrong].filter((index) => !tokens[index].free);
  return { wrong: new Set(scoredWrong), deduction: scoredWrong.length };
}

function getExamWordQuestions(topic) {
  const topicIndex = topicModules.indexOf(topic);
  const sources = [topic, ...topicModules.slice(0, topicIndex).reverse()];
  // 一般不出長句；主題設 examAllowLongWords（招呼語）時，只排除含 〜 的詞條。
  const isUsable = (item, source) => !/[〜～]/u.test(item.japanese) && (source.examAllowLongWords
    || (!/[。？?！!]/u.test(item.japanese) && (item.reading || item.japanese).length <= 8));
  const picked = [];
  const usedWords = new Set();
  const usedMeanings = new Set();
  sources.forEach((source) => {
    shuffleArray(source.lessons.flatMap((lesson) => lesson.items)).forEach((item) => {
      if (picked.length >= examWordCount || !isUsable(item, source) || usedWords.has(item.japanese) || usedMeanings.has(item.meaning)) return;
      usedWords.add(item.japanese);
      usedMeanings.add(item.meaning);
      picked.push({ item, source });
    });
  });

  const allItems = topicModules.flatMap((source) => source.lessons.flatMap((lesson) => lesson.items));
  return picked.map(({ item, source }) => ({
    type: 'word',
    item,
    sourceTitle: source === topic ? '' : source.title,
    accepted: new Set(allItems
      .filter((other) => other.meaning === item.meaning)
      .flatMap((other) => [other.japanese, other.reading])
      .map(normalizeExamAnswer)
      .filter(Boolean)),
    writings: allItems.filter((other) => other.meaning === item.meaning).map((other) => [other.japanese, other.reading]),
    points: examWordPoints,
    score: 0
  }));
}

// 字元層級的編輯距離（錯字、漏字、多字各算 1）。
function getExamEditDistance(first, second) {
  const a = Array.from(first);
  const b = Array.from(second);
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  a.forEach((char, i) => {
    const current = [i + 1];
    b.forEach((other, j) => {
      current.push(Math.min(previous[j + 1] + 1, current[j] + 1, previous[j] + (char === other ? 0 : 1)));
    });
    previous = current;
  });
  return previous[b.length];
}

// 和最接近的正確寫法比；錯的字數達到該寫法的字數（例如片假名寫成平假名、整個寫錯）就 0 分。
function gradeExamWord(question, answer) {
  if (!answer || hasExamArabicDigits(answer)) return 0;
  if (isExamMixedWord(answer, question.writings)) return examWordPoints;
  const errors = Math.min(...[...question.accepted].map((form) => {
    const distance = getExamEditDistance(answer, form);
    return distance >= Array.from(form).length ? Infinity : distance;
  }));
  return Math.max(0, examWordPoints - errors * examWordCharacterPenalty);
}

function pickExamSentences(topic, count, filter, avoidPatterns = new Set()) {
  const pool = getSentenceWordPool(topic);
  const patterns = shuffleArray((topic.sentencePatterns || []).filter(filter));
  const ordered = [...patterns.filter((pattern) => !avoidPatterns.has(pattern)), ...patterns.filter((pattern) => avoidPatterns.has(pattern))];
  // 樣板不夠時，同一個樣板可換詞重複出題。
  const sequence = [...ordered, ...shuffleArray(ordered), ...shuffleArray(ordered)];
  const picked = [];
  const seen = new Set();
  for (const pattern of sequence) {
    if (picked.length >= count) break;
    const values = fillSentencePattern(pattern, pool);
    if (!values) continue;
    const zh = renderSentenceChinese(pattern.zh, values);
    if (seen.has(zh)) continue;
    seen.add(zh);
    picked.push({ pattern, values, zh });
  }
  return picked;
}

function buildExamChineseChoices(topic, sentence) {
  const pool = getSentenceWordPool(topic);
  const choices = new Set([sentence.zh]);
  // 兩個干擾項用同一個樣板換詞（姓氏保留原本的，姓氏不計分），其餘取其他樣板。
  for (let attempt = 0; attempt < 16 && choices.size < 3; attempt += 1) {
    const values = fillSentencePattern(sentence.pattern, pool);
    if (!values) continue;
    Object.keys(values).forEach((key) => {
      if (sentence.values[key].isName) values[key] = sentence.values[key];
    });
    choices.add(renderSentenceChinese(sentence.pattern.zh, values));
  }
  const others = shuffleArray((topic.sentencePatterns || []).filter((pattern) => pattern !== sentence.pattern && !pattern.ja.includes('「')));
  for (const pattern of [...others, ...others]) {
    if (choices.size >= 4) break;
    const values = fillSentencePattern(pattern, pool);
    if (values) choices.add(renderSentenceChinese(pattern.zh, values));
  }
  return shuffleArray([...choices]);
}

// 主題的 examRequiredSentences：每份考卷的句子題必出的題目。
// 每項 { slot, category }：從含有 slot 這個欄位的樣板中挑一個，該欄位改用 category 的詞（例如五位數金額）。
function pickExamRequiredSentences(topic) {
  const pool = getSentenceWordPool(topic);
  return (topic.examRequiredSentences || []).map((requirement) => {
    for (const pattern of shuffleArray((topic.sentencePatterns || []).filter((item) => item.slots[requirement.slot]))) {
      const override = { ...pattern, slots: { ...pattern.slots, [requirement.slot]: requirement.category } };
      const values = fillSentencePattern(override, pool);
      if (values) return { pattern, values, zh: renderSentenceChinese(pattern.zh, values) };
    }
    return null;
  }).filter(Boolean).slice(0, examTranslateCount);
}

// 回傳固定題目（單字＋句子）、聽力題，以及不考聽力時取代聽力的句子題。
function buildTopicExam(topic) {
  const required = pickExamRequiredSentences(topic);
  const others = pickExamSentences(
    topic,
    examTranslateCount - required.length + examNoListeningTranslateCount,
    () => true,
    new Set(required.map((sentence) => sentence.pattern))
  );
  // 必出題混在一般句子題中，位置隨機。
  const translations = shuffleArray([...required, ...others.slice(0, examTranslateCount - required.length)]);
  const allTranslations = [...translations, ...others.slice(examTranslateCount - required.length)];
  const listenings = pickExamSentences(
    topic,
    examListeningCount,
    (pattern) => !pattern.ja.includes('「'),
    new Set(translations.map((sentence) => sentence.pattern))
  );
  const pool = getSentenceWordPool(topic);
  const toTranslateQuestion = (sentence) => {
    const synonyms = getExamSlotSynonyms(sentence.pattern, sentence.values, pool);
    const lines = buildExamSentenceLines(sentence.pattern.ja, sentence.values, synonyms);
    const zhLines = sentence.zh.match(/「[^」]*」/g);
    const prompts = lines.length > 1 && zhLines && zhLines.length === lines.length
      ? zhLines.map((line) => line.slice(1, -1))
      : [sentence.zh];
    const grouped = lines.length === prompts.length ? lines : [lines.flat()];
    const alternatives = getExamAlternativeLines(sentence.pattern, sentence.values, synonyms, grouped.length);
    return {
      type: 'translate',
      sentence,
      lines: grouped.map((tokens, index) => ({ tokens, prompt: prompts[index] || sentence.zh, alternatives: alternatives.map((alternative) => alternative[index]) })),
      points: examTranslatePoints,
      score: 0
    };
  };
  const listeningQuestions = listenings.map((sentence) => ({
    type: 'listening',
    sentence,
    speech: renderSentenceJapanese(document.createElement('p'), sentence.pattern.ja, sentence.values),
    lines: [{ tokens: buildExamSentenceLines(sentence.pattern.ja, sentence.values, {}, { rubySynonyms: false }).flat(), prompt: '' }],
    choices: buildExamChineseChoices(topic, sentence),
    points: examListeningJapanesePoints + examListeningChinesePoints,
    japaneseScore: 0,
    chineseScore: 0,
    score: 0
  }));
  return {
    fixed: [...getExamWordQuestions(topic), ...translations.map(toTranslateQuestion)],
    listening: listeningQuestions,
    replacement: allTranslations.slice(examTranslateCount).map(toTranslateQuestion)
  };
}

function loadTopicExamResults() {
  try {
    const parsed = JSON.parse(localStorage.getItem(topicExamResultsKey) || '{}');
    // 每個主題是成績陣列，只留分數是數字的紀錄（健檢 D-02）
    return Object.fromEntries(Object.entries(isPlainObject(parsed) ? parsed : {})
      .filter(([, results]) => Array.isArray(results))
      .map(([topicId, results]) => [topicId, results.filter((result) => isPlainObject(result) && Number.isFinite(result.score))]));
  } catch {
    return {};
  }
}

function saveTopicExamResults(results) {
  try {
    localStorage.setItem(topicExamResultsKey, JSON.stringify(results));
  } catch {}
}

function loadTopicExamReviews() {
  try {
    const parsed = JSON.parse(localStorage.getItem(topicExamReviewsKey) || '[]');
    return Array.isArray(parsed) ? parsed.filter((review) => isPlainObject(review) && Array.isArray(review.questions)) : [];
  } catch {
    return [];
  }
}

// 把目前改完的考卷存成紀錄；同一份（主題＋交卷時間）已存在時覆蓋，用於改判後更新。
function saveTopicExamReview() {
  const tokens = (line) => line.tokens.map((token) => ({ segments: token.segments, free: token.free, optional: token.optional }));
  const review = {
    topicId: topicExamState.topic.id,
    date: topicExamState.date,
    ...(topicExamState.noListening ? { noListening: true } : {}),
    questions: topicExamState.questions.map((question) => {
      const base = { type: question.type, points: question.points, score: question.score, overridden: Boolean(question.overridden) };
      if (question.type === 'word') {
        return {
          ...base,
          meaning: question.item.meaning,
          japanese: question.item.japanese,
          reading: question.item.reading,
          sourceTitle: question.sourceTitle || '',
          answer: question.input.value
        };
      }
      const lines = question.lines.map((line) => ({
        prompt: line.prompt,
        answer: line.input.value,
        tokens: tokens(line),
        wrong: [...line.grade.wrong]
      }));
      if (question.type === 'translate') return { ...base, lines };
      const selected = question.choiceInputs.find((radio) => radio.checked);
      return {
        ...base,
        lines,
        speech: question.speech,
        zh: question.sentence.zh,
        choices: question.choices,
        selected: selected ? selected.value : null,
        japaneseScore: question.japaneseScore,
        chineseScore: question.chineseScore
      };
    })
  };
  const reviews = loadTopicExamReviews().filter((item) => !(item.topicId === review.topicId && item.date === review.date));
  reviews.push(review);
  reviews.sort((first, second) => new Date(first.date) - new Date(second.date));
  try {
    localStorage.setItem(topicExamReviewsKey, JSON.stringify(reviews.slice(-examReviewLimit)));
  } catch {}
}

// 從紀錄還原成考卷題目的形狀，沿用作答時的畫面與判分結果顯示。
function openTopicExamReview(review) {
  const topic = topicModules.find((item) => item.id === review.topicId);
  if (!topic) return;
  const restoreLine = (line) => ({ prompt: line.prompt, tokens: line.tokens, grade: { wrong: new Set(line.wrong) }, answer: line.answer });
  topicExamState.topic = topic;
  topicExamState.submitted = true;
  topicExamState.reviewing = true;
  topicExamState.resultIndex = -1;
  topicExamState.date = review.date;
  topicExamState.noListening = Boolean(review.noListening);
  topicExamState.listeningQuestions = [];
  topicExamState.replacementQuestions = [];
  topicExamState.questions = review.questions.map((saved) => {
    const question = { type: saved.type, points: saved.points, score: saved.score, overridden: saved.overridden };
    if (saved.type === 'word') {
      return {
        ...question,
        item: { meaning: saved.meaning, japanese: saved.japanese, reading: saved.reading },
        sourceTitle: saved.sourceTitle,
        answer: saved.answer
      };
    }
    question.lines = saved.lines.map(restoreLine);
    if (saved.type === 'translate') return question;
    return {
      ...question,
      speech: saved.speech,
      sentence: { zh: saved.zh },
      choices: saved.choices,
      selected: saved.selected,
      japaneseScore: saved.japaneseScore,
      chineseScore: saved.chineseScore
    };
  });

  const date = new Intl.DateTimeFormat('zh-TW', { year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false })
    .format(new Date(review.date));
  document.getElementById('topicExamEyebrow').textContent = `作答紀錄 · ${date}`;
  document.getElementById('topicExamDialogTitle').textContent = `${topic.title}考卷`;
  document.getElementById('submitTopicExam').classList.add('hidden');
  document.getElementById('retakeTopicExam').classList.add('hidden');
  document.getElementById('topicExamNoListeningOption').classList.add('hidden');
  renderTopicExam();
  topicExamState.questions.forEach((question) => {
    if (question.input) question.input.value = question.answer;
    (question.lines || []).forEach((line) => {
      line.input.value = line.answer;
      line.input.disabled = true;
    });
    if (question.input) question.input.disabled = true;
    if (question.choiceInputs) {
      question.choiceInputs.forEach((radio) => {
        radio.checked = radio.value === question.selected;
      });
      markExamChoices(question);
    }
    renderExamQuestionResult(question);
  });
  renderTopicExamScore();
  const dialog = document.getElementById('topicExamDialog');
  if (!dialog.open) dialog.showModal();
  document.getElementById('topicExamBody').scrollTop = 0;
}

function markExamChoices(question) {
  question.choiceInputs.forEach((radio) => {
    radio.disabled = true;
    const label = radio.parentElement;
    if (radio.value === question.sentence.zh) label.classList.add('correct');
    else if (radio.checked) label.classList.add('wrong');
  });
}

function renderTopicExamRecord() {
  const record = document.getElementById('topicExamRecord');
  const results = loadTopicExamResults()[activeTopic.id] || [];
  if (!results.length) {
    record.textContent = '尚未考過';
    return;
  }
  const best = Math.max(...results.map((result) => result.score));
  record.textContent = `最高 ${best} 分 · 上次 ${results[results.length - 1].score} 分 · 共考 ${results.length} 次`;
}

function renderExamTokens(container, tokens, wrong = new Set()) {
  container.replaceChildren(...tokens.map((token, index) => {
    const span = document.createElement('span');
    span.className = `topic-exam-token${wrong.has(index) ? ' is-wrong' : ''}${token.free ? ' is-free' : ''}`;
    // 可寫可不寫的詞用（　）括起來。
    if (token.optional) span.classList.add('is-optional');
    if (token.optional && !tokens[index - 1]?.optional) span.append('（');
    token.segments.forEach((segment) => {
      const parts = segment.whole ? [segment] : getFuriganaSegments(segment.text, segment.reading);
      parts.forEach((part) => {
        if (!part.reading || part.reading === part.text) {
          span.append(part.text);
          return;
        }
        const ruby = document.createElement('ruby');
        const annotation = document.createElement('rt');
        annotation.textContent = part.reading;
        ruby.append(part.text, annotation);
        span.appendChild(ruby);
      });
    });
    if (token.optional && !tokens[index + 1]?.optional) span.append('）');
    return span;
  }));
}

let examDigitHintCount = 0;

function createExamInput(label) {
  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'topic-exam-input';
  input.lang = 'ja';
  input.autocomplete = 'off';
  input.spellcheck = false;
  input.setAttribute('aria-label', label);
  // 打完（離開作答框）時有阿拉伯數字：外框變紅並提示；改掉數字時馬上收起。
  input.addEventListener('change', () => updateExamDigitHint(input));
  input.addEventListener('input', () => {
    if (input.classList.contains('has-digit-warning') && !hasExamArabicDigits(input.value)) updateExamDigitHint(input);
  });
  return input;
}

function updateExamDigitHint(input) {
  const show = hasExamArabicDigits(input.value);
  let hint = input.examDigitHint;
  if (show && !hint) {
    examDigitHintCount += 1;
    hint = document.createElement('span');
    hint.className = 'exam-digit-hint';
    hint.id = `examDigitHint${examDigitHintCount}`;
    hint.setAttribute('role', 'alert');
    hint.textContent = '數字請用漢字或假名，不能用阿拉伯數字（例：五十、ごじゅう）。';
    input.examDigitHint = hint;
    input.after(hint);
  }
  input.classList.toggle('has-digit-warning', show);
  if (show) {
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', hint.id);
  } else {
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
    hint?.remove();
    input.examDigitHint = null;
  }
}

function createExamSection(title, note) {
  const section = document.createElement('section');
  section.className = 'topic-exam-section-block';
  const heading = document.createElement('div');
  heading.className = 'topic-exam-section-heading';
  const h3 = document.createElement('h3');
  h3.textContent = title;
  const subtotal = document.createElement('span');
  subtotal.className = 'topic-exam-subtotal';
  subtotal.textContent = note;
  heading.append(h3, subtotal);
  section.appendChild(heading);
  return { section, subtotal };
}

function renderTopicExam() {
  const body = document.getElementById('topicExamBody');
  body.replaceChildren();
  const questions = topicExamState.questions;
  const words = questions.filter((question) => question.type === 'word');
  const translations = questions.filter((question) => question.type === 'translate');
  const listenings = questions.filter((question) => question.type === 'listening');
  let number = 0;

  const createQuestion = (question) => {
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
    content.appendChild(result);
    question.element = element;
    question.resultElement = result;
    return { element, content, result };
  };

  if (words.length) {
    const { section } = createExamSection('一、單字中翻日', `${words.length} 題 · 每題 ${examWordPoints} 分，錯一個字扣 ${examWordCharacterPenalty} 分`);
    words.forEach((question) => {
      const { element, content, result } = createQuestion(question);
      const prompt = document.createElement('p');
      prompt.className = 'topic-exam-prompt';
      prompt.textContent = question.item.meaning;
      if (question.sourceTitle) {
        const source = document.createElement('span');
        source.className = 'topic-exam-source';
        source.textContent = question.sourceTitle;
        prompt.appendChild(source);
      }
      question.input = createExamInput(`第 ${number} 題作答`);
      content.insertBefore(prompt, result);
      content.insertBefore(question.input, result);
      section.appendChild(element);
    });
    body.appendChild(section);
  }

  if (translations.length) {
    const { section } = createExamSection('二、句子中翻日', `${translations.length} 題 · 每題 ${examTranslatePoints} 分，錯一個詞扣 1 分`);
    translations.forEach((question) => {
      const { element, content, result } = createQuestion(question);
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
        const prompt = document.createElement('p');
        prompt.className = 'topic-exam-prompt';
        prompt.textContent = line.prompt;
        line.input = createExamInput(`第 ${number} 題${question.lines.length > 1 ? ` ${String.fromCharCode(65 + index)} 欄` : ''}作答`);
        lineBody.append(prompt, line.input);
        row.appendChild(lineBody);
        content.insertBefore(row, result);
      });
      section.appendChild(element);
    });
    body.appendChild(section);
  }

  if (listenings.length) {
    const { section } = createExamSection('三、聽力', `${listenings.length} 題 · 日文 ${examListeningJapanesePoints} 分＋中文 ${examListeningChinesePoints} 分`);
    listenings.forEach((question) => {
      const { element, content, result } = createQuestion(question);
      const playRow = document.createElement('div');
      playRow.className = 'topic-exam-listen-row';
      const play = createSpeakerButton('播放題目', question.speech);
      const hint = document.createElement('span');
      hint.textContent = '聽句子，寫出日文並選出中文意思（可重播）。';
      playRow.append(play, hint);
      question.lines[0].input = createExamInput(`第 ${number} 題日文作答`);
      const choices = document.createElement('div');
      choices.className = 'topic-exam-choices';
      question.choiceInputs = question.choices.map((choice) => {
        const label = document.createElement('label');
        label.className = 'topic-exam-choice';
        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = `topic-exam-choice-${number}`;
        radio.value = choice;
        label.append(radio, choice);
        choices.appendChild(label);
        return radio;
      });
      content.insertBefore(playRow, result);
      content.insertBefore(question.lines[0].input, result);
      content.insertBefore(choices, result);
      section.appendChild(element);
    });
    body.appendChild(section);
  }

  if (!questions.length) {
    const empty = document.createElement('p');
    empty.className = 'topic-exam-empty';
    empty.textContent = '這個主題還沒有可以出題的內容。';
    body.appendChild(empty);
  }
}

// 勾選「這次不考聽力」：聽力題和替代的句子題互換。重畫前先記下作答，換完填回去（含切換前寫的聽力作答）。
function setTopicExamNoListening(noListening) {
  if (topicExamState.submitted) return;
  [...topicExamState.questions, ...topicExamState.listeningQuestions, ...topicExamState.replacementQuestions].forEach((question) => {
    if (question.input) question.draft = question.input.value;
    (question.lines || []).forEach((line) => {
      if (line.input) line.draft = line.input.value;
    });
    if (question.choiceInputs) question.draftChoice = (question.choiceInputs.find((radio) => radio.checked) || {}).value;
  });
  topicExamState.noListening = noListening;
  const fixed = topicExamState.questions.filter((question) => !topicExamState.listeningQuestions.includes(question) && !topicExamState.replacementQuestions.includes(question));
  topicExamState.questions = [...fixed, ...(noListening ? topicExamState.replacementQuestions : topicExamState.listeningQuestions)];
  renderTopicExam();
  topicExamState.questions.forEach((question) => {
    if (question.input && question.draft != null) question.input.value = question.draft;
    (question.lines || []).forEach((line) => {
      if (line.draft != null) line.input.value = line.draft;
    });
    if (question.choiceInputs) {
      question.choiceInputs.forEach((radio) => {
        radio.checked = radio.value === question.draftChoice;
      });
    }
  });
}

function startTopicExam() {
  const exam = buildTopicExam(activeTopic);
  topicExamState.topic = activeTopic;
  topicExamState.listeningQuestions = exam.listening;
  topicExamState.replacementQuestions = exam.replacement;
  topicExamState.questions = exam.fixed;
  topicExamState.submitted = false;
  topicExamState.resultIndex = -1;
  topicExamState.reviewing = false;
  topicExamState.startedAt = Date.now();
  document.getElementById('topicExamEyebrow').textContent = '考卷';
  document.getElementById('topicExamDialogTitle').textContent = `${activeTopic.title}考卷`;
  document.getElementById('topicExamScore').textContent = '滿分 100 分。數字請用漢字或假名作答；姓氏不計分。';
  document.getElementById('submitTopicExam').classList.remove('hidden');
  document.getElementById('retakeTopicExam').classList.add('hidden');
  document.getElementById('topicExamNoListeningOption').classList.remove('hidden');
  // 勾選狀態沿用到「再考一次」，重新整理頁面才恢復預設（裝置不能出聲通常是一時的）。
  setTopicExamNoListening(document.getElementById('topicExamNoListening').checked);
  const dialog = document.getElementById('topicExamDialog');
  if (!dialog.open) dialog.showModal();
  document.getElementById('topicExamBody').scrollTop = 0;
  const firstInput = document.querySelector('#topicExamBody .topic-exam-input');
  if (firstInput) firstInput.focus();
}

function getTopicExamTotals() {
  const sum = (type) => topicExamState.questions.filter((question) => question.type === type).reduce((total, question) => total + question.score, 0);
  const max = (type) => topicExamState.questions.filter((question) => question.type === type).reduce((total, question) => total + question.points, 0);
  return {
    word: sum('word'), wordMax: max('word'),
    translate: sum('translate'), translateMax: max('translate'),
    listening: sum('listening'), listeningMax: max('listening'),
    total: sum('word') + sum('translate') + sum('listening')
  };
}

function renderTopicExamScore() {
  const totals = getTopicExamTotals();
  document.getElementById('topicExamScore').textContent =
    `總分 ${totals.total} / 100 · 單字 ${totals.word}/${totals.wordMax} · 句子 ${totals.translate}/${totals.translateMax} · ${topicExamState.noListening ? '不考聽力' : `聽力 ${totals.listening}/${totals.listeningMax}`}`;
}

function renderExamQuestionResult(question) {
  const result = question.resultElement;
  result.replaceChildren();
  result.classList.remove('hidden');
  question.element.classList.toggle('is-full', question.score === question.points);

  const scoreLine = document.createElement('p');
  scoreLine.className = 'topic-exam-points';
  scoreLine.textContent = question.overridden
    ? `${question.score} / ${question.points} 分（已改判）`
    : `${question.score} / ${question.points} 分`;
  result.appendChild(scoreLine);

  const answerLabel = document.createElement('span');
  answerLabel.className = 'topic-exam-answer-label';
  answerLabel.textContent = '正確答案';
  if (question.type === 'word') {
    const answer = document.createElement('p');
    answer.className = 'topic-exam-answer furigana-always';
    answer.lang = 'ja';
    const word = document.createElement('span');
    renderFurigana(word, question.item.japanese, question.item.reading);
    answer.append(answerLabel, word);
    result.appendChild(answer);
  } else {
    question.lines.forEach((line, index) => {
      const answer = document.createElement('p');
      answer.className = 'topic-exam-answer furigana-always';
      answer.lang = 'ja';
      const label = answerLabel.cloneNode(true);
      if (question.lines.length > 1) label.textContent = `${String.fromCharCode(65 + index)} 欄`;
      const tokens = document.createElement('span');
      renderExamTokens(tokens, line.tokens, question.overridden ? new Set() : line.grade.wrong);
      answer.append(label, tokens);
      result.appendChild(answer);
    });
    if (question.type === 'listening') {
      const meaning = document.createElement('p');
      meaning.className = 'topic-exam-answer';
      const label = answerLabel.cloneNode(true);
      label.textContent = '中文';
      meaning.append(label, question.sentence.zh);
      result.appendChild(meaning);
    }
  }

  // 查看舊紀錄時不能改判。
  if (question.score < question.points && !topicExamState.reviewing) {
    const override = document.createElement('button');
    override.type = 'button';
    override.className = 'topic-exam-override';
    override.textContent = '我覺得這題對';
    override.addEventListener('click', () => {
      question.overridden = true;
      if (question.type === 'listening') {
        question.japaneseScore = examListeningJapanesePoints;
        question.score = question.japaneseScore + question.chineseScore;
      } else {
        question.score = question.points;
      }
      renderExamQuestionResult(question);
      renderTopicExamScore();
      updateStoredTopicExamScore();
    });
    // 聽力的中文是選擇題，選錯不能改判；只有日文部分可改。
    if (question.type !== 'listening' || question.japaneseScore < examListeningJapanesePoints) result.appendChild(override);
  }
}

// 存進紀錄的分數欄位：總分與各部分 [得分, 滿分]；不考聽力時不存聽力欄位，聽力得分率不算這次。
function getTopicExamScoreFields() {
  const totals = getTopicExamTotals();
  const parts = {
    word: [totals.word, totals.wordMax],
    translate: [totals.translate, totals.translateMax]
  };
  if (!topicExamState.noListening) parts.listening = [totals.listening, totals.listeningMax];
  return { score: totals.total, parts };
}

function updateStoredTopicExamScore() {
  const results = loadTopicExamResults();
  const list = results[topicExamState.topic.id];
  // 用交卷時間找這次的成績，不用索引：另一個分頁在這期間交卷、舊紀錄被擠掉時索引會錯位（健檢 C-12）。
  const entry = topicExamState.resultIndex >= 0 && Array.isArray(list) ? list.find((item) => item.date === topicExamState.date) : null;
  if (!entry) return;
  Object.assign(entry, getTopicExamScoreFields());
  entry.overrides = (entry.overrides || 0) + 1;
  saveTopicExamResults(results);
  saveTopicExamReview();
  renderTopicExamRecord();
  checkAchievements();
}

function countTopicExamAnswers() {
  return topicExamState.questions.reduce((count, question) => count
    + (question.input && question.input.value.trim() ? 1 : 0)
    + (question.lines || []).filter((line) => line.input && line.input.value.trim()).length
    + ((question.choiceInputs || []).some((radio) => radio.checked) ? 1 : 0), 0);
}

function submitTopicExam() {
  if (topicExamState.submitted) return;
  topicExamState.submitted = true;
  topicExamState.questions.forEach((question) => {
    if (question.type === 'word') {
      const answer = normalizeExamAnswer(question.input.value);
      question.score = gradeExamWord(question, answer);
      question.input.disabled = true;
      return;
    }
    let deduction = 0;
    let scorable = 0;
    question.lines.forEach((line) => {
      line.grade = normalizeExamAnswer(line.input.value)
        ? gradeExamLineWithAlternatives(line, line.input.value)
        : { wrong: new Set(line.tokens.map((_, index) => index)), deduction: Infinity };
      deduction += line.grade.deduction;
      scorable += countExamScorableTokens(line.tokens);
      line.input.disabled = true;
    });
    // 短句詞數少，全部寫錯時扣分可能扣不完；每個詞都錯就直接 0 分。
    if (deduction >= scorable) deduction = Infinity;
    if (question.type === 'translate') {
      question.score = Math.max(0, examTranslatePoints - deduction);
      return;
    }
    question.japaneseScore = Math.max(0, examListeningJapanesePoints - deduction);
    const selected = question.choiceInputs.find((radio) => radio.checked);
    question.chineseScore = selected && selected.value === question.sentence.zh ? examListeningChinesePoints : 0;
    question.score = question.japaneseScore + question.chineseScore;
    markExamChoices(question);
  });

  topicExamState.questions.forEach(renderExamQuestionResult);
  renderTopicExamScore();
  const results = loadTopicExamResults();
  const list = results[topicExamState.topic.id] = (results[topicExamState.topic.id] || []).slice(-49);
  topicExamState.date = new Date().toISOString();
  list.push({
    date: topicExamState.date,
    ...getTopicExamScoreFields(),
    // 電腦時間往回調過時算不出作答時間，記成未知（顯示「—」，也不算閃電交卷；健檢 E-05）。
    seconds: Date.now() >= topicExamState.startedAt ? Math.round((Date.now() - topicExamState.startedAt) / 1000) : null,
    answered: countTopicExamAnswers(),
    overrides: 0,
    ...(topicExamState.noListening ? { noListening: true } : {})
  });
  topicExamState.resultIndex = list.length - 1;
  saveTopicExamResults(results);
  saveTopicExamReview();
  renderTopicExamRecord();
  // 大喇叭：交卷滿分才插播，改判後變滿分不算（使用者決定）。
  if (getTopicExamTotals().total === 100) broadcastAnnouncement(`💯 「${topicExamState.topic.title}」考卷滿分！`, 'exam-perfect');
  checkAchievements();
  document.getElementById('submitTopicExam').classList.add('hidden');
  document.getElementById('retakeTopicExam').classList.remove('hidden');
  document.getElementById('topicExamNoListeningOption').classList.add('hidden');
  document.getElementById('topicExamBody').scrollTop = 0;
}

function hasTopicExamProgress() {
  return countTopicExamAnswers() > 0;
}

// 考卷成就的數值，每次從考卷紀錄即時計算（舊紀錄沒有作答時間、各部分分數時略過該項）。
function getExamAchievementValues() {
  const results = loadTopicExamResults();
  const byTopic = topicModules.map((topic) => (Array.isArray(results[topic.id]) ? results[topic.id] : []));
  const all = byTopic.flat();
  const isFull = (entry, part) => Boolean(entry.parts?.[part] && entry.parts[part][1] > 0 && entry.parts[part][0] === entry.parts[part][1]);
  const examsByDay = {};
  all.forEach((entry) => {
    const day = getLocalDateKey(new Date(entry.date));
    examsByDay[day] = (examsByDay[day] || 0) + 1;
  });
  const topicsTaken = byTopic.filter((list) => list.length).length;
  return {
    examsTaken: all.length,
    examBestScore: Math.max(0, ...all.map((entry) => entry.score)),
    examTopicsTaken: topicsTaken,
    examAllTopics: topicsTaken === topicModules.length ? 1 : 0,
    examSpeedrun: all.some((entry) => entry.seconds != null && entry.seconds <= 120 && entry.score >= 90) ? 1 : 0,
    examMarathon: all.some((entry) => entry.seconds >= 1800) ? 1 : 0,
    examBareRun: all.some((entry) => entry.answered > 0 && entry.score < 20) ? 1 : 0,
    examJustPass: all.some((entry) => entry.score === 60) ? 1 : 0,
    examComeback: byTopic.some((list) => list.some((entry, index) => index > 0 && entry.score - list[index - 1].score >= 30)) ? 1 : 0,
    examTranslatePerfect: all.some((entry) => isFull(entry, 'translate')) ? 1 : 0,
    examListeningPerfect: all.some((entry) => isFull(entry, 'listening')) ? 1 : 0,
    examOverrides: all.reduce((total, entry) => total + (entry.overrides || 0), 0),
    examBlank: all.some((entry) => entry.answered === 0) ? 1 : 0,
    maxExamsInDay: Math.max(0, ...Object.values(examsByDay))
  };
}

function formatExamDuration(seconds) {
  if (seconds == null) return '—';
  const minutes = Math.floor(seconds / 60);
  return minutes ? `${minutes} 分 ${seconds % 60} 秒` : `${seconds} 秒`;
}

function createExamStatRow(label, valueText, percent) {
  const row = document.createElement('div');
  row.className = 'stat-row';
  const heading = document.createElement('div');
  heading.className = 'stat-row-heading';
  const name = document.createElement('span');
  name.className = 'stat-row-label';
  name.textContent = label;
  const value = document.createElement('span');
  value.className = 'stat-row-value';
  value.textContent = valueText;
  heading.append(name, value);
  const track = document.createElement('div');
  track.className = 'stat-track';
  track.setAttribute('role', 'progressbar');
  track.setAttribute('aria-label', label);
  track.setAttribute('aria-valuemin', '0');
  track.setAttribute('aria-valuemax', '100');
  track.setAttribute('aria-valuenow', String(percent ?? 0));
  const fill = document.createElement('span');
  const level = percent == null ? '' : percent >= 80 ? ' exam-level-good' : percent >= 60 ? ' exam-level-ok' : ' exam-level-low';
  fill.className = `stat-fill${level}`;
  fill.style.width = `${percent ?? 0}%`;
  track.appendChild(fill);
  row.append(heading, track);
  return row;
}

function renderExamStatistics() {
  renderMajorExamStatistics();
  const results = loadTopicExamResults();
  const entries = topicModules.flatMap((topic) => (Array.isArray(results[topic.id]) ? results[topic.id] : []).map((entry) => ({ ...entry, topic })));
  document.getElementById('examStatsEmpty').classList.toggle('hidden', entries.length > 0);
  document.getElementById('examStatsContent').classList.toggle('hidden', !entries.length);
  document.getElementById('resetExamResults').disabled = !entries.length && !hasMajorExamResults();
  if (!entries.length) return;

  const average = (values) => (values.length ? values.reduce((total, value) => total + value, 0) / values.length : null);
  const timed = entries.filter((entry) => entry.seconds != null).map((entry) => entry.seconds);
  document.getElementById('examStatsCount').textContent = `${entries.length} 次`;
  document.getElementById('examStatsAverage').textContent = `${Math.round(average(entries.map((entry) => entry.score)))} 分`;
  document.getElementById('examStatsBest').textContent = `${Math.max(...entries.map((entry) => entry.score))} 分`;
  document.getElementById('examStatsTime').textContent = timed.length ? formatExamDuration(Math.round(average(timed))) : '—';

  document.getElementById('examTopicStatistics').replaceChildren(...topicModules.map((topic) => {
    const scores = entries.filter((entry) => entry.topic === topic).map((entry) => entry.score);
    if (!scores.length) return createExamStatRow(topic.title, '尚未考過', null);
    const best = Math.max(...scores);
    return createExamStatRow(topic.title, `最高 ${best} · 平均 ${Math.round(average(scores))} · ${scores.length} 次`, best);
  }));

  document.getElementById('examPartStatistics').replaceChildren(...[
    ['word', '單字中翻日'],
    ['translate', '句子中翻日'],
    ['listening', '聽力']
  ].map(([part, label]) => {
    const withPart = entries.filter((entry) => entry.parts?.[part]?.[1] > 0);
    if (!withPart.length) return createExamStatRow(label, '尚無資料', null);
    const earned = withPart.reduce((total, entry) => total + entry.parts[part][0], 0);
    const possible = withPart.reduce((total, entry) => total + entry.parts[part][1], 0);
    const percent = Math.round((earned / possible) * 100);
    return createExamStatRow(label, `${percent}%`, percent);
  }));

  const dateFormat = new Intl.DateTimeFormat('zh-TW', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false });
  const reviews = loadTopicExamReviews();
  document.getElementById('examHistoryRows').replaceChildren(...entries
    .sort((first, second) => new Date(second.date) - new Date(first.date))
    .slice(0, 10)
    .map((entry) => {
      const row = document.createElement('tr');
      const part = (name) => {
        if (name === 'listening' && entry.noListening) return '不考';
        return entry.parts?.[name] ? `${entry.parts[name][0]} / ${entry.parts[name][1]}` : '—';
      };
      [
        dateFormat.format(new Date(entry.date)),
        entry.topic.title,
        `${entry.score}${entry.overrides ? '（含改判）' : ''}`,
        part('word'),
        part('translate'),
        part('listening'),
        formatExamDuration(entry.seconds)
      ].forEach((text, index) => {
        const cell = document.createElement(index === 0 ? 'th' : 'td');
        if (index === 0) cell.scope = 'row';
        if (index === 2) cell.className = `exam-history-score exam-text-${entry.score >= 80 ? 'good' : entry.score >= 60 ? 'ok' : 'low'}`;
        cell.textContent = text;
        row.appendChild(cell);
      });
      // 這個功能上線前的考卷沒有存作答內容，顯示「—」。
      const reviewCell = document.createElement('td');
      const review = reviews.find((item) => item.topicId === entry.topic.id && item.date === entry.date);
      if (review) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'exam-review-button';
        button.textContent = '查看';
        button.setAttribute('aria-label', `查看 ${dateFormat.format(new Date(entry.date))} ${entry.topic.title}考卷`);
        button.addEventListener('click', () => openTopicExamReview(review));
        reviewCell.appendChild(button);
      } else {
        reviewCell.textContent = '—';
      }
      row.appendChild(reviewCell);
      return row;
    }));
}

function setupTopicExam() {
  const dialog = document.getElementById('topicExamDialog');
  const quitDialog = document.getElementById('topicExamQuitDialog');
  const resetDialog = document.getElementById('examResetDialog');
  document.getElementById('resetExamResults').addEventListener('click', () => resetDialog.showModal());
  document.getElementById('cancelExamReset').addEventListener('click', () => resetDialog.close());
  resetDialog.addEventListener('click', (event) => {
    if (event.target === resetDialog) resetDialog.close();
  });
  document.getElementById('confirmExamReset').addEventListener('click', () => {
    try {
      localStorage.removeItem(topicExamResultsKey);
      localStorage.removeItem(topicExamReviewsKey);
    } catch {}
    clearMajorExamResults();
    resetDialog.close();
    renderExamStatistics();
    renderTopicExamRecord();
  });
  const requestClose = () => {
    if (!topicExamState.submitted && hasTopicExamProgress()) quitDialog.showModal();
    else dialog.close();
  };

  document.getElementById('startTopicExam').addEventListener('click', startTopicExam);
  document.getElementById('retakeTopicExam').addEventListener('click', startTopicExam);
  document.getElementById('submitTopicExam').addEventListener('click', submitTopicExam);
  document.getElementById('topicExamNoListening').addEventListener('change', (event) => setTopicExamNoListening(event.target.checked));
  document.getElementById('closeTopicExam').addEventListener('click', requestClose);
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    requestClose();
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) requestClose();
  });
  dialog.addEventListener('close', () => window.speechSynthesis && window.speechSynthesis.cancel());
  // 用輸入法選字時的 Enter 不處理；選完字後按 Enter 跳到下一格，不會交卷。
  document.getElementById('topicExamBody').addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' || event.isComposing || event.keyCode === 229 || !event.target.matches('.topic-exam-input')) return;
    event.preventDefault();
    const inputs = [...document.querySelectorAll('#topicExamBody .topic-exam-input:not(:disabled)')];
    const next = inputs[inputs.indexOf(event.target) + 1];
    if (next) next.focus();
  });

  document.getElementById('cancelTopicExamQuit').addEventListener('click', () => quitDialog.close());
  document.getElementById('confirmTopicExamQuit').addEventListener('click', () => {
    quitDialog.close();
    dialog.close();
  });
  quitDialog.addEventListener('click', (event) => {
    if (event.target === quitDialog) quitDialog.close();
  });
}
