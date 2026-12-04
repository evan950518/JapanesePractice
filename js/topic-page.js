// 主題頁：目錄、主題內頁（單元詞卡、常用說法、隨機例句卡片）、單元練習。
// 2026-11-05 從 app.js 搬出。造句（getSentenceWordPool 等）與數字產生器考卷也會用到，留在 app.js。
// 排在 js/major-exam.js 之後、app.js 之前載入；頂層只用到資料檔的 numberTopic。

const topicPracticeState = {
  topicId: numberTopic.id,
  lessonId: numberTopic.lessons[0].id,
  practiceScope: 'lesson',
  direction: 'ja-to-zh',
  questionIndex: 0,
  questionList: [],
  answers: []
};

let activeTopic = numberTopic;
let selectedTopicLessonId = null;

function getSelectedTopicLesson() {
  return activeTopic.lessons.find((lesson) => lesson.id === selectedTopicLessonId) || activeTopic.lessons[0];
}

// 單元分頁：取代早期的下拉選單；每顆膠囊帶一個熟悉度小圓點（顏色門檻同目錄）。
function renderTopicLessonTabs() {
  const tabs = document.getElementById('topicLessonTabs');
  const counts = getTopicAttemptCounts();
  const selected = getSelectedTopicLesson();
  const locked = tabs.classList.contains('is-locked');
  tabs.replaceChildren(...activeTopic.lessons.map((lesson) => {
    const familiarity = getTopicFamiliarity(getTopicCounts(counts, activeTopic.id, lesson.id));
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `topic-lesson-tab is-${familiarity.level}`;
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-selected', String(lesson === selected));
    button.dataset.lessonId = lesson.id;
    button.title = `${lesson.title}：${familiarity.label}`;
    button.disabled = locked;
    button.textContent = lesson.title;
    button.addEventListener('click', () => {
      if (selectedTopicLessonId === lesson.id) return;
      selectedTopicLessonId = lesson.id;
      tabs.querySelectorAll('.topic-lesson-tab').forEach((tab) => tab.setAttribute('aria-selected', String(tab === button)));
      renderNumberLesson();
    });
    return button;
  }));
  scrollSelectedTopicTabIntoView();
}

// 手機版分頁橫向捲動，選中的單元在畫面外時捲到看得到的位置（只捲分頁列，不動整頁）。
// 頁面隱藏時量不到位置，openTopic 顯示頁面後會再呼叫一次。
function scrollSelectedTopicTabIntoView() {
  const tabs = document.getElementById('topicLessonTabs');
  const current = tabs.querySelector('[aria-selected="true"]');
  if (current && tabs.scrollWidth > tabs.clientWidth) {
    tabs.scrollLeft += current.getBoundingClientRect().left - tabs.getBoundingClientRect().left - 16;
  }
}

// 練習進行中鎖住單元分頁（原本是停用下拉選單）。
function setTopicLessonTabsLocked(locked) {
  const tabs = document.getElementById('topicLessonTabs');
  tabs.classList.toggle('is-locked', locked);
  tabs.querySelectorAll('.topic-lesson-tab').forEach((tab) => {
    tab.disabled = locked;
  });
}

function renderTopicOverviewFamiliarity() {
  const familiarity = getTopicFamiliarity(getTopicCounts(getTopicAttemptCounts(), activeTopic.id));
  const label = document.createElement('span');
  label.className = `topic-directory-familiarity is-${familiarity.level}`;
  label.textContent = familiarity.total >= 5 ? `${familiarity.label} · 共 ${familiarity.total} 題` : familiarity.label;
  document.getElementById('topicOverviewFamiliarity').replaceChildren(createFamiliarityTrack(familiarity, activeTopic.title), label);
}

// 練習結束後更新總覽卡與單元分頁的熟悉度。
function refreshTopicProgress() {
  renderTopicOverviewFamiliarity();
  renderTopicLessonTabs();
}

const pitchAccentVisibleKey = 'kana-pitch-accent-visible-v1';

// 把讀音切成拍：小寫的ゃゅょ等併到前一拍，っ、ー、ん各算一拍。
function splitIntoMorae(reading) {
  const morae = [];
  for (const char of reading) {
    if (/[ぁぃぅぇぉゃゅょゎァィゥェォャュョヮ]/.test(char) && morae.length) {
      morae[morae.length - 1] += char;
    } else {
      morae.push(char);
    }
  }
  return morae;
}

