// ---- 今日詞卡 ----
// 每天隨機抽一張，抽過的記在 localStorage，整組抽完才重來；同一天打開幾次都是同一張。
// 排在 app.js 之前載入：詞卡池用到 app.js 的 topicModules，所以等第一次抽詞時才組。
const dailyWordDismissedDateKey = 'kana-daily-word-dismissed-date-v1';
const dailyWordStateKey = 'kana-daily-word-v1';
// 數字主題的詞（71 個）佔詞卡池近三成，降低成約一週一次，也不連續兩天出現（使用者決定）。
const dailyWordNumberSource = 'numbers';
const dailyWordNumberChance = 1 / 7;

let dailyWordPoolCache = null;
// localStorage 不能用時，至少讓同一次開網頁內維持同一張。
let dailyWordMemoryState = null;

// 詞卡池：主題的每日詞彙、主題單元詞彙、daily-words.js。同一個詞只收一次（健檢 F-08，2026-12-02 使用者決定），
// 優先留主題的版本（有課別，「依課程進度挑選」用得到），順序是主題每日詞彙 → 各主題單元（依 topicModules 順序）→ daily-words.js。
// source 是來源（daily 或主題 id），key 用來記錄抽過哪些詞，新增單字也不會打亂紀錄。
function getDailyWordPool() {
  if (dailyWordPoolCache) return dailyWordPoolCache;
  const curatedTopicWords = new Set(topicModules.flatMap((topic) => (topic.dailyWords || []).map((item) => item.word)));
  const topicLessonWords = topicModules.flatMap((topic) => topic.lessons
    .filter((lesson) => !lesson.excludeFromDailyWord)
    .flatMap((lesson) => lesson.items)
    .filter((item) => !curatedTopicWords.has(item.japanese))
    .map((item) => ({
      word: item.japanese,
      reading: item.reading,
      romaji: item.romaji,
      meaning: item.meaning,
      example: item.example,
      source: topic.id
    })));
  const entries = [
    ...topicModules.flatMap((topic) => (topic.dailyWords || []).map((item) => ({ ...item, source: topic.id }))),
    ...topicLessonWords,
    ...dailyWords.map((item) => ({ ...item, source: 'daily' }))
  ];
  const seenWords = new Set();
  dailyWordPoolCache = entries
    .filter((item) => !seenWords.has(item.word) && seenWords.add(item.word))
    .map((item) => ({ ...item, key: `${item.source}:${item.word}` }));
  return dailyWordPoolCache;
}

// 設定「依課程進度挑選」（預設關閉，健檢 F-07，2026-12-02 使用者決定）：只從練習過的最後一個主題為止
// （依 topicModules 順序）和招呼語裡抽；什麼都還沒練習時只出招呼語。daily-words.js 沒有課別，這時不抽。
const dailyWordStarterTopicId = 'greetings';

function getDailyWordProgressPool(pool) {
  if (!siteSettings.dailyWordFollowProgress) return pool;
  const counts = getTopicAttemptCounts();
  const lastPracticed = topicModules.reduce((last, topic, index) => (getTopicCounts(counts, topic.id).total > 0 ? index : last), -1);
  const allowed = new Set([dailyWordStarterTopicId, ...topicModules.slice(0, lastPracticed + 1).map((topic) => topic.id)]);
  const filtered = pool.filter((item) => allowed.has(item.source));
  return filtered.length ? filtered : pool;
}

function loadDailyWordState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(dailyWordStateKey));
    if (parsed && typeof parsed === 'object' && Array.isArray(parsed.seen)) return parsed;
  } catch {}
  return dailyWordMemoryState || { date: '', key: '', seen: [] };
}

function saveDailyWordState(state) {
  dailyWordMemoryState = state;
  try {
    localStorage.setItem(dailyWordStateKey, JSON.stringify(state));
  } catch {}
}

// 數字詞與其他詞各自輪一輪；盡量不和上一張同一個來源。
function pickDailyWord(state, pool) {
  const seen = new Set(state.seen);
  const previous = pool.find((item) => item.key === state.key);
  const previousSource = previous ? previous.source : '';
  const numbers = pool.filter((item) => item.source === dailyWordNumberSource);
  const others = pool.filter((item) => item.source !== dailyWordNumberSource);
  [numbers, others].forEach((group) => {
    if (group.length && group.every((item) => seen.has(item.key))) group.forEach((item) => seen.delete(item.key));
  });
  const useNumbers = numbers.length > 0 && (!others.length
    || (previousSource !== dailyWordNumberSource && Math.random() < dailyWordNumberChance));
  const unseen = (useNumbers ? numbers : others).filter((item) => !seen.has(item.key));
  const varied = unseen.filter((item) => item.source !== previousSource);
  const candidates = varied.length ? varied : unseen;
  const word = candidates[Math.floor(Math.random() * candidates.length)];
  seen.add(word.key);
  return { word, seen: [...seen] };
}

