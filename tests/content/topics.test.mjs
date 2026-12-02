// 主題資料（data/topics/*.js）與今日詞卡（data/daily-words.js）的機械性檢查。新增教材後跑一次：
//   node tests/content/topics.test.mjs
// 檢查項目（規格出處：PROJECT_CONTEXT.md「內容規則」、docs/features.md 主題學習各段、「今日詞卡」）：
//   1. 欄位齊全與型別、主題／子單元 id 唯一、同一主題內重複詞條、羅馬拼音和讀音一致、accent 範圍
//   2. 例句：每個詞條都有、全站不重複（含漢字／假名寫法不同的同一句）、例句含該詞
//      以及「不得用到該課之後才教的單字」：以 data/topics 詞條建「首次出現的課別」表，對第 N 課所有例句、
//      句型例句、隨機例句樣板做子字串比對（先遮掉第 N 課以前就有的詞，避免「あの人」的「人」誤判）
//   3. 標音：樣板 [漢字|かな] 結構、詞條標音切分退回整詞的情況
//   4. patterns：句型要有 1～3 個 examples、固定說法標 type: 'phrase' 且不附例句
//   5. sentencePatterns：slot 與 {key} 對得上、類型有詞可用、實際產生大量例句檢查 undefined／空白／未替換的佔位符
//   6. 數字詞條和 app.js 數字產生器一致
//   7. 今日詞卡：欄位、重複、例句、詞卡池數量
// 「△」是需要人工判斷的項目（短詞可能誤判、慣用說法等），不算失敗；已判斷過沒問題的寫在下面的 allow 清單。
import { loadSiteData, createReporter } from './load-data.mjs';
import { romajiMatchesReading, kanaToRomaji, toHiragana } from './kana-romaji.mjs';

const report = createReporter('主題資料與今日詞卡');
const data = await loadSiteData({ sentenceSamples: 80 });
if (data.pageErrors.length) report.fail('頁面錯誤', JSON.stringify(data.pageErrors));

// features.md「高低音」列為不標的詞（台灣地名與校名、助詞、感嘆詞、沒把握的地名、母の日、句子片段；句子片段是健檢 F-09）
const documentedNoAccentWords = new Set(['新竹', '清華', 'タイペイ', '台南', '高雄', '失礼ですが', 'そうです', 'そうじゃありません', 'も', 'の', 'あのう', 'あ', 'ジャカルタ', 'バンコク', 'じゃ', '母の日']);

// ---- 已人工判斷不是問題的「超前用詞」：`主題 id|詞|例句片段` ----
const allowLaterWords = new Set([
  // （空：目前沒有已確認的誤判。發現誤判時把「主題|詞|例句片段」加在這裡並註明理由。）
]);
// 人名先遮掉再比對（「松本」的「本」、「田中」的「中」不是單字）：內建姓氏 ＋《大家的日本語》人物
const personNames = ['松本', '山田', '佐藤', '鈴木', '高橋', '田中', '中村', '小林', '山本', '伊藤', '渡辺', '加藤', '木村'];
// 同一個漢字有不同讀音、已確認是正常多音字的（不列出）
const knownMultiReadings = new Set(['人', '何']);

const lessonOf = (topicId) => {
  if (topicId === 'numbers' || topicId === 'greetings') return 0; // 數字、招呼語在第 1 課之前（features.md「主題學習與練習」）
  const match = /^minna-lesson-(\d+)$/.exec(topicId);
  return match ? Number(match[1]) : 99;
};
const isString = (value) => typeof value === 'string' && value.trim() !== '';
const kanjiPattern = /[㐀-䶿一-鿿々〆ヶ]/u;
const kanaOnly = /^[ぁ-ゖァ-ヺー]+$/u;
const stripMarkup = (text) => text
  .replace(/\[([^|\]]+)\|[^\]]+\]/g, '$1') // [漢字|かな]
  .replace(/\{\w+(?::\w+)?\}/g, '□') // 空格
  .replace(/[()]/g, ''); // 可寫可不寫

