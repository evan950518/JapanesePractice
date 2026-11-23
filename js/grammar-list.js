// 文法一覽：把各主題子單元的「常用說法」（patterns）整理成一頁，可依課別、種類、關鍵字篩選。
// 資料直接讀 topicModules，不另外維護；同一主題內重複的句型合併成一條，出處列出所有子單元。
// 排在 js/topic-page.js 之後、app.js 之前載入；頂層不呼叫其他檔案的函式（topicModules 在 app.js，init 時才用）。

const grammarExamplesVisibleKey = 'kana-grammar-examples-visible-v1';
const grammarToolbarPinnedKey = 'kana-grammar-toolbar-pinned-v1';
const grammarListState = {
  entries: [],
  topicIds: new Set(),
  type: 'all',
  query: ''
};

// 「じゃ ありません」和「ではありません」視為同一個句型；空白不影響比對。
function getGrammarPatternKey(japanese) {
  return japanese.replace(/\s+/g, '').replace(/じゃあり/g, 'ではあり');
}

function buildGrammarEntries() {
  const entries = [];
  topicModules.forEach((topic) => {
    const byKey = new Map();
    topic.lessons.forEach((lesson) => {
      (lesson.patterns || []).forEach((pattern) => {
        const key = getGrammarPatternKey(pattern.japanese);
        let entry = byKey.get(key);
        if (!entry) {
          entry = {
            topic,
            japanese: pattern.japanese,
            reading: pattern.reading,
            romaji: pattern.romaji,
            meaning: pattern.meaning,
            type: pattern.type === 'phrase' ? 'phrase' : 'grammar',
            notes: [],
            examples: [],
            sources: []
          };
          byKey.set(key, entry);
          entries.push(entry);
        }
        if (pattern.note && !entry.notes.includes(pattern.note)) entry.notes.push(pattern.note);
        (pattern.examples || []).forEach((example) => {
          if (!entry.examples.some((item) => item.japanese === example.japanese)) entry.examples.push(example);
        });
        if (!entry.sources.includes(lesson)) entry.sources.push(lesson);
      });
    });
  });
  // 搜尋用的文字一次組好：句型、讀音、拼音、意思、說明、例句、課名與單元名。
  entries.forEach((entry) => {
    entry.searchText = normalizeGrammarQuery([
      entry.japanese, entry.reading, entry.romaji, entry.meaning, ...entry.notes,
      ...entry.examples.flatMap((example) => [example.japanese, example.romaji, example.meaning]),
      entry.topic.title, ...entry.sources.map((lesson) => lesson.title),
      entry.type === 'phrase' ? '固定說法' : '句型'
    ].filter(Boolean).join('\n'));
  });
  return entries;
}

function normalizeGrammarQuery(text) {
  return text.toLowerCase().replace(/\s+/g, '');
}

function getGrammarTopics() {
  return topicModules.filter((topic) => grammarListState.entries.some((entry) => entry.topic === topic));
}

// 把文字中符合關鍵字的部分包成 <mark>；關鍵字比對忽略大小寫，但不忽略空白（避免標示範圍錯位）。
function appendGrammarHighlighted(element, text) {
  const query = grammarListState.query.trim().toLowerCase();
  if (!query) {
    element.textContent = text;
    return;
  }
  const lower = text.toLowerCase();
  let index = 0;
  let found = lower.indexOf(query);
  if (found < 0) {
    element.textContent = text;
    return;
  }
  while (found >= 0) {
    if (found > index) element.append(text.slice(index, found));
    const mark = document.createElement('mark');
    mark.textContent = text.slice(found, found + query.length);
    element.appendChild(mark);
    index = found + query.length;
    found = lower.indexOf(query, index);
  }
  if (index < text.length) element.append(text.slice(index));
}

function renderGrammarStats() {
  const grammarCount = grammarListState.entries.filter((entry) => entry.type === 'grammar').length;
  const phraseCount = grammarListState.entries.length - grammarCount;
  const exampleCount = grammarListState.entries.reduce((count, entry) => count + entry.examples.length, 0);
  const stats = document.getElementById('grammarListStats');
  stats.replaceChildren(...[['句型', grammarCount], ['固定說法', phraseCount], ['例句', exampleCount], ['主題', getGrammarTopics().length]].map(([label, value]) => {
    const item = document.createElement('div');
    const term = document.createElement('dt');
    term.textContent = label;
    const number = document.createElement('dd');
    number.textContent = value;
    item.append(number, term);
    return item;
  }));
}

function renderGrammarTopicFilter() {
  const filter = document.getElementById('grammarTopicFilter');
  const all = document.createElement('button');
  all.type = 'button';
  all.className = 'grammar-topic-chip';
  all.dataset.topicId = '';
  all.textContent = '全部課別';
  const chips = getGrammarTopics().map((topic) => {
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
      if (!id) grammarListState.topicIds.clear();
      else if (grammarListState.topicIds.has(id)) grammarListState.topicIds.delete(id);
      else grammarListState.topicIds.add(id);
      updateGrammarFilterButtons();
      renderGrammarList();
    });
  });
  updateGrammarFilterButtons();
}

