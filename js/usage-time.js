// 使用時間：計時（recordUsageTick）、觀察筆記與特殊背卡、統計頁「使用時間」小分頁的畫面。
// 排在 app.js 之前載入；用到 app.js 的 state、loadJsonObject 等，都只在執行時呼叫。

const usageRecordKey = 'kana-usage-v1';
const usageCommentKey = 'kana-usage-comment-v1';
const usageLockKey = 'kana-usage-lock-v1';
const usageEventSeenKey = 'kana-usage-event-seen-v1';
const usageTickMs = 5000;
const usageIdleMs = 60000;
const usageTabs = [
  { id: 'chart', label: '五十音表' },
  { id: 'practice', label: '練習' },
  { id: 'topics', label: '主題' },
  { id: 'stats', label: '統計' },
  { id: 'other', label: '其他' }
];
const usageHourBands = [
  { label: '深夜 0–4 點', start: 0 },
  { label: '清晨 4–8 點', start: 4 },
  { label: '上午 8–12 點', start: 8 },
  { label: '下午 12–16 點', start: 12 },
  { label: '傍晚 16–20 點', start: 16 },
  { label: '晚上 20–24 點', start: 20 }
];
const usageTracker = {
  id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
  lastTick: Date.now(),
  lastActivity: Date.now(),
  lastRefresh: 0
};

function loadUsageRecord() {
  const record = loadJsonObject(usageRecordKey) || {};
  record.days = record.days && typeof record.days === 'object' ? record.days : {};
  return record;
}

function getUsageDay(record, dateKey) {
  const day = record.days[dateKey] || {};
  day.tabs = day.tabs && typeof day.tabs === 'object' ? day.tabs : {};
  day.idle = day.idle || 0;
  day.hours = Array.isArray(day.hours) && day.hours.length === 24 ? day.hours : Array(24).fill(0);
  record.days[dateKey] = day;
  return day;
}

function getUsageActiveSeconds(day) {
  return Object.values(day?.tabs || {}).reduce((total, seconds) => total + seconds, 0);
}

function getUsageTotalSeconds(day) {
  return getUsageActiveSeconds(day) + (day?.idle || 0);
}

function addUsageSeconds(value, seconds) {
  return Math.round(((value || 0) + seconds) * 10) / 10;
}

function claimUsageLock(now) {
  try {
    const lock = JSON.parse(localStorage.getItem(usageLockKey) || 'null');
    if (lock && lock.id !== usageTracker.id && now - lock.at < usageTickMs * 2.5) return false;
    localStorage.setItem(usageLockKey, JSON.stringify({ id: usageTracker.id, at: now }));
  } catch {}
  return true;
}

function releaseUsageLock() {
  try {
    const lock = JSON.parse(localStorage.getItem(usageLockKey) || 'null');
    if (lock?.id === usageTracker.id) localStorage.removeItem(usageLockKey);
  } catch {}
}

function recordUsageTick() {
  const now = Date.now();
  const elapsed = now - usageTracker.lastTick;
  usageTracker.lastTick = now;
  // 網頁在背景、電腦睡眠醒來（間隔過長）時都不計時
  if (document.hidden || elapsed <= 0 || elapsed > usageTickMs * 3) return;
  if (!claimUsageLock(now)) return;

  const date = new Date(now);
  const seconds = elapsed / 1000;
  const record = loadUsageRecord();
  const day = getUsageDay(record, getLocalDateKey(date));
  if (day.firstOpen == null) day.firstOpen = date.getHours() * 60 + date.getMinutes();
  if (now - usageTracker.lastActivity >= usageIdleMs) {
    day.idle = addUsageSeconds(day.idle, seconds);
  } else {
    day.tabs[state.currentTab] = addUsageSeconds(day.tabs[state.currentTab], seconds);
  }
  day.hours[date.getHours()] = addUsageSeconds(day.hours[date.getHours()], seconds);
  saveJsonObject(usageRecordKey, record);

  if (now - usageTracker.lastRefresh >= 60000) {
    usageTracker.lastRefresh = now;
    checkAchievements();
    if (state.currentTab === 'stats' && state.statsSubtab === 'usage') renderUsageStatistics();
    else updateUsageEventReminder();
  }
}

function markUsageCrown() {
  const record = loadUsageRecord();
  getUsageDay(record, getLocalDateKey(new Date())).crown = true;
  saveJsonObject(usageRecordKey, record);
}