// ---- 1. 結構 ----
const topicIds = new Set();
for (const topic of data.topics) {
  if (topicIds.has(topic.id)) report.fail('主題 id 重複', topic.id);
  topicIds.add(topic.id);
  for (const key of ['id', 'title', 'group', 'summary', 'description']) if (!isString(topic[key])) report.fail('主題欄位缺少', `${topic.id}.${key}`);
  if (!['basic', 'minna'].includes(topic.group)) report.fail('主題 group 不在 topicDirectoryGroups', `${topic.id}: ${topic.group}`);
  const lessonIds = new Set();
  const words = new Map();
  for (const lesson of topic.lessons) {
    if (lessonIds.has(lesson.id)) report.fail('子單元 id 重複', `${topic.id}/${lesson.id}`);
    lessonIds.add(lesson.id);
    for (const key of ['id', 'title']) if (!isString(lesson[key])) report.fail('子單元欄位缺少', `${topic.id}/${lesson.id}.${key}`);
    if (!Array.isArray(lesson.items) || !lesson.items.length) report.fail('子單元沒有詞條', `${topic.id}/${lesson.id}`);
    for (const item of lesson.items || []) {
      const where = `${topic.id}/${lesson.id}「${item.japanese}」`;
      for (const key of ['japanese', 'reading', 'romaji', 'meaning']) if (!isString(item[key])) report.fail('詞條欄位缺少或不是字串', `${where}.${key}`);
      if (!item.example) report.fail('詞條沒有例句', where);
      else for (const key of ['japanese', 'romaji', 'meaning']) if (!isString(item.example[key])) report.fail('例句欄位缺少', `${where}.example.${key}`);
      if (item.category !== undefined && item.category !== null && !isString(item.category) && !(Array.isArray(item.category) && item.category.every(isString))) report.fail('category 型別錯誤', where);
      if (item.sentenceValue !== undefined && typeof item.sentenceValue !== 'number') report.fail('sentenceValue 不是數字', where);
      if (item.accent !== undefined) {
        const morae = toHiragana(item.reading).replace(/[ゃゅょぁぃぅぇぉゎ]/g, '').length;
        if (!Number.isInteger(item.accent) || item.accent < 0 || item.accent > morae) report.fail('accent 超出拍數範圍', `${where} accent=${item.accent}，${morae} 拍`);
        if (!kanaOnly.test(item.reading)) report.warn('有 accent 但讀音含假名以外的字元（程式不會標）', where);
      } else if (lessonOf(topic.id) >= 1 && kanaOnly.test(item.reading) && !documentedNoAccentWords.has(item.japanese)) {
        report.warn('第 1～5 課讀音只有假名卻沒有 accent（features.md「高低音」列了不標的類別，請確認屬於哪一類）', where);
      }
      if (words.has(item.japanese)) report.fail('同一主題內重複詞條', `${topic.id}「${item.japanese}」：${words.get(item.japanese)} 與 ${lesson.id}`);
      words.set(item.japanese, lesson.id);
      // 羅馬拼音：句型裡的「1」「2」念 いち／に
      const romaji = item.romaji.replace(/\b1\b/g, 'ichi').replace(/\b2\b/g, 'ni');
      const match = romajiMatchesReading(romaji, item.reading);
      if (match === false) report.fail('羅馬拼音和讀音不一致', `${where} reading=${item.reading} romaji=${item.romaji}（由讀音轉換：${kanaToRomaji(item.reading)}）`);
      if (match === null) report.warn('讀音含無法轉換的字元，未比對羅馬拼音', `${where} ${item.reading}`);
    }
    for (const pattern of lesson.patterns || []) {
      const where = `${topic.id}/${lesson.id} 句型「${pattern.japanese}」`;
      for (const key of ['japanese', 'reading', 'romaji', 'meaning']) if (!isString(pattern[key])) report.fail('句型欄位缺少', `${where}.${key}`);
      const romaji = (pattern.romaji || '').replace(/\b1\b/g, 'ichi').replace(/\b2\b/g, 'ni');
      if (romajiMatchesReading(romaji, pattern.reading || '') === false) report.fail('句型羅馬拼音和讀音不一致', `${where} ${pattern.reading} / ${pattern.romaji}`);
      // ---- 4. patterns ----
      const hasBlank = /[〜~₁₂]|名詞|動詞|場所|人|時間|疑問詞|交通|數字|数字/.test(pattern.japanese);
      if (pattern.type === 'phrase') {
        if (pattern.examples) report.fail('固定說法不應附 examples', where);
        if (hasBlank) report.warn('標成固定說法但文字看起來有空格', where);
      } else {
        if (pattern.type !== undefined) report.fail('patterns.type 只能是 phrase 或省略', `${where} type=${pattern.type}`);
        // allowManyExamples：使用者同意的例外（對照用的例句，最多 5 句；健檢 F-03）
        const maxExamples = pattern.allowManyExamples ? 5 : 3;
        if (!Array.isArray(pattern.examples) || pattern.examples.length < 1 || pattern.examples.length > maxExamples) report.fail(`句型要附 1～${maxExamples} 個 examples`, `${where}（${pattern.examples ? pattern.examples.length : 0} 個）`);
        for (const example of pattern.examples || []) for (const key of ['japanese', 'romaji', 'meaning']) if (!isString(example[key])) report.fail('句型例句欄位缺少', `${where} ${JSON.stringify(example)}`);
        if (!hasBlank) report.warn('沒有 type: phrase，但文字看不出空格（確認是不是固定說法）', where);
      }
    }
  }
}

