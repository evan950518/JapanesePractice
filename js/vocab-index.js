// 單字索引：把各主題子單元的詞條（items）依五十音排成一頁，可依課別篩選、搜尋漢字／讀音／拼音／中文。
// 資料直接讀 topicModules，不另外維護；寫法和讀音都相同的詞跨主題合併成一條，不同的意思與出處分開列出。
// 排在 js/grammar-list.js 之後、js/time-tool.js 之前載入；頂層不呼叫其他檔案的函式（topicModules 在 app.js，init 時才用）。

const vocabExamplesVisibleKey = 'kana-vocab-examples-visible-v1';
const vocabToolbarPinnedKey = 'kana-vocab-toolbar-pinned-v1';
// 五十音的行：濁音、半濁音、小寫假名歸到清音那一行。
const vocabKanaRows = [
  ['あ', 'あいうえおぁぃぅぇぉゔ'],
  ['か', 'かきくけこがぎぐげごゕゖ'],
  ['さ', 'さしすせそざじずぜぞ'],
  ['た', 'たちつてとだぢづでどっ'],
  ['な', 'なにぬねの'],
  ['は', 'はひふへほばびぶべぼぱぴぷぺぽ'],
  ['ま', 'まみむめも'],
  ['や', 'やゆよゃゅょ'],
  ['ら', 'らりるれろ'],
  ['わ', 'わをんゎ']
];
const vocabIndexState = {
  entries: [],
  topicIds: new Set(),
  query: ''
};

// 片假名轉平假名；不改變字數，搜尋標示的位置才對得上。
function toVocabHiragana(text) {
  return text.replace(/[ァ-ヶ]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0x60));
}

// 比對用：忽略大小寫、平片假名差異，不改變字數。
function foldVocabText(text) {
  return toVocabHiragana(text.toLowerCase());
}

// 比對用（會改變字數）：再去掉空白與「〜」。
function normalizeVocabQuery(text) {
  return foldVocabText(text).replace(/[\s〜~]+/g, '');
}

// 羅馬拼音的寬鬆比對：shi/si、tsu/tu 等寫法視為相同，長音 ou、oo、ō 都視為 o，也忽略標點。
function normalizeVocabRomaji(text) {
  return text.toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]/g, '')
    .replace(/sh/g, 'sy').replace(/ch/g, 'ty').replace(/ts/g, 't').replace(/j/g, 'zy').replace(/f/g, 'h')
    .replace(/syi/g, 'si').replace(/tyi/g, 'ti').replace(/zyi/g, 'zi')
    .replace(/ou/g, 'o').replace(/([aiueo])\1/g, '$1');
}

// 排序用的讀音：有兩種念法（〜かい／〜がい）時取第一種，去掉「〜」與標點，轉成平假名。
function getVocabSortReading(reading) {
  return toVocabHiragana((reading || '').split('／')[0]).replace(/[^ぁ-ゖー]/g, '');
}

function getVocabRow(sortReading) {
  const first = sortReading.charAt(0);
  const row = vocabKanaRows.find(([, chars]) => chars.includes(first));
  return row ? row[0] : '';
}