// accent 是東京音的下降位置（0 平板、1 頭高、n 第 n 拍後下降）。
// 高的拍上方畫線，下降的那一拍右側畫折角；平板型最後一拍沒有折角，和尾高型區分。
// 只有開啟「顯示高低音」（根元素有 show-pitch）時才看得到線，關閉時就是一般文字。
function renderPitchAccentReading(element, reading, accent) {
  if (!Number.isInteger(accent) || !reading || /[^ぁ-ゖァ-ヺー]/.test(reading)) {
    element.textContent = reading || '';
    return;
  }
  const morae = splitIntoMorae(reading);
  const isHigh = (index) => {
    if (accent === 0) return index > 0;
    if (accent === 1) return index === 0;
    return index > 0 && index < accent;
  };
  element.classList.add('pitch-reading');
  element.replaceChildren(...morae.map((mora, index) => {
    const span = document.createElement('span');
    span.textContent = mora;
    span.className = isHigh(index) ? 'pitch-high' : 'pitch-low';
    if (accent > 0 && index === accent - 1) span.classList.add('pitch-drop');
    return span;
  }));
}

function setupPitchAccentToggle() {
  const toggle = document.getElementById('showPitchAccent');
  const apply = () => document.documentElement.classList.toggle('show-pitch', toggle.checked);
  try {
    toggle.checked = localStorage.getItem(pitchAccentVisibleKey) === 'true';
  } catch {}
  apply();
  toggle.addEventListener('change', () => {
    apply();
    try {
      localStorage.setItem(pitchAccentVisibleKey, String(toggle.checked));
    } catch {}
  });
}

// 純數字詞條依「千、百、十、個位」分段標音，長數字（如 9,999）才能在卡片內換行，也看得出每段的音變。
function renderNumberFurigana(element, item) {
  const value = /^[\d,]+$/.test(item.value) ? Number(item.value.replace(/,/g, '')) : NaN;
  const pieces = Number.isNaN(value) ? [] : getNumberPieces(value);
  const matches = pieces.length > 1
    && pieces.map((piece) => piece.kanji).join('') === item.japanese
    && pieces.map((piece) => piece.kana).join('') === item.reading;
  if (!matches) {
    renderFurigana(element, item.japanese, item.reading);
    return;
  }
  element.replaceChildren(...pieces.map((piece) => {
    const ruby = document.createElement('ruby');
    const annotation = document.createElement('rt');
    annotation.textContent = piece.kana;
    ruby.append(piece.kanji, annotation);
    return ruby;
  }));
}

function renderNumberLesson() {
  const lesson = getSelectedTopicLesson();
  topicPracticeState.topicId = activeTopic.id;
  topicPracticeState.lessonId = lesson.id;
  saveTopicLastVisit(activeTopic, lesson);
  document.getElementById('numberLessonTitle').textContent = lesson.title;
  document.getElementById('numberLessonDescription').textContent = lesson.description;
  document.getElementById('topicPracticeDescription').textContent = activeTopic.randomPractice
    ? '每回合最多 10 題，從這個單元的單字卡出題。上方的全課總練習會隨機產生數字、歲數與金額題，練習音變。'
    : '每回合最多 10 題，從這個單元出題；上方的全課總練習會從所有單元抽題。';
  document.getElementById('numberLessonNote').textContent = lesson.note || '';
  document.getElementById('numberLessonNote').classList.toggle('hidden', !lesson.note);
  const timeToolButton = document.getElementById('numberLessonTimeTool');
  timeToolButton.classList.toggle('hidden', !lesson.timeTool);
  if (lesson.timeTool) {
    timeToolButton.dataset.tab = lesson.timeTool;
    timeToolButton.querySelector('span').textContent = { clock: '打開時鐘', days: '打開星期與日子', calendar: '打開月曆' }[lesson.timeTool];
  }

  const itemList = document.getElementById('numberLessonItems');
  itemList.innerHTML = '';
  lesson.items.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'number-term-card';

    const heading = document.createElement('div');
    heading.className = 'number-term-heading';
    const japanese = document.createElement('h4');
    japanese.lang = 'ja';
    renderNumberFurigana(japanese, item);
    heading.append(japanese, createSpeakerButton(`播放${item.japanese}的發音`, item.reading || item.japanese));

    const reading = document.createElement('p');
    reading.className = 'number-term-reading';
    reading.lang = 'ja';
    renderPitchAccentReading(reading, item.reading, item.accent);
    const romaji = document.createElement('p');
    romaji.className = 'number-term-romaji';
    romaji.textContent = item.romaji;
    const meaning = document.createElement('p');
    meaning.className = 'number-term-meaning';
    meaning.textContent = item.meaning;
    card.append(heading, reading, romaji, meaning);

    if (item.example) {
      const example = document.createElement('div');
      example.className = 'number-term-example';
      const exampleJapanese = document.createElement('p');
      exampleJapanese.lang = 'ja';
      exampleJapanese.textContent = item.example.japanese;
      const exampleRomaji = document.createElement('p');
      exampleRomaji.className = 'number-term-romaji';
      exampleRomaji.textContent = item.example.romaji;
      const exampleMeaning = document.createElement('p');
      exampleMeaning.textContent = item.example.meaning;
      example.append(exampleJapanese, exampleRomaji, exampleMeaning);
      const exampleSpeaker = createSpeakerButton('播放例句發音', item.example.japanese);
      exampleSpeaker.classList.add('number-term-example-play');
      card.append(example, exampleSpeaker);
    }

    itemList.appendChild(card);
  });

  const patternSection = document.getElementById('numberLessonPatterns');
  const patternList = document.getElementById('numberPatternList');
  patternList.innerHTML = '';
  patternSection.classList.toggle('hidden', !lesson.patterns?.length);
  (lesson.patterns || []).forEach((pattern) => {
    const card = document.createElement('article');
    card.className = 'number-pattern-card';
    const japanese = document.createElement('p');
    japanese.className = 'number-pattern-japanese';
    japanese.lang = 'ja';
    japanese.textContent = pattern.japanese;
    const reading = document.createElement('p');
    reading.className = 'number-term-reading';
    reading.lang = 'ja';
    reading.textContent = pattern.reading;
    const romaji = document.createElement('p');
    romaji.className = 'number-term-romaji';
    romaji.textContent = pattern.romaji;
    const meaning = document.createElement('p');
    meaning.textContent = pattern.meaning;
    card.append(japanese, reading, romaji, meaning);
    if (pattern.note) {
      const note = document.createElement('p');
      note.className = 'number-pattern-note';
      note.textContent = pattern.note;
      card.appendChild(note);
    }
    card.appendChild(createSpeakerButton('播放句型發音', pattern.reading || pattern.japanese));
    // 有空格的句型才有例句，接在句型的播放鍵後面。
    if (pattern.examples?.length) card.appendChild(createPatternExampleList(pattern.examples));
    patternList.appendChild(card);
  });
}

