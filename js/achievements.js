// 成就系統：成就圖示、狀態與計數、檢查與補發、解鎖通知、成就圖鑑（分類／狀態篩選）、紅點。
// 2026-12-05 從 app.js 搬出。排在 js/chat.js 之後、app.js 之前載入；用到 app.js 的 state、getLocalDateKey、練習紀錄等，都只在執行時呼叫。

const achievementIcons = {
  book: '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5Z" /><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3" />',
  pen: '<path d="M4 20l4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z" /><path d="m14 7 3 3" />',
  target: '<circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1" />',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2" /><path d="M3.5 10h17M8 3v4m8-4v4" />',
  compass: '<circle cx="12" cy="12" r="8.5" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />',
  dice: '<rect x="4" y="4" width="16" height="16" rx="3" /><circle cx="9" cy="9" r="1" /><circle cx="15" cy="15" r="1" /><circle cx="12" cy="12" r="1" />',
  collection: '<path d="M12 6.5C10.4 5.3 8.2 4.6 5.5 4.6H3.5v13.2h2c2.7 0 4.9.7 6.5 1.9 1.6-1.2 3.8-1.9 6.5-1.9h2V4.6h-2c-2.7 0-4.9.7-6.5 1.9Z" /><path d="M12 6.5v13.2" />',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" /><path d="M8 6H5.5a2.5 2.5 0 0 0 2.6 3.5M16 6h2.5a2.5 2.5 0 0 1-2.6 3.5M12 13v4m-4 3.5h8M10 17h4" />',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5" /><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3M12 14.5v2.5" />',
  mountain: '<path d="M3 20 9.5 9l4 6.5 2.5-3.5 5 8H3Z" />',
  flame: '<path d="M12 3c.8 3.2 5 5 5 10a5 5 0 0 1-10 0c0-2.3 1.2-3.8 2.3-4.8.2 1.7 1 2.8 2.2 3.3C11 8.6 11 5.8 12 3Z" />',
  repeat: '<path d="m17 2 3 3-3 3" /><path d="M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3" /><path d="M20 13v2a4 4 0 0 1-4 4H4" />',
  question: '<circle cx="12" cy="12" r="8.5" /><path d="M9.5 9.3a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.8-.9 1.5v.6" /><path d="M12 16.8v.2" />',
  droplet: '<path d="M12 3.5s6 6.3 6 10.5a6 6 0 0 1-12 0c0-4.2 6-10.5 6-10.5Z" />',
  cycle: '<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8" /><path d="M4 4v4h4" /><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16" /><path d="M20 20v-4h-4" />',
  archive: '<rect x="3" y="4" width="18" height="4.5" rx="1" /><path d="M5 8.5V19a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8.5M10 12.5h4" />',
  megaphone: '<path d="M3 10v4h4l11 5V5l-11 5H3Z" /><path d="m7 14 1.5 5h3L10 15M21 9v6" />',
  moon: '<path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />',
  sun: '<circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />',
  bolt: '<path d="M13 2.5 4.5 13.5h6.5l-1 8 8.5-11h-6.5l1-8Z" />',
  headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3" /><rect x="3" y="14" width="4.5" height="6.5" rx="1.5" /><rect x="16.5" y="14" width="4.5" height="6.5" rx="1.5" />',
  bulb: '<path d="M9 18h6m-5 3h4m-6.2-6.2a7 7 0 1 1 8.4 0c-.9.7-1.2 1.3-1.2 2.2h-6c0-.9-.3-1.5-1.2-2.2Z" />',
  crown: '<path d="m3 8 4.5 4L12 5l4.5 7L21 8l-2 11H5L3 8Z" />',
  secretTrophy: '<path d="M8 6h8v4a4 4 0 0 1-8 0V6Z" /><path d="M8 7.5H5.8a2.3 2.3 0 0 0 2.4 3.2M16 7.5h2.2a2.3 2.3 0 0 1-2.4 3.2M12 14v3.5m-4 3.5h8M10 17.5h4" /><path d="M20 1.5v4M18 3.5h4M4 2v2.6M2.7 3.3h2.6" />',
  star: '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.9L12 3.5Z" />',
  rain: '<path d="M7 15a4 4 0 1 1 .9-7.9A5 5 0 0 1 17.5 9 3 3 0 0 1 17 15H7Z" /><path d="m8.5 18-1 2.5m4.5-2.5-1 2.5m4.5-2.5-1 2.5" />',
  cross: '<circle cx="12" cy="12" r="8.5" /><path d="m9 9 6 6m0-6-6 6" />',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20Z" />',
  ear: '<path d="M7.5 9.5a4.5 4.5 0 1 1 9 0c0 3.2-3.2 3.7-3.2 6.5a2.6 2.6 0 0 1-5.1.6" /><path d="M10.2 9.8a1.8 1.8 0 1 1 3.4.9" />',
  badge: '<circle cx="12" cy="9" r="5.5" /><path d="m8.5 13.5-1.5 7 5-2.5 5 2.5-1.5-7" />',
  home: '<path d="M4 11 12 4l8 7" /><path d="M6 9.5V20h12V9.5M10 20v-5h4v5" />',
  wave: '<path d="M3 8c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 13c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 18c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />',
  chart: '<path d="M4 20V4M4 20h16" /><path d="M8 16v-4m4 4V8m4 8v-6" />',
  eye: '<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="2.8" />',
  hourglass: '<path d="M7 3h10M7 21h10M8 3v3.5a4 4 0 0 0 1.6 3.2L12 12l2.4-2.3A4 4 0 0 0 16 6.5V3M8 21v-3.5a4 4 0 0 1 1.6-3.2L12 12l2.4 2.3a4 4 0 0 1 1.6 3.2V21" />',
  alert: '<path d="M12 3.5 2.5 20h19L12 3.5Z" /><path d="M12 10v4.5M12 17.2v.3" />',
  burger: '<path d="M4 10a8 5 0 0 1 16 0H4Z" /><path d="M3.5 13.5h17M5 17h14a1 1 0 0 1-1 2.5H6A1 1 0 0 1 5 17Z" />',
  coffee: '<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z" /><path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5c-.6.8-.6 1.7 0 2.5m4-2.5c-.6.8-.6 1.7 0 2.5" />',
  search: '<circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" />',
  shuffle: '<path d="M3 7h4l10 10h4M3 17h4l3-3m4-4 3-3h4" /><path d="m18 4 3 3-3 3M18 14l3 3-3 3" />',
  bowl: '<path d="M3.5 11h17a8.5 8.5 0 0 1-17 0Z" /><path d="M9 4.5c-.6.9-.6 2 0 3m3-3c-.6.9-.6 2 0 3m3-3c-.6.9-.6 2 0 3" />',
  message: '<path d="M4.5 5h15a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 3.5V17h-1A1.5 1.5 0 0 1 3 15.5v-9A1.5 1.5 0 0 1 4.5 5Z" /><path d="M7.5 9.5h9m-9 3h6" />',
  palette: '<path d="M12 3.5a8.5 8.5 0 0 0 0 17c1.2 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.2a1.6 1.6 0 0 1 1.2-2.7h1.9a4.1 4.1 0 0 0 4.1-4.1c0-4-3.8-7.3-8.5-7.3Z" /><circle cx="7.5" cy="11.5" r="1" /><circle cx="10" cy="7.5" r="1" /><circle cx="14.5" cy="7.5" r="1" />',
  cake: '<path d="M4 21h16M5 21v-7.5a1.5 1.5 0 0 1 1.5-1.5h11a1.5 1.5 0 0 1 1.5 1.5V21" /><path d="M5 16c1.2 1 2.3 1 3.5 0s2.3-1 3.5 0 2.3 1 3.5 0 2.3-1 3.5 0M12 12V8.5M12 6.2c-.8-.6-.8-1.6 0-2.7.8 1.1.8 2.1 0 2.7Z" />',
  clock: '<circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" />',
  cloud: '<path d="M7 18a4.5 4.5 0 1 1 1-8.9A5.5 5.5 0 0 1 18.5 11 3.5 3.5 0 0 1 17.5 18H7Z" />',
  exam: '<path d="M6 3h9l4 4v14H6V3Z" /><path d="M15 3v4h4" /><path d="m9.5 14 2 2 4-4" />',
  sword: '<path d="M14.5 3.5H20v5.5L9.5 19.5l-5-5L14.5 3.5Z" /><path d="m4 15.5 4.5 4.5M3 21l2.5-2.5" />',
  plane: '<path d="M21 4 3 11l7 2.5L12.5 21 21 4Z" /><path d="m10 13.5 4.5-4.5" />',
  fish: '<path d="M2.5 12c2.8-4 8.5-5.8 13-2.3L20.5 6v12l-5-3.7C11 17.8 5.3 16 2.5 12Z" /><path d="M7.5 11.2v.1" />'
};