function getUsageAchievementValues() {
  const days = Object.values(loadUsageRecord().days);
  const totalSeconds = days.reduce((total, day) => total + getUsageTotalSeconds(day), 0);
  return {
    usageHours: Math.floor(totalSeconds / 3600),
    maxDailyUsageMinutes: Math.floor(Math.max(0, ...days.map(getUsageTotalSeconds)) / 60),
    maxDailyIdleMinutes: Math.floor(Math.max(0, ...days.map((day) => day.idle || 0)) / 60),
    idleDominantDays: days.filter((day) => (day.idle || 0) >= 600 && day.idle > getUsageActiveSeconds(day)).length
  };
}

function getRecentDateKeys(count) {
  return Array.from({ length: count }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - index);
    return getLocalDateKey(date);
  });
}

function formatUsageDuration(seconds) {
  const minutes = Math.floor(seconds / 60);
  if (minutes < 1) return seconds >= 1 ? '不到 1 分鐘' : '0 分鐘';
  if (minutes < 60) return `${minutes} 分鐘`;
  const hours = Math.floor(minutes / 60);
  return minutes % 60 ? `${hours} 小時 ${minutes % 60} 分` : `${hours} 小時`;
}

function formatUsageClock(minutesOfDay) {
  if (minutesOfDay == null) return '—';
  return `${String(Math.floor(minutesOfDay / 60)).padStart(2, '0')}:${String(minutesOfDay % 60).padStart(2, '0')}`;
}

function getCurrentVisitStreak(record) {
  const visits = new Set([...(loadAchievementCounters().visitDates || []), ...Object.keys(record.days)]);
  let streak = 0;
  const date = new Date();
  while (visits.has(getLocalDateKey(date))) {
    streak += 1;
    date.setDate(date.getDate() - 1);
  }
  return streak;
}

// 判斷觀察筆記符合哪些組別：今天已用滿 todayMinMinutes 分鐘就看今天，否則看近 7 天
function getUsageCommentMatch(record) {
  const data = window.usageComments || {};
  const groups = data.groups || {};
  const limits = data.thresholds || {};
  const todayKey = getLocalDateKey(new Date());
  const todayMinutes = getUsageTotalSeconds(record.days[todayKey]) / 60;
  const scope = todayMinutes >= (limits.todayMinMinutes ?? 3) ? 'today' : 'week';
  const firstKey = Object.keys(record.days).sort()[0];
  const recentKeys = scope === 'today'
    ? [todayKey]
    : getRecentDateKeys(7).filter((key) => firstKey && key >= firstKey);
  const dayCount = Math.max(1, recentKeys.length);

  let active = 0;
  let idle = 0;
  let lateNight = 0;
  const tabSeconds = {};
  recentKeys.forEach((key) => {
    const day = record.days[key];
    if (!day) return;
    active += getUsageActiveSeconds(day);
    idle += day.idle || 0;
    lateNight += (day.hours || []).slice(0, 4).reduce((total, seconds) => total + seconds, 0);
    Object.entries(day.tabs || {}).forEach(([tab, seconds]) => {
      tabSeconds[tab] = (tabSeconds[tab] || 0) + seconds;
    });
  });
  const total = active + idle;
  const averageMinutes = total / 60 / dayCount;

  const matched = [];
  if (averageMinutes < (limits.lowDailyMinutes ?? 5)) matched.push('low');
  if (averageMinutes >= (limits.highDailyMinutes ?? 60)) matched.push('high');
  if (total / 60 >= (limits.minMinutesForRatio ?? 3)) {
    if (idle / total >= (limits.idleRatio ?? 0.4)) matched.push('idle');
    if (lateNight / total >= (limits.lateNightRatio ?? 0.3)) matched.push('lateNight');
    const favorite = usageTabs.find((tab) => active && (tabSeconds[tab.id] || 0) / active >= (limits.favoriteTabRatio ?? 0.5));
    if (favorite) matched.push(`favorite.${favorite.id}`);
  }
  if (getCurrentVisitStreak(record) >= (limits.visitStreakDays ?? 5)) matched.push('streak');

  const getList = (name) => (name.startsWith('favorite.') ? groups.favorite?.[name.slice(9)] : groups[name]);
  const names = matched.filter((name) => Array.isArray(getList(name)) && getList(name).length);
  return { scope, names, getList, normal: groups.normal };
}

