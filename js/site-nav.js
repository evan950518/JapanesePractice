// 快速前往：寬螢幕（≥1400px）左側常駐側欄，較窄時收成抽屜（頂端的「快速前往」按鈕打開）。
// 兩者共用同一份目的地清單，連結就是 js/router.js 的網址；點了交給網址紀錄切換畫面。
// 排在 js/router.js 之後、app.js 之前載入；setupSiteNav 由 app.js 的 init 在 setupRouter 之後呼叫。

const siteNavIcons = {
  chart: 'M4 5h16v14H4zM4 10h16M4 14.5h16M9.3 5v14M14.7 5v14',
  practice: 'M9 11.5 11 13.5 15.5 9M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z',
  topics: 'M4 5.5A1.5 1.5 0 0 1 5.5 4H10a2 2 0 0 1 2 2v13a1.5 1.5 0 0 0-1.5-1.5h-5A1.5 1.5 0 0 1 4 16V5.5ZM20 5.5A1.5 1.5 0 0 0 18.5 4H14a2 2 0 0 0-2 2v13a1.5 1.5 0 0 1 1.5-1.5h5A1.5 1.5 0 0 0 20 16V5.5Z',
  stats: 'M4 20V10m6 10V4m6 16v-7m4 7H3',
  other: 'M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9L12 3Z',
  tools: 'M4.5 4.5h6v6h-6zM13.5 4.5h6v6h-6zM4.5 13.5h6v6h-6zM13.5 13.5h6v6h-6z'
};

// 工具：右上角那排按鈕（打開對話框或切換設定，不是網址）。點了就「按」對應的按鈕，行為完全一樣；
// 圖示直接複製那顆按鈕的 SVG。新增右上角按鈕時在這裡加一行。
const siteNavTools = [
  { title: '今日詞卡', target: 'dailyWordToggle' },
  { title: '聊天', target: 'chatToggle', dotSource: '#chatToggle .tab-reminder-dot' },
  { title: '深色模式', target: 'themeToggle' },
  { title: '設定', target: 'settingsToggle' }
];

function getSiteNavToolTitle(tool) {
  if (tool.target === 'themeToggle') return document.documentElement.dataset.theme === 'dark' ? '淺色模式' : '深色模式';
  return tool.title;
}

// 複製右上角按鈕的圖示（深色模式那顆有月亮、太陽兩個，靠 CSS 依目前模式顯示其中一個）。
function cloneSiteNavToolIcons(tool) {
  return [...document.querySelectorAll(`#${tool.target} > svg`)].map((svg) => {
    const icon = svg.cloneNode(true);
    icon.classList.remove('theme-icon');
    icon.classList.add('site-nav-icon');
    return icon;
  });
}

function createSiteNavToolDot(tool, className) {
  const dot = document.createElement('span');
  dot.className = `tab-reminder-dot site-nav-dot ${className}`.trim();
  dot.dataset.dotSource = tool.dotSource;
  dot.setAttribute('aria-hidden', 'true');
  return dot;
}

function createSiteNavTools() {
  const section = document.createElement('section');
  section.className = 'site-nav-group site-nav-tools';
  section.dataset.tab = 'tools';
  const heading = document.createElement('p');
  heading.className = 'site-nav-group-title';
  const label = document.createElement('span');
  label.textContent = '工具';
  heading.append(createSvgIcon(siteNavIcons.tools, 'site-nav-icon'), label);
  const list = document.createElement('div');
  list.className = 'site-nav-items';
  list.append(...siteNavTools.map((tool) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'site-nav-link site-nav-tool';
    button.dataset.siteNavTool = tool.target;
    const text = document.createElement('span');
    text.className = 'site-nav-tool-label';
    text.textContent = getSiteNavToolTitle(tool);
    button.append(...cloneSiteNavToolIcons(tool), text);
    if (tool.dotSource) button.appendChild(createSiteNavToolDot(tool, ''));
    return button;
  }));
  section.append(heading, list);
  return section;
}