// 句型例句清單：主題內頁的句型卡與文法一覽共用。每句一行日文（附播放鍵）、拼音、中文。
function createPatternExampleList(examples) {
  const list = document.createElement('ul');
  list.className = 'pattern-example-list';
  list.setAttribute('aria-label', '例句');
  examples.forEach((example) => {
    const item = document.createElement('li');
    item.className = 'pattern-example';
    const line = document.createElement('div');
    line.className = 'pattern-example-line';
    const japanese = document.createElement('p');
    japanese.className = 'pattern-example-japanese';
    japanese.lang = 'ja';
    japanese.textContent = example.japanese;
    const speaker = createSpeakerButton('播放例句發音', example.japanese);
    speaker.classList.add('pattern-example-play');
    line.append(japanese, speaker);
    const romaji = document.createElement('p');
    romaji.className = 'pattern-example-romaji';
    romaji.textContent = example.romaji;
    const meaning = document.createElement('p');
    meaning.className = 'pattern-example-meaning';
    meaning.textContent = example.meaning;
    item.append(line, romaji, meaning);
    list.appendChild(item);
  });
  return list;
}

function renderTopicSentence() {
  const panel = document.getElementById('topicSentencePanel');
  const sentence = generateTopicSentence(activeTopic);
  panel.classList.toggle('hidden', !sentence);
  if (!sentence) return;

  const japaneseFirst = Math.random() < 0.5;
  const createLine = (language) => {
    const line = document.createElement('div');
    line.className = 'topic-sentence-line';
    const label = document.createElement('span');
    label.className = 'topic-sentence-label';
    label.textContent = language === 'ja' ? '日文' : '中文';
    const text = document.createElement('p');
    text.className = `topic-sentence-text topic-sentence-text--${language}`;
    line.append(label, text);
    if (language === 'ja') {
      text.lang = 'ja';
      const speech = renderSentenceJapanese(text, sentence.pattern.ja, sentence.values);
      line.appendChild(createSpeakerButton('播放例句發音', speech));
    } else {
      text.textContent = renderSentenceChinese(sentence.pattern.zh, sentence.values);
    }
    return line;
  };

  const hiddenLanguage = japaneseFirst ? 'zh' : 'ja';
  document.getElementById('topicSentenceFirst').replaceChildren(createLine(japaneseFirst ? 'ja' : 'zh'));
  const second = document.getElementById('topicSentenceSecond');
  second.replaceChildren(createLine(hiddenLanguage));
  second.setAttribute('aria-hidden', 'true');
  second.inert = true;
  const wrap = document.getElementById('topicSentenceSecondWrap');
  wrap.classList.add('is-covered');
  const reveal = document.getElementById('topicSentenceReveal');
  reveal.textContent = `點一下顯示${hiddenLanguage === 'ja' ? '日文' : '中文'}`;
  reveal.classList.remove('hidden');
}

function revealTopicSentence() {
  const second = document.getElementById('topicSentenceSecond');
  second.removeAttribute('aria-hidden');
  second.inert = false;
  document.getElementById('topicSentenceSecondWrap').classList.remove('is-covered');
  document.getElementById('topicSentenceReveal').classList.add('hidden');
  bumpAchievementCounter('sentenceReveals');
}