function pickUsageComment(match) {
  const pickRandom = (items) => items[Math.floor(Math.random() * items.length)];
  const list = match.names.length ? match.getList(pickRandom(match.names)) : match.normal;
  return Array.isArray(list) && list.length ? pickRandom(list) : '';
}

function getUsageComment(record) {
  // 每天 10:00 與 22:00 換一則；0–10 點仍沿用前一天 22:00 那則。
  // 同一時段內，若判斷範圍（今天／近 7 天）或符合的組別變了，也會重抽。
  const now = new Date();
  let slot;
  if (now.getHours() >= 22) {
    slot = `${getLocalDateKey(now)}-night`;
  } else if (now.getHours() >= 10) {
    slot = `${getLocalDateKey(now)}-day`;
  } else {
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    slot = `${getLocalDateKey(yesterday)}-night`;
  }
  const event = getUsageEvent(record);
  const match = event ? null : getUsageCommentMatch(record);
  const signature = event ? `event:${event.id}` : `${match.scope}:${match.names.join(',')}`;
  const stored = loadJsonObject(usageCommentKey);
  let text = stored?.text;
  if (stored?.slot !== slot || stored.signature !== signature || typeof text !== 'string' || !text) {
    if (event) {
      const list = window.usageComments?.events?.[event.id] || [];
      text = list.length ? list[Math.floor(Math.random() * list.length)] : '';
    } else {
      text = pickUsageComment(match);
    }
    saveJsonObject(usageCommentKey, { slot, signature, text });
  }
  // 句子存樣板，顯示時才填入數字，避免使用時間變了句子還是舊的
  if (event) text = text.replace(/\{(\w+)\}/g, (whole, name) => event.vars[name] ?? whole);
  return { text, scope: match?.scope, event };
}

// 特殊背卡：優先順序 fire > night > glitch；都不符合時回傳 null
function getUsageEvent(record) {
  const limits = window.usageComments?.thresholds || {};
  const todayKey = getLocalDateKey(new Date());
  const today = record.days[todayKey];
  const todaySeconds = getUsageTotalSeconds(today);
  const nightSeconds = (today?.hours || []).slice(0, 4).reduce((total, seconds) => total + seconds, 0);
  const vars = { time: formatUsageDuration(todaySeconds), night: formatUsageDuration(nightSeconds) };
  if (todaySeconds / 60 >= (limits.fireMinutes ?? 90)) {
    return { id: 'fire', label: `🔥 今天已用 ${vars.time}`, vars };
  }
  if (nightSeconds / 60 >= (limits.nightMinutes ?? 20)) {
    return { id: 'night', label: `🌙 深夜已用 ${vars.night}`, vars };
  }
  const absentDays = getUsageAbsentDays(record);
  if (absentDays >= (limits.absentDays ?? 3)) {
    return { id: 'glitch', label: `訊號異常：${absentDays} 天沒有連線`, vars: { ...vars, days: absentDays } };
  }
  return null;
}

// 今天之前連續幾天沒開網站；從來沒開過（今天是第一次）回傳 0
function getUsageAbsentDays(record) {
  return getUsageAbsentDaysBefore(getUsageVisitKeys(record), getLocalDateKey(new Date()));
}

function getUsageVisitKeys(record) {
  return [...new Set([...(loadAchievementCounters().visitDates || []), ...Object.keys(record.days)])];
}

// dateKey 之前連續幾天沒開網站（依 visitKeys）；之前從沒開過回傳 0
function getUsageAbsentDaysBefore(visitKeys, dateKey) {
  const lastKey = visitKeys.filter((key) => key < dateKey).sort().pop();
  if (!lastKey) return 0;
  const toDate = (key) => {
    const [year, month, day] = key.split('-').map(Number);
    return new Date(year, month - 1, day);
  };
  return Math.round((toDate(dateKey) - toDate(lastKey)) / 86400000) - 1;
}

// 每日紀錄用：某天符合過哪些特殊背卡（依當天紀錄回推，所以過去的日子也能標）。
// 一天之中三種卡會依序出現（故障整天、深夜在 0–4 點、火焰在用滿時），所以符合的都列出，依優先順序排。
const usageEventBadges = {
  fire: { icon: 'flame', name: '火焰' },
  night: { icon: 'moon', name: '深夜' },
  glitch: { icon: 'bolt', name: '故障' }
};