function buildVocabEntries() {
  const byKey = new Map();
  const entries = [];
  topicModules.forEach((topic) => {
    topic.lessons.forEach((lesson) => {
      (lesson.items || []).forEach((item, itemIndex) => {
        const key = `${item.japanese}|${item.reading}`;
        let entry = byKey.get(key);
        if (!entry) {
          entry = {
            japanese: item.japanese,
            reading: item.reading,
            romaji: item.romaji,
            accent: item.accent,
            values: [],
            uses: []
          };
          byKey.set(key, entry);
          entries.push(entry);
        }
        if (!Number.isInteger(entry.accent) && Number.isInteger(item.accent)) entry.accent = item.accent;
        if (item.value && !entry.values.includes(item.value)) entry.values.push(item.value);
        entry.uses.push({ topic, lesson, itemIndex, meaning: item.meaning, example: item.example });
      });
    });
  });

  const collator = new Intl.Collator('ja');
  entries.forEach((entry) => {
    entry.sortReading = getVocabSortReading(entry.reading);
    entry.row = getVocabRow(entry.sortReading);
    // 意思相同的出處合在一起；意思不同（例如「そちら」在第 3、4 課）就分開列。
    entry.meanings = [];
    entry.uses.forEach((use) => {
      let meaning = entry.meanings.find((item) => item.text === use.meaning);
      if (!meaning) {
        meaning = { text: use.meaning, uses: [] };
        entry.meanings.push(meaning);
      }
      meaning.uses.push(use);
    });
    entry.examples = [];
    entry.uses.forEach((use) => {
      if (use.example && !entry.examples.some((example) => example.japanese === use.example.japanese)) entry.examples.push(use.example);
    });
    entry.topics = [...new Set(entry.uses.map((use) => use.topic))];
    // 搜尋範圍：寫法、讀音、拼音、意思、數字、課名與單元名；不含例句，免得查一個詞跑出一堆用到它的句子。
    entry.searchText = normalizeVocabQuery([
      entry.japanese, entry.reading, entry.romaji, ...entry.meanings.map((meaning) => meaning.text),
      ...entry.values, ...entry.values.map((value) => value.replace(/,/g, '')),
      ...entry.uses.flatMap((use) => [use.topic.title, use.lesson.title])
    ].filter(Boolean).join('\n'));
    entry.romajiKey = normalizeVocabRomaji(entry.romaji || '');
  });
  entries.sort((first, second) => collator.compare(first.sortReading, second.sortReading)
    || collator.compare(first.japanese, second.japanese));
  return entries;
}

function getVocabTopics() {
  return topicModules.filter((topic) => vocabIndexState.entries.some((entry) => entry.topics.includes(topic)));
}

// 找出文字中符合關鍵字的範圍（忽略大小寫與平片假名差異）。
function getVocabMatchRanges(text) {
  const query = foldVocabText(vocabIndexState.query.trim());
  if (!query || !text) return [];
  const folded = foldVocabText(text);
  const ranges = [];
  let found = folded.indexOf(query);
  while (found >= 0) {
    ranges.push([found, found + query.length]);
    found = folded.indexOf(query, found + query.length);
  }
  return ranges;
}

// 把 text 加進 element，落在 ranges 內的部分包成 <mark>；offset 是 text 在整段文字中的起點（標音時逐段處理用）。
function appendVocabRanges(element, text, ranges, offset = 0) {
  let index = 0;
  ranges.forEach(([from, to]) => {
    const start = Math.max(from - offset, index);
    const end = Math.min(to - offset, text.length);
    if (end <= start) return;
    if (start > index) element.append(text.slice(index, start));
    const mark = document.createElement('mark');
    mark.textContent = text.slice(start, end);
    element.appendChild(mark);
    index = end;
  });
  if (index < text.length) element.append(text.slice(index));
}

function appendVocabHighlighted(element, text) {
  appendVocabRanges(element, text, getVocabMatchRanges(text));
}

// 單字加上標音（<ruby>，關閉「顯示標音」時隱藏）；搜尋標示跨過標音的分段也對得上。
function renderVocabFurigana(element, text, reading) {
  const ranges = getVocabMatchRanges(text);
  let offset = 0;
  getFuriganaSegments(text, reading).forEach((segment) => {
    const target = segment.reading ? document.createElement('ruby') : element;
    appendVocabRanges(target, segment.text, ranges, offset);
    offset += segment.text.length;
    if (segment.reading) {
      const annotation = document.createElement('rt');
      annotation.textContent = segment.reading;
      target.appendChild(annotation);
      element.appendChild(target);
    }
  });
}

// 讀音加上高低線（開啟「顯示高低音」時才看得到），符合關鍵字的拍再包成 <mark>。
function renderVocabReading(element, reading, accent) {
  renderPitchAccentReading(element, reading, accent);
  if (!element.classList.contains('pitch-reading')) {
    element.textContent = '';
    appendVocabHighlighted(element, reading || '');
    return;
  }
  const ranges = getVocabMatchRanges(reading);
  if (!ranges.length) return;
  let offset = 0;
  element.querySelectorAll('span').forEach((span) => {
    const start = offset;
    offset += span.textContent.length;
    if (ranges.some(([from, to]) => from < offset && to > start)) {
      const mark = document.createElement('mark');
      mark.textContent = span.textContent;
      span.replaceChildren(mark);
    }
  });
}

