// 網址紀錄：每個畫面對應一個網址（#/分頁/…），上一頁、下一頁、重新整理與書籤都會回到同一個畫面。
// 寫入：每次點擊後從畫面狀態算出目前網址，不同就更新；不必修改各系統的按鈕程式。
// 讀取：網址改變時「按」現有的按鈕或呼叫現有函式切換，成就、紅點等副作用照常發生。
// 排在 js/time-calendar.js 之後、app.js 之前載入；setupRouter 由 app.js 的 init 最後呼叫（要等各系統都設定好）。

const routerTabs = ['chart', 'practice', 'topics', 'stats', 'other'];
const routerStatsSubtabs = ['practice', 'exam', 'usage'];
const routerOtherSubtabs = ['fortune', 'fishing', 'achievements'];
let routerBaseTitle = '';

function isRouterElementVisible(id) {
  return !document.getElementById(id).classList.contains('hidden');
}

// 從目前畫面算出網址（不含 #）。
function getCurrentRoute() {
  const tab = state.currentTab;
  if (tab === 'stats') return `/stats/${state.statsSubtab}`;
  if (tab === 'other') return `/other/${state.otherSubtab}`;
  if (tab === 'topics') {
    if (isRouterElementVisible('grammarListPage')) return '/topics/grammar';
    if (isRouterElementVisible('vocabIndexPage')) return '/topics/vocab';
    if (isRouterElementVisible('timeToolPage')) return timeToolState.tab === 'clock' ? '/topics/time' : `/topics/time/${timeToolState.tab}`;
    if (isRouterElementVisible('numberTopicPage')) return `/topics/${activeTopic.id}/${getSelectedTopicLesson().id}`;
    return '/topics';
  }
  return `/${tab}`;
}

function parseRoute(hash) {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  return { tab: parts[0], sub: parts[1], detail: parts[2] };
}

// 網址對應的頁面標題，讓瀏覽器的歷史紀錄看得出是哪一頁。
function getRouteTitle() {
  const tabName = document.querySelector(`.tab-button[data-tab="${state.currentTab}"]`)?.childNodes[0]?.textContent.trim();
  let page = tabName;
  if (state.currentTab === 'topics') {
    if (isRouterElementVisible('grammarListPage')) page = '文法一覽';
    else if (isRouterElementVisible('vocabIndexPage')) page = '單字索引';
    else if (isRouterElementVisible('timeToolPage')) page = `時間 · ${{ clock: '時鐘', days: '星期與日子', calendar: '月曆' }[timeToolState.tab]}`;
    else if (isRouterElementVisible('numberTopicPage')) page = `${activeTopic.title} · ${getSelectedTopicLesson().title}`;
  } else if (state.currentTab === 'stats' || state.currentTab === 'other') {
    const selector = state.currentTab === 'stats' ? '.stats-subtab.active' : '#other .other-subtab.active';
    page = document.querySelector(selector)?.childNodes[0]?.textContent.trim() || tabName;
  }
  return page ? `${page} · ${routerBaseTitle}` : routerBaseTitle;
}

function showTopicsLanding() {
  if (isRouterElementVisible('numberTopicPage')) document.getElementById('topicsBackButton').click();
  if (isRouterElementVisible('grammarListPage')) document.getElementById('grammarBackButton').click();
  if (isRouterElementVisible('vocabIndexPage')) document.getElementById('vocabBackButton').click();
  if (isRouterElementVisible('timeToolPage')) document.getElementById('timeBackButton').click();
}