function setupTopics() {
  document.getElementById('nextTopicSentence').addEventListener('click', () => {
    recordSentenceRefresh();
    renderTopicSentence();
  });
  document.getElementById('topicSentenceReveal').addEventListener('click', revealTopicSentence);
  const exampleToggle = document.getElementById('showTopicExamples');
  // 「顯示例句」同時管詞卡與句型卡的例句。
  const exampleLists = [document.getElementById('numberLessonItems'), document.getElementById('numberPatternList')];
  const applyExampleVisibility = () => exampleLists.forEach((list) => list.classList.toggle('hide-examples', !exampleToggle.checked));
  try {
    exampleToggle.checked = localStorage.getItem(topicExamplesVisibleKey) === 'true';
  } catch {}
  applyExampleVisibility();
  exampleToggle.addEventListener('change', () => {
    applyExampleVisibility();
    try {
      localStorage.setItem(topicExamplesVisibleKey, String(exampleToggle.checked));
    } catch {}
  });
  setupPitchAccentToggle();

  setupTopicDirectory();
  document.getElementById('startTopicPractice').addEventListener('click', () => startTopicPractice(false));
  document.getElementById('startTopicWholePractice').addEventListener('click', () => startTopicPractice(true));
  document.getElementById('restartTopicPractice').addEventListener('click', () => {
    startTopicPractice(topicPracticeState.practiceScope === 'topic');
  });
  document.getElementById('nextTopicQuestion').addEventListener('click', nextTopicQuestion);
  document.getElementById('playTopicPrompt').addEventListener('click', () => {
    const question = topicPracticeState.questionList[topicPracticeState.questionIndex];
    if (question) {
      const pronunciation = question.reading || question.japanese;
      const reading = document.getElementById('topicPromptReading');
      reading.textContent = question.romaji ? `${pronunciation} · ${question.romaji}` : pronunciation;
      reading.classList.remove('hidden');
      playText(pronunciation);
    }
  });
}

const topicLastVisitKey = 'kana-topic-last-visit-v1';
const topicDirectoryGroups = [
  { id: 'basic', title: '基礎' },
  { id: 'minna', title: '大家的日本語' }
];
const topicIconPaths = {
  number: 'M5 9h14M5 15h14M10 4 8 20M16 4l-2 16',
  greeting: 'M20 11.5a7.5 7.5 0 0 1-10.9 6.7L4 19.5l1.3-4.6A7.5 7.5 0 1 1 20 11.5ZM9 11.5h.01M12.5 11.5h.01M16 11.5h.01'
};

function createSvgIcon(pathData, className = '') {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.8');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  if (className) svg.setAttribute('class', className);
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', pathData);
  svg.appendChild(path);
  return svg;
}

// 課程顯示課號，基礎主題顯示圖示。
function createTopicMarker(topic) {
  const marker = document.createElement('span');
  marker.className = 'topic-directory-marker';
  if (topic.marker) marker.textContent = topic.marker;
  else if (topicIconPaths[topic.icon]) marker.appendChild(createSvgIcon(topicIconPaths[topic.icon]));
  else marker.textContent = topic.title.slice(0, 1);
  return marker;
}

// 熟悉度規則和統計頁相同：未滿 5 題算「累積中」，之後依答對率分成熟悉／學習中／建議複習。
// counts：{ total, correct }，由 getTopicCounts(getTopicAttemptCounts(), …) 取得（含彙整的舊紀錄）。
// 答對率無條件捨去：顯示 80% 時實際也一定達到 80%，和「熟能生巧」成就一致（健檢 C-08，2026-12-02 使用者決定）。
function getTopicFamiliarity({ total, correct }) {
  const accuracy = total ? Math.floor((correct / total) * 100) : 0;
  if (!total) return { total, accuracy, progress: 0, level: 'none', label: '尚未練習' };
  if (total < 5) return { total, accuracy, progress: Math.round((total / 5) * 100), level: 'pending', label: `累積中 · ${total} / 5 題` };
  const level = accuracy >= 80 ? 'good' : accuracy >= 60 ? 'ok' : 'low';
  const status = { good: '熟悉', ok: '學習中', low: '建議複習' }[level];
  return { total, accuracy, progress: accuracy, level, label: `${status} · ${accuracy}%` };
}

function createFamiliarityTrack(familiarity, label) {
  const track = document.createElement('span');
  track.className = 'stat-track topic-directory-track';
  track.setAttribute('role', 'progressbar');
  track.setAttribute('aria-label', `${label}熟悉度`);
  track.setAttribute('aria-valuemin', '0');
  track.setAttribute('aria-valuemax', '100');
  track.setAttribute('aria-valuenow', String(familiarity.progress));
  const fill = document.createElement('span');
  fill.className = `stat-fill${['good', 'ok', 'low'].includes(familiarity.level) ? ` exam-level-${familiarity.level}` : ''}`;
  fill.style.width = `${familiarity.progress}%`;
  track.appendChild(fill);
  return track;
}