function renderVocabStats() {
  const entries = vocabIndexState.entries;
  const exampleCount = entries.reduce((count, entry) => count + entry.examples.length, 0);
  const stats = document.getElementById('vocabIndexStats');
  stats.replaceChildren(...[['單字', entries.length], ['例句', exampleCount], ['主題', getVocabTopics().length]].map(([label, value]) => {
    const item = document.createElement('div');
    const term = document.createElement('dt');
    term.textContent = label;
    const number = document.createElement('dd');
    number.textContent = value;
    item.append(number, term);
    return item;
  }));
}

function renderVocabTopicFilter() {
  const filter = document.getElementById('vocabTopicFilter');
  const all = document.createElement('button');
  all.type = 'button';
  all.className = 'grammar-topic-chip';
  all.dataset.topicId = '';
  all.textContent = '全部課別';
  const chips = getVocabTopics().map((topic) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'grammar-topic-chip';
    button.dataset.topicId = topic.id;
    button.textContent = topic.title;
    return button;
  });
  filter.replaceChildren(all, ...chips);
  filter.querySelectorAll('.grammar-topic-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const id = chip.dataset.topicId;
      if (!id) vocabIndexState.topicIds.clear();
      else if (vocabIndexState.topicIds.has(id)) vocabIndexState.topicIds.delete(id);
      else vocabIndexState.topicIds.add(id);
      updateVocabFilterButtons();
      renderVocabIndex();
    });
  });
  updateVocabFilterButtons();
}

function updateVocabFilterButtons() {
  document.querySelectorAll('#vocabTopicFilter .grammar-topic-chip').forEach((chip) => {
    const id = chip.dataset.topicId;
    const pressed = id ? vocabIndexState.topicIds.has(id) : vocabIndexState.topicIds.size === 0;
    chip.setAttribute('aria-pressed', String(pressed));
  });
}