// ---- 2. 例句 ----
// 所有句子：詞條例句、句型例句、今日詞卡、主題每日詞彙
const sentences = [];
for (const topic of data.topics) {
  for (const lesson of topic.lessons) {
    for (const item of lesson.items) if (item.example) sentences.push({ topic: topic.id, kind: '詞條例句', owner: `${lesson.id}「${item.japanese}」`, word: item.japanese, text: item.example.japanese });
    for (const pattern of lesson.patterns || []) for (const example of pattern.examples || []) sentences.push({ topic: topic.id, kind: '句型例句', owner: `${lesson.id} 句型「${pattern.japanese}」`, text: example.japanese });
  }
  for (const item of topic.dailyWords || []) sentences.push({ topic: topic.id, kind: '主題每日詞彙', owner: `「${item.word}」`, word: item.word, text: item.example?.japanese || '' });
  (topic.sentencePatterns || []).forEach((pattern, index) => {
    [pattern.ja, ...(pattern.examAlternatives || [])].forEach((template) => sentences.push({ topic: topic.id, kind: '隨機例句樣板', owner: `#${index + 1}`, text: stripMarkup(template), template: true }));
  });
}
for (const item of data.dailyWords) sentences.push({ topic: 'daily', kind: '今日詞卡', owner: `「${item.word}」`, word: item.word, text: item.example?.japanese || '' });