function loadTopicLastVisit() {
  try {
    const parsed = JSON.parse(localStorage.getItem(topicLastVisitKey));
    const topic = topicModules.find((item) => item.id === parsed?.topicId);
    const lesson = topic?.lessons.find((item) => item.id === parsed.lessonId);
    return topic && lesson ? { topic, lesson } : null;
  } catch {
    return null;
  }
}

function saveTopicLastVisit(topic, lesson) {
  try {
    localStorage.setItem(topicLastVisitKey, JSON.stringify({ topicId: topic.id, lessonId: lesson.id, time: Date.now() }));
  } catch {}
}

function openTopic(topic, lessonId) {
  activeTopic = topic;
  topicPracticeState.topicId = topic.id;
  document.getElementById('numberTopicTitle').textContent = topic.title;
  document.getElementById('numberTopicDescription').textContent = topic.description;
  document.getElementById('topicOverviewMarker').replaceWith(Object.assign(createTopicMarker(topic), { id: 'topicOverviewMarker' }));
  selectedTopicLessonId = topic.lessons.some((lesson) => lesson.id === lessonId) ? lessonId : topic.lessons[0].id;
  setTopicLessonTabsLocked(false);
  renderTopicLessonTabs();
  renderTopicOverviewFamiliarity();
  document.getElementById('topicDirectionGroup').disabled = false;
  document.getElementById('topicPracticeCard').classList.add('hidden');
  document.getElementById('topicsLanding').classList.add('hidden');
  document.getElementById('numberTopicPage').classList.remove('hidden');
  scrollSelectedTopicTabIntoView();
  renderNumberLesson();
  renderTopicSentence();
  renderTopicExamRecord();
  document.getElementById('numberLessonTitle').focus();
}

function createTopicDirectoryCard(topic, counts, examResults) {
  const termCount = topic.lessons.reduce((count, lesson) => count + lesson.items.length, 0);
  const familiarity = getTopicFamiliarity(getTopicCounts(counts, topic.id));
  const scores = (examResults[topic.id] || []).map((result) => result.score);

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'topic-directory-card';
  button.setAttribute('aria-label', `開啟主題：${topic.title}`);

  const body = document.createElement('span');
  body.className = 'topic-directory-copy';
  const title = document.createElement('strong');
  title.textContent = topic.title;
  const summary = document.createElement('span');
  summary.className = 'topic-directory-summary';
  summary.textContent = topic.summary || topic.description;
  body.append(title, summary);

  const status = document.createElement('span');
  status.className = 'topic-directory-status';
  const statusText = document.createElement('span');
  statusText.className = `topic-directory-familiarity is-${familiarity.level}`;
  statusText.textContent = familiarity.label;
  const meta = document.createElement('span');
  meta.className = 'topic-directory-meta';
  meta.textContent = scores.length ? `考卷最高 ${Math.max(...scores)} 分` : `${topic.lessons.length} 個單元 · ${termCount} 詞`;
  if (scores.length) meta.classList.add('has-exam');
  status.append(createFamiliarityTrack(familiarity, topic.title), statusText, meta);

  button.append(createTopicMarker(topic), body, createSvgIcon('M5 12h14m-6-6 6 6-6 6', 'topic-directory-arrow'), status);
  button.addEventListener('click', () => openTopic(topic));
  return button;
}

function renderTopicContinueCard(counts) {
  const container = document.getElementById('topicContinue');
  const visit = loadTopicLastVisit();
  container.replaceChildren();
  container.classList.toggle('hidden', !visit);
  if (!visit) return;
  const { topic, lesson } = visit;
  const familiarity = getTopicFamiliarity(getTopicCounts(counts, topic.id, lesson.id));

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'topic-continue-card';
  button.setAttribute('aria-label', `繼續學習：${topic.title}，${lesson.title}`);
  const copy = document.createElement('span');
  copy.className = 'topic-continue-copy';
  const eyebrow = document.createElement('span');
  eyebrow.className = 'topic-continue-eyebrow';
  eyebrow.textContent = '繼續學習';
  const title = document.createElement('strong');
  title.textContent = `${topic.title} · ${lesson.title}`;
  const lessonState = document.createElement('span');
  lessonState.className = `topic-directory-familiarity is-${familiarity.level}`;
  lessonState.textContent = familiarity.level === 'none' ? '這個單元還沒練習過' : `這個單元：${familiarity.label}`;
  copy.append(eyebrow, title, lessonState);
  button.append(createTopicMarker(topic), copy, createSvgIcon('M5 12h14m-6-6 6 6-6 6', 'topic-directory-arrow'));
  button.addEventListener('click', () => openTopic(topic, lesson.id));
  container.appendChild(button);
}