function getUsageDayEvents(record, dateKey, visitKeys) {
  const day = record.days[dateKey];
  if (!day) return [];
  const limits = window.usageComments?.thresholds || {};
  const totalSeconds = getUsageTotalSeconds(day);
  const nightSeconds = (day.hours || []).slice(0, 4).reduce((total, seconds) => total + seconds, 0);
  const absentDays = getUsageAbsentDaysBefore(visitKeys, dateKey);
  const events = [];
  if (totalSeconds / 60 >= (limits.fireMinutes ?? 90)) events.push({ id: 'fire', text: `使用 ${formatUsageDuration(totalSeconds)}` });
  if (nightSeconds / 60 >= (limits.nightMinutes ?? 20)) events.push({ id: 'night', text: `深夜使用 ${formatUsageDuration(nightSeconds)}` });
  if (absentDays >= (limits.absentDays ?? 3)) events.push({ id: 'glitch', text: `之前 ${absentDays} 天沒開網站` });
  return events;
}

// 紅點：觸發新的特殊背卡、還沒看過時，「使用時間」小分頁與「統計」分頁亮紅點
function getUsageEventKey(record) {
  const event = getUsageEvent(record);
  return event ? `${getLocalDateKey(new Date())}:${event.id}` : '';
}

function hasUnseenUsageEvent() {
  const key = getUsageEventKey(loadUsageRecord());
  if (!key) return false;
  try {
    return localStorage.getItem(usageEventSeenKey) !== key;
  } catch {
    return false;
  }
}

function updateUsageEventReminder() {
  const unseen = hasUnseenUsageEvent();
  const button = document.getElementById('statsTabUsage');
  button?.querySelector('.tab-reminder-dot')?.classList.toggle('hidden', !unseen);
  button?.setAttribute('aria-label', unseen ? '使用時間（觀察筆記有特殊事件）' : '使用時間');
  updateStatsReminder();
}

function markUsageEventSeen(record) {
  const key = getUsageEventKey(record);
  if (!key) return;
  try {
    localStorage.setItem(usageEventSeenKey, key);
  } catch {}
}

function renderUsageBars(container, rows, emptyMessage) {
  container.replaceChildren();
  if (!rows.length) {
    const empty = document.createElement('p');
    empty.className = 'stat-empty-message';
    empty.textContent = emptyMessage;
    container.appendChild(empty);
    return;
  }
  rows.forEach(({ label, seconds, total, color }) => {
    const percent = total ? Math.round((seconds / total) * 100) : 0;
    const row = document.createElement('div');
    row.className = 'stat-row';
    const heading = document.createElement('div');
    heading.className = 'stat-row-heading';
    const name = document.createElement('span');
    name.className = 'stat-row-label';
    name.textContent = label;
    const value = document.createElement('span');
    value.className = 'stat-row-value';
    value.textContent = `${formatUsageDuration(seconds)} · ${percent}%`;
    heading.append(name, value);
    const track = document.createElement('div');
    track.className = 'stat-track';
    track.setAttribute('role', 'progressbar');
    track.setAttribute('aria-label', `${label}所佔比例`);
    track.setAttribute('aria-valuemin', '0');
    track.setAttribute('aria-valuemax', '100');
    track.setAttribute('aria-valuenow', String(percent));
    const fill = document.createElement('span');
    fill.className = `stat-fill${color ? ` usage-color-${color}` : ''}`;
    fill.style.width = `${total ? (seconds / total) * 100 : 0}%`;
    track.appendChild(fill);
    row.append(heading, track);
    container.appendChild(row);
  });
}

function getAchievementsByDate() {
  const unlocked = loadAchievementState().unlocked;
  const achievements = window.achievementData?.achievements || [];
  const byDate = {};
  achievements.forEach((achievement) => {
    if (!unlocked[achievement.id]) return;
    const key = getLocalDateKey(new Date(unlocked[achievement.id]));
    (byDate[key] = byDate[key] || []).push(achievement);
  });
  return byDate;
}

function createUsageBadge(iconName, label) {
  const icon = createAchievementIconElement(iconName);
  icon.classList.add('usage-badge-icon', `usage-badge-${iconName}`);
  icon.title = label;
  return icon;
}