// 漢字／假名不同寫法視為同一句：把詞條的漢字寫法換成讀音再比
const allItemsRaw = data.topics.flatMap((topic) => topic.lessons.flatMap((lesson) => lesson.items.map((item) => ({ ...item, topic: topic.id, lesson: lesson.id }))));
const allItems = allItemsRaw;
const kanjiToKanaEntries = new Map(allItems.filter((item) => kanjiPattern.test(item.japanese) && !/[〜。？]/.test(item.japanese)).map((item) => [item.japanese, item.reading]));
// 詞條標音切分出來的單一漢字段（例如「私たち」的「私」→ わたし）也拿來換，讀音唯一的才用
const segmentReadings = new Map();
data.furigana.forEach((entry) => entry.segments.filter((segment) => segment.reading).forEach((segment) => segmentReadings.set(segment.text, new Set([...(segmentReadings.get(segment.text) || []), segment.reading]))));
for (const [text, readings] of segmentReadings) if (readings.size === 1 && !kanjiToKanaEntries.has(text)) kanjiToKanaEntries.set(text, [...readings][0]);
const kanjiToKana = [...kanjiToKanaEntries.entries()].sort((a, b) => b[0].length - a[0].length);
const normalizeSentence = (text) => {
  let value = text.replace(/[\s。、，．！？!?「」『』…・]/g, '');
  for (const [kanji, kana] of kanjiToKana) value = value.split(kanji).join(kana);
  return toHiragana(value);
};
const byText = new Map();
const byNormalized = new Map();
for (const sentence of sentences.filter((s) => !s.template && s.text)) {
  byText.set(sentence.text, [...(byText.get(sentence.text) || []), sentence]);
  const key = normalizeSentence(sentence.text);
  byNormalized.set(key, [...(byNormalized.get(key) || []), sentence]);
}
const describe = (s) => `${s.topic} ${s.kind} ${s.owner}`;
for (const [text, list] of byText) {
  if (list.length < 2) continue;
  // 主題每日詞彙和同一主題同一個詞的單字卡：詞卡池只收一次（getDailyWordPool），單獨列出
  const sameWord = list.every((s) => s.word && s.word === list[0].word && s.topic === list[0].topic);
  if (sameWord) report.warn('同一個詞的單字卡與主題每日詞彙共用例句（詞卡池只收一次）', `「${text}」：${list.map(describe).join('、')}`);
  else report.fail('例句重複', `「${text}」：${list.map(describe).join('、')}`);
}
for (const [, list] of byNormalized) {
  const texts = [...new Set(list.map((s) => s.text))];
  if (texts.length < 2) continue;
  report.fail('例句只差在漢字／假名寫法或標點（實質重複）', texts.map((text) => `「${text}」（${list.filter((s) => s.text === text).map(describe).join('、')}）`).join(' vs '));
}

// 例句含該詞
const wordForms = (japanese, reading) => {
  const forms = [];
  const add = (value) => {
    const pieces = value.replace(/[。．！？?、]+$/u, '').split(/[〜~]/).filter(Boolean);
    if (pieces.length) forms.push(pieces);
  };
  add(japanese);
  if (reading && reading !== japanese) add(reading);
  const stem = (value) => (/ます。?$/.test(value) ? value.replace(/ます。?$/, '') : null);
  if (stem(japanese)) add(stem(japanese));
  if (reading && stem(reading)) add(stem(reading));
  // 今日詞卡的辭書形動詞（食べる、行く）：例句多半是ます形，用去掉詞尾的部分比對
  if (/[うくぐすつぬぶむる]$/.test(japanese) && kanjiPattern.test(japanese)) add(japanese.slice(0, -1));
  // 招呼語卡片的「はい、元気です」→ 元気、「じゃ、また」→ また 之類，用逗號後的部分也算
  return forms;
};
const containsForm = (text, pieces) => pieces.every((piece) => text.includes(piece));
for (const sentence of sentences.filter((s) => s.word && s.text && s.kind !== '主題每日詞彙')) {
  const item = allItems.find((entry) => entry.japanese === sentence.word && entry.topic === sentence.topic)
    || data.dailyWords.find((entry) => entry.word === sentence.word);
  const forms = wordForms(sentence.word, item?.reading);
  if (!forms.some((pieces) => containsForm(sentence.text, pieces) || containsForm(toHiragana(sentence.text), pieces.map(toHiragana)))) {
    report.warn('例句裡找不到該詞（可能是變化形或改寫，請人工確認）', `${describe(sentence)}：${sentence.text}`);
  }
}