// 目錄每次回到主題首頁時重畫，熟悉度、考卷成績與「繼續學習」才會是最新的。
function renderTopicDirectory() {
  const directory = document.getElementById('topicDirectory');
  const counts = getTopicAttemptCounts();
  const examResults = loadTopicExamResults();
  renderTopicContinueCard(counts);
  directory.replaceChildren(...topicDirectoryGroups.map((group) => {
    const topics = topicModules.filter((topic) => (topic.group || 'basic') === group.id);
    const section = document.createElement('section');
    section.className = 'topic-directory-group';
    section.setAttribute('aria-label', group.title);
    const heading = document.createElement('div');
    heading.className = 'topic-directory-group-heading';
    const title = document.createElement('h3');
    title.textContent = group.title;
    const count = document.createElement('span');
    count.textContent = `${topics.length} 個主題`;
    heading.append(title, count);
    const grid = document.createElement('div');
    grid.className = 'topic-directory-grid';
    grid.append(...topics.map((topic) => createTopicDirectoryCard(topic, counts, examResults)));
    section.append(heading, grid);
    return section;
  }).filter((section) => section.querySelector('.topic-directory-card')));
}

function setupTopicDirectory() {
  renderTopicDirectory();
  document.getElementById('topicsBackButton').addEventListener('click', () => {
    document.getElementById('numberTopicPage').classList.add('hidden');
    document.getElementById('topicsLanding').classList.remove('hidden');
    renderTopicDirectory();
    document.getElementById('topicsTitle').focus();
  });
}

function getTopicWordKey(topicId, lessonId, word) {
  return `${topicId}::${lessonId}::${word}`;
}

// 每個詞練了幾次、上次有沒有答對（含彙整的舊紀錄）。
function getTopicWordPracticeStats() {
  const stats = new Map(Object.entries(loadPracticeSummary().words)
    .filter(([, value]) => Array.isArray(value))
    .map(([key, [count, lastCorrect]]) => [key, { count, lastCorrect: Boolean(lastCorrect) }]));
  loadPracticeHistory().forEach((attempt) => {
    if (!attempt.topic || !attempt.topicLesson) return;
    let word;
    try {
      word = JSON.parse(attempt.questionId)[4];
    } catch {
      return;
    }
    if (typeof word !== 'string') return;

    const key = getTopicWordKey(attempt.topic, attempt.topicLesson, word);
    const entry = stats.get(key) || { count: 0, lastCorrect: true };
    entry.count += 1;
    entry.lastCorrect = attempt.correct;
    stats.set(key, entry);
  });
  return stats;
}

function getTopicQuestionWeight(question, stats) {
  const entry = stats.get(getTopicWordKey(question.topic, question.topicLesson, question.japanese));
  if (!entry) return 1;
  return (1 / (entry.count + 1)) * (entry.lastCorrect ? 1 : 2);
}

function pickWeightedTopicQuestions(questions, count, stats) {
  const picked = questions
    .map((question) => ({ question, key: Math.random() ** (1 / getTopicQuestionWeight(question, stats)) }))
    .sort((first, second) => second.key - first.key)
    .slice(0, count)
    .map(({ question }) => question);
  return shuffleArray(picked);
}