const achievementStateKey = 'kana-achievements-v1';
const achievementCountersKey = 'kana-achievement-counters-v1';
const achievementToastQueue = [];
let achievementToastActive = false;
let lastAudioText = '';
let sameAudioCount = 0;
const themeToggleTimes = [];
const sentenceRefreshTimes = [];


function loadAchievementState() {
  const state = loadJsonObject(achievementStateKey) || {};
  return {
    // 解鎖時間要是數字，否則顯示日期時會丟出 Invalid time value（健檢 D-02）
    unlocked: filterObjectEntries(state.unlocked, (time) => Number.isFinite(time)),
    unseen: Array.isArray(state.unseen) ? state.unseen.filter((id) => typeof id === 'string') : []
  };
}

// 成就計數器中的數字欄位：讀取時把壞值當 0（健檢 D-06）。新增數字計數器時加進來。
const achievementCounterNumberKeys = ['announcementsInserted', 'audioPlays', 'drawsWithoutEgg', 'fortuneDraws', 'kanaSessions', 'maxDrawsWithoutEgg', 'maxFortuneDrawsInDayRecord', 'perfectSessions', 'sentenceRefreshes', 'sentenceReveals', 'statsViews', 'topicSessions', 'dailyWordDays'];

function loadAchievementCounters() {
  const counters = loadJsonObject(achievementCountersKey) || {};
  counters.flags = isPlainObject(counters.flags) ? counters.flags : {};
  counters.fortuneDrawsByDate = filterObjectEntries(counters.fortuneDrawsByDate, (count) => Number.isFinite(count));
  if (counters.categoryDraws !== undefined && !isPlainObject(counters.categoryDraws)) counters.categoryDraws = {};
  if (counters.visitDates !== undefined) counters.visitDates = Array.isArray(counters.visitDates) ? counters.visitDates.filter(isDateKeyString) : [];
  ['palettesUsed', 'timeToolsPracticed'].forEach((key) => {
    if (counters[key] !== undefined) counters[key] = Array.isArray(counters[key]) ? counters[key].filter((item) => typeof item === 'string') : [];
  });
  if (isPlainObject(counters.categoryDraws)) counters.categoryDraws = filterObjectEntries(counters.categoryDraws, (count) => Number.isFinite(count));
  achievementCounterNumberKeys.forEach((key) => {
    if (counters[key] !== undefined) counters[key] = toSafeCount(counters[key]);
  });
  return counters;
}

function updateAchievementCounters(update) {
  const counters = loadAchievementCounters();
  update(counters);
  saveJsonObject(achievementCountersKey, counters);
}

function setAchievementFlag(flag) {
  updateAchievementCounters((counters) => {
    counters.flags[flag] = true;
  });
}

