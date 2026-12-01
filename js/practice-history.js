// 練習紀錄（2026-12-01 從 app.js 搬出，健檢 R1）：作答明細、超過上限時把舊明細彙整成摘要、記憶體快取。
// 統計、成就、熟悉度、加權出題、使用時間推估都要「摘要＋明細」一起算，才會和彙整前的數字相同；
// 需要合併的地方都用這裡的函式（getTopicAttemptCounts、getPracticeSummary…），不要只讀 loadPracticeHistory()。
// 排在 js/storage-notice.js 之後、js/settings.js 之前載入；頂層不呼叫其他檔案的函式。
const practiceHistoryKey = 'kana-practice-attempts-v1';
const practiceSummaryKey = 'kana-practice-summary-v1';
// 明細超過 5,000 筆（約 1.4 MB）時一次彙整到剩 4,000 筆（使用者決定，2026-12-01）
const practiceHistoryLimit = 5000;
const practiceHistoryTrimTo = 4000;
// 儲存空間被其他系統用完、寫不進去時，多彙整一些再試一次
const practiceHistoryEmergencyTrimTo = 1000;
// 統計頁的「近 7 天」只看明細，所以一般彙整不動最近 7 天的紀錄
const practiceHistoryKeepMs = 7 * 24 * 60 * 60 * 1000;

let practiceHistoryCache = { raw: undefined, history: [] };
let practiceSummaryCache = { raw: undefined, summary: null };

function readPracticeStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

// 回傳的陣列是快取，呼叫端不要直接修改（要排序請先 filter 或複製）。
// 用原始字串比對快取：別的分頁或測試直接改了 localStorage 也會重新解析。
function loadPracticeHistory() {
  const raw = readPracticeStorage(practiceHistoryKey);
  if (raw === practiceHistoryCache.raw) return practiceHistoryCache.history;
  let history = [];
  try {
    const parsed = JSON.parse(raw || '[]');
    if (Array.isArray(parsed)) {
      history = parsed.filter(isPlainObject);
      history.forEach((attempt) => {
        if (!Array.isArray(attempt.features)) attempt.features = [];
        if (!Array.isArray(attempt.kanaTargets)) attempt.kanaTargets = [];
      });
    }
  } catch {}
  practiceHistoryCache = { raw, history };
  return history;
}

function createEmptyPracticeSummary() {
  return {
    version: 1,
    total: 0,
    correct: 0,
    kanaTotal: 0, // 常規練習（沒有 topic）的題數，成就用
    kanaCorrect: 0,
    voiced: 0,
    yoon: 0,
    streak: 0, // 彙整到最後一筆時的連續答對
    longestStreak: 0,
    firstTime: null,
    lastTime: null,
    days: {}, // 日期 → { firstOpen（分鐘）, practice, topics（秒） }，使用時間推估與練習天數
    topics: {}, // 主題 id → { 子單元 id: [題數, 答對] }
    words: {}, // getTopicWordKey → [次數, 上次答對 1／0]，加權出題
    latest: {}, // questionId → 1（上次答對）或 [0, 選了什麼]，「上次答錯」標記與干擾項
    kana: {} // `${kind}\u0000${假名類型}` → 統計頁的練習答對率（見 addAttemptToKanaStats）
  };
}

function loadPracticeSummary() {
  const raw = readPracticeStorage(practiceSummaryKey);
  if (raw === practiceSummaryCache.raw && practiceSummaryCache.summary) return practiceSummaryCache.summary;
  const summary = createEmptyPracticeSummary();
  try {
    const parsed = JSON.parse(raw || 'null');
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      Object.keys(summary).forEach((key) => {
        const value = parsed[key];
        const expected = summary[key];
        if (expected === null ? (value === null || Number.isFinite(value)) : typeof value === typeof expected && Array.isArray(value) === Array.isArray(expected)) {
          summary[key] = value;
        }
      });
    }
  } catch {}
  practiceSummaryCache = { raw, summary };
  return summary;
}

function hasPracticeRecords() {
  return loadPracticeHistory().length > 0 || loadPracticeSummary().total > 0;
}