function startTopicPractice(includeAllLessons = false) {
  const lesson = getSelectedTopicLesson();
  const topic = activeTopic;
  const direction = document.querySelector('input[name="topicDirection"]:checked').value;
  const allQuestions = topic.lessons.flatMap((topicLesson) => topicLesson.items.map((item) => ({
    ...item,
    topic: topic.id,
    topicLesson: topicLesson.id
  })));
  const questionPool = includeAllLessons
    ? allQuestions
    : allQuestions.filter((question) => question.topicLesson === lesson.id);
  let selectedQuestions;
  if (includeAllLessons && topic.randomPractice) {
    const generated = new Map();
    while (generated.size < 10) {
      const question = generateRandomNumberQuestion(topic);
      generated.set(question.japanese, question);
    }
    selectedQuestions = [...generated.values()];
  } else {
    selectedQuestions = pickWeightedTopicQuestions(questionPool, 10, getTopicWordPracticeStats());
  }
  const mixedDirections = [
    ...Array(Math.floor(selectedQuestions.length / 2)).fill('ja-to-zh'),
    ...Array(Math.floor(selectedQuestions.length / 2)).fill('zh-to-ja')
  ];
  if (selectedQuestions.length % 2) {
    mixedDirections.push(Math.random() < 0.5 ? 'ja-to-zh' : 'zh-to-ja');
  }
  const directions = direction === 'mixed'
    ? shuffleArray(mixedDirections)
    : selectedQuestions.map(() => direction);
  const questions = selectedQuestions.map((question, index) => ({
    ...question,
    kind: 'topic',
    family: 'topic',
    direction: directions[index]
  }));
  topicPracticeState.lessonId = lesson.id;
  topicPracticeState.practiceScope = includeAllLessons ? 'topic' : 'lesson';
  topicPracticeState.direction = direction;
  topicPracticeState.questionList = questions;
  topicPracticeState.questionIndex = 0;
  topicPracticeState.answers = [];
  topicPracticeState.fastWrongStreak = 0;
  topicPracticeState.sessionStartedAt = Date.now();
  setTopicLessonTabsLocked(true);
  document.getElementById('topicDirectionGroup').disabled = true;
  document.getElementById('topicPracticeCard').classList.remove('hidden');
  renderTopicQuestion();
  document.getElementById('topicPracticeCard').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function renderTopicQuestion() {
  const question = topicPracticeState.questionList[topicPracticeState.questionIndex];
  const practiceContent = document.getElementById('topicPracticeContent');
  const summary = document.getElementById('topicSessionSummary');

  if (!question) {
    const correct = topicPracticeState.answers.filter((answer) => answer.correct).length;
    setTopicLessonTabsLocked(false);
    refreshTopicProgress();
    document.getElementById('topicDirectionGroup').disabled = false;
    practiceContent.classList.add('hidden');
    summary.classList.remove('hidden');
    document.getElementById('topicSessionScore').textContent = `答對 ${correct} / ${topicPracticeState.answers.length} 題`;
    const completedTopic = topicModules.find((topic) => topic.id === topicPracticeState.topicId) || activeTopic;
    const completedLesson = completedTopic.lessons.find((lesson) => lesson.id === topicPracticeState.lessonId);
    const completedLabel = topicPracticeState.practiceScope === 'topic'
      ? `${completedTopic.title}全課`
      : completedLesson.title;
    document.getElementById('topicSessionNote').textContent = `「${completedLabel}」熟悉度已更新。`;
    renderTopicSessionSummary();
    renderTopicStatistics(getTopicAttemptCounts());
    recordPracticeSessionComplete('topic', topicPracticeState.answers, topicPracticeState.sessionStartedAt);
    return;
  }

  const direction = question.direction;
  topicPracticeState.questionShownAt = performance.now();
  practiceContent.classList.remove('hidden');
  summary.classList.add('hidden');
  updatePreviousMissBadge(question, 'topicPreviousMiss');
  const directionLabel = direction === 'ja-to-zh' ? '日翻中' : '中翻日';
  const practiceModeLabel = topicPracticeState.direction === 'mixed' ? `混合 · ${directionLabel}` : directionLabel;
  const practiceTitle = topicPracticeState.practiceScope === 'topic'
    ? `${activeTopic.title}全課總練習`
    : getSelectedTopicLesson().title;
  document.getElementById('topicPracticeLabel').textContent = `${practiceTitle} · ${practiceModeLabel}`;
  document.getElementById('topicQuestionProgress').textContent = `第 ${topicPracticeState.questionIndex + 1} / ${topicPracticeState.questionList.length} 題`;
  const prompt = document.getElementById('topicPrompt');
  if (direction === 'ja-to-zh') {
    renderFurigana(prompt, question.japanese, question.reading);
  } else {
    prompt.textContent = question.meaning;
  }
  document.getElementById('topicPromptReading').textContent = '';
  document.getElementById('topicPromptReading').classList.add('hidden');
  document.getElementById('playTopicPrompt').classList.toggle('hidden', direction !== 'ja-to-zh');
  document.getElementById('topicFeedback').textContent = '選擇最合適的答案。';
  document.getElementById('topicFeedback').className = 'feedback';
  document.getElementById('topicAnswerDetails').classList.add('hidden');
  document.getElementById('topicAnswerExample').classList.add('hidden');
  const nextButton = document.getElementById('nextTopicQuestion');
  nextButton.textContent = topicPracticeState.questionIndex === topicPracticeState.questionList.length - 1 ? '查看本次摘要' : '下一題';
  nextButton.classList.add('hidden');

  const correctChoice = direction === 'ja-to-zh' ? question.meaning : question.japanese;
  const previousAttempt = getLatestQuestionAttempt(question);
  const previousWrongChoice = previousAttempt && !previousAttempt.correct ? previousAttempt.selectedAnswer : null;
  const questionChoices = question.distractors
    ? question.distractors[direction === 'ja-to-zh' ? 'meaning' : 'japanese']
    : [...new Set(topicPracticeState.questionList.map((item) => direction === 'ja-to-zh' ? item.meaning : item.japanese))];
  const choices = [correctChoice];
  if (!question.distractors && typeof previousWrongChoice === 'string' && previousWrongChoice !== correctChoice) {
    choices.push(previousWrongChoice);
  }
  const distractors = shuffleArray(questionChoices.filter((choice) => !choices.includes(choice)));
  choices.push(...distractors.slice(0, 4 - choices.length));
  if (choices.length < 4 && !question.distractors) choices.push(...getTopicFallbackChoices(question, direction, choices, 4 - choices.length));
  const options = shuffleArray(choices);
  const readingByJapanese = new Map(activeTopic.lessons.flatMap((lesson) => lesson.items).map((item) => [item.japanese, item.reading]));
  const optionList = document.getElementById('topicAnswerOptions');
  optionList.innerHTML = '';
  options.forEach((choice) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-button';
    button.dataset.choice = choice;
    if (direction === 'zh-to-ja') {
      renderFurigana(button, choice, readingByJapanese.get(choice));
    } else {
      button.textContent = choice;
    }
    button.addEventListener('click', () => handleTopicAnswer(button, choice, question, correctChoice));
    optionList.appendChild(button);
  });
}