function getFilteredVocabEntries() {
  const query = normalizeVocabQuery(vocabIndexState.query);
  // 關鍵字只有英文字母與數字時，另外用寬鬆的拼音比對（shokudo 也找得到 shokudou）。
  const romajiQuery = /^[a-z0-9\s'.-]+$/i.test(vocabIndexState.query.trim()) ? normalizeVocabRomaji(vocabIndexState.query) : '';
  return vocabIndexState.entries.filter((entry) => (
    (!vocabIndexState.topicIds.size || entry.topics.some((topic) => vocabIndexState.topicIds.has(topic.id)))
    && (!query || entry.searchText.includes(query) || (romajiQuery && entry.romajiKey.includes(romajiQuery)))
  ));
}

// 「出自」：開啟該主題並切到那個子單元，再把那張詞卡捲到畫面中間、閃一下。
function openVocabSource(use) {
  closeVocabIndex();
  openTopic(use.topic, use.lesson.id);
  const card = document.getElementById('numberLessonItems').children[use.itemIndex];
  if (!card) return;
  card.scrollIntoView({ block: 'center' });
  card.classList.remove('is-vocab-target');
  void card.offsetWidth;
  card.classList.add('is-vocab-target');
  card.addEventListener('animationend', () => card.classList.remove('is-vocab-target'), { once: true });
}

function createVocabSourceLink(use) {
  const link = document.createElement('button');
  link.type = 'button';
  link.className = 'grammar-source-link';
  const topicLabel = document.createElement('span');
  topicLabel.className = 'vocab-source-topic';
  topicLabel.textContent = use.topic.title;
  link.append(topicLabel, use.lesson.title);
  link.setAttribute('aria-label', `前往${use.topic.title}・${use.lesson.title}`);
  link.addEventListener('click', () => openVocabSource(use));
  return link;
}

function createVocabEntry(entry) {
  const article = document.createElement('article');
  article.className = 'vocab-entry-row';

  const head = document.createElement('div');
  head.className = 'vocab-entry-head';
  const wordLine = document.createElement('div');
  wordLine.className = 'vocab-entry-word-line';
  const japanese = document.createElement('p');
  japanese.className = 'vocab-entry-japanese';
  japanese.lang = 'ja';
  // 寫法就是讀音（全假名）時，高低線直接畫在單字上，下面只留拼音。
  const sameAsJapanese = entry.reading === entry.japanese;
  if (sameAsJapanese) renderVocabReading(japanese, entry.japanese, entry.accent);
  // 有兩種念法（〜かい／〜がい）時標音只用第一種，另一種看下面的讀音行。
  else renderVocabFurigana(japanese, entry.japanese, (entry.reading || '').split('／')[0]);
  const speaker = createSpeakerButton(`播放${entry.japanese}的發音`, (entry.reading || entry.japanese).split('／')[0]);
  speaker.classList.add('grammar-entry-play', 'vocab-entry-play');
  wordLine.append(japanese, speaker);
  head.appendChild(wordLine);
  if (!sameAsJapanese) {
    const reading = document.createElement('p');
    reading.className = 'vocab-entry-reading';
    reading.lang = 'ja';
    renderVocabReading(reading, entry.reading, entry.accent);
    head.appendChild(reading);
  }
  const romaji = document.createElement('p');
  romaji.className = 'vocab-entry-romaji';
  appendVocabHighlighted(romaji, entry.romaji || '');
  head.appendChild(romaji);

  const body = document.createElement('div');
  body.className = 'vocab-entry-body';
  const meaningList = document.createElement('div');
  meaningList.className = 'vocab-entry-meanings';
  entry.meanings.forEach((meaning) => {
    const line = document.createElement('div');
    line.className = 'vocab-entry-meaning-line';
    const text = document.createElement('p');
    text.className = 'vocab-entry-meaning';
    appendVocabHighlighted(text, meaning.text);
    const sources = document.createElement('div');
    sources.className = 'grammar-entry-sources vocab-entry-sources';
    sources.append(...meaning.uses.map(createVocabSourceLink));
    line.append(text, sources);
    meaningList.appendChild(line);
  });
  body.appendChild(meaningList);

  if (entry.examples.length) {
    const examples = document.createElement('div');
    examples.className = 'vocab-entry-examples';
    entry.examples.forEach((example) => {
      const item = document.createElement('div');
      item.className = 'vocab-entry-example';
      const sentence = document.createElement('p');
      sentence.className = 'vocab-example-japanese';
      sentence.lang = 'ja';
      sentence.textContent = example.japanese;
      const exampleSpeaker = createSpeakerButton('播放例句發音', example.japanese);
      exampleSpeaker.classList.add('vocab-example-play');
      const romajiLine = document.createElement('p');
      romajiLine.className = 'vocab-example-romaji';
      romajiLine.textContent = example.romaji;
      const meaningLine = document.createElement('p');
      meaningLine.className = 'vocab-example-meaning';
      meaningLine.textContent = example.meaning;
      item.append(sentence, exampleSpeaker, romajiLine, meaningLine);
      examples.appendChild(item);
    });
    body.appendChild(examples);
  }

  article.append(head, body);
  return article;
}

function renderVocabJumpBar(entries) {
  const bar = document.getElementById('vocabJumpBar');
  const rows = new Set(entries.map((entry) => entry.row));
  bar.replaceChildren(...vocabKanaRows.map(([kana]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = kana;
    button.lang = 'ja';
    button.disabled = !rows.has(kana);
    button.setAttribute('aria-label', `跳到${kana}行`);
    button.addEventListener('click', () => scrollToVocabRow(kana));
    return button;
  }));
}

// 捲到某一行的開頭；工具列固定在頂端時，停在工具列下方（工具列的 top 會因大喇叭固定在頂端而不同）。
function scrollToVocabRow(kana) {
  const section = document.getElementById(`vocabRow-${kana}`);
  if (!section) return;
  const toolbar = document.getElementById('vocabToolbar');
  const announcement = document.querySelector('.announcement-bar');
  // 大喇叭固定在頂端時，捲動後會停在 top 的位置（捲動前它下面還有頁首，所以不能直接量現在的位置）。
  const announcementBottom = document.documentElement.classList.contains('announcement-sticky') && announcement
    ? (parseFloat(getComputedStyle(announcement).top) || 0) + announcement.getBoundingClientRect().height
    : 0;
  const offset = toolbar.classList.contains('is-pinned')
    ? (parseFloat(getComputedStyle(toolbar).top) || 0) + toolbar.getBoundingClientRect().height + 14
    : announcementBottom + 12;
  const getTarget = () => section.getBoundingClientRect().top + window.scrollY - offset;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: getTarget(), behavior: reduceMotion ? 'auto' : 'smooth' });
  // 平滑捲動距離很長時，有些瀏覽器停的位置會差一點；捲完再校正一次。
  // Safari 沒有 scrollend 事件，改成等平滑捲動大致結束後校正（健檢 A-07）。
  const correct = () => {
    const target = getTarget();
    if (Math.abs(window.scrollY - target) > 2) window.scrollTo({ top: target, behavior: 'auto' });
  };
  if ('onscrollend' in window) window.addEventListener('scrollend', correct, { once: true });
  else window.setTimeout(correct, reduceMotion ? 0 : 900);
}