// 超前用詞
const forms = []; // { text, lesson, word, short }
for (const item of allItems) {
  const lesson = lessonOf(item.topic);
  const candidates = [item.japanese];
  if (kanjiPattern.test(item.japanese) && item.reading && item.reading.replace(/[〜。？、]/g, '').length >= 3) candidates.push(item.reading);
  if (/ます$/.test(item.japanese)) candidates.push(item.japanese.slice(0, -2));
  if (/ます$/.test(item.reading) && item.reading.length >= 5) candidates.push(item.reading.slice(0, -2));
  for (const candidate of candidates) {
    for (const piece of candidate.replace(/[。．！？?]+$/u, '').split(/[〜~、]/)) {
      const text = piece.trim();
      if (!text) continue;
      const isKanaOnly = !kanjiPattern.test(text);
      if (isKanaOnly && text.length < 2) continue; // 單一假名（も、の、と、あ）無法用子字串判斷
      forms.push({ text, lesson, word: item.japanese, short: text.length === 1 || (isKanaOnly && text.length === 2) });
    }
  }
}
const firstLesson = new Map();
for (const form of forms) firstLesson.set(form.text, Math.min(firstLesson.get(form.text) ?? 99, form.lesson));
const formList = [...firstLesson.entries()].sort((a, b) => b[0].length - a[0].length);
for (const sentence of sentences.filter((s) => s.topic !== 'daily' && s.text)) {
  const lesson = lessonOf(sentence.topic);
  let masked = sentence.text;
  for (const name of personNames) masked = masked.split(name).join('■');
  for (const [text, first] of formList) if (first <= lesson) masked = masked.split(text).join('■');
  for (const [text, first] of formList) {
    if (first <= lesson || !masked.includes(text)) continue;
    const form = forms.find((entry) => entry.text === text && entry.lesson === first);
    const key = `${sentence.topic}|${text}|${sentence.text}`;
    if ([...allowLaterWords].some((entry) => key.startsWith(entry.split('|').slice(0, 2).join('|')) && sentence.text.includes(entry.split('|')[2]))) continue;
    const message = `${describe(sentence)}：「${sentence.text}」用到第 ${first} 課的「${form.word}」（比對字串「${text}」）`;
    // 數字、招呼語是基礎主題，不適用「不得超前」（健檢 F-06，2026-12-02 使用者決定）
    if (lesson === 0) continue;
    else if (form.short) report.warn('超前用詞（短詞，可能誤判）', message);
    else report.fail('例句／樣板用到該課之後才教的單字', message);
  }
}
// ます形（第 4 課才教）：第 1～3 課的句子裡，扣掉固定說法後還有 ます／ました／ません
for (const sentence of sentences.filter((s) => s.topic !== 'daily' && lessonOf(s.topic) < 4 && s.text)) {
  let masked = sentence.text;
  for (const [text, first] of formList) if (first <= lessonOf(sentence.topic) && /ま[すしせ]/.test(text)) masked = masked.split(text).join('■');
  masked = masked.replace(/(じゃ|では)ありません/g, '■'); // 第 1 課名詞否定
  if (/ま(す|した|せん)/.test(masked) && lessonOf(sentence.topic) !== 0) report.warn('第 1～3 課句子出現 ます形（第 4 課才教；扣掉詞條固定說法後仍有）', `${describe(sentence)}：${sentence.text}`);
}
// 第 4 課起 きのう、あした等卡片只寫假名，「本課例句與樣板也改用假名」（features.md「各課內容」第 4 課；第 5 課的ことし同理）
const kanaOnlyDayWords = /明日|昨日|今日|今朝|一昨日|明後日|今年/;
for (const sentence of sentences.filter((s) => lessonOf(s.topic) >= 4 && lessonOf(s.topic) < 99 && s.text)) {
  if (kanaOnlyDayWords.test(sentence.text)) report.fail('第 4、5 課的句子用了漢字寫法的日子詞（卡片與例句應寫假名）', `${describe(sentence)}：${sentence.text}`);
}
// 網站的數字寫法是漢數字（features.md「各課內容」第 5 課：日期卡片用漢數字，和網站其他數字寫法一致）
for (const sentence of sentences.filter((s) => s.text)) {
  if (/[0-9０-９]/.test(sentence.text.replace(/[A-Za-z]+[0-9]*/g, ''))) report.fail('例句用阿拉伯數字（日文一律寫漢數字，健檢 F-05）', `${describe(sentence)}：${sentence.text}`);
}
// 隨機例句的內建詞庫也有教到的課別（features.md「隨機例句」）
const builtInLesson = { name: 0, age: 0, price: 0, fiveDigitPrice: 0, floor: 3, timeMorning: 4, timeDay: 4, timeNight: 4, clock: 4, date: 5, platform: 5 };
for (const topic of data.topics) {
  (topic.sentencePatterns || []).forEach((pattern, index) => {
    for (const definition of Object.values(pattern.slots || {})) {
      const categories = [].concat(typeof definition === 'object' && !Array.isArray(definition) ? definition.category : definition);
      for (const category of categories) {
        if (builtInLesson[category] !== undefined && builtInLesson[category] > lessonOf(topic.id)) {
          report.fail('樣板用到之後的課才用的內建詞庫', `${topic.id} 樣板 #${index + 1} 類型 ${category}（第 ${builtInLesson[category]} 課用）`);
        }
      }
    }
  });
}