// 依網址切換畫面；網址不合法的部分就略過，最後再用 syncRoute 把網址改回實際畫面。
function applyRoute(hash) {
  const { tab, sub, detail } = parseRoute(hash);
  if (!routerTabs.includes(tab)) return;
  if (state.currentTab !== tab) document.querySelector(`.tab-button[data-tab="${tab}"]`).click();

  if (tab === 'stats' && routerStatsSubtabs.includes(sub) && state.statsSubtab !== sub) showStatsSubtab(sub);
  if (tab === 'other' && routerOtherSubtabs.includes(sub) && state.otherSubtab !== sub) showOtherSubtab(sub);
  if (tab !== 'topics') return;

  if (!sub) {
    showTopicsLanding();
    return;
  }
  if (sub === 'grammar') {
    if (!isRouterElementVisible('grammarListPage')) {
      closeTimeTool();
      openGrammarList();
    }
    return;
  }
  if (sub === 'vocab') {
    if (!isRouterElementVisible('vocabIndexPage')) openVocabIndex();
    return;
  }
  if (sub === 'time') {
    const tab = detail === 'days' || detail === 'calendar' ? detail : 'clock';
    if (!isRouterElementVisible('timeToolPage')) openTimeTool(tab);
    else if (timeToolState.tab !== tab) showTimeToolTab(tab);
    return;
  }
  const topic = topicModules.find((item) => item.id === sub);
  if (!topic) return;
  const lesson = topic.lessons.find((item) => item.id === detail) || topic.lessons[0];
  if (activeTopic === topic && isRouterElementVisible('numberTopicPage')) {
    // 同一個主題只切換單元；練習進行中分頁是鎖住的，按了不會動，網址會被改回目前的單元。
    if (getSelectedTopicLesson() !== lesson) document.querySelector(`#topicLessonTabs [data-lesson-id="${lesson.id}"]`)?.click();
    return;
  }
  document.getElementById('grammarListPage').classList.add('hidden');
  closeVocabIndex();
  closeTimeTool();
  openTopic(topic, lesson.id);
}

// 換到另一個網址。同一主題內切換單元用「取代」，上一頁才會回到前一個頁面，而不是逐一倒退單元。
function navigateToRoute(route) {
  const current = location.hash.replace(/^#/, '');
  if (current === route) return;
  const before = parseRoute(current);
  const after = parseRoute(route);
  const sameTopic = after.tab === 'topics' && before.tab === 'topics' && after.sub && after.sub === before.sub && !['grammar', 'vocab', 'time'].includes(after.sub);
  if (sameTopic || !current) location.replace(`#${route}`);
  else location.hash = route;
}

// 由程式（例如快速前往的連結）直接前往某個網址：當下就切換畫面，不等 hashchange。
// 理由：點擊後的 syncRoute 計時器可能比 hashchange 先跑，會把網址改回舊畫面。
function goToRoute(route) {
  navigateToRoute(route);
  applyRoute(`#${route}`);
  noteRouteChange(getCurrentRoute());
  document.title = getRouteTitle();
  window.scrollTo({ top: 0 });
}

// 上一次的畫面；換畫面時停止語音（健檢 E-08）。點擊換畫面不一定觸發 hashchange，所以在 syncRoute 也比對。
let routerLastRoute = '';

function noteRouteChange(route) {
  if (routerLastRoute && route !== routerLastRoute) stopJapaneseSpeech();
  routerLastRoute = route;
}

// 把網址更新成目前畫面。
function syncRoute() {
  document.title = getRouteTitle();
  const route = getCurrentRoute();
  noteRouteChange(route);
  navigateToRoute(route);
}

function setupRouter() {
  routerBaseTitle = document.title;
  // 開網頁時網址有指定畫面就打開它，沒有就記下目前畫面。
  if (location.hash) applyRoute(location.hash);
  const initial = getCurrentRoute();
  if (location.hash.replace(/^#/, '') !== initial) location.replace(`#${initial}`);
  routerLastRoute = initial;
  document.title = getRouteTitle();

  // 等這次點擊的所有處理都跑完再比對（按鈕的處理器可能會再開別的畫面）。
  document.addEventListener('click', () => setTimeout(syncRoute, 0));

  window.addEventListener('hashchange', () => {
    if (location.hash.replace(/^#/, '') === getCurrentRoute()) return;
    // 有對話框開著（考卷、大考、讀信、確認視窗…）時不切換畫面，避免作答到一半被換掉；網址改回目前畫面。
    if (document.querySelector('dialog[open]')) {
      location.replace(`#${getCurrentRoute()}`);
      return;
    }
    applyRoute(location.hash);
    const route = getCurrentRoute();
    noteRouteChange(route);
    if (location.hash.replace(/^#/, '') !== route) location.replace(`#${route}`);
    document.title = getRouteTitle();
    window.scrollTo({ top: 0 });
  });
}