function estimatePracticeDays() {
  // 使用時間系統啟用前的日子：依每題作答時間推估當天最早活動時刻與練習時長
  const byDate = {};
  const attempts = loadPracticeHistory()
    .filter((attempt) => Number.isFinite(attempt.timestamp))
    .sort((first, second) => first.timestamp - second.timestamp);
  let previous = null;
  attempts.forEach((attempt) => {
    const date = new Date(attempt.timestamp);
    const key = getLocalDateKey(date);
    const day = byDate[key] || (byDate[key] = { firstOpen: date.getHours() * 60 + date.getMinutes(), tabs: {} });
    const tab = attempt.topic ? 'topics' : 'practice';
    const gap = previous && getLocalDateKey(new Date(previous)) === key ? (attempt.timestamp - previous) / 1000 : Infinity;
    // 相鄰兩題間隔 5 分鐘內算連續作答；新的一段先算 10 秒
    day.tabs[tab] = (day.tabs[tab] || 0) + (gap <= 300 ? gap : 10);
    previous = attempt.timestamp;
  });
  return byDate;
}

function getUsageHistory(record, dateKeys) {
  const estimated = estimatePracticeDays();
  const visits = new Set(loadAchievementCounters().visitDates || []);
  const unlockTimes = {};
  Object.values(loadAchievementState().unlocked).forEach((time) => {
    const date = new Date(time);
    const key = getLocalDateKey(date);
    unlockTimes[key] = Math.min(unlockTimes[key] ?? Infinity, date.getHours() * 60 + date.getMinutes());
  });
  const firstMeasured = Object.keys(record.days).sort()[0];
  const visitKeys = getUsageVisitKeys(record);
  return dateKeys.map((key) => {
    const day = record.days[key];
    if (day) {
      return {
        key, kind: 'measured', tabs: day.tabs || {}, idle: day.idle || 0, firstOpen: day.firstOpen, crown: Boolean(day.crown),
        events: getUsageDayEvents(record, key, visitKeys)
      };
    }
    // 開始記錄之後沒有資料的日子，就是沒開網站，不再推估
    if (firstMeasured && key >= firstMeasured) return { key, kind: 'none' };
    if (estimated[key]) {
      const firstOpen = Math.min(estimated[key].firstOpen, unlockTimes[key] ?? Infinity);
      return { key, kind: 'estimated', tabs: estimated[key].tabs, idle: 0, firstOpen };
    }
    if (visits.has(key)) return { key, kind: 'visit', firstOpen: unlockTimes[key] };
    return { key, kind: 'none' };
  });
}

function getUsageChartScale(maxSeconds) {
  const steps = [10, 20, 30, 60, 90, 120, 180, 240, 360, 480, 720, 1440];
  const minutes = steps.find((step) => step * 60 >= maxSeconds) || 1440;
  return minutes * 60;
}

function formatUsageAxis(seconds) {
  const minutes = Math.round(seconds / 60);
  if (!minutes) return '0';
  if (minutes < 60) return `${minutes}分`;
  return minutes % 60 ? `${(minutes / 60).toFixed(1)}時` : `${minutes / 60}時`;
}