function renderVocabIndex() {
  const list = document.getElementById('vocabIndexList');
  const entries = getFilteredVocabEntries();
  document.getElementById('vocabResultCount').textContent = `共 ${entries.length} 個`;
  renderVocabJumpBar(entries);
  if (!entries.length) {
    const empty = document.createElement('div');
    empty.className = 'grammar-empty';
    const title = document.createElement('strong');
    title.textContent = '沒有符合的單字';
    const hint = document.createElement('p');
    hint.textContent = '可以用漢字、假名、拼音或中文查；也可以把課別改回「全部課別」。';
    empty.append(title, hint);
    list.replaceChildren(empty);
    return;
  }
  const groups = [...vocabKanaRows.map(([kana]) => kana), ''].map((kana) => {
    const rowEntries = entries.filter((entry) => entry.row === kana);
    if (!rowEntries.length) return null;
    const section = document.createElement('section');
    section.className = 'vocab-row-section';
    if (kana) section.id = `vocabRow-${kana}`;
    const label = kana ? `${kana}行` : '其他';
    section.setAttribute('aria-label', label);
    const heading = document.createElement('div');
    heading.className = 'vocab-row-heading';
    const marker = document.createElement('span');
    marker.className = 'vocab-row-marker';
    marker.lang = 'ja';
    marker.textContent = kana || '…';
    marker.setAttribute('aria-hidden', 'true');
    const title = document.createElement('h3');
    title.textContent = label;
    const count = document.createElement('span');
    count.className = 'grammar-section-count';
    count.textContent = `${rowEntries.length} 個`;
    heading.append(marker, title, count);
    section.append(heading, ...rowEntries.map(createVocabEntry));
    return section;
  }).filter(Boolean);
  list.replaceChildren(...groups);
}

const vocabIndexIconPath = 'M4 6h8M4 11h5M4 16h4M19.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM18.6 14.6 21 17';

function renderVocabIndexEntry() {
  const container = document.getElementById('vocabIndexEntry');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'grammar-entry-card vocab-entry-card';
  button.setAttribute('aria-label', '開啟單字索引');
  const icon = document.createElement('span');
  icon.className = 'grammar-entry-icon';
  icon.appendChild(createSvgIcon(vocabIndexIconPath));
  const copy = document.createElement('span');
  copy.className = 'grammar-entry-copy';
  const title = document.createElement('strong');
  title.textContent = '單字索引';
  const summary = document.createElement('span');
  summary.textContent = '依五十音排列，可用漢字、假名、拼音或中文查';
  copy.append(title, summary);
  const meta = document.createElement('span');
  meta.className = 'grammar-entry-meta';
  meta.textContent = `${vocabIndexState.entries.length} 個單字`;
  button.append(icon, copy, meta, createSvgIcon('M5 12h14m-6-6 6 6-6 6', 'topic-directory-arrow'));
  button.addEventListener('click', openVocabIndex);
  container.replaceChildren(button);
}