// ---- 3. 標音 ----
for (const entry of [...data.furigana, ...data.dailyFurigana.map((item) => ({ ...item, topic: 'daily', lesson: '' }))]) {
  if (!kanjiPattern.test(entry.japanese)) continue;
  const fallback = entry.segments.length === 1 && entry.segments[0].reading && /[ぁ-ゖァ-ヺ]/.test(entry.japanese);
  if (fallback) report.warn('漢字夾假名的詞標音切分失敗、退回整詞標音（讀音和寫法的假名部分對不上）', `${entry.topic}/${entry.lesson}「${entry.japanese}」reading=${entry.reading}`);
  for (const segment of entry.segments) if (segment.reading !== undefined && !/^[ぁ-ゖァ-ヺー〜／・、。？ ]+$/u.test(segment.reading)) report.warn('標音含假名以外的字元', `${entry.topic}「${entry.japanese}」→ ${segment.text}:${segment.reading}`);
}
// 樣板的 [漢字|かな]
const rubyReadings = new Map(); // 漢字 → Set(讀音)
const addReading = (kanji, kana, where) => {
  if (!rubyReadings.has(kanji)) rubyReadings.set(kanji, new Map());
  const map = rubyReadings.get(kanji);
  map.set(kana, [...(map.get(kana) || []), where]);
};
for (const topic of data.topics) {
  (topic.sentencePatterns || []).forEach((pattern, index) => {
    for (const template of [pattern.ja, ...(pattern.examAlternatives || [])]) {
      const where = `${topic.id} 樣板 #${index + 1}`;
      const withoutRuby = template.replace(/\[([^|\]]+)\|([^\]]+)\]/g, (match, kanji, kana) => {
        if (!kanjiPattern.test(kanji)) report.fail('樣板標音的本文沒有漢字', `${where}：${match}`);
        if (!/^[ぁ-ゖァ-ヺー]+$/u.test(kana)) report.fail('樣板標音的讀音不是純假名', `${where}：${match}`);
        addReading(kanji, kana, where);
        return '';
      });
      if (/[[\]|]/.test(withoutRuby)) report.fail('樣板標音括號沒有成對', `${where}：${template}`);
      const bare = withoutRuby.replace(/\{\w+(?::\w+)?\}/g, '').replace(/\([^)]*\)/g, (m) => m.replace(/[()]/g, ''));
      if (/[{}()]/.test(bare)) report.fail('樣板的 {} 或 () 沒有成對', `${where}：${template}`);
      if (kanjiPattern.test(bare)) report.warn('樣板裡有沒標音的漢字', `${where}：${template}（${bare.match(new RegExp(kanjiPattern.source, 'gu')).join('')}）`);
    }
  });
}
for (const item of allItems) {
  if (!kanjiPattern.test(item.japanese) || /[〜]/.test(item.japanese)) continue;
  const segments = data.furigana.find((entry) => entry.japanese === item.japanese && entry.topic === item.topic)?.segments || [];
  segments.filter((segment) => segment.reading).forEach((segment) => addReading(segment.text, segment.reading, `${item.topic} 詞條「${item.japanese}」`));
}
for (const [kanji, readings] of rubyReadings) {
  if (readings.size < 2 || knownMultiReadings.has(kanji)) continue;
  report.warn('同一個漢字詞在不同地方標了不同讀音（多數是正常的多音字，請人工確認）', `${kanji}：${[...readings].map(([kana, list]) => `${kana}（${[...new Set(list)].slice(0, 3).join('、')}${list.length > 3 ? '…' : ''}）`).join(' / ')}`);
}