function updateGrammarFilterButtons() {
  document.querySelectorAll('#grammarTopicFilter .grammar-topic-chip').forEach((chip) => {
    const id = chip.dataset.topicId;
    const pressed = id ? grammarListState.topicIds.has(id) : grammarListState.topicIds.size === 0;
    chip.setAttribute('aria-pressed', String(pressed));
  });
  document.querySelectorAll('#grammarTypeFilter [data-type]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.type === grammarListState.type));
  });
}

function getFilteredGrammarEntries() {
  const query = normalizeGrammarQuery(grammarListState.query);
  return grammarListState.entries.filter((entry) => (
    (!grammarListState.topicIds.size || grammarListState.topicIds.has(entry.topic.id))
    && (grammarListState.type === 'all' || entry.type === grammarListState.type)
    && (!query || entry.searchText.includes(query))
  ));
}

function createGrammarEntry(entry) {
  const article = document.createElement('article');
  article.className = `grammar-entry-row is-${entry.type}`;

  const head = document.createElement('div');
  head.className = 'grammar-entry-head';
  const badge = document.createElement('span');
  badge.className = 'grammar-entry-badge';
  badge.textContent = entry.type === 'phrase' ? '固定說法' : '句型';
  const japanese = document.createElement('p');
  japanese.className = 'grammar-entry-japanese';
  japanese.lang = 'ja';
  appendGrammarHighlighted(japanese, entry.japanese);
  const reading = document.createElement('p');
  reading.className = 'grammar-entry-reading';
  reading.lang = 'ja';
  // 讀音和句型寫法相同（全假名）時只顯示拼音，避免同一行字出現兩次。
  const sameAsJapanese = getGrammarPatternKey(entry.reading || '') === getGrammarPatternKey(entry.japanese);
  reading.textContent = [sameAsJapanese ? '' : entry.reading, entry.romaji].filter(Boolean).join(' · ');
  const meaning = document.createElement('p');
  meaning.className = 'grammar-entry-meaning';
  appendGrammarHighlighted(meaning, entry.meaning);
  head.append(badge, japanese, reading, meaning);
  // 固定說法本身就是完整句子，可以直接播放；句型的播放放在各例句上。
  if (entry.type === 'phrase') {
    const speaker = createSpeakerButton(`播放${entry.japanese}的發音`, entry.reading || entry.japanese);
    speaker.classList.add('grammar-entry-play');
    head.appendChild(speaker);
  }

  const body = document.createElement('div');
  body.className = 'grammar-entry-body';
  entry.notes.forEach((text) => {
    const note = document.createElement('p');
    note.className = 'grammar-entry-note';
    appendGrammarHighlighted(note, text);
    body.appendChild(note);
  });
  if (entry.examples.length) {
    const list = createPatternExampleList(entry.examples);
    list.querySelectorAll('.pattern-example-japanese, .pattern-example-romaji, .pattern-example-meaning').forEach((line) => {
      const text = line.textContent;
      line.textContent = '';
      appendGrammarHighlighted(line, text);
    });
    body.appendChild(list);
  }

  const sources = document.createElement('div');
  sources.className = 'grammar-entry-sources';
  const label = document.createElement('span');
  label.textContent = '出自';
  sources.appendChild(label);
  entry.sources.forEach((lesson) => {
    const link = document.createElement('button');
    link.type = 'button';
    link.className = 'grammar-source-link';
    link.textContent = lesson.title;
    link.setAttribute('aria-label', `前往${entry.topic.title}・${lesson.title}`);
    link.addEventListener('click', () => {
      document.getElementById('grammarListPage').classList.add('hidden');
      openTopic(entry.topic, lesson.id);
    });
    sources.appendChild(link);
  });
  body.appendChild(sources);

  article.append(head, body);
  return article;
}

function renderGrammarList() {
  const list = document.getElementById('grammarList');
  const entries = getFilteredGrammarEntries();
  document.getElementById('grammarResultCount').textContent = `共 ${entries.length} 條`;
  if (!entries.length) {
    const empty = document.createElement('div');
    empty.className = 'grammar-empty';
    const title = document.createElement('strong');
    title.textContent = '沒有符合的文法';
    const hint = document.createElement('p');
    hint.textContent = '換個關鍵字，或把課別、種類改回「全部」。';
    empty.append(title, hint);
    list.replaceChildren(empty);
    return;
  }
  const sections = getGrammarTopics().map((topic) => {
    const topicEntries = entries.filter((entry) => entry.topic === topic);
    if (!topicEntries.length) return null;
    const section = document.createElement('section');
    section.className = 'grammar-section';
    section.setAttribute('aria-label', topic.title);
    const heading = document.createElement('div');
    heading.className = 'grammar-section-heading';
    const marker = createTopicMarker(topic);
    marker.setAttribute('aria-hidden', 'true');
    const copy = document.createElement('div');
    const title = document.createElement('h3');
    title.textContent = topic.title;
    const summary = document.createElement('p');
    summary.textContent = topic.summary || topic.description;
    copy.append(title, summary);
    const count = document.createElement('span');
    count.className = 'grammar-section-count';
    count.textContent = `${topicEntries.length} 條`;
    heading.append(marker, copy, count);
    section.append(heading, ...topicEntries.map(createGrammarEntry));
    return section;
  }).filter(Boolean);
  list.replaceChildren(...sections);
}