function getQuestionId(question) {
  return JSON.stringify([
    question.topic || null,
    question.topicLesson || null,
    question.kind || null,
    question.family || null,
    (question.topic ? question.japanese ?? question.answer : question.answer ?? question.japanese) ?? null,
    question.direction || question.mode || null
  ]);
}

function getLatestQuestionAttempt(question) {
  const questionId = getQuestionId(question);
  const history = loadPracticeHistory();

  for (let index = history.length - 1; index >= 0; index -= 1) {
    if (history[index].questionId === questionId) return history[index];
  }

  const latest = loadPracticeSummary().latest[questionId];
  if (latest === undefined) return null;
  return Array.isArray(latest)
    ? { questionId, correct: false, selectedAnswer: latest[1] }
    : { questionId, correct: true };
}

// 統計頁「練習答對率」的範圍：常規練習，加上練習分頁考到的主題詞彙（聽音／看字／看音、有假名資料）。
function isKanaPracticeAttempt(attempt) {
  return !attempt.topic ||
    (['listen', 'read', 'hear'].includes(attempt.mode) && (attempt.kanaTargets || []).length > 0);
}

function getAttemptKanaFamily(attempt) {
  return attempt.kanaFamily || attempt.family;
}

function getTopicCountKey(topicId, lessonId) {
  return lessonId === undefined ? topicId : `${topicId}\u0000${lessonId || ''}`;
}

// 主題熟悉度用的題數與答對數：鍵是主題 id，或 getTopicCountKey(主題, 子單元)。
// since > 0（例如統計頁的近 7 天）時只看明細；摘要都是 7 天以前的紀錄。
function getTopicAttemptCounts({ since = 0 } = {}) {
  const counts = new Map();
  const add = (key, total, correct) => {
    const entry = counts.get(key) || { total: 0, correct: 0 };
    entry.total += total;
    entry.correct += correct;
    counts.set(key, entry);
  };
  if (since <= 0) {
    Object.entries(loadPracticeSummary().topics).forEach(([topicId, lessons]) => {
      Object.entries(lessons || {}).forEach(([lessonId, value]) => {
        if (!Array.isArray(value)) return;
        const [total = 0, correct = 0] = value;
        add(topicId, total, correct);
        add(getTopicCountKey(topicId, lessonId), total, correct);
      });
    });
  }
  loadPracticeHistory().forEach((attempt) => {
    if (!attempt.topic || attempt.timestamp < since) return;
    const correct = attempt.correct ? 1 : 0;
    add(attempt.topic, 1, correct);
    add(getTopicCountKey(attempt.topic, attempt.topicLesson), 1, correct);
  });
  return counts;
}

function getTopicCounts(counts, topicId, lessonId) {
  return counts.get(getTopicCountKey(topicId, lessonId)) || { total: 0, correct: 0 };
}

function addCount(target, key, correct) {
  const entry = target[key] || (target[key] = [0, 0]);
  entry[0] += 1;
  if (correct) entry[1] += 1;
}

function getSpecialConfusion(attempt) {
  if (attempt.correct || typeof attempt.selectedAnswer !== 'string' || !(attempt.features || []).includes('special')) return null;
  try {
    const [, , , , answer, mode] = JSON.parse(attempt.questionId);
    return { answer, selected: attempt.selectedAnswer, read: mode === 'read' };
  } catch {
    return null;
  }
}

function addAttemptToKanaStats(stats, attempt) {
  const key = `${attempt.kind}\u0000${getAttemptKanaFamily(attempt)}`;
  const cell = stats[key] || (stats[key] = { total: 0, correct: 0, features: {}, kana: {}, confusions: {} });
  cell.total += 1;
  if (attempt.correct) cell.correct += 1;
  [...new Set(attempt.features || [])].forEach((feature) => addCount(cell.features, feature, attempt.correct));
  [...new Set(attempt.kanaTargets || [])].forEach((kana) => addCount(cell.kana, kana, attempt.correct));
  const confusion = getSpecialConfusion(attempt);
  if (confusion) {
    const confusionKey = `${confusion.answer}\u0000${confusion.selected}`;
    const entry = cell.confusions[confusionKey] || (cell.confusions[confusionKey] = [confusion.answer, confusion.selected, confusion.read ? 1 : 0, 0]);
    entry[3] += 1;
  }
}