function initializeAchievementCounters() {
  const existing = loadAchievementCounters();
  if (existing.initialized) return;
  const history = loadPracticeHistory();
  const summary = loadPracticeSummary();
  const kanaAttempts = history.filter((attempt) => !attempt.topic).length + summary.kanaTotal;
  const topicAttempts = history.length + summary.total - kanaAttempts;
  const collection = loadFortuneCollection();
  const collectionHas = (prefix) => [...collection].some((key) => key.startsWith(`${prefix}::`));
  let savedAnnouncements = 0;
  try {
    savedAnnouncements = (JSON.parse(localStorage.getItem(savedAnnouncementMessagesKey) || '[]') || []).length;
  } catch {}

  updateAchievementCounters((counters) => {
    counters.initialized = true;
    counters.kanaSessions = counters.kanaSessions || (kanaAttempts ? Math.max(1, Math.floor(kanaAttempts / 10)) : 0);
    counters.topicSessions = counters.topicSessions || (topicAttempts ? Math.max(1, Math.floor(topicAttempts / 10)) : 0);
    counters.fortuneDraws = counters.fortuneDraws || (collection.size ? 1 : 0);
    counters.announcementsInserted = counters.announcementsInserted || savedAnnouncements;
    if (collectionHas('mystery')) counters.flags.mysteryDrawn = true;
    if (collectionHas('toilet')) counters.flags.toiletDrawn = true;
    if (collectionHas('invincible')) counters.flags.invincibleDrawn = true;
  });
}

function computeAchievementValues() {
  // 練習紀錄的數值都是「彙整的舊紀錄（summary）＋明細」
  const history = loadPracticeHistory();
  const summary = loadPracticeSummary();
  const counters = loadAchievementCounters();
  const kanaAttempts = history.filter((attempt) => !attempt.topic);
  const hasFeature = (attempt, features) => (attempt.features || []).some((feature) => features.includes(feature));
  const totalCorrect = history.filter((attempt) => attempt.correct).length + summary.correct;

  let streak = summary.streak;
  let longestStreak = summary.longestStreak;
  history.forEach((attempt) => {
    streak = attempt.correct ? streak + 1 : 0;
    longestStreak = Math.max(longestStreak, streak);
  });

  const days = getPracticeDateKeys();
  const longestDayStreak = getLongestDateStreak(days);
  const visitDates = [...new Set([...(counters.visitDates || []), ...days])].sort();

  const topicCounts = getTopicAttemptCounts();
  const topicsStarted = topicModules.filter((topic) => getTopicCounts(topicCounts, topic.id).total).length;
  const masteredTopics = topicModules.filter((topic) => {
    const { total, correct } = getTopicCounts(topicCounts, topic.id);
    return total >= 20 && correct / total >= 0.8;
  }).length;

  // 時間頁三個分頁（時鐘、星期與日子、月曆）練過哪些：計數之外也看練習明細的 mode，開始記錄前練過的也算。
  const timeTools = new Set(counters.timeToolsPracticed || []);
  history.forEach((attempt) => {
    const prefix = String(attempt.mode || '').split('-')[0];
    if (timeAchievementTools.includes(prefix)) timeTools.add(prefix);
  });
  const birthday = typeof getSavedCalendarBirthday === 'function' ? getSavedCalendarBirthday() : null;
  const palettesUsed = new Set(counters.palettesUsed || []);

  const collection = loadFortuneCollection();
  const sections = window.fortuneData ? getFortuneCollectionSections(window.fortuneData) : [];
  const sectionEntries = sections.map((section) => section.entries.map((entry) => collection.has(getFortuneEntryKey(section.id, entry.text))));
  const collectionTotal = sectionEntries.reduce((total, entries) => total + entries.length, 0);
  const collectionUnlocked = sectionEntries.reduce((total, entries) => total + entries.filter(Boolean).length, 0);
  const brianEntries = sections.flatMap((section) => section.entries
    .filter((entry) => /brian/i.test(entry.text))
    .map((entry) => collection.has(getFortuneEntryKey(section.id, entry.text))));

  return {
    kanaSessions: counters.kanaSessions || 0,
    kanaAnswered: kanaAttempts.length + summary.kanaTotal,
    kanaCorrect: kanaAttempts.filter((attempt) => attempt.correct).length + summary.kanaCorrect,
    voicedAnswered: kanaAttempts.filter((attempt) => hasFeature(attempt, ['voiced', 'halfVoiced'])).length + summary.voiced,
    yoonAnswered: kanaAttempts.filter((attempt) => hasFeature(attempt, ['yoon'])).length + summary.yoon,
    totalAnswered: history.length + summary.total,
    totalCorrect,
    totalWrong: history.length + summary.total - totalCorrect,
    longestStreak,
    perfectSessions: counters.perfectSessions || 0,
    activeDays: days.length,
    longestDayStreak,
    topicSessions: counters.topicSessions || 0,
    topicsStarted,
    allTopicsStarted: topicsStarted === topicModules.length ? 1 : 0,
    masteredTopics,
    allTopicsMastered: topicModules.length && masteredTopics === topicModules.length ? 1 : 0,
    timeToolsPracticed: timeAchievementTools.filter((tool) => timeTools.has(tool)).length,
    birthdaySet: birthday ? 1 : 0,
    birthdayToday: isBirthdayAchievementDay(birthday, counters.birthdayRecord) ? 1 : 0,
    allPalettesUsed: typeof PALETTES !== 'undefined' && PALETTES.length && PALETTES.every((palette) => palettesUsed.has(palette.id)) ? 1 : 0,
    dailyWordDays: counters.dailyWordDays || 0,
    fortuneDraws: counters.fortuneDraws || 0,
    maxFortuneDrawsInDay: Math.max(counters.maxFortuneDrawsInDayRecord || 0, ...Object.values(counters.fortuneDrawsByDate)),
    collectionUnlocked,
    collectionPercent: collectionTotal ? Math.floor((collectionUnlocked / collectionTotal) * 100) : 0,
    completedCollectionSections: sectionEntries.filter((entries) => entries.length && entries.every(Boolean)).length,
    maxDrawsWithoutEgg: counters.maxDrawsWithoutEgg || 0,
    louisaDraws: counters.categoryDraws?.louisa || 0,
    brianEntriesComplete: brianEntries.length && brianEntries.every(Boolean) ? 1 : 0,
    announcementsInserted: counters.announcementsInserted || 0,
    audioPlays: counters.audioPlays || 0,
    visitDays: visitDates.length,
    longestVisitStreak: getLongestDateStreak(visitDates),
    statsViews: counters.statsViews || 0,
    sentenceReveals: counters.sentenceReveals || 0,
    sentenceRefreshes: counters.sentenceRefreshes || 0,
    // 只算目前還有定義的成就；已刪除的成就 id 留在存檔裡也不算（健檢 D-07）。
    achievementsUnlocked: countDefinedUnlockedAchievements(loadAchievementState().unlocked),
    ...getUsageAchievementValues(),
    ...getExamAchievementValues(),
    ...getMajorExamAchievementValues(),
    ...getFishingAchievementValues(),
    ...getChatAchievementValues(),
    flags: counters.flags
  };
}