function renderUsageDailyChart(record, dateKeys) {
  const container = document.getElementById('usageDailyChart');
  const history = getUsageHistory(record, [...dateKeys].reverse());
  const firstIndex = history.findIndex((day) => day.kind !== 'none');
  const days = firstIndex === -1 ? [] : history.slice(firstIndex);
  if (!days.length) {
    const empty = document.createElement('p');
    empty.className = 'stat-empty-message';
    empty.textContent = '尚無使用紀錄。開著網站一陣子後，這裡就會出現紀錄。';
    container.replaceChildren(empty);
    renderUsageDayDetail(null, {});
    return;
  }

  const achievementsByDate = getAchievementsByDate();
  const totalOf = (day) => Object.values(day.tabs || {}).reduce((sum, seconds) => sum + seconds, 0) + (day.idle || 0);
  const scale = getUsageChartScale(Math.max(60, ...days.map(totalOf)));
  if (!days.some((day) => day.key === state.usageOpenDay)) {
    state.usageOpenDay = [...days].reverse().find((day) => day.kind !== 'none')?.key || null;
  }

  const axis = document.createElement('div');
  axis.className = 'usage-chart-axis';
  axis.setAttribute('aria-hidden', 'true');
  const barAxis = document.createElement('div');
  barAxis.className = 'usage-chart-bar-axis';
  [scale, scale / 2, 0].forEach((seconds) => {
    const label = document.createElement('span');
    label.textContent = formatUsageAxis(seconds);
    barAxis.appendChild(label);
  });
  const timeAxis = document.createElement('div');
  timeAxis.className = 'usage-chart-time-axis';
  ['0:00', '6:00', '12:00', '18:00', '24:00'].forEach((text) => {
    const label = document.createElement('span');
    label.textContent = text;
    timeAxis.appendChild(label);
  });
  axis.append(barAxis, timeAxis);

  const columns = document.createElement('div');
  columns.className = 'usage-chart-columns';
  columns.style.setProperty('--usage-days', days.length);
  const labelEvery = Math.ceil(days.length / 8);
  const shortDate = new Intl.DateTimeFormat('zh-TW', { month: 'numeric', day: 'numeric' });
  const weekday = new Intl.DateTimeFormat('zh-TW', { weekday: 'short' });
  const kindLabels = { measured: '', estimated: '（推估）', visit: '（有開網站，無時間資料）', none: '（沒有開網站）' };

  days.forEach((day, index) => {
    const selected = state.usageOpenDay === day.key;
    const column = document.createElement('button');
    column.type = 'button';
    column.className = `usage-column usage-column-${day.kind}${selected ? ' is-selected' : ''}`;
    column.dataset.day = day.key;
    column.setAttribute('aria-pressed', String(selected));
    const date = new Date(`${day.key}T00:00:00`);
    const total = totalOf(day);
    column.setAttribute('aria-label', `${shortDate.format(date)}${kindLabels[day.kind]}${total ? ` ${formatUsageDuration(total)}` : ''}`);

    const badges = document.createElement('span');
    badges.className = 'usage-column-badges';
    // 當天有隱藏成就時改用特殊獎盃（紫金微光），取代一般獎盃。
    const dayAchievements = achievementsByDate[day.key] || [];
    if (dayAchievements.some((achievement) => achievement.hidden)) badges.appendChild(createUsageBadge('secretTrophy', '當天解鎖隱藏成就'));
    else if (dayAchievements.length) badges.appendChild(createUsageBadge('trophy', '當天解鎖成就'));
    if (day.crown) badges.appendChild(createUsageBadge('crown', '當天抽中無敵運'));
    // 特殊背卡只畫優先的一個，免得圖示疊太高；明細列出全部。
    if (day.events?.length) {
      const badge = usageEventBadges[day.events[0].id];
      badges.appendChild(createUsageBadge(badge.icon, `觀察筆記特殊背卡：${day.events.map((event) => usageEventBadges[event.id].name).join('、')}`));
    }

    const bar = document.createElement('span');
    bar.className = 'usage-column-bar';
    [...usageTabs.map((tab) => ({ id: tab.id, seconds: day.tabs?.[tab.id] || 0 })), { id: 'idle', seconds: day.idle || 0 }]
      .filter((part) => part.seconds > 0)
      .forEach((part) => {
        const segment = document.createElement('span');
        segment.className = `usage-column-segment usage-color-${part.id}`;
        segment.style.height = `${(part.seconds / scale) * 100}%`;
        bar.appendChild(segment);
      });

    const time = document.createElement('span');
    time.className = 'usage-column-time';
    if (Number.isFinite(day.firstOpen)) {
      const dot = document.createElement('span');
      dot.className = 'usage-time-dot';
      dot.style.top = `${(day.firstOpen / 1440) * 100}%`;
      time.appendChild(dot);
    }

    const label = document.createElement('span');
    label.className = 'usage-column-label';
    if ((days.length - 1 - index) % labelEvery === 0) {
      label.textContent = days.length <= 7 ? `${shortDate.format(date)}\n${weekday.format(date)}` : shortDate.format(date);
    }
    column.append(badges, bar, time, label);
    columns.appendChild(column);
  });

  const scroller = document.createElement('div');
  scroller.className = 'usage-chart-scroller';
  scroller.appendChild(columns);
  container.replaceChildren(axis, scroller);
  scroller.scrollLeft = scroller.scrollWidth;
  renderUsageDayDetail(days.find((day) => day.key === state.usageOpenDay), achievementsByDate);
}