// 摘要中符合統計頁篩選的練習答對率（期間是「全部」時才用）。
function getSummaryKanaStats(selectedKind, selectedFamily) {
  const result = { total: 0, correct: 0, features: new Map(), kana: new Map(), confusions: new Map() };
  const merge = (map, key, value) => {
    if (!Array.isArray(value)) return;
    const [total = 0, correct = 0] = value;
    const entry = map.get(key) || { total: 0, correct: 0 };
    entry.total += total;
    entry.correct += correct;
    map.set(key, entry);
  };
  Object.entries(loadPracticeSummary().kana).forEach(([key, cell]) => {
    if (!cell || typeof cell !== 'object') return;
    const [kind, family] = key.split('\u0000');
    if ((selectedKind !== 'all' && kind !== selectedKind) || (selectedFamily !== 'all' && family !== selectedFamily)) return;
    result.total += cell.total || 0;
    result.correct += cell.correct || 0;
    Object.entries(cell.features || {}).forEach(([feature, value]) => merge(result.features, feature, value));
    Object.entries(cell.kana || {}).forEach(([kana, value]) => merge(result.kana, kana, value));
    Object.entries(cell.confusions || {}).forEach(([confusionKey, value]) => {
      if (!Array.isArray(value)) return;
      const [answer, selected, read, count = 0] = value;
      const entry = result.confusions.get(confusionKey) || { answer, selected, read: Boolean(read), count: 0 };
      entry.count += count;
      result.confusions.set(confusionKey, entry);
    });
  });
  return result;
}

// 使用時間推估（js/usage-time.js 的 estimatePracticeDays）的單日累加；摘要與明細共用，彙整前後結果相同。
// 相鄰兩題間隔 5 分鐘內算連續作答；新的一段先算 10 秒。
function addAttemptToPracticeDays(days, attempt, previousTimestamp) {
  const date = new Date(attempt.timestamp);
  const key = getLocalDateKey(date);
  const minutes = date.getHours() * 60 + date.getMinutes();
  const day = days[key] || (days[key] = { firstOpen: minutes, practice: 0, topics: 0 });
  day.firstOpen = Math.min(day.firstOpen, minutes);
  const tab = attempt.topic ? 'topics' : 'practice';
  const gap = Number.isFinite(previousTimestamp) && getLocalDateKey(new Date(previousTimestamp)) === key
    ? (attempt.timestamp - previousTimestamp) / 1000
    : Infinity;
  day[tab] += gap <= 300 ? gap : 10;
}

// 有作答的日期（含彙整的舊紀錄），由舊到新。
function getPracticeDateKeys() {
  const days = new Set(Object.keys(loadPracticeSummary().days));
  loadPracticeHistory().forEach((attempt) => {
    if (Number.isFinite(attempt.timestamp)) days.add(getLocalDateKey(new Date(attempt.timestamp)));
  });
  return [...days].sort();
}

// 使用時間的歷史推估：日期 → { firstOpen, tabs: { practice, topics } }（秒）。
function estimatePracticeDays() {
  const days = JSON.parse(JSON.stringify(loadPracticeSummary().days));
  let previous = loadPracticeSummary().lastTime;
  loadPracticeHistory()
    .filter((attempt) => Number.isFinite(attempt.timestamp))
    .sort((first, second) => first.timestamp - second.timestamp)
    .forEach((attempt) => {
      addAttemptToPracticeDays(days, attempt, previous);
      previous = attempt.timestamp;
    });
  return Object.fromEntries(Object.entries(days).map(([key, day]) => {
    const tabs = {};
    if (day.practice) tabs.practice = day.practice;
    if (day.topics) tabs.topics = day.topics;
    return [key, { firstOpen: day.firstOpen, tabs }];
  }));
}