function countDefinedUnlockedAchievements(unlocked) {
  return (window.achievementData?.achievements || []).filter((achievement) => unlocked[achievement.id]).length;
}

function getLongestDateStreak(sortedDateKeys) {
  let streak = 0;
  let longest = 0;
  let previous = null;
  sortedDateKeys.forEach((day) => {
    const time = new Date(`${day}T00:00:00`).getTime();
    streak = previous !== null && Math.round((time - previous) / 86400000) === 1 ? streak + 1 : 1;
    longest = Math.max(longest, streak);
    previous = time;
  });
  return longest;
}

function bumpAchievementCounter(name) {
  updateAchievementCounters((counters) => {
    counters[name] = toSafeCount(counters[name]) + 1;
  });
  checkAchievements();
}

function recordSiteVisit() {
  const today = getLocalDateKey(new Date());
  updateAchievementCounters((counters) => {
    const visits = new Set(counters.visitDates || []);
    getPracticeDateKeys().forEach((day) => visits.add(day));
    visits.add(today);
    counters.visitDates = [...visits].sort();
  });
  syncBirthdayRecord();
}

// 網頁開著跨過午夜、或從背景回來時已經是新的一天，也要把新的一天記進 visitDates（健檢 E-02）。
// 只在網頁顯示中時記，放在背景跨日不算開網站。跨日時一併更新「其他」分頁的每日紅點、自動打開今日詞卡（健檢 E-07）。
let siteVisitDateKey = '';

function checkSiteDayChange() {
  if (document.visibilityState === 'hidden') return;
  // 跨日時有別的對話框開著或正在練習作答，今日詞卡先等；之後每次檢查看看能不能開了。
  if (dailyWordAutoOpenPending) autoOpenDailyWord();
  const today = getLocalDateKey(new Date());
  if (today === siteVisitDateKey) return;
  const isNewDay = siteVisitDateKey !== '';
  siteVisitDateKey = today;
  recordSiteVisit();
  if (!isNewDay) return;
  checkAchievements();
  // 跨日當下正在看「其他」分頁，就算今天看過了，不亮紅點。
  if (state.currentTab === 'other') {
    try {
      localStorage.setItem(otherTabVisitedDateKey, today);
    } catch {}
  }
  updateOtherTabReminder();
  autoOpenDailyWord();
}

function recordSentenceRefresh() {
  const now = Date.now();
  sentenceRefreshTimes.push(now);
  while (sentenceRefreshTimes.length > 20) sentenceRefreshTimes.shift();
  updateAchievementCounters((counters) => {
    counters.sentenceRefreshes = (counters.sentenceRefreshes || 0) + 1;
    if (sentenceRefreshTimes.length === 20 && now - sentenceRefreshTimes[0] <= 30000) counters.flags.indecisive = true;
  });
  checkAchievements();
}

function isAchievementMet(achievement, values) {
  const condition = achievement.condition || {};
  if (condition.flag) return Boolean(values.flags[condition.flag]);
  if (condition.value) return (values[condition.value] || 0) >= condition.target;
  return false;
}

function getAchievementIcon(achievement) {
  const category = window.achievementData.categories.find((item) => item.id === achievement.category);
  return achievement.icon || category?.icon || 'trophy';
}