function getDailyWord(date) {
  const pool = getDailyWordPool();
  const dateKey = getLocalDateKey(date);
  const state = loadDailyWordState();
  // 合併重複詞之後，今天抽到的詞可能換了來源（key 不同）：用詞本身找回來，當天才不會換詞。
  const findStored = () => pool.find((item) => item.key === state.key)
    || pool.find((item) => item.word === String(state.key || '').split(':').slice(1).join(':'));
  const stored = state.date === dateKey && findStored();
  if (stored) return stored;
  // 電腦時間往回調（今天比上次抽詞的日期早）：沿用上次的詞，不重抽也不改紀錄，
  // 調回來之後才不會同一天換詞（健檢 E-06，2026-12-02 使用者決定）。
  const previous = isDateKeyString(state.date) && state.date > dateKey && findStored();
  if (previous) return previous;
  const { word, seen } = pickDailyWord(state, getDailyWordProgressPool(pool));
  saveDailyWordState({ date: dateKey, key: word.key, seen });
  return word;
}

function getDailyWordExample(word) {
  if (word.example) return { ...word.example, generated: false };

  const quotedWord = `「${word.word}」`;
  const romajiWord = (word.romaji || word.reading || word.word).replace(/[。．.!?！？]+$/u, '');
  return {
    japanese: `${quotedWord}を覚えます。`,
    romaji: `${romajiWord} o oboemasu.`,
    meaning: `我記住${quotedWord}這個詞。`,
    generated: true
  };
}

let openDailyWordDialog = null;
let dailyWordAutoOpenPending = false;

// 設定開著、今天還沒關過今日詞卡就自動打開。載入網頁時呼叫，網頁開著跨過午夜時也由 checkSiteDayChange 呼叫
// （健檢 E-07，2026-12-02 使用者決定）；別的對話框開著（考卷、大考…）或練習作答中先記下，等結束後的下一次檢查再開。
// 練習作答中：下列題目區有一個看得到（結算時會隱藏，切到別的畫面也看不到）。新增練習時加進來。
const dailyWordBlockingPractices = '#practiceContent, #topicPracticeContent, #timePracticeQuestion, #timeDaysPracticeQuestion, #timeCalendarPracticeQuestion';

function isPracticeQuestionVisible() {
  return [...document.querySelectorAll(dailyWordBlockingPractices)].some((element) => element.getClientRects().length > 0);
}

function autoOpenDailyWord() {
  dailyWordAutoOpenPending = false;
  if (!openDailyWordDialog || !siteSettings.dailyWordAutoOpen) return;
  let dismissedDate = null;
  try {
    dismissedDate = localStorage.getItem(dailyWordDismissedDateKey);
  } catch {}
  if (dismissedDate === getLocalDateKey(new Date())) return;
  if (document.querySelector('dialog[open]') || isPracticeQuestionVisible()) {
    dailyWordAutoOpenPending = true;
    return;
  }
  openDailyWordDialog();
}

function setupDailyWord() {
  const dialog = document.getElementById('dailyWordDialog');
  let currentWord = null;
  let currentExample = null;

  const renderDailyWord = (date) => {
    const word = getDailyWord(date);
    const example = getDailyWordExample(word);
    currentWord = word;
    currentExample = example;
    document.getElementById('dailyWordDate').textContent = new Intl.DateTimeFormat('zh-TW', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
    renderFurigana(document.getElementById('dailyWordJapanese'), word.word, word.reading);
    const reading = document.getElementById('dailyWordReading');
    reading.textContent = word.reading || '';
    reading.classList.toggle('hidden', !word.reading);
    document.getElementById('dailyWordRomaji').textContent = word.romaji;
    document.getElementById('dailyWordMeaning').textContent = word.meaning;
    document.getElementById('dailyWordExampleTitle').textContent = example.generated ? '補充例句' : '例句';
    document.getElementById('dailyWordExampleJapanese').textContent = example.japanese;
    document.getElementById('dailyWordExampleRomaji').textContent = example.romaji;
    document.getElementById('dailyWordExampleMeaning').textContent = example.meaning;
    dialog.dataset.date = getLocalDateKey(date);
  };

  const openDailyWord = () => {
    renderDailyWord(new Date());
    if (!dialog.open) dialog.showModal();
    recordDailyWordView();
  };

  document.getElementById('dailyWordToggle').addEventListener('click', openDailyWord);
  document.getElementById('closeDailyWord').addEventListener('click', () => dialog.close());
  document.getElementById('playDailyWord').addEventListener('click', () => {
    if (currentWord) playText(currentWord.reading || currentWord.word);
  });
  document.getElementById('playDailyExample').addEventListener('click', () => {
    if (currentExample) playText(currentExample.japanese);
  });
  dialog.addEventListener('close', () => {
    try {
      localStorage.setItem(dailyWordDismissedDateKey, dialog.dataset.date);
    } catch {}
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  openDailyWordDialog = openDailyWord;
  autoOpenDailyWord();
}