function createSiteNavMiniTools() {
  const separator = document.createElement('span');
  separator.className = 'site-nav-mini-separator';
  separator.setAttribute('aria-hidden', 'true');
  return [separator, ...siteNavTools.map((tool) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'site-nav-mini-link site-nav-mini-tool';
    button.dataset.siteNavTool = tool.target;
    button.title = getSiteNavToolTitle(tool);
    button.setAttribute('aria-label', button.title);
    button.append(...cloneSiteNavToolIcons(tool));
    if (tool.dotSource) button.appendChild(createSiteNavToolDot(tool, 'site-nav-mini-dot'));
    return button;
  })];
}

// 深色模式切換後，工具的名稱跟著變（「深色模式」↔「淺色模式」）。
function updateSiteNavToolTitles() {
  document.querySelectorAll('[data-site-nav-tool]').forEach((button) => {
    const tool = siteNavTools.find((item) => item.target === button.dataset.siteNavTool);
    const title = getSiteNavToolTitle(tool);
    const label = button.querySelector('.site-nav-tool-label');
    if (label) label.textContent = title;
    else {
      button.title = title;
      button.setAttribute('aria-label', title);
    }
  });
}

// 目的地清單。新增分頁、子分頁或主題頁面時在這裡加一行（主題與子單元會自動從 topicModules 列出）。
function getSiteNavGroups() {
  return [
    { tab: 'chart', title: '五十音表', route: '/chart' },
    { tab: 'practice', title: '練習', route: '/practice' },
    {
      tab: 'topics',
      title: '主題',
      items: [
        { title: '主題目錄', route: '/topics' },
        { title: '文法一覽', route: '/topics/grammar' },
        { title: '單字索引', route: '/topics/vocab' },
        { title: '時間', route: '/topics/time' }
      ],
      withTopics: true
    },
    {
      tab: 'stats',
      title: '統計',
      items: [
        { title: '練習統計', route: '/stats/practice' },
        { title: '考卷', route: '/stats/exam' },
        { title: '使用時間', route: '/stats/usage', dotSource: '#statsTabUsage .tab-reminder-dot' }
      ]
    },
    {
      tab: 'other',
      title: '其他',
      items: [
        { title: '今日運勢', route: '/other/fortune' },
        { title: '釣魚', route: '/other/fishing' },
        { title: '成就', route: '/other/achievements', dotSource: '#otherTabAchievements .tab-reminder-dot' }
      ]
    }
  ];
}

function createSiteNavLink(title, route, className, dotSource) {
  const link = document.createElement('a');
  link.className = className;
  link.href = `#${route}`;
  link.dataset.route = route;
  const label = document.createElement('span');
  label.textContent = title;
  link.appendChild(label);
  if (dotSource) {
    const dot = document.createElement('span');
    dot.className = 'tab-reminder-dot site-nav-dot hidden';
    dot.dataset.dotSource = dotSource;
    dot.setAttribute('aria-hidden', 'true');
    link.appendChild(dot);
  }
  return link;
}

function createSiteNavGroupHeading(group) {
  const dotSource = `.tab-button[data-tab="${group.tab}"] .tab-reminder-dot`;
  const content = [createSvgIcon(siteNavIcons[group.tab], 'site-nav-icon')];
  if (group.route) {
    const link = createSiteNavLink(group.title, group.route, 'site-nav-group-link', dotSource);
    link.prepend(...content);
    return link;
  }
  const heading = document.createElement('p');
  heading.className = 'site-nav-group-title';
  const label = document.createElement('span');
  label.textContent = group.title;
  const dot = document.createElement('span');
  dot.className = 'tab-reminder-dot site-nav-dot hidden';
  dot.dataset.dotSource = dotSource;
  dot.setAttribute('aria-hidden', 'true');
  heading.append(...content, label, dot);
  return heading;
}

// 各課：可展開到子單元；目前所在的課自動展開。
function createSiteNavTopic(topic) {
  const details = document.createElement('details');
  details.className = 'site-nav-topic';
  details.dataset.topicId = topic.id;
  const summary = document.createElement('summary');
  const marker = createTopicMarker(topic);
  marker.classList.add('site-nav-topic-marker');
  marker.setAttribute('aria-hidden', 'true');
  const title = document.createElement('span');
  title.textContent = topic.title;
  summary.append(marker, title);
  const list = document.createElement('div');
  list.className = 'site-nav-lessons';
  list.append(...topic.lessons.map((lesson) => createSiteNavLink(lesson.title, `/topics/${topic.id}/${lesson.id}`, 'site-nav-link site-nav-lesson')));
  details.append(summary, list);
  return details;
}