function createAchievementIconElement(iconName) {
  const icon = document.createElement('span');
  icon.className = 'achievement-icon';
  icon.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${achievementIcons[iconName] || achievementIcons.trophy}</svg>`;
  return icon;
}

function checkAchievements({ backfill = false } = {}) {
  const data = window.achievementData;
  if (!data || !Array.isArray(data.achievements)) return [];
  const newlyUnlocked = [];
  for (let pass = 0; pass < 3; pass += 1) {
    const achievementState = loadAchievementState();
    const values = computeAchievementValues();
    const found = data.achievements.filter((achievement) => !achievementState.unlocked[achievement.id] && isAchievementMet(achievement, values));
    if (!found.length) break;
    const now = Date.now();
    found.forEach((achievement) => {
      achievementState.unlocked[achievement.id] = now;
      achievementState.unseen.push(achievement.id);
    });
    saveJsonObject(achievementStateKey, achievementState);
    newlyUnlocked.push(...found);
  }
  if (!newlyUnlocked.length) return newlyUnlocked;

  if ((backfill && newlyUnlocked.length > 1) || newlyUnlocked.length > 3) {
    enqueueAchievementToast({ icon: 'trophy', eyebrow: backfill ? '成就補發' : '達成成就', title: `已解鎖 ${newlyUnlocked.length} 個成就`, description: '到「其他 → 成就」查看。' });
  } else {
    newlyUnlocked.forEach((achievement) => {
      enqueueAchievementToast({
        icon: getAchievementIcon(achievement),
        eyebrow: achievement.hidden ? '解鎖隱藏成就' : '達成成就',
        title: achievement.name,
        achievementId: achievement.id,
        description: achievement.description,
        secret: Boolean(achievement.hidden)
      });
    });
  }
  // 大喇叭：補發不廣播；一次很多個時和通知卡片一樣合併成一則（使用者決定）。
  if (!backfill) {
    if (newlyUnlocked.length > 3) {
      broadcastAnnouncement(`🏆 一口氣解鎖了 ${newlyUnlocked.length} 個成就！`, newlyUnlocked.some((item) => item.hidden) ? 'secret' : 'achievement');
    } else {
      newlyUnlocked.forEach((achievement) => {
        if (achievement.hidden) broadcastAnnouncement(`✨ 發現隱藏成就「${achievement.name}」！`, 'secret');
        else broadcastAnnouncement(`🏆 恭喜達成成就「${achievement.name}」！`, 'achievement');
      });
    }
  }
  updateAchievementReminders();
  if (state.currentTab === 'other' && state.otherSubtab === 'achievements') renderAchievementGallery();
  return newlyUnlocked;
}

function enqueueAchievementToast(toast) {
  achievementToastQueue.push(toast);
  if (!achievementToastActive) showNextAchievementToast();
}

function showNextAchievementToast() {
  const container = document.getElementById('achievementToasts');
  if (achievementToastQueue.length > 2) {
    const merged = achievementToastQueue.splice(0).reduce((total, item) => total + (item.count || 1), 0);
    achievementToastQueue.push({ icon: 'trophy', eyebrow: '達成成就', title: `另外解鎖了 ${merged} 個成就`, description: '到「其他 → 成就」查看。', count: merged });
  }
  const toast = achievementToastQueue.shift();
  if (!container) return;
  if (!toast) {
    achievementToastActive = false;
    try {
      container.hidePopover();
    } catch {}
    return;
  }

  achievementToastActive = true;
  try {
    if (container.matches(':popover-open')) container.hidePopover();
    container.showPopover();
  } catch {}

  const element = document.createElement('button');
  element.type = 'button';
  element.className = `achievement-toast${toast.secret ? ' is-secret' : ''}`;
  element.setAttribute('aria-label', `${toast.eyebrow}：${toast.title}。點一下查看成就`);
  const text = document.createElement('span');
  text.className = 'achievement-toast-text';
  const eyebrow = document.createElement('span');
  eyebrow.className = 'achievement-toast-eyebrow';
  eyebrow.textContent = toast.eyebrow;
  const title = document.createElement('strong');
  title.textContent = toast.title;
  const description = document.createElement('span');
  description.className = 'achievement-toast-description';
  description.textContent = toast.description;
  text.append(eyebrow, title, description);
  element.append(createAchievementIconElement(toast.icon), text);
  element.addEventListener('click', () => openAchievementFromToast(toast));
  container.appendChild(element);
  requestAnimationFrame(() => requestAnimationFrame(() => element.classList.add('is-visible')));

  window.setTimeout(() => {
    element.classList.remove('is-visible');
    window.setTimeout(() => {
      element.remove();
      showNextAchievementToast();
    }, 450);
  }, 3600);
}

// timeTool：時間頁的練習（'clock'、'days'、'calendar'），記下練過哪個分頁與全對。
function recordPracticeSessionComplete(kind, answers, startedAt, { timeTool } = {}) {
  const correct = answers.filter((answer) => answer.correct).length;
  const now = new Date();
  const hour = now.getHours();
  const today = getLocalDateKey(now);
  // 「一日三餐」的時段：早上 5～12、下午 12～18、晚上 18～24；凌晨 0～5 點不算任何時段（健檢 C-13，2026-12-02 使用者決定）。
  const period = hour >= 5 && hour < 12 ? 'morning' : hour >= 12 && hour < 18 ? 'afternoon' : hour >= 18 ? 'night' : null;
  updateAchievementCounters((counters) => {
    const sessionKey = kind === 'kana' ? 'kanaSessions' : 'topicSessions';
    counters[sessionKey] = (counters[sessionKey] || 0) + 1;
    if (answers.length >= 5 && correct === answers.length) counters.perfectSessions = (counters.perfectSessions || 0) + 1;
    if (answers.length >= 5 && correct === 0) counters.flags.allWrong = true;
    if (hour >= 23 || hour < 4) counters.flags.nightOwl = true;
    if (hour >= 5 && hour < 7) counters.flags.earlyBird = true;
    if (hour === 3) counters.flags.krabbyPatty = true;
    if (startedAt && now.getTime() - startedAt > 30 * 60 * 1000) counters.flags.longSession = true;
    const periods = new Set(counters.sessionPeriods?.date === today ? counters.sessionPeriods.periods : []);
    if (period) periods.add(period);
    counters.sessionPeriods = { date: today, periods: [...periods] };
    if (periods.size === 3) counters.flags.threeMeals = true;
    if (timeAchievementTools.includes(timeTool)) {
      counters.timeToolsPracticed = [...new Set([...(counters.timeToolsPracticed || []), timeTool])];
      if (answers.length >= 5 && correct === answers.length) {
        if (timeTool === 'clock') counters.flags.clockPerfect = true;
        if (timeTool === 'days') counters.flags.daysPerfect = true;
        if (timeTool === 'calendar') counters.flags.calendarPerfect = true;
      }
    }
  });
  checkAchievements();
}

function trackAnswerSpeed(session, correct) {
  const elapsed = performance.now() - (session.questionShownAt || 0);
  session.fastWrongStreak = !correct && elapsed < 1000 ? (session.fastWrongStreak || 0) + 1 : 0;
  if (session.fastWrongStreak >= 5) setAchievementFlag('rapidWrong');
}

function recordFortuneDrawForAchievements({ categoryIds, hasBonus, starsList }) {
  const combo = [...categoryIds].sort().join('|');
  const today = getLocalDateKey(new Date());
  updateAchievementCounters((counters) => {
    counters.fortuneDraws = (counters.fortuneDraws || 0) + 1;
    counters.fortuneDrawsByDate = { [today]: (counters.fortuneDrawsByDate[today] || 0) + 1 };
    if (counters.lastFortuneCombo === combo) counters.flags.sameFortuneCombo = true;
    counters.lastFortuneCombo = combo;
    const hasEgg = hasBonus || categoryIds.includes('mystery') || categoryIds.includes('toilet');
    counters.drawsWithoutEgg = hasEgg ? 0 : (counters.drawsWithoutEgg || 0) + 1;
    counters.maxDrawsWithoutEgg = Math.max(counters.maxDrawsWithoutEgg || 0, counters.drawsWithoutEgg);
    counters.categoryDraws = counters.categoryDraws || {};
    categoryIds.forEach((id) => {
      counters.categoryDraws[id] = (counters.categoryDraws[id] || 0) + 1;
    });
    if (categoryIds.includes('mystery')) counters.flags.mysteryDrawn = true;
    if (categoryIds.includes('toilet')) counters.flags.toiletDrawn = true;
    if (hasBonus) counters.flags.invincibleDrawn = true;
    if (starsList.every((stars) => stars === 5)) counters.flags.chosenOne = true;
    if (starsList.every((stars) => stars === 1)) counters.flags.hellStart = true;
    counters.maxFortuneDrawsInDayRecord = Math.max(counters.maxFortuneDrawsInDayRecord || 0, counters.fortuneDrawsByDate[today]);
  });
  if (hasBonus) markUsageCrown();
  checkAchievements();
}

function recordAnnouncementInserted(message) {
  updateAchievementCounters((counters) => {
    counters.announcementsInserted = (counters.announcementsInserted || 0) + 1;
    if (/brian/i.test(message)) counters.flags.brianFan = true;
  });
  checkAchievements();
}

function recordThemeToggle() {
  const now = Date.now();
  themeToggleTimes.push(now);
  while (themeToggleTimes.length > 10) themeToggleTimes.shift();
  if (themeToggleTimes.length === 10 && now - themeToggleTimes[0] <= 10000) {
    setAchievementFlag('lightSwitch');
    checkAchievements();
  }
}

function recordAudioPlay(text) {
  sameAudioCount = text === lastAudioText ? sameAudioCount + 1 : 1;
  lastAudioText = text;
  updateAchievementCounters((counters) => {
    counters.audioPlays = (counters.audioPlays || 0) + 1;
    if (sameAudioCount >= 10) counters.flags.echo = true;
  });
  checkAchievements();
}

const timeAchievementTools = ['clock', 'days', 'calendar'];

// 生日相關：記下「這個生日是哪天設定的」，當天才設定的生日不算「生日當天來訪」（免得把生日改成今天就解鎖）。
// 設定生日（月曆）與每天第一次開網站時同步；已經設定過的生日第一次同步時當作今天設定。
function syncBirthdayRecord() {
  const birthday = typeof getSavedCalendarBirthday === 'function' ? getSavedCalendarBirthday() : null;
  updateAchievementCounters((counters) => {
    const record = isPlainObject(counters.birthdayRecord) ? counters.birthdayRecord : null;
    if (!birthday) {
      delete counters.birthdayRecord;
    } else if (!record || record.month !== birthday.month || record.day !== birthday.day || !isDateKeyString(record.setOn)) {
      counters.birthdayRecord = { month: birthday.month, day: birthday.day, setOn: getLocalDateKey(new Date()) };
    }
  });
}

function isBirthdayAchievementDay(birthday, record) {
  if (!birthday || !isPlainObject(record) || record.month !== birthday.month || record.day !== birthday.day) return false;
  const now = new Date();
  return now.getMonth() + 1 === birthday.month && now.getDate() === birthday.day && isDateKeyString(record.setOn) && record.setOn < getLocalDateKey(now);
}

function recordPaletteUsed(id, { check = true } = {}) {
  updateAchievementCounters((counters) => {
    counters.palettesUsed = [...new Set([...(counters.palettesUsed || []), id])];
  });
  if (check) checkAchievements();
}

// 今日詞卡：一天只算一次（自動跳出或按按鈕打開都算）。
function recordDailyWordView() {
  const today = getLocalDateKey(new Date());
  let counted = false;
  updateAchievementCounters((counters) => {
    if (counters.dailyWordLastDate === today) return;
    counters.dailyWordLastDate = today;
    counters.dailyWordDays = (counters.dailyWordDays || 0) + 1;
    counted = true;
  });
  if (counted) checkAchievements();
}

// 圖鑑篩選（2026-12-05，使用者決定）：成就越來越多，改成分類膠囊＋解鎖狀態篩選，選擇存在 achievementViewKey。
const achievementViewKey = 'kana-achievement-view-v1';
const achievementStatusFilters = ['all', 'unlocked', 'locked', 'near'];
// 「快完成了」：有進度條的成就（數值型、目標大於 1），進度達 70% 以上且還沒解鎖。
const achievementNearRatio = 0.7;
let achievementHighlightId = '';

function loadAchievementView() {
  const saved = loadJsonObject(achievementViewKey) || {};
  const categories = window.achievementData?.categories || [];
  return {
    category: categories.some((category) => category.id === saved.category) ? saved.category : 'all',
    status: achievementStatusFilters.includes(saved.status) ? saved.status : 'all'
  };
}

function saveAchievementView(view) {
  saveJsonObject(achievementViewKey, { category: view.category, status: view.status });
}

function getAchievementProgress(achievement, values) {
  const condition = achievement.condition || {};
  if (!condition.value || !(condition.target > 1)) return null;
  const current = Math.min(values[condition.value] || 0, condition.target);
  return { current, target: condition.target, ratio: current / condition.target };
}

function renderAchievementFilters(data, achievementState, unseen, view) {
  const categoryBar = document.getElementById('achievementCategoryFilter');
  if (categoryBar) {
    const chips = [
      { id: 'all', name: '全部', items: data.achievements },
      ...data.categories.map((category) => ({ id: category.id, name: category.name, items: data.achievements.filter((achievement) => achievement.category === category.id) }))
        .filter((chip) => chip.items.length)
    ];
    categoryBar.replaceChildren(...chips.map((chip) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'achievement-filter-chip';
      button.dataset.category = chip.id;
      button.setAttribute('aria-pressed', String(view.category === chip.id));
      const name = document.createElement('span');
      name.textContent = chip.name;
      const count = document.createElement('span');
      count.className = 'achievement-filter-count';
      count.textContent = `${chip.items.filter((achievement) => achievementState.unlocked[achievement.id]).length}/${chip.items.length}`;
      button.append(name, count);
      if (chip.id !== 'all' && chip.items.some((achievement) => unseen.has(achievement.id))) {
        const dot = document.createElement('span');
        dot.className = 'tab-reminder-dot';
        dot.setAttribute('role', 'img');
        dot.setAttribute('aria-label', '有新解鎖的成就');
        button.appendChild(dot);
      }
      return button;
    }));
  }
  document.querySelectorAll('#achievementStatusFilter [data-status]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.status === view.status));
  });
}

function createAchievementCard(achievement, { achievementState, values, unseen, dateFormatter, showCategory }) {
  const unlockedAt = achievementState.unlocked[achievement.id];
  const concealed = achievement.hidden && !unlockedAt;
  const card = document.createElement('article');
  card.className = `achievement-card ${unlockedAt ? 'is-unlocked' : 'is-locked'}${achievement.hidden ? ' is-secret' : ''}`;
  card.dataset.achievementId = achievement.id;
  card.appendChild(createAchievementIconElement(concealed ? 'lock' : getAchievementIcon(achievement)));
  const body = document.createElement('div');
  body.className = 'achievement-card-body';
  if (showCategory) {
    const category = window.achievementData.categories.find((item) => item.id === achievement.category);
    if (category) {
      const tag = document.createElement('p');
      tag.className = 'achievement-card-category';
      tag.textContent = category.name;
      body.appendChild(tag);
    }
  }
  const name = document.createElement('h5');
  name.textContent = concealed ? '？？？' : achievement.name;
  const description = document.createElement('p');
  description.textContent = concealed ? (achievement.hint || '隱藏成就，達成條件未知。') : achievement.description;
  if (concealed) description.className = 'achievement-hint';
  body.append(name, description);

  const progressInfo = getAchievementProgress(achievement, values);
  if (unlockedAt) {
    const date = document.createElement('p');
    date.className = 'achievement-date';
    date.textContent = `${dateFormatter.format(new Date(unlockedAt))} 解鎖`;
    body.appendChild(date);
  } else if (!concealed && progressInfo) {
    const progress = document.createElement('div');
    progress.className = 'achievement-progress';
    const track = document.createElement('div');
    track.className = 'stat-track';
    track.setAttribute('role', 'progressbar');
    track.setAttribute('aria-label', `${achievement.name}進度`);
    track.setAttribute('aria-valuemin', '0');
    track.setAttribute('aria-valuemax', String(progressInfo.target));
    track.setAttribute('aria-valuenow', String(progressInfo.current));
    const fill = document.createElement('span');
    fill.className = 'stat-fill';
    fill.style.width = `${progressInfo.ratio * 100}%`;
    track.appendChild(fill);
    const label = document.createElement('span');
    label.textContent = `${progressInfo.current.toLocaleString('en-US')} / ${progressInfo.target.toLocaleString('en-US')}`;
    progress.append(track, label);
    body.appendChild(progress);
  }
  card.appendChild(body);

  if (unseen.has(achievement.id)) {
    const dot = document.createElement('span');
    dot.className = 'tab-reminder-dot achievement-new-dot';
    dot.setAttribute('role', 'img');
    dot.setAttribute('aria-label', '新解鎖');
    card.appendChild(dot);
  }
  return card;
}

function createAchievementSection({ title, icon, count }, cards) {
  const section = document.createElement('section');
  section.className = 'achievement-section';
  const heading = document.createElement('div');
  heading.className = 'achievement-section-heading';
  const titleElement = document.createElement('h4');
  titleElement.append(createAchievementIconElement(icon), title);
  const countElement = document.createElement('span');
  countElement.textContent = count;
  heading.append(titleElement, countElement);
  const grid = document.createElement('div');
  grid.className = 'achievement-grid';
  grid.append(...cards);
  section.append(heading, grid);
  return section;
}

function renderAchievementGallery() {
  const container = document.getElementById('achievementList');
  const data = window.achievementData;
  if (!container || !data) return;
  const achievementState = loadAchievementState();
  const values = computeAchievementValues();
  const unseen = new Set(achievementState.unseen);
  const view = loadAchievementView();
  const unlockedCount = data.achievements.filter((achievement) => achievementState.unlocked[achievement.id]).length;
  const percent = data.achievements.length ? Math.round((unlockedCount / data.achievements.length) * 100) : 0;
  document.getElementById('achievementProgress').textContent = `已解鎖 ${unlockedCount} / ${data.achievements.length}（${percent}%）`;
  renderCollectionProgressBar('achievementProgressBar', percent);
  document.getElementById('resetAchievements').disabled = unlockedCount === 0;
  renderAchievementFilters(data, achievementState, unseen, view);
  const dateFormatter = new Intl.DateTimeFormat('zh-TW', { year: 'numeric', month: '2-digit', day: '2-digit' });

  const matchesStatus = (achievement) => {
    const unlockedAt = achievementState.unlocked[achievement.id];
    if (view.status === 'unlocked') return Boolean(unlockedAt);
    if (view.status === 'locked') return !unlockedAt;
    if (view.status === 'near') {
      if (unlockedAt || achievement.hidden) return false;
      const progress = getAchievementProgress(achievement, values);
      return Boolean(progress) && progress.ratio >= achievementNearRatio;
    }
    return true;
  };
  // 已解鎖：新的在前；快完成了：完成度高的在前；其他維持資料順序。
  const sortItems = (items) => {
    if (view.status === 'unlocked') return [...items].sort((a, b) => achievementState.unlocked[b.id] - achievementState.unlocked[a.id]);
    if (view.status === 'near') return [...items].sort((a, b) => getAchievementProgress(b, values).ratio - getAchievementProgress(a, values).ratio);
    return items;
  };
  const cardOptions = { achievementState, values, unseen, dateFormatter, showCategory: false };

  let sections;
  // 「全部」分類配上「已解鎖」或「快完成了」時，不分段，整份依時間／完成度排成一串，卡片上標分類。
  if (view.category === 'all' && (view.status === 'unlocked' || view.status === 'near')) {
    const knownCategories = new Set(data.categories.map((category) => category.id));
    const items = sortItems(data.achievements.filter((achievement) => knownCategories.has(achievement.category) && matchesStatus(achievement)));
    const heading = view.status === 'unlocked'
      ? { title: '依解鎖時間（新到舊）', icon: 'calendar', count: `${items.length} 個` }
      : { title: '依完成度（高到低）', icon: 'target', count: `${items.length} 個` };
    sections = items.length ? [createAchievementSection(heading, items.map((achievement) => createAchievementCard(achievement, { ...cardOptions, showCategory: true })))] : [];
  } else {
    const categories = view.category === 'all' ? data.categories : data.categories.filter((category) => category.id === view.category);
    sections = categories.map((category) => {
      const all = data.achievements.filter((achievement) => achievement.category === category.id);
      const items = sortItems(all.filter(matchesStatus));
      if (!items.length) return null;
      const count = `${all.filter((achievement) => achievementState.unlocked[achievement.id]).length} / ${all.length}`;
      return createAchievementSection({ title: category.name, icon: category.icon, count }, items.map((achievement) => createAchievementCard(achievement, cardOptions)));
    }).filter(Boolean);
  }

  if (!sections.length) {
    const empty = document.createElement('p');
    empty.className = 'achievement-empty';
    empty.textContent = {
      unlocked: '這裡還沒有解鎖的成就。',
      locked: '這裡的成就全部解鎖了！',
      near: '目前沒有快完成的成就（進度達 70% 以上才會列在這裡）。'
    }[view.status] || '這裡還沒有成就。';
    sections = [empty];
  }
  container.replaceChildren(...sections);

  if (achievementHighlightId) {
    const card = container.querySelector(`[data-achievement-id="${CSS.escape(achievementHighlightId)}"]`);
    achievementHighlightId = '';
    if (card) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      requestAnimationFrame(() => card.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' }));
      card.classList.add('is-highlighted');
      window.setTimeout(() => card.classList.remove('is-highlighted'), 2400);
    }
  }
}

// 點解鎖通知：單一成就切到它的分類並閃一下那張卡；合併的通知改看「已解鎖」（新的在前）。
function openAchievementFromToast(toast) {
  const data = window.achievementData;
  const view = loadAchievementView();
  const target = toast.achievementId && data?.achievements.find((achievement) => achievement.id === toast.achievementId);
  if (target && data.categories.some((category) => category.id === target.category)) {
    saveAchievementView({ category: target.category, status: view.status === 'unlocked' ? 'unlocked' : 'all' });
  } else {
    saveAchievementView({ category: 'all', status: 'unlocked' });
  }
  document.querySelectorAll('dialog[open]').forEach((dialog) => dialog.close());
  document.querySelector('.tab-button[data-tab="other"]').click();
  // 切分頁時可能已經畫過一次圖鑑，等最後這次畫的時候才閃卡片，免得閃的那張被重畫換掉。
  if (target) achievementHighlightId = target.id;
  showOtherSubtab('achievements');
}

function setupAchievementFilters() {
  const categoryBar = document.getElementById('achievementCategoryFilter');
  categoryBar?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    saveAchievementView({ ...loadAchievementView(), category: button.dataset.category });
    renderAchievementGallery();
    // 膠囊會重畫，把焦點放回同一顆，並讓它捲進看得到的位置（手機橫向捲動）。
    const selected = categoryBar.querySelector(`[data-category="${CSS.escape(button.dataset.category)}"]`);
    selected?.focus({ preventScroll: true });
    selected?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });
  document.getElementById('achievementStatusFilter')?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-status]');
    if (!button) return;
    saveAchievementView({ ...loadAchievementView(), status: button.dataset.status });
    renderAchievementGallery();
  });
}

function hasUnseenAchievements() {
  return loadAchievementState().unseen.length > 0;
}

function clearUnseenAchievements() {
  const achievementState = loadAchievementState();
  if (!achievementState.unseen.length) return;
  achievementState.unseen = [];
  saveJsonObject(achievementStateKey, achievementState);
  updateAchievementReminders();
}

function updateAchievementReminders() {
  const hasUnseen = hasUnseenAchievements();
  document.querySelector('#otherTabAchievements .tab-reminder-dot')?.classList.toggle('hidden', !hasUnseen);
  updateOtherTabReminder();
}

function setupAchievements() {
  setupAchievementFilters();

  const resetDialog = document.getElementById('achievementResetDialog');
  document.getElementById('resetAchievements').addEventListener('click', () => resetDialog.showModal());
  document.getElementById('cancelAchievementReset').addEventListener('click', () => resetDialog.close());
  resetDialog.addEventListener('click', (event) => {
    if (event.target === resetDialog) resetDialog.close();
  });
  document.getElementById('confirmAchievementReset').addEventListener('click', () => {
    saveJsonObject(achievementStateKey, { unlocked: {}, unseen: [] });
    // 開網站的日期不是成就本身，使用時間的每日紀錄與故障背卡也用得到，重置成就時保留（健檢 D-05，2026-12-02 使用者決定）。
    const { visitDates } = loadAchievementCounters();
    saveJsonObject(achievementCountersKey, { initialized: true, flags: {}, fortuneDrawsByDate: {}, ...(visitDates ? { visitDates } : {}) });
    resetDialog.close();
    updateAchievementReminders();
    checkAchievements({ backfill: true });
    renderAchievementGallery();
  });

  window.addEventListener('pagehide', () => {
    if (state.currentTab === 'other' && state.otherSubtab === 'achievements') clearUnseenAchievements();
  });

  checkSiteDayChange();
  setInterval(checkSiteDayChange, 5000);
  document.addEventListener('visibilitychange', checkSiteDayChange);
  initializeAchievementCounters();
  checkAchievements({ backfill: true });
  updateAchievementReminders();
}