function renderUsageDayDetail(day, achievementsByDate) {
  const detail = document.getElementById('usageDayDetail');
  detail.classList.toggle('hidden', !day);
  if (!day) {
    detail.replaceChildren();
    return;
  }
  const dateFormatter = new Intl.DateTimeFormat('zh-TW', { month: 'numeric', day: 'numeric', weekday: 'short' });
  const heading = document.createElement('p');
  heading.className = 'usage-detail-heading';
  const date = document.createElement('strong');
  date.textContent = dateFormatter.format(new Date(`${day.key}T00:00:00`));
  heading.appendChild(date);
  if (day.kind === 'estimated' || day.kind === 'visit') {
    const tag = document.createElement('span');
    tag.className = 'usage-detail-tag';
    tag.textContent = day.kind === 'estimated' ? '推估（依練習紀錄）' : '只有開網站紀錄';
    heading.appendChild(tag);
  }

  const lines = [heading];
  const addLine = (text, icon) => {
    const line = document.createElement('p');
    if (icon) line.appendChild(createUsageBadge(icon, ''));
    line.append(text);
    lines.push(line);
    return line;
  };
  const total = Object.values(day.tabs || {}).reduce((sum, seconds) => sum + seconds, 0) + (day.idle || 0);
  if (day.kind === 'measured') {
    addLine(`使用 ${formatUsageDuration(total)} · ${formatUsageClock(day.firstOpen)} 首次開啟`);
  } else if (day.kind === 'estimated') {
    addLine(`練習約 ${formatUsageDuration(total)} · 最早 ${formatUsageClock(day.firstOpen)} 有紀錄`);
  } else if (day.kind === 'visit') {
    addLine(Number.isFinite(day.firstOpen) ? `有開網站 · 最早 ${formatUsageClock(day.firstOpen)} 有紀錄` : '有開網站，但沒有時間資料');
  } else {
    addLine('沒有開網站');
  }

  const parts = [...usageTabs, { id: 'idle', label: '閒置' }]
    .map((tab) => ({ ...tab, seconds: tab.id === 'idle' ? day.idle || 0 : day.tabs?.[tab.id] || 0 }))
    .filter((part) => part.seconds > 0);
  if (parts.length) {
    const list = document.createElement('ul');
    list.className = 'usage-detail-parts';
    parts.forEach((part) => {
      const item = document.createElement('li');
      const swatch = document.createElement('span');
      swatch.className = `kana-stats-swatch usage-color-${part.id}`;
      swatch.setAttribute('aria-hidden', 'true');
      item.append(swatch, `${part.label} ${formatUsageDuration(part.seconds)}`);
      list.appendChild(item);
    });
    lines.push(list);
  }
  const dayAchievements = achievementsByDate[day.key] || [];
  const names = (hidden) => dayAchievements.filter((achievement) => Boolean(achievement.hidden) === hidden).map((achievement) => achievement.name).join('、');
  if (names(false)) addLine(`解鎖成就：${names(false)}`, 'trophy');
  if (names(true)) addLine(`解鎖隱藏成就：${names(true)}`, 'secretTrophy').classList.add('usage-detail-secret');
  if (day.crown) addLine('抽中無敵運', 'crown');
  (day.events || []).forEach((event) => {
    const badge = usageEventBadges[event.id];
    addLine(`觀察筆記特殊背卡：${badge.name}（${event.text}）`, badge.icon);
  });
  detail.replaceChildren(...lines);
}