function renderTopicSessionSummary() {
  const summaryRows = document.getElementById('topicSummaryRows');
  summaryRows.innerHTML = '';

  topicPracticeState.answers.forEach(({ question, selected, correct }) => {
    const row = document.createElement('tr');
    const word = document.createElement('th');
    word.scope = 'row';
    word.lang = 'ja';
    renderFurigana(word, question.distractors ? question.example.japanese : question.japanese, question.reading);
    row.appendChild(word);

    [
      question.reading,
      question.romaji,
      question.meaning,
      question.direction === 'ja-to-zh' ? '日翻中' : '中翻日',
      selected,
      correct ? '答對' : '答錯'
    ].forEach((text, index) => {
      const cell = document.createElement('td');
      cell.textContent = text;
      if (index === 0) cell.lang = 'ja';
      if (index === 3) cell.className = 'summary-direction';
      if (index === 5) cell.className = `summary-result ${correct ? 'correct' : 'wrong'}`;
      row.appendChild(cell);
    });
    summaryRows.appendChild(row);
  });
}

function handleTopicAnswer(button, choice, question, correctChoice) {
  const correct = choice === correctChoice;
  topicPracticeState.answers.push({ question, selected: choice, correct });
  trackAnswerSpeed(topicPracticeState, correct);
  savePracticeAttempt(question, correct, choice);

  document.querySelectorAll('#topicAnswerOptions .answer-button').forEach((option) => {
    option.disabled = true;
    if (option.dataset.choice === correctChoice) option.classList.add('correct');
    if (!correct && option === button) option.classList.add('wrong');
  });
  const feedback = document.getElementById('topicFeedback');
  feedback.textContent = correct ? '正確！' : `答錯了，正確答案：${correctChoice}`;
  feedback.className = `feedback ${correct ? 'success' : 'error'}`;
  document.getElementById('topicPromptReading').textContent = `${question.reading} · ${question.romaji}`;
  document.getElementById('topicPromptReading').classList.remove('hidden');
  document.getElementById('topicAnswerReading').textContent = question.reading;
  document.getElementById('topicAnswerRomaji').textContent = question.romaji;
  document.getElementById('topicAnswerDetails').classList.remove('hidden');

  if (question.example) {
    document.getElementById('topicAnswerExampleJapanese').textContent = question.example.japanese;
    document.getElementById('topicAnswerExampleRomaji').textContent = question.example.romaji;
    document.getElementById('topicAnswerExampleMeaning').textContent = question.example.meaning;
    document.getElementById('topicAnswerExample').classList.remove('hidden');
  }
  const nextButton = document.getElementById('nextTopicQuestion');
  nextButton.classList.remove('hidden');
  // 選項停用後焦點會掉到 body，改放到「下一題」（健檢 A-06）。
  const active = document.activeElement;
  if (active === document.body || document.getElementById('topicAnswerOptions').contains(active)) nextButton.focus({ preventScroll: true });
}

// 詞少的單元湊不滿 4 個選項時，先從同主題的其他單元、再從前面的主題補（不用後面才教的詞）。
// 和正解意思相同的詞不拿來當干擾項，以免兩個選項都算對（健檢 C-09，2026-12-02 使用者決定）。
function getTopicFallbackChoices(question, direction, taken, count) {
  const topicIndex = topicModules.indexOf(activeTopic);
  const sources = [activeTopic, ...topicModules.slice(0, Math.max(topicIndex, 0)).reverse()];
  const picked = [];
  for (const source of sources) {
    const candidates = shuffleArray(source.lessons.flatMap((lesson) => lesson.items)
      .filter((item) => item.meaning !== question.meaning && item.japanese !== question.japanese)
      .map((item) => (direction === 'ja-to-zh' ? item.meaning : item.japanese)));
    for (const choice of candidates) {
      if (picked.length >= count) return picked;
      if (!taken.includes(choice) && !picked.includes(choice)) picked.push(choice);
    }
  }
  return picked;
}

function nextTopicQuestion() {
  topicPracticeState.questionIndex += 1;
  renderTopicQuestion();
}