function renderSiteNav(container) {
  container.replaceChildren(...getSiteNavGroups().map((group) => {
    const section = document.createElement('section');
    section.className = 'site-nav-group';
    section.dataset.tab = group.tab;
    section.appendChild(createSiteNavGroupHeading(group));
    if (group.items) {
      const list = document.createElement('div');
      list.className = 'site-nav-items';
      list.append(...group.items.map((item) => createSiteNavLink(item.title, item.route, 'site-nav-link', item.dotSource)));
      section.appendChild(list);
    }
    if (group.withTopics) {
      const topics = document.createElement('div');
      topics.className = 'site-nav-topics';
      topics.append(...topicModules.map(createSiteNavTopic));
      section.appendChild(topics);
    }
    return section;
  }), createSiteNavTools());
}

// 標示目前位置：連結加 aria-current，所在分頁與所在的課也加上標記；所在的課自動展開。
function updateSiteNavCurrent() {
  const route = location.hash.replace(/^#/, '');
  const { tab, sub } = parseRoute(route);
  document.querySelectorAll('.site-nav [data-route]').forEach((link) => {
    if (link.dataset.route === route) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.querySelectorAll('.site-nav-group').forEach((group) => group.classList.toggle('is-current', group.dataset.tab === tab));
  document.querySelectorAll('.site-nav-topic').forEach((topic) => {
    const current = tab === 'topics' && topic.dataset.topicId === sub;
    topic.classList.toggle('is-current', current);
    if (current) topic.open = true;
  });
  // 精簡圖示列：所在分頁反白；連結指向該分頁目前的子分頁（統計、其他記得上次看的小分頁）。
  document.querySelectorAll('.site-nav-mini-link').forEach((link) => {
    const current = link.dataset.tab === tab;
    link.classList.toggle('is-current', current);
    if (current) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
    link.dataset.route = getSiteNavTabRoute(link.dataset.tab);
    link.href = `#${link.dataset.route}`;
  });
  // 側欄自己會捲動，把目前位置捲到看得到的地方（只捲側欄）。側欄是 fixed，offsetParent 永遠是 null，要用 display 判斷。
  const rail = document.getElementById('siteNavRail');
  const currentLink = rail.querySelector('#siteNavRailList [aria-current="page"]');
  if (currentLink && getComputedStyle(rail).display !== 'none' && !('siteNavCollapsed' in document.documentElement.dataset)) {
    const railBox = rail.getBoundingClientRect();
    const linkBox = currentLink.getBoundingClientRect();
    if (linkBox.top < railBox.top || linkBox.bottom > railBox.bottom) rail.scrollTop += linkBox.top - railBox.top - railBox.height / 3;
  }
}

// 分頁的預設目的地：主題回目錄，統計與其他回到上次看的小分頁。
function getSiteNavTabRoute(tab) {
  if (tab === 'stats') return `/stats/${state.statsSubtab}`;
  if (tab === 'other') return `/other/${state.otherSubtab}`;
  return `/${tab}`;
}

// 側欄收合後的精簡圖示列：每個分頁一顆圖示（附紅點），滑過顯示名稱。
function renderSiteNavMini(container) {
  container.replaceChildren(...getSiteNavGroups().map((group) => {
    const link = document.createElement('a');
    link.className = 'site-nav-mini-link';
    link.dataset.tab = group.tab;
    link.dataset.route = getSiteNavTabRoute(group.tab);
    link.href = `#${link.dataset.route}`;
    link.title = group.title;
    link.setAttribute('aria-label', group.title);
    const dot = document.createElement('span');
    dot.className = 'tab-reminder-dot site-nav-dot site-nav-mini-dot hidden';
    dot.dataset.dotSource = `.tab-button[data-tab="${group.tab}"] .tab-reminder-dot`;
    dot.setAttribute('aria-hidden', 'true');
    link.append(createSvgIcon(siteNavIcons[group.tab], 'site-nav-icon'), dot);
    return link;
  }), ...createSiteNavMiniTools());
}

// 側欄收合／展開：狀態記在 <html data-site-nav-collapsed>（<head> 裡預先套用，重新整理不會閃一下）。
const siteNavCollapsedKey = 'kana-site-nav-collapsed-v1';

function renderSiteNavRailToggle() {
  const collapsed = 'siteNavCollapsed' in document.documentElement.dataset;
  const button = document.getElementById('siteNavRailToggle');
  const label = collapsed ? '展開側欄' : '收合側欄';
  button.setAttribute('aria-expanded', String(!collapsed));
  button.setAttribute('aria-label', label);
  button.title = label;
  document.getElementById('siteNavRailList').inert = collapsed;
  document.getElementById('siteNavMini').inert = !collapsed;
}

function toggleSiteNavRail() {
  const root = document.documentElement;
  const collapsed = !('siteNavCollapsed' in root.dataset);
  if (collapsed) root.dataset.siteNavCollapsed = '';
  else delete root.dataset.siteNavCollapsed;
  try {
    localStorage.setItem(siteNavCollapsedKey, String(collapsed));
  } catch {}
  renderSiteNavRailToggle();
  if (!collapsed) updateSiteNavCurrent();
}

// 紅點和上方分頁、「其他」小分頁同步；任一紅點亮著時，「快速前往」按鈕也亮。
function updateSiteNavDots() {
  let any = false;
  document.querySelectorAll('.site-nav-dot').forEach((dot) => {
    const shown = Boolean(document.querySelector(`${dot.dataset.dotSource}:not(.hidden)`));
    dot.classList.toggle('hidden', !shown);
    any ||= shown;
  });
  document.querySelector('#siteNavOpen .tab-reminder-dot').classList.toggle('hidden', !any);
}

function setupSiteNav() {
  const drawer = document.getElementById('siteNavDrawer');
  renderSiteNav(document.getElementById('siteNavRailList'));
  renderSiteNav(document.getElementById('siteNavDrawerList'));
  renderSiteNavMini(document.getElementById('siteNavMini'));
  renderSiteNavRailToggle();
  document.getElementById('siteNavRailToggle').addEventListener('click', toggleSiteNavRail);

  // 點連結：先關抽屜，再交給網址紀錄換網址並切換畫面。
  // 保留 href，按中鍵或「在新分頁開啟」仍可用。
  document.querySelectorAll('.site-nav, .site-nav-mini').forEach((nav) => {
    nav.addEventListener('click', (event) => {
      const link = event.target.closest('a[data-route]');
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      if (drawer.open) drawer.close();
      goToRoute(link.dataset.route);
    });
  });

  // 工具：先關抽屜，再按右上角對應的按鈕。
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-site-nav-tool]');
    if (!button) return;
    if (drawer.open) drawer.close();
    document.getElementById(button.dataset.siteNavTool).click();
  });
  new MutationObserver(updateSiteNavToolTitles).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  document.getElementById('siteNavOpen').addEventListener('click', () => {
    updateSiteNavCurrent();
    drawer.showModal();
    drawer.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'center' });
  });
  document.getElementById('siteNavClose').addEventListener('click', () => drawer.close());
  drawer.addEventListener('click', (event) => {
    if (event.target === drawer) drawer.close();
  });
  // 視窗變寬、側欄出現時，抽屜就不需要了。
  window.matchMedia('(min-width: 1400px)').addEventListener('change', (event) => {
    if (event.matches && drawer.open) drawer.close();
  });

  window.addEventListener('hashchange', updateSiteNavCurrent);
  updateSiteNavCurrent();

  const observer = new MutationObserver(updateSiteNavDots);
  [document.getElementById('navTabList'), document.getElementById('otherTabAchievements'), document.getElementById('statsTabUsage'), document.getElementById('chatToggle')].forEach((element) => {
    observer.observe(element, { subtree: true, attributes: true, attributeFilter: ['class'] });
  });
  updateSiteNavDots();
}