function renderGrammarListEntry() {
  const container = document.getElementById('grammarListEntry');
  const grammarCount = grammarListState.entries.filter((entry) => entry.type === 'grammar').length;
  const phraseCount = grammarListState.entries.length - grammarCount;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'grammar-entry-card';
  button.setAttribute('aria-label', '開啟文法一覽');
  const icon = document.createElement('span');
  icon.className = 'grammar-entry-icon';
  icon.appendChild(createSvgIcon('M4 5.5A1.5 1.5 0 0 1 5.5 4H10a2 2 0 0 1 2 2v13a1.5 1.5 0 0 0-1.5-1.5h-5A1.5 1.5 0 0 1 4 16V5.5ZM20 5.5A1.5 1.5 0 0 0 18.5 4H14a2 2 0 0 0-2 2v13a1.5 1.5 0 0 1 1.5-1.5h5A1.5 1.5 0 0 0 20 16V5.5Z'));
  const copy = document.createElement('span');
  copy.className = 'grammar-entry-copy';
  const title = document.createElement('strong');
  title.textContent = '文法一覽';
  const summary = document.createElement('span');
  summary.textContent = '各課句型與固定說法，可依課別篩選、搜尋';
  copy.append(title, summary);
  const meta = document.createElement('span');
  meta.className = 'grammar-entry-meta';
  meta.textContent = `${grammarCount} 句型 · ${phraseCount} 說法`;
  button.append(icon, copy, meta, createSvgIcon('M5 12h14m-6-6 6 6-6 6', 'topic-directory-arrow'));
  button.addEventListener('click', openGrammarList);
  container.replaceChildren(button);
}

function openGrammarList() {
  document.getElementById('topicsLanding').classList.add('hidden');
  document.getElementById('numberTopicPage').classList.add('hidden');
  document.getElementById('vocabIndexPage').classList.add('hidden');
  document.getElementById('grammarListPage').classList.remove('hidden');
  renderGrammarList();
  window.scrollTo({ top: 0 });
  document.getElementById('grammarListTitle').focus();
}

// 搜尋區塊的釘選：開啟時捲動時固定在頂端。沒選過時桌面版預設固定，手機版（工具列較高）預設不固定；選過之後照使用者的選擇。
function setupGrammarToolbarPin() {
  const toolbar = document.getElementById('grammarToolbar');
  const button = document.getElementById('grammarPinToggle');
  let pinned = !window.matchMedia('(max-width: 600px)').matches;
  try {
    const saved = localStorage.getItem(grammarToolbarPinnedKey);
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
      localStorage.setItem(grammarToolbarPinnedKey, String(pinned));
    } catch {}
  });
}

function setupGrammarList() {
  grammarListState.entries = buildGrammarEntries();
  renderGrammarListEntry();
  renderGrammarStats();
  renderGrammarTopicFilter();

  document.getElementById('grammarBackButton').addEventListener('click', () => {
    document.getElementById('grammarListPage').classList.add('hidden');
    document.getElementById('topicsLanding').classList.remove('hidden');
    renderTopicDirectory();
    document.getElementById('topicsTitle').focus();
  });
  document.getElementById('grammarSearch').addEventListener('input', (event) => {
    grammarListState.query = event.target.value;
    renderGrammarList();
  });
  document.querySelectorAll('#grammarTypeFilter [data-type]').forEach((button) => {
    button.addEventListener('click', () => {
      grammarListState.type = button.dataset.type;
      updateGrammarFilterButtons();
      renderGrammarList();
    });
  });

  setupGrammarToolbarPin();

  const exampleToggle = document.getElementById('grammarShowExamples');
  const list = document.getElementById('grammarList');
  try {
    const saved = localStorage.getItem(grammarExamplesVisibleKey);
    if (saved !== null) exampleToggle.checked = saved === 'true';
  } catch {}
  list.classList.toggle('hide-examples', !exampleToggle.checked);
  exampleToggle.addEventListener('change', () => {
    list.classList.toggle('hide-examples', !exampleToggle.checked);
    try {
      localStorage.setItem(grammarExamplesVisibleKey, String(exampleToggle.checked));
    } catch {}
  });
}