function archivePracticeAttempts(summary, attempts) {
  attempts.forEach((attempt) => {
    const correct = Boolean(attempt.correct);
    summary.total += 1;
    if (correct) summary.correct += 1;
    if (!attempt.topic) {
      summary.kanaTotal += 1;
      if (correct) summary.kanaCorrect += 1;
      const features = attempt.features || [];
      if (features.some((feature) => feature === 'voiced' || feature === 'halfVoiced')) summary.voiced += 1;
      if (features.includes('yoon')) summary.yoon += 1;
    }
    summary.streak = correct ? summary.streak + 1 : 0;
    summary.longestStreak = Math.max(summary.longestStreak, summary.streak);

    if (Number.isFinite(attempt.timestamp)) {
      addAttemptToPracticeDays(summary.days, attempt, summary.lastTime);
      summary.firstTime = summary.firstTime === null ? attempt.timestamp : Math.min(summary.firstTime, attempt.timestamp);
      summary.lastTime = attempt.timestamp;
    }

    if (attempt.topic) {
      const lessons = summary.topics[attempt.topic] || (summary.topics[attempt.topic] = {});
      addCount(lessons, attempt.topicLesson || '', correct);
      if (attempt.topicLesson) {
        try {
          const word = JSON.parse(attempt.questionId)[4];
          if (typeof word === 'string') {
            const key = getTopicWordKey(attempt.topic, attempt.topicLesson, word);
            const entry = summary.words[key] || (summary.words[key] = [0, 1]);
            entry[0] += 1;
            entry[1] = correct ? 1 : 0;
          }
        } catch {}
      }
    }

    if (typeof attempt.questionId === 'string') {
      summary.latest[attempt.questionId] = correct ? 1 : [0, attempt.selectedAnswer ?? null];
    }
    if (isKanaPracticeAttempt(attempt)) addAttemptToKanaStats(summary.kana, attempt);
  });
}

// 把最舊的明細彙整進摘要，留下 keep 筆。force 為 false 時不動最近 7 天的紀錄。
function compactPracticeHistory(history, keep, force = false) {
  let cut = Math.max(0, history.length - keep);
  if (!force) {
    const recent = Date.now() - practiceHistoryKeepMs;
    while (cut > 0 && history[cut - 1].timestamp >= recent) cut -= 1;
  }
  if (!cut) return null;
  const summary = JSON.parse(JSON.stringify(loadPracticeSummary()));
  archivePracticeAttempts(summary, history.slice(0, cut));
  return { history: history.slice(cut), summary };
}

// 彙整時先寫變短的明細（空間已滿時才騰得出位置），再寫摘要；摘要寫不進去時把明細還原，
// 避免被彙整的那批紀錄兩邊都沒有。還原的是原本就存得下的內容，所以一定放得回去。
function writePracticeRecords(history, summary) {
  const historyRaw = JSON.stringify(history);
  const summaryRaw = summary ? JSON.stringify(summary) : null;
  const previousHistoryRaw = summary ? readPracticeStorage(practiceHistoryKey) : null;
  localStorage.setItem(practiceHistoryKey, historyRaw);
  if (summary) {
    try {
      localStorage.setItem(practiceSummaryKey, summaryRaw);
    } catch (error) {
      try {
        if (previousHistoryRaw === null) localStorage.removeItem(practiceHistoryKey);
        else localStorage.setItem(practiceHistoryKey, previousHistoryRaw);
      } catch {}
      throw error;
    }
  }
  practiceHistoryCache = { raw: historyRaw, history };
  if (summary) practiceSummaryCache = { raw: summaryRaw, summary };
}

// 加入一筆作答；成功回傳 true。寫不進去時多彙整一些再試一次，仍失敗才跳出儲存空間不足的提示。
function appendPracticeAttempt(attempt) {
  let history = [...loadPracticeHistory(), attempt];
  let summary = null;
  if (history.length > practiceHistoryLimit) {
    const compacted = compactPracticeHistory(history, practiceHistoryTrimTo);
    if (compacted) ({ history, summary } = compacted);
  }
  try {
    withStorageNoticeSuppressed(() => writePracticeRecords(history, summary));
    return true;
  } catch {}
  const compacted = compactPracticeHistory(history, practiceHistoryEmergencyTrimTo, true);
  try {
    if (compacted) writePracticeRecords(compacted.history, compacted.summary);
    else writePracticeRecords(history, summary);
    return true;
  } catch {
    return false;
  }
}

function clearPracticeRecords() {
  localStorage.removeItem(practiceHistoryKey);
  localStorage.removeItem(practiceSummaryKey);
}