// ---- 5. sentencePatterns ----
const known = new Set([...data.sentenceBuiltInCategories, ...data.sentenceGeneratedCategories]);
for (const result of data.sentenceResults) {
  const topic = data.topics.find((entry) => entry.id === result.topic);
  if (!(topic.sentencePatterns || []).length) report.fail('主題沒有隨機例句樣板', topic.id);
  for (const pattern of result.patterns) {
    const where = `${result.topic} 樣板 #${pattern.index + 1}「${pattern.ja}」`;
    const source = topic.sentencePatterns[pattern.index];
    const jaKeys = new Set([...source.ja.matchAll(/\{(\w+)(?::\w+)?\}/g)].map((m) => m[1]));
    const zhKeys = new Set([...source.zh.matchAll(/\{(\w+)(?::\w+)?\}/g)].map((m) => m[1]));
    const slotKeys = new Set(Object.keys(source.slots || {}));
    for (const key of jaKeys) if (!slotKeys.has(key)) report.fail('樣板 {key} 沒有對應的 slot', `${where} {${key}}`);
    for (const key of zhKeys) if (!slotKeys.has(key)) report.fail('中文樣板 {key} 沒有對應的 slot', `${where} {${key}}`);
    for (const key of slotKeys) {
      if (!jaKeys.has(key)) report.fail('slot 沒有用在日文樣板', `${where} ${key}`);
      if (!zhKeys.has(key)) report.fail('slot 沒有用在中文樣板', `${where} ${key}`);
    }
    for (const alternative of source.examAlternatives || []) {
      const altKeys = new Set([...alternative.matchAll(/\{(\w+)(?::\w+)?\}/g)].map((m) => m[1]));
      if ([...altKeys].sort().join() !== [...jaKeys].sort().join()) report.fail('examAlternatives 的空格和樣板不同', `${where} → ${alternative}`);
    }
    for (const [key, definition] of Object.entries(source.slots || {})) {
      const rule = typeof definition === 'object' && !Array.isArray(definition) ? definition : { category: definition };
      for (const category of [].concat(rule.category)) {
        if (!known.has(category) && !result.poolSizes[category]) report.fail('slot 引用的類型沒有任何詞（詞條 category 與內建詞庫都沒有）', `${where} ${key}: ${category}`);
      }
      if (rule.after && !slotKeys.has(rule.after)) report.fail('slot.after 引用不存在的 slot', `${where} ${key}.after=${rule.after}`);
    }
    if (pattern.errors.length) report.fail('產生例句時出錯', `${where}：${pattern.errors.join('；')}`);
    if (pattern.failures) report.fail('樣板填不出例句（候選詞不夠）', `${where}：${pattern.failures}/${pattern.failures + pattern.outputs.length} 次失敗`);
    const bad = new Set();
    for (const output of pattern.outputs) {
      for (const rendered of [output.ja, ...output.alternatives]) {
        const text = rendered.speech;
        if (/undefined|null|NaN|[{}[\]|]/.test(text) || /undefined|null|NaN|[{}]/.test(rendered.text)) bad.add(`日文：${text}`);
        if (/\s{2,}|^\s|\s$/.test(text)) bad.add(`日文有多餘空白：「${text}」`);
        for (const ruby of rendered.rubies) if (!ruby.base || ruby.rt.length !== 1 || !ruby.rt[0]) bad.add(`ruby 結構不完整：${JSON.stringify(ruby)}`);
      }
      if (/undefined|null|NaN|[{}]/.test(output.zh) || /\s{2,}/.test(output.zh)) bad.add(`中文：${output.zh}`);
      for (const [key, word] of Object.entries(output.values)) if (!word || !isString(word.japanese) || !isString(word.zh)) bad.add(`slot ${key} 的詞缺少 japanese／zh：${JSON.stringify(word)}`);
    }
    for (const message of bad) report.fail('產生的例句有 undefined／佔位符／空白', `${where}：${message}`);
  }
}