function renderUsageStatistics() {
  const record = loadUsageRecord();
  const today = record.days[getLocalDateKey(new Date())];
  const todayTotal = getUsageTotalSeconds(today);
  const allTotal = Object.values(record.days).reduce((total, day) => total + getUsageTotalSeconds(day), 0);
  const comment = getUsageComment(record);
  const commentText = document.getElementById('usageComment');
  commentText.textContent = comment.text;
  commentText.dataset.text = comment.text;
  document.getElementById('usageCommentScope').textContent = comment.event
    ? comment.event.label
    : comment.scope === 'today' ? '依今天的紀錄' : '依近 7 天紀錄';
  const card = commentText.closest('.usage-comment');
  ['glitch', 'fire', 'night'].forEach((id) => card.classList.toggle(`usage-comment--${id}`, comment.event?.id === id));
  if (state.currentTab === 'stats' && state.statsSubtab === 'usage' && !document.hidden) markUsageEventSeen(record);
  updateUsageEventReminder();
  document.getElementById('usageToday').textContent = formatUsageDuration(todayTotal);
  document.getElementById('usageFirstOpen').textContent = formatUsageClock(today?.firstOpen);
  document.getElementById('usageIdleRatio').textContent = todayTotal ? `${Math.round(((today.idle || 0) / todayTotal) * 100)}%` : '—';
  document.getElementById('usageTotal').textContent = formatUsageDuration(allTotal);
  document.getElementById('resetUsage').disabled = !Object.keys(record.days).length;

  const legend = document.getElementById('usageLegend');
  legend.replaceChildren(...[...usageTabs, { id: 'idle', label: '閒置' }, { id: 'estimated', label: '推估' }].map((tab) => {
    const item = document.createElement('li');
    const swatch = document.createElement('span');
    swatch.className = `kana-stats-swatch usage-color-${tab.id}`;
    swatch.setAttribute('aria-hidden', 'true');
    item.append(swatch, tab.label);
    return item;
  }));

  const dateKeys = getRecentDateKeys(Number(document.getElementById('usagePeriod').value) || 7);
  const periodDays = dateKeys.map((key) => record.days[key]).filter(Boolean);
  const periodTotal = periodDays.reduce((total, day) => total + getUsageTotalSeconds(day), 0);
  const emptyMessage = '這段期間還沒有使用紀錄。';

  const tabRows = [...usageTabs, { id: 'idle', label: '閒置' }].map((tab) => ({
    label: tab.label,
    color: tab.id,
    total: periodTotal,
    seconds: periodDays.reduce((total, day) => total + (tab.id === 'idle' ? day.idle || 0 : day.tabs?.[tab.id] || 0), 0)
  }));
  renderUsageBars(document.getElementById('usageTabStatistics'), periodTotal ? tabRows : [], emptyMessage);

  const hourRows = usageHourBands.map((band) => ({
    label: band.label,
    total: periodTotal,
    seconds: periodDays.reduce((total, day) => total + (day.hours || []).slice(band.start, band.start + 4).reduce((sum, seconds) => sum + seconds, 0), 0)
  }));
  renderUsageBars(document.getElementById('usageHourStatistics'), periodTotal ? hourRows : [], emptyMessage);

  renderUsageDailyChart(record, dateKeys);
}

function setupUsageTracking() {
  const markActivity = () => {
    usageTracker.lastActivity = Date.now();
  };
  ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart', 'scroll'].forEach((type) => {
    window.addEventListener(type, markActivity, { passive: true, capture: true });
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      releaseUsageLock();
    } else {
      usageTracker.lastTick = Date.now();
      markActivity();
      updateUsageEventReminder();
    }
  });
  window.addEventListener('pagehide', releaseUsageLock);
  window.setInterval(recordUsageTick, usageTickMs);
  if (!document.hidden) {
    const now = new Date();
    const record = loadUsageRecord();
    const day = getUsageDay(record, getLocalDateKey(now));
    if (day.firstOpen == null) {
      day.firstOpen = now.getHours() * 60 + now.getMinutes();
      saveJsonObject(usageRecordKey, record);
    }
  }

  updateUsageEventReminder();
  document.getElementById('usagePeriod').addEventListener('change', renderUsageStatistics);
  document.getElementById('usageDailyChart').addEventListener('click', (event) => {
    const column = event.target.closest('.usage-column');
    if (!column) return;
    state.usageOpenDay = column.dataset.day;
    renderUsageStatistics();
  });

  const resetDialog = document.getElementById('usageResetDialog');
  document.getElementById('resetUsage').addEventListener('click', () => resetDialog.showModal());
  document.getElementById('cancelUsageReset').addEventListener('click', () => resetDialog.close());
  resetDialog.addEventListener('click', (event) => {
    if (event.target === resetDialog) resetDialog.close();
  });
  document.getElementById('confirmUsageReset').addEventListener('click', () => {
    try {
      localStorage.removeItem(usageRecordKey);
      localStorage.removeItem(usageCommentKey);
      localStorage.removeItem(usageEventSeenKey);
    } catch {}
    state.usageOpenDay = null;
    resetDialog.close();
    renderUsageStatistics();
  });
}