function openVocabIndex() {
  document.getElementById('topicsLanding').classList.add('hidden');
  document.getElementById('numberTopicPage').classList.add('hidden');
  document.getElementById('grammarListPage').classList.add('hidden');
  closeTimeTool();
  document.getElementById('vocabIndexPage').classList.remove('hidden');
  syncVocabViewSwitches();
  renderVocabIndex();
  window.scrollTo({ top: 0 });
  document.getElementById('vocabIndexTitle').focus();
}

function closeVocabIndex() {
  document.getElementById('vocabIndexPage').classList.add('hidden');
}

// 搜尋區塊的釘選：規則同文法一覽（沒選過時桌面版固定、手機版不固定），但分開保存。
function setupVocabToolbarPin() {
  const toolbar = document.getElementById('vocabToolbar');
  const button = document.getElementById('vocabPinToggle');
  let pinned = !window.matchMedia('(max-width: 600px)').matches;
  try {
    const saved = localStorage.getItem(vocabToolbarPinnedKey);
    if (saved !== null) pinned = saved === 'true';
  } catch {}
  const apply = () => {
    toolbar.classList.toggle('is-pinned', pinned);
    button.setAttribute('aria-pressed', String(pinned));
    button.title = pinned ? '取消固定（捲動時不跟著）' : '捲動時固定在頂端';
  };
  apply();
  button.addEventListener('click', () => {
    pinned = !pinned;
    apply();
    try {
      localStorage.setItem(vocabToolbarPinnedKey, String(pinned));
    } catch {}
  });
}

// 「顯示標音」「顯示高低音」和主題內頁的開關是同一個設定：改這裡就是改主題內頁的開關（由它負責套用與保存），開頁時再同步回來。
const vocabViewSwitches = [['vocabShowFurigana', 'showFurigana'], ['vocabShowPitch', 'showPitchAccent']];

function syncVocabViewSwitches() {
  vocabViewSwitches.forEach(([id, sourceId]) => {
    document.getElementById(id).checked = document.getElementById(sourceId).checked;
  });
}

function setupVocabViewSwitches() {
  syncVocabViewSwitches();
  vocabViewSwitches.forEach(([id, sourceId]) => {
    document.getElementById(id).addEventListener('change', (event) => {
      const source = document.getElementById(sourceId);
      source.checked = event.target.checked;
      source.dispatchEvent(new Event('change'));
    });
  });
}

function setupVocabIndex() {
  vocabIndexState.entries = buildVocabEntries();
  renderVocabIndexEntry();
  renderVocabStats();
  renderVocabTopicFilter();

  document.getElementById('vocabBackButton').addEventListener('click', () => {
    closeVocabIndex();
    document.getElementById('topicsLanding').classList.remove('hidden');
    renderTopicDirectory();
    document.getElementById('topicsTitle').focus();
  });
  document.getElementById('vocabSearch').addEventListener('input', (event) => {
    vocabIndexState.query = event.target.value;
    renderVocabIndex();
  });

  setupVocabToolbarPin();

  setupVocabViewSwitches();

  // 單字索引重在快速查找，例句預設收起。
  const exampleToggle = document.getElementById('vocabShowExamples');
  const list = document.getElementById('vocabIndexList');
  try {
    exampleToggle.checked = localStorage.getItem(vocabExamplesVisibleKey) === 'true';
  } catch {}
  list.classList.toggle('hide-examples', !exampleToggle.checked);
  exampleToggle.addEventListener('change', () => {
    list.classList.toggle('hide-examples', !exampleToggle.checked);
    try {
      localStorage.setItem(vocabExamplesVisibleKey, String(exampleToggle.checked));
    } catch {}
  });
}