// ---- 6. 數字 ----
for (const check of data.numberChecks) {
  if (!check.generated) { report.fail('數字詞條的 value 無法解析', `${check.lesson} ${check.value}`); continue; }
  for (const key of ['kanji', 'kana', 'romaji', 'meaning']) {
    if (check.item[key] !== check.generated[key]) report.fail('數字詞條和數字產生器不一致', `${check.lesson} ${check.value} ${key}：詞條「${check.item[key]}」／產生器「${check.generated[key]}」`);
  }
}
const numberTopic = data.topics.find((topic) => topic.id === 'numbers');
const numberItemCount = numberTopic.lessons.reduce((sum, lesson) => sum + lesson.items.length, 0);
for (const item of numberTopic.dailyWords || []) {
  const card = numberTopic.lessons.flatMap((lesson) => lesson.items).find((entry) => entry.japanese === item.word);
  if (card) for (const [a, b] of [['reading', 'reading'], ['romaji', 'romaji'], ['meaning', 'meaning']]) if (card[a] !== item[b]) report.fail('數字主題每日詞彙和單字卡不一致', `「${item.word}」${a}：${card[a]} / ${item[b]}`);
}
// 招呼語的數字 1～10 要和數字主題一致（features.md「各課內容」）
const greetings = data.topics.find((topic) => topic.id === 'greetings');
for (const item of greetings.lessons.flatMap((lesson) => lesson.items)) {
  const card = numberTopic.lessons.flatMap((lesson) => lesson.items).find((entry) => entry.japanese === item.japanese);
  if (card) for (const key of ['reading', 'romaji']) if (card[key] !== item[key]) report.fail('招呼語的數字和數字主題不一致', `「${item.japanese}」${key}：${item[key]} / ${card[key]}`);
}

// ---- 7. 今日詞卡 ----
const dailySeen = new Map();
for (const [index, item] of data.dailyWords.entries()) {
  const where = `daily-words.js #${index + 1}「${item.word}」`;
  for (const key of ['word', 'reading', 'romaji', 'meaning']) if (!isString(item[key])) report.fail('今日詞卡欄位缺少', `${where}.${key}`);
  if (!item.example) report.fail('今日詞卡沒有例句（會退回「補充例句」）', where);
  else for (const key of ['japanese', 'romaji', 'meaning']) if (!isString(item.example[key])) report.fail('今日詞卡例句欄位缺少', `${where}.example.${key}`);
  if (dailySeen.has(item.word)) report.fail('今日詞卡重複', `${where} 與 #${dailySeen.get(item.word)}`);
  dailySeen.set(item.word, index + 1);
  const match = romajiMatchesReading(item.romaji || '', item.reading || '');
  if (match === false) report.fail('今日詞卡羅馬拼音和讀音不一致', `${where} ${item.reading} / ${item.romaji}（${kanaToRomaji(item.reading)}）`);
}
const poolWords = new Map();
for (const entry of data.dailyWordPool) poolWords.set(entry.word, [...(poolWords.get(entry.word) || []), entry.source]);
for (const [word, sources] of poolWords) if (sources.length > 1) report.fail('同一個詞在詞卡池出現多次（應合併成一張，健檢 F-08）', `「${word}」：${sources.join('、')}`);
for (const entry of data.dailyWordPool) if (!entry.example) report.fail('詞卡池裡沒有例句的詞', `${entry.key}`);
console.log(`詞卡池 ${data.dailyWordPool.length} 張（features.md 寫 415）；數字主題 ${numberItemCount} 張（寫 71）`);
if (numberItemCount !== 71) report.warn('數字主題詞數和 features.md 不同', `${numberItemCount}`);
if (data.dailyWordPool.length !== 415) report.warn('詞卡池數量和 features.md 不同', `${data.dailyWordPool.length}`);

report.finish();
