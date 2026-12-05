// 聊天：網站裡的角色每天傳來一段對話，使用者從 2～5 個日文選項中回覆，角色依選項接話（劇本式）。
// 角色與劇本在 data/chat/；頭像在 assets/avatars/。
// 排在 js/usage-time.js 之後、app.js 之前載入；setupChat 由 app.js 的 init 呼叫。
// 入口：右上角的聊天按鈕，打開手機樣式的對話框（#chatDialog）。

// v1 是測試期的紀錄，2026-11-23 依使用者要求重置：改用 v2，載入時刪掉 v1。
const chatStateKey = 'kana-chat-state-v2';
const chatLegacyStateKeys = ['kana-chat-state-v1'];
const chatPrefsKey = 'kana-chat-prefs-v1';

// 外觀選項（存在 chatPrefsKey；只影響聊天畫面）。
const chatLayouts = [
  { id: 'messenger', label: '通訊' },
  { id: 'lake', label: '湖畔' },
  { id: 'letter', label: '信紙' },
  { id: 'pixel', label: '像素' }
];
const chatFonts = [
  { id: 'default', label: '預設' },
  { id: 'textbook', label: '教科書' },
  { id: 'mincho', label: '明朝' },
  { id: 'gothic', label: 'UD 黑體' },
  { id: 'rounded', label: '圓體' } // 專案內附的字型檔（assets/fonts/），不靠裝置內建
];
const chatSpeeds = [
  { id: 'normal', label: '一般' },
  { id: 'fast', label: '快' },
  { id: 'instant', label: '立即' }
];
const chatDefaultPrefs = { layout: 'messenger', font: 'default', speed: 'normal', translation: false, furigana: true };

// 「輸入中…」的時間：依句子長短，快速模式乘上倍率。
const chatTypingBaseMs = 650;
const chatTypingPerCharMs = 45;
const chatTypingMaxMs = 2300;
const chatSpeedFactor = { normal: 1, fast: 0.4, instant: 0 };

const chatView = {
  characterId: null,
  token: 0, // 每次重畫加一，讓舊的動畫計時器自動作廢
  busy: false
};

// ---- 資料 ----

function getChatCharacters() {
  return window.chatData?.characters || [];
}

function getChatCharacter(id) {
  return getChatCharacters().find((character) => character.id === id) || null;
}

function getChatScript(id) {
  return (window.chatData?.scripts || []).find((script) => script.id === id) || null;
}

function getChatScriptsOf(characterId) {
  return (window.chatData?.scripts || [])
    .filter((script) => script.characterId === characterId)
    .sort((a, b) => (a.order || 0) - (b.order || 0));
}

function loadChatState() {
  const saved = loadJsonObject(chatStateKey) || {};
  // 對話與紀錄的內層壞掉（null、缺 log）時略過那一筆，不讓聊天整個起不來（健檢 D-02）
  const conversations = filterObjectEntries(saved.conversations, isPlainObject);
  Object.values(conversations).forEach((conversation) => {
    conversation.log = Array.isArray(conversation.log) ? conversation.log.filter(isPlainObject) : [];
  });
  return {
    conversations,
    lastPickDate: isDateKeyString(saved.lastPickDate) ? saved.lastPickDate : '',
    lastCharacterId: saved.lastCharacterId || ''
  };
}

function saveChatState(state) {
  saveJsonObject(chatStateKey, state);
}

function loadChatPrefs() {
  const saved = loadJsonObject(chatPrefsKey) || {};
  const prefs = { ...chatDefaultPrefs, ...saved };
  if (!chatLayouts.some((item) => item.id === prefs.layout)) prefs.layout = chatDefaultPrefs.layout;
  if (!chatFonts.some((item) => item.id === prefs.font)) prefs.font = chatDefaultPrefs.font;
  if (!chatSpeeds.some((item) => item.id === prefs.speed)) prefs.speed = chatDefaultPrefs.speed;
  return prefs;
}

function saveChatPrefs(prefs) {
  saveJsonObject(chatPrefsKey, prefs);
}

// 解鎖條件的種類：data/chat/chat-characters.js 的 unlock 只能用這裡的鍵。新增種類時加在這裡。
const chatUnlockChecks = {
  fish: (fishId) => (loadFishingRecords().fish[fishId]?.count || 0) > 0,
  casts: (count) => loadFishingRecords().casts >= count,
  bottles: (count) => loadDriftBottleRecords().found >= count,
  fullMoon: () => {
    const lunarDay = getFishingLunarDay(new Date());
    return lunarDay >= 13 && lunarDay <= 17;
  }
};
const reportedChatUnlockErrors = new Set();

// 解鎖條件寫在 data/chat/chat-characters.js；聊過一次就一直算解鎖（滿月過了也能看紀錄）。
// 條件種類打錯時角色會一直鎖住，所以在主控台報錯一次（健檢 B-09）。
function isChatCharacterUnlocked(character) {
  const unlock = character.unlock;
  if (!unlock) return true;
  if (Object.values(loadChatState().conversations).some((conversation) => conversation.characterId === character.id)) return true;
  const [type, value] = Object.entries(unlock)[0] || [];
  const check = chatUnlockChecks[type];
  if (!check) {
    if (!reportedChatUnlockErrors.has(character.id)) {
      reportedChatUnlockErrors.add(character.id);
      console.error(`聊天角色「${character.id}」的解鎖條件 ${JSON.stringify(unlock)} 不認得，可用的種類：${Object.keys(chatUnlockChecks).join('、')}。`);
    }
    return false;
  }
  return check(value);
}

// 「認識了」＝ 對方至少有一段話完整送達（第一話開頭就是自我介紹）。之前一律以「？？？」表示。
function isChatCharacterKnown(character, state = loadChatState()) {
  return Object.values(state.conversations).some((conversation) => conversation.characterId === character.id
    && (conversation.replay || conversation.log.some((entry) => entry.type === 'in')));
}

// locked：還沒達成條件；ready：條件達成、還沒傳訊息或訊息還沒看；known：已經認識。
function getChatCharacterStatus(character, state = loadChatState()) {
  if (isChatCharacterKnown(character, state)) return 'known';
  return isChatCharacterUnlocked(character) ? 'ready' : 'locked';
}

function getChatDisplayName(character, state) {
  return getChatCharacterStatus(character, state) === 'known' ? character.name : '？？？';
}

function getChatConversationsOf(state, characterId) {
  return Object.entries(state.conversations)
    .filter(([, conversation]) => conversation.characterId === characterId)
    .map(([scriptId, conversation]) => ({ scriptId, ...conversation }))
    .sort((a, b) => (a.startedAt || 0) - (b.startedAt || 0));
}

function getNextChatScript(characterId, state) {
  return getChatScriptsOf(characterId).find((script) => !state.conversations[script.id]) || null;
}

// 沒聊完的對話要劇本與進度節點都還在才算數（健檢 D-03）：劇本或節點被改名、刪掉時，
// 這段對話接不下去，不能擋住每天的新對話，也不亮紅點。
function isChatConversationAlive(scriptId, conversation) {
  return Boolean(getChatScript(scriptId)?.nodes?.[conversation.cursor]);
}

// 每天派送的、還沒聊完的對話（重看中的不算，不會擋住每天的新訊息）。
function getOpenChatConversation(state) {
  const entry = Object.entries(state.conversations).find(([scriptId, conversation]) => !conversation.done && !conversation.replay
    && isChatConversationAlive(scriptId, conversation));
  return entry ? { scriptId: entry[0], ...entry[1] } : null;
}

// 有還沒送達的訊息（新對話、或上次離開時角色還在輸入）。重看是使用者自己開始的，不亮紅點。
// conversation 要帶 scriptId（getChatConversationsOf 的結果）。
function isChatConversationUnread(conversation) {
  return Boolean(conversation && !conversation.done && !conversation.delivered && !conversation.replay
    && isChatConversationAlive(conversation.scriptId, conversation));
}

function hasChatReplayInProgress(state, characterId) {
  return Object.values(state.conversations).some((conversation) => conversation.characterId === characterId && conversation.replay && !conversation.done);
}

function hasUnreadChat() {
  return Object.entries(loadChatState().conversations).some(([scriptId, conversation]) => isChatConversationUnread({ scriptId, ...conversation }));
}

// 每天最多一段新對話：還有沒聊完的就繼續那段（不累積）；今天已經來過就不再挑。
// 沒有可聊的角色時不記下今天，之後解鎖角色（例如剛釣到墨鏡魚）當天就會收到訊息。
function ensureTodayChat() {
  const state = loadChatState();
  const today = getLocalDateKey(new Date());
  // lastPickDate 比今天晚表示電腦時間往回調過，不再派送（健檢 E-06）。日期字串可以直接比大小。
  if (getOpenChatConversation(state) || state.lastPickDate >= today) return state;

  // 正在重看某一話的角色今天先跳過，免得同一位角色同時有兩段沒聊完的對話。
  const candidates = getChatCharacters().filter((character) => isChatCharacterUnlocked(character)
    && getNextChatScript(character.id, state)
    && !hasChatReplayInProgress(state, character.id));
  if (!candidates.length) return state;

  // 盡量不和上一位重複；還沒聊過的角色機率加倍。
  const pool = candidates.length > 1 ? candidates.filter((character) => character.id !== state.lastCharacterId) : candidates;
  const weightOf = (character) => (getChatConversationsOf(state, character.id).length ? 1 : 2);
  let roll = Math.random() * pool.reduce((sum, character) => sum + weightOf(character), 0);
  const character = pool.find((item) => (roll -= weightOf(item)) < 0) || pool[0];
  const script = getNextChatScript(character.id, state);

  state.conversations[script.id] = {
    characterId: character.id,
    date: today,
    startedAt: Date.now(),
    cursor: script.start,
    delivered: false,
    log: [],
    done: false
  };
  state.lastPickDate = today;
  state.lastCharacterId = character.id;
  saveChatState(state);
  broadcastAnnouncement(isChatCharacterKnown(character, state)
    ? `💬 ${character.name}傳來一則訊息，點右上角的聊天按鈕看看吧！`
    : '💬 有個陌生人傳來一則訊息……點右上角的聊天按鈕看看吧！');
  return state;
}

// 其他系統（例如釣到新魚）可能讓角色解鎖：重新檢查今天的訊息與紅點。
function refreshChatAvailability() {
  ensureTodayChat();
  updateChatReminders();
  if (isChatPanelVisible()) renderChat();
}

// ---- 文字 ----

const chatRubyPattern = /([㐀-䶿一-鿿々〆ヶ]+)\[([^\]]+)\]/gu;

function getChatPlainText(text) {
  return text.replace(chatRubyPattern, '$1');
}

// 把「漢字[よみ]」轉成 <ruby>。
function renderChatRuby(element, text) {
  const nodes = [];
  let last = 0;
  for (const match of text.matchAll(chatRubyPattern)) {
    if (match.index > last) nodes.push(document.createTextNode(text.slice(last, match.index)));
    const ruby = document.createElement('ruby');
    const annotation = document.createElement('rt');
    annotation.textContent = match[2];
    ruby.append(match[1], annotation);
    nodes.push(ruby);
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push(document.createTextNode(text.slice(last)));
  element.replaceChildren(...nodes);
}

// 一個節點拆成幾個泡泡：ja 與 zh 段數一致才逐段配對，否則整段放在同一個泡泡。
function getChatNodeLines(node) {
  const ja = node.ja.split('\n');
  const zh = (node.zh || '').split('\n');
  if (ja.length === zh.length) return ja.map((text, index) => ({ ja: text, zh: zh[index] }));
  return [{ ja: node.ja, zh: node.zh || '' }];
}

function formatChatTime(timestamp) {
  const date = new Date(timestamp);
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

function formatChatDate(dateKey) {
  if (!isDateKeyString(dateKey)) return '';
  const [, month, day] = dateKey.split('-').map(Number);
  return `${month} 月 ${day} 日`;
}

// ---- 畫面元件 ----

const chatIconPaths = {
  speak: 'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4ZM15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11',
  translate: 'M4 5h8M8 3v2m2.5 0c-.7 3.6-3 6.4-6 7.8M6 8.5c1 1.6 2.5 3 4.3 3.8M13 21l4-10 4 10m-6.8-3.5h5.6'
};

function createChatIcon(path) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const shape = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  shape.setAttribute('d', path);
  svg.appendChild(shape);
  return svg;
}

function createChatAvatar(character, className = '') {
  const avatar = document.createElement('span');
  avatar.className = `chat-avatar ${className}`.trim();
  const fishAvatar = character && !character.avatar && character.avatarFish ? getChatFishAvatar(character.avatarFish) : '';
  const status = character ? getChatCharacterStatus(character) : 'locked';
  if (status !== 'known') {
    // 還沒認識：一律是「？」；條件已達成的（ready）亮一點、帶小光點。
    avatar.classList.add(status === 'ready' ? 'is-ready' : 'is-locked');
    avatar.textContent = '?';
  } else if (character?.avatar || fishAvatar) {
    const image = document.createElement('img');
    image.src = character.avatar || fishAvatar;
    image.alt = '';
    avatar.appendChild(image);
  } else if (character?.avatarEmoji) {
    // 還沒有頭像圖檔：emoji 放在單色圓底上
    avatar.classList.add('is-emoji');
    avatar.style.background = character.avatarColor || '';
    avatar.textContent = character.avatarEmoji;
  } else {
    avatar.classList.add('is-locked');
    avatar.textContent = '?';
  }
  return avatar;
}

// 暫代頭像：把釣魚圖鑑的像素圖畫在淺色圓底上，轉成圖片網址（每種魚只畫一次）。
const chatFishAvatarCache = new Map();

function getChatFishAvatar(fishId) {
  if (chatFishAvatarCache.has(fishId)) return chatFishAvatarCache.get(fishId);
  const fish = (window.fishData?.fish || []).find((item) => item.id === fishId);
  if (!fish) return '';
  const sprite = getFishingSpriteCanvas(fish.sprite);
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d');
  const gradient = context.createRadialGradient(size / 2, size / 2, 8, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, '#eef8ff');
  gradient.addColorStop(1, '#b9dff0');
  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);
  const scale = Math.floor((size * 0.78) / Math.max(sprite.width, sprite.height)) || 1;
  context.imageSmoothingEnabled = false;
  context.drawImage(sprite, (size - sprite.width * scale) / 2, (size - sprite.height * scale) / 2, sprite.width * scale, sprite.height * scale);
  const url = canvas.toDataURL('image/png');
  chatFishAvatarCache.set(fishId, url);
  return url;
}

function createChatToolButton(kind, label, onClick) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `chat-tool chat-tool--${kind}`;
  button.setAttribute('aria-label', label);
  button.title = label;
  button.appendChild(createChatIcon(chatIconPaths[kind]));
  button.addEventListener('click', onClick);
  return button;
}

// 一個泡泡：日文（含標音）＋翻譯＋小工具列（播放、翻譯、時間）。
function createChatBubble(line, direction, timestamp, options = {}) {
  const bubble = document.createElement('div');
  bubble.className = `chat-bubble chat-bubble--${direction}`;

  const text = document.createElement('p');
  text.className = 'chat-text';
  text.lang = 'ja';
  renderChatRuby(text, line.ja);
  bubble.appendChild(text);

  const translation = document.createElement('p');
  translation.className = 'chat-translation';
  translation.textContent = line.zh;
  bubble.appendChild(translation);

  const meta = document.createElement('div');
  meta.className = 'chat-meta';
  meta.appendChild(createChatToolButton('speak', '播放日文', () => speakJapanese(getChatPlainText(line.ja))));
  if (line.zh) {
    meta.appendChild(createChatToolButton('translate', '顯示／隱藏翻譯', () => {
      bubble.classList.toggle('show-translation');
    }));
  }
  const time = document.createElement('time');
  time.className = 'chat-time';
  time.textContent = formatChatTime(timestamp);
  meta.appendChild(time);
  if (direction === 'out') {
    const read = document.createElement('span');
    read.className = `chat-read${options.read ? '' : ' is-pending'}`;
    read.textContent = '已讀';
    meta.appendChild(read);
  }
  bubble.appendChild(meta);
  return bubble;
}

// 同一方連續的泡泡放在同一列，頭像只出現一次。
function createChatGroup(direction, character) {
  const group = document.createElement('div');
  group.className = `chat-group chat-group--${direction}`;
  if (direction === 'in') group.appendChild(createChatAvatar(character, 'chat-group-avatar'));
  const stack = document.createElement('div');
  stack.className = 'chat-stack';
  if (direction === 'in') {
    const name = document.createElement('span');
    name.className = 'chat-sender';
    name.textContent = character ? getChatDisplayName(character) : '';
    stack.appendChild(name);
  }
  group.appendChild(stack);
  return group;
}

function createChatTyping(character) {
  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble chat-bubble--in chat-typing';
  bubble.setAttribute('aria-label', `${getChatDisplayName(character)}輸入中`);
  for (let index = 0; index < 3; index += 1) bubble.appendChild(document.createElement('span'));
  return bubble;
}

function createChatDivider(text) {
  const divider = document.createElement('p');
  divider.className = 'chat-divider';
  divider.textContent = text;
  return divider;
}

// ---- 特殊呈現（節點的選用欄位；沒有寫就照一般泡泡與選項） ----

// 照片：node.image = { src, alt, after }，插在第 after 句之後（省略則放在最後）。
// 卡片：node.cards = [{ type, after, ... }]，和照片一樣插在第 after 句之後（省略則放在最後）。
// 一個節點拆成依序出現的片段：台詞 { ja, zh }、照片 { image }、卡片 { card }。
function getChatNodeParts(node) {
  const lines = getChatNodeLines(node);
  const inserts = [];
  if (node.image?.src) inserts.push({ after: node.image.after, part: { image: node.image } });
  (node.cards || []).forEach((card) => inserts.push({ after: card.after, part: { card } }));
  const clamp = (after) => (Number.isInteger(after) ? Math.max(0, Math.min(lines.length, after)) : lines.length);
  const parts = [];
  for (let index = 0; index <= lines.length; index += 1) {
    inserts.filter((insert) => clamp(insert.after) === index).forEach((insert) => parts.push(insert.part));
    if (index < lines.length) parts.push(lines[index]);
  }
  return parts;
}

function createChatPartBubble(part, timestamp) {
  return part.image ? createChatImageBubble(part.image, timestamp) : createChatBubble(part, 'in', timestamp);
}

// 照片泡泡：點一下放大；載入失敗時改顯示說明文字，不影響後面的對話與選項。
function createChatImageBubble(image, timestamp) {
  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble chat-bubble--in chat-bubble--image';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'chat-photo';
  button.setAttribute('aria-label', `放大照片：${image.alt || ''}`);
  const img = document.createElement('img');
  img.src = image.src;
  img.alt = image.alt || '';
  // 縮圖預設裁成 3:2；ratio（例如 '1 / 1'）可以改成照片本身的比例。
  if (image.ratio) img.style.aspectRatio = image.ratio;
  img.addEventListener('error', () => {
    const fallback = document.createElement('p');
    fallback.className = 'chat-photo-missing';
    fallback.textContent = `（照片無法顯示）${image.alt || ''}`;
    button.replaceWith(fallback);
  });
  button.appendChild(img);
  button.addEventListener('click', () => openChatPhoto(image));
  // 有標題時畫成框起來的卡片（例如湖之精靈的「湖の記憶」）：標題在上、說明在下，日文附翻譯。
  if (image.title) {
    bubble.classList.add('chat-bubble--framed', `chat-frame--${image.frame || 'plain'}`);
    bubble.appendChild(createChatCardText('chat-frame-title', image.title, image.titleZh));
  }
  bubble.appendChild(button);
  if (image.caption) bubble.appendChild(createChatCardText('chat-frame-caption', image.caption, image.captionZh));
  const meta = document.createElement('div');
  meta.className = 'chat-meta';
  const time = document.createElement('time');
  time.className = 'chat-time';
  time.textContent = formatChatTime(timestamp);
  meta.appendChild(time);
  bubble.appendChild(meta);
  return bubble;
}

// 放大檢視：另開一個對話框疊在聊天上面；點任何地方或按 Esc 只關掉照片，聊天留著。
function openChatPhoto(image) {
  let viewer = document.getElementById('chatPhotoViewer');
  if (!viewer) {
    viewer = document.createElement('dialog');
    viewer.id = 'chatPhotoViewer';
    viewer.className = 'chat-photo-viewer';
    viewer.setAttribute('aria-label', '照片');
    // 替代文字只放在 alt（不顯示成圖說），免得先說破 a1 要玩家自己發現的線索。
    viewer.innerHTML = '<figure><img alt=""></figure><p class="chat-photo-hint">點一下或按 Esc 關閉</p>';
    viewer.addEventListener('click', () => viewer.close());
    document.body.appendChild(viewer);
  }
  const img = viewer.querySelector('img');
  img.src = image.src;
  img.alt = image.alt || '';
  viewer.showModal();
}

function isChatMotionReduced() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// 系統訊息：node.system = { text, zh, tone, position }，position 是 'before'（在台詞前）或 'after'（預設，在台詞後）。
function getChatNodeSystem(node, position) {
  const system = node?.system;
  if (!system) return null;
  return (system.position || 'after') === position ? system : null;
}

function createChatSystemNote(system, node, isNew = false) {
  const note = document.createElement('div');
  note.className = `chat-system chat-system--${system.tone || 'info'}`;
  if (node.effect === 'glitch') note.classList.add('chat-system--glitch');
  if (isNew) note.classList.add('is-new');
  note.setAttribute('role', 'status');
  const text = document.createElement('strong');
  renderChatRuby(text, system.text);
  note.appendChild(text);
  if (system.zh) {
    const translation = document.createElement('span');
    translation.textContent = system.zh;
    note.appendChild(translation);
  }
  return note;
}

// ---- 卡片（node.cards）：分析報告、運動計時器、模擬新聞、贈禮 ----
// 卡片內容都是劇本寫好的固定資料；新出現時才播動畫，回頭看紀錄、打字速度「立即」或減少動態效果時直接顯示結果。

// 一行日文（可標音）加一行中文小字。
function createChatCardText(className, ja, zh) {
  const wrap = document.createElement('div');
  wrap.className = className;
  const text = document.createElement('p');
  text.className = 'chat-card-ja';
  text.lang = 'ja';
  renderChatRuby(text, ja);
  wrap.appendChild(text);
  if (zh) {
    const translation = document.createElement('p');
    translation.className = 'chat-card-zh';
    translation.textContent = zh;
    wrap.appendChild(translation);
  }
  return wrap;
}

function createChatCardLabel(text, extra) {
  const head = document.createElement('div');
  head.className = 'chat-card-head';
  const label = document.createElement('span');
  label.className = 'chat-card-label';
  label.textContent = text;
  head.appendChild(label);
  if (extra) head.appendChild(extra);
  return head;
}

function shouldAnimateChatCard() {
  return loadChatPrefs().speed !== 'instant' && !isChatMotionReduced();
}

// 回傳 { element, play(token) }；play 等動畫（或贈禮的「收下」）結束才繼續送下一句。
function createChatCard(card, isNew = false) {
  const build = {
    report: createChatReportCard,
    timer: createChatTimerCard,
    news: createChatNewsCard,
    gift: createChatGiftCard,
    wave: createChatWaveCard,
    wish: createChatWishCard,
    wishFlip: createChatWishFlipCard,
    letter: createChatLetterCard,
    compare: createChatCompareCard
  }[card.type];
  const result = build ? build(card, isNew && shouldAnimateChatCard()) : { element: document.createElement('div') };
  result.element.classList.add('chat-card', `chat-card--${card.type}`);
  if (isNew) result.element.classList.add('is-new');
  return { element: result.element, play: result.play || (() => Promise.resolve()) };
}

// 分析報告：{ type: 'report', title, subject, subjectZh, rows: [{ label, zh, value }], total: { label, zh, value }, fields: [{ label, value }], zh }
// rows 畫成 0～100 的長條；fields 是等寬字的「項目：值」（漂流瓶幽靈的文字分析）。
function createChatReportCard(card, animate) {
  const element = document.createElement('div');
  const status = document.createElement('span');
  status.className = 'chat-report-status';
  status.textContent = animate ? 'ANALYZING…' : 'COMPLETE';
  element.appendChild(createChatCardLabel(card.title || 'ANALYSIS REPORT', status));
  if (card.subject) element.appendChild(createChatCardText('chat-report-subject', card.subject, card.subjectZh));

  const bars = [];
  if (card.rows?.length) {
    const list = document.createElement('dl');
    list.className = 'chat-report-rows';
    card.rows.forEach((row) => {
      const term = document.createElement('dt');
      term.lang = 'ja';
      renderChatRuby(term, row.label);
      if (row.zh) {
        const zh = document.createElement('small');
        zh.textContent = row.zh;
        term.appendChild(zh);
      }
      const value = document.createElement('dd');
      const bar = document.createElement('span');
      bar.className = 'chat-report-bar';
      const fill = document.createElement('span');
      fill.style.width = animate ? '0%' : `${Math.min(100, row.value)}%`;
      bar.appendChild(fill);
      const number = document.createElement('b');
      number.textContent = String(row.value);
      value.append(bar, number);
      list.append(term, value);
      bars.push({ fill, value: Math.min(100, row.value) });
    });
    element.appendChild(list);
  }
  if (card.total) {
    const total = document.createElement('p');
    total.className = 'chat-report-total';
    const label = document.createElement('span');
    label.lang = 'ja';
    renderChatRuby(label, card.total.label);
    const number = document.createElement('b');
    number.textContent = String(card.total.value);
    total.appendChild(label);
    if (card.total.zh) {
      const zh = document.createElement('small');
      zh.textContent = card.total.zh;
      total.appendChild(zh);
    }
    total.appendChild(number);
    element.appendChild(total);
  }
  if (card.fields?.length) {
    const fields = document.createElement('dl');
    fields.className = 'chat-report-fields';
    card.fields.forEach((field) => {
      const term = document.createElement('dt');
      term.textContent = field.label;
      const value = document.createElement('dd');
      value.textContent = field.value;
      fields.append(term, value);
    });
    element.appendChild(fields);
  }
  if (card.zh) {
    const note = document.createElement('p');
    note.className = 'chat-card-zh';
    note.textContent = card.zh;
    element.appendChild(note);
  }

  const play = async (token) => {
    if (!animate) return;
    await chatWait(60, token);
    bars.forEach((bar) => { bar.fill.style.width = `${bar.value}%`; });
    await chatWait(900 * (chatSpeedFactor[loadChatPrefs().speed] ?? 1), token);
    status.textContent = 'COMPLETE';
  };
  return { element, play };
}

function formatChatClock(seconds) {
  const whole = Math.floor(seconds);
  return `${String(Math.floor(whole / 60)).padStart(2, '0')}:${String(whole % 60).padStart(2, '0')}`;
}

// 運動計時器：{ type: 'timer', title, titleZh, target: 秒, stopAt: 秒, reason, reasonZh }
// 自動開始（使用者決定，不用按），固定在 stopAt 秒停下；可點卡片略過。不記成績，也沒有失敗。
function createChatTimerCard(card, animate) {
  const element = document.createElement('div');
  element.appendChild(createChatCardLabel('TIMER'));
  if (card.title) element.appendChild(createChatCardText('chat-timer-title', card.title, card.titleZh));
  const clock = document.createElement('p');
  clock.className = 'chat-timer-clock';
  const now = document.createElement('b');
  const target = document.createElement('span');
  target.textContent = ` / ${formatChatClock(card.target)}`;
  clock.append(now, target);
  const bar = document.createElement('span');
  bar.className = 'chat-report-bar chat-timer-bar';
  const fill = document.createElement('span');
  bar.appendChild(fill);
  const result = document.createElement('div');
  result.className = 'chat-timer-result';
  const percent = Math.round((card.stopAt / card.target) * 100);
  const summary = document.createElement('p');
  summary.className = 'chat-timer-summary';
  summary.textContent = `STOP · ${percent}%`;
  result.appendChild(summary);
  if (card.reason) result.appendChild(createChatCardText('chat-timer-reason', card.reason, card.reasonZh));
  element.append(clock, bar, result);

  const show = (seconds) => {
    now.textContent = formatChatClock(seconds);
    fill.style.width = `${Math.min(100, (seconds / card.target) * 100)}%`;
  };
  const finish = () => {
    show(card.stopAt);
    element.classList.add('is-stopped');
  };
  if (!animate) {
    finish();
    return { element };
  }
  show(0);
  let skipped = false;
  element.title = '點一下略過';
  element.addEventListener('click', () => { skipped = true; }, { once: true });
  const play = async (token) => {
    const duration = card.stopAt * 1000 * (chatSpeedFactor[loadChatPrefs().speed] ?? 1);
    const start = performance.now();
    while (!skipped && performance.now() - start < duration) {
      show(((performance.now() - start) / duration) * card.stopAt);
      await chatWait(100, token);
    }
    finish();
    await chatWait(skipped ? 0 : 500, token);
  };
  return { element, play };
}

// 模擬新聞：{ type: 'news', title, titleZh, lines: [{ ja, zh }], note: { ja, zh } }
// 只是聊天裡的卡片，不會觸發大喇叭。
function createChatNewsCard(card) {
  const element = document.createElement('div');
  const wave = document.createElement('span');
  wave.className = 'chat-news-wave';
  wave.setAttribute('aria-hidden', 'true');
  for (let index = 0; index < 7; index += 1) wave.appendChild(document.createElement('i'));
  const head = createChatCardLabel('NEWS', wave);
  const speak = createChatToolButton('speak', '播放日文', () => {
    speakJapanese(card.lines.map((line) => getChatPlainText(line.ja)).join(''));
  });
  head.appendChild(speak);
  element.appendChild(head);
  if (card.title) element.appendChild(createChatCardText('chat-news-title', card.title, card.titleZh));
  (card.lines || []).forEach((line) => element.appendChild(createChatCardText('chat-news-line', line.ja, line.zh)));
  if (card.note) element.appendChild(createChatCardText('chat-news-note', card.note.ja, card.note.zh));
  return { element };
}

// 波形：{ type: 'wave', title, series: [{ kind, label, labelZh }], result, resultZh, alt }
// kind 是 unknown（未知訊號）／radio（廣播）／water（水聲），都是寫死的示意波形，不是真的測量，也不用麥克風或 AI。
// alt 是給螢幕閱讀器的文字替代。新出現時線條由左往右畫出。
const chatWaveShapes = {
  unknown: (x) => 0.5 * Math.sin(x * 0.9) + 0.28 * Math.sin(x * 2.7 + 1) + 0.14 * Math.sin(x * 7.3 + 0.4) * Math.cos(x * 0.31),
  radio: (x) => 0.5 * Math.sin(x * 0.9) + 0.22 * Math.sin(x * 5.2),
  water: (x) => 0.55 * Math.sin(x * 0.45 + 0.6) + 0.2 * Math.sin(x * 2.7 + 1)
};

function createChatWaveCard(card, animate) {
  const element = document.createElement('div');
  element.appendChild(createChatCardLabel(card.title || 'SIGNAL'));
  const width = 240;
  const height = 72;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.setAttribute('class', 'chat-wave-graph');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', card.alt || '');
  const axis = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  Object.entries({ x1: 0, x2: width, y1: height / 2, y2: height / 2, class: 'chat-wave-axis' }).forEach(([key, value]) => axis.setAttribute(key, value));
  svg.appendChild(axis);
  const legend = document.createElement('ul');
  legend.className = 'chat-wave-legend';
  (card.series || []).forEach((series) => {
    const shape = chatWaveShapes[series.kind] || chatWaveShapes.unknown;
    const points = [];
    for (let x = 0; x <= width; x += 3) points.push(`${x},${(height / 2 - shape(x / 12) * (height / 2 - 6)).toFixed(1)}`);
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    line.setAttribute('points', points.join(' '));
    line.setAttribute('class', `chat-wave-line chat-wave-line--${series.kind}`);
    line.setAttribute('pathLength', '1');
    svg.appendChild(line);
    const item = document.createElement('li');
    item.className = `chat-wave-key--${series.kind}`;
    item.append(series.label || series.kind);
    if (series.labelZh) {
      const zh = document.createElement('small');
      zh.textContent = series.labelZh;
      item.appendChild(zh);
    }
    legend.appendChild(item);
  });
  element.append(svg, legend);
  if (card.result) element.appendChild(createChatCardText('chat-wave-result', card.result, card.resultZh));
  if (!animate) return { element };
  element.classList.add('is-drawing');
  const play = async (token) => {
    await chatWait(1000, token);
    element.classList.remove('is-drawing');
  };
  return { element, play };
}

// 願望紙條：{ type: 'wish', author, authorZh, ja, zh, back: { ja, zh }, crease }（湖之精靈第五話）。
// 有 back 的紙條：新出現時只有正面，等後面的 wishFlip 卡翻面；回頭看紀錄時正反兩面都直接顯示。crease 是摺痕。
function createChatWishCard(card, isNew) {
  const element = document.createElement('div');
  if (card.crease) element.classList.add('is-creased');
  const face = (side, ja, zh) => {
    const part = createChatCardText(`chat-wish-face chat-wish-face--${side}`, ja, zh);
    if (card.back) {
      const tag = document.createElement('span');
      tag.className = 'chat-wish-side';
      tag.textContent = side === 'front' ? 'おもて · 正面' : 'うら · 背面';
      part.prepend(tag);
    }
    return part;
  };
  element.appendChild(face('front', card.ja, card.zh));
  let back = null;
  if (card.back) {
    back = face('back', card.back.ja, card.back.zh);
    if (isNew) back.classList.add('hidden');
    element.appendChild(back);
  }
  if (card.author) element.appendChild(createChatCardText('chat-wish-author', `— ${card.author}`, card.authorZh ? `— ${card.authorZh}` : ''));
  // 給 wishFlip 卡呼叫：animated 時整張紙條轉一圈，轉到一半顯示背面；否則直接展開。
  element.chatFlip = async (animated, token) => {
    if (!back || !back.classList.contains('hidden')) return;
    if (animated) {
      element.classList.add('is-flipping');
      await chatWait(260, token);
    }
    back.classList.remove('hidden');
    if (animated) {
      await chatWait(260, token);
      element.classList.remove('is-flipping');
    }
    scrollChatToBottom();
  };
  return { element };
}

// 翻面提示：{ type: 'wishFlip' }，翻的是對話裡最後一張願望紙條。停在這裡等使用者按「翻面」或「直接看背面」
// （後者不播動畫，給不方便看動畫的人），翻完才接著說下一句。回頭看紀錄時不顯示（紙條已經是兩面都顯示）。
function createChatWishFlipCard(card, isNew) {
  const element = document.createElement('div');
  if (!isNew) {
    element.hidden = true;
    return { element };
  }
  element.appendChild(createChatCardText('chat-wish-flip-hint', card.ja || '裏[うら]にも何[なに]か書[か]いてある……', card.zh || '紙的背面好像也寫了字……'));
  const actions = document.createElement('div');
  actions.className = 'chat-gift-actions';
  let flipped = false;
  let pending = null;
  const flip = (animated) => {
    if (pending) return;
    actions.querySelectorAll('button').forEach((button) => { button.disabled = true; });
    const wish = [...document.querySelectorAll('#chatLog .chat-card--wish')].pop();
    pending = (wish?.chatFlip?.(animated && !isChatMotionReduced(), chatView.token) || Promise.resolve())
      .catch(() => {})
      .then(() => {
        flipped = true;
        element.classList.add('is-done');
      });
  };
  const turn = document.createElement('button');
  turn.type = 'button';
  turn.className = 'chat-gift-button chat-gift-button--take';
  turn.textContent = '↻ 翻面';
  turn.addEventListener('click', () => flip(true));
  const open = document.createElement('button');
  open.type = 'button';
  open.className = 'chat-gift-button';
  open.textContent = '直接看背面';
  open.addEventListener('click', () => flip(false));
  actions.append(turn, open);
  element.appendChild(actions);
  const play = async (token) => {
    scrollChatToBottom();
    while (!flipped) await chatWait(150, token);
    await chatWait(loadChatPrefs().speed === 'instant' ? 0 : 400, token);
  };
  return { element, play };
}

// 舊信閱讀卡：{ type: 'letter', image, alt, number, title, titleZh, ja, zh, signature }（漂流瓶幽靈第五話）。
// 信件正文一定用文字（不只放圖），預設收合，按「讀信」展開、再按收合；不會擋住後面的對話。
function createChatLetterCard(card) {
  const element = document.createElement('div');
  const number = document.createElement('span');
  number.className = 'chat-letter-number';
  number.textContent = card.number ? `No. ${card.number}` : '';
  element.appendChild(createChatCardLabel('LETTER', number));
  if (card.image) {
    const photo = document.createElement('button');
    photo.type = 'button';
    photo.className = 'chat-photo chat-letter-photo';
    photo.setAttribute('aria-label', `放大圖片：${card.alt || ''}`);
    const img = document.createElement('img');
    img.src = card.image;
    img.alt = card.alt || '';
    img.addEventListener('error', () => photo.remove());
    photo.appendChild(img);
    photo.addEventListener('click', () => openChatPhoto({ src: card.image, alt: card.alt }));
    element.appendChild(photo);
  }
  if (card.title) element.appendChild(createChatCardText('chat-gift-title', card.title, card.titleZh));
  const body = document.createElement('div');
  body.className = 'chat-letter-body hidden';
  body.id = `chatLetter${Math.random().toString(36).slice(2, 8)}`;
  body.append(createChatCardText('chat-letter-text', card.ja, card.zh));
  if (card.signature) {
    const signature = document.createElement('p');
    signature.className = 'chat-letter-signature';
    signature.textContent = `— ${card.signature}`;
    body.appendChild(signature);
  }
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'chat-gift-button';
  toggle.setAttribute('aria-controls', body.id);
  toggle.setAttribute('aria-expanded', 'false');
  toggle.textContent = '讀信';
  toggle.addEventListener('click', () => {
    const open = body.classList.toggle('hidden') === false;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '收合' : '讀信';
  });
  const actions = document.createElement('div');
  actions.className = 'chat-gift-actions';
  actions.appendChild(toggle);
  element.append(actions, body);
  return { element };
}

// 字跡比對：{ type: 'compare', text, columns: [{ label, labelZh, style }], note, noteZh }（漂流瓶幽靈第五話 b1）。
// 兩欄寫同一句話，只用不同字體與樣式示意新舊字跡；不做筆跡辨識，也不給相似度數字。
function createChatCompareCard(card) {
  const element = document.createElement('div');
  element.appendChild(createChatCardLabel(card.title || 'COMPARE'));
  const grid = document.createElement('div');
  grid.className = 'chat-compare-grid';
  (card.columns || []).forEach((column) => {
    const cell = document.createElement('figure');
    cell.className = `chat-compare-cell chat-compare-cell--${column.style || 'plain'}`;
    const text = document.createElement('p');
    text.className = 'chat-compare-text';
    text.lang = 'ja';
    renderChatRuby(text, card.text);
    const caption = document.createElement('figcaption');
    caption.append(createChatCardText('chat-compare-label', column.label, column.labelZh));
    cell.append(text, caption);
    grid.appendChild(cell);
  });
  element.appendChild(grid);
  if (card.note) element.appendChild(createChatCardText('chat-compare-note', card.note, card.noteZh));
  return { element };
}

// ---- 贈禮（角色送的特殊收藏，放在漂流瓶收藏的「特殊收藏」）----
// 收藏另外存一個鍵，清除聊天紀錄也不會刪掉；以 gift id 去重，重複送到只顯示「已收藏」。
const chatGiftsKey = 'kana-chat-gifts-v1';

function getChatGift(id) {
  return (window.chatData.gifts || []).find((gift) => gift.id === id) || null;
}

function loadChatGifts() {
  try {
    const saved = JSON.parse(localStorage.getItem(chatGiftsKey));
    return saved && typeof saved === 'object' ? saved : {};
  } catch {
    return {};
  }
}

function collectChatGift(id) {
  const gifts = loadChatGifts();
  if (!gifts[id]) {
    gifts[id] = { receivedOn: getLocalDateKey(new Date()) };
    try {
      localStorage.setItem(chatGiftsKey, JSON.stringify(gifts));
    } catch (error) {
      console.error('無法儲存聊天贈禮。', error);
    }
  }
  return gifts[id];
}

// 已收下的贈禮（依資料檔順序），給漂流瓶收藏用。
function getCollectedChatGifts() {
  const saved = loadChatGifts();
  return (window.chatData.gifts || []).filter((gift) => saved[gift.id]).map((gift) => ({ gift, record: saved[gift.id] }));
}

// 贈禮卡：{ type: 'gift', gift: '贈禮 id' }。還沒收下時停在這裡等使用者按「收下」，收下後才接著說下一句；
// 中途離開的話這段話沒送完，下次打開會重播，回到待領取。已經收過的直接顯示「已收進水桶」。
function createChatGiftCard(card) {
  const gift = getChatGift(card.gift);
  const element = document.createElement('div');
  if (!gift) return { element };
  element.appendChild(createChatCardLabel('GIFT'));
  const photo = document.createElement('button');
  photo.type = 'button';
  photo.className = 'chat-photo chat-gift-photo';
  photo.setAttribute('aria-label', `放大圖片：${gift.alt || ''}`);
  const img = document.createElement('img');
  img.src = gift.image;
  img.alt = gift.alt || '';
  if (gift.ratio) img.style.aspectRatio = gift.ratio;
  img.addEventListener('error', () => {
    const fallback = document.createElement('p');
    fallback.className = 'chat-photo-missing';
    fallback.textContent = `（圖片無法顯示）${gift.alt || ''}`;
    photo.replaceWith(fallback);
  });
  photo.appendChild(img);
  photo.addEventListener('click', () => openChatPhoto({ src: gift.image, alt: gift.alt }));
  element.append(photo, createChatCardText('chat-gift-title', gift.title, gift.zh));
  if (gift.from) element.appendChild(createChatCardText('chat-gift-from', `${gift.from}より`, gift.fromZh ? `${gift.fromZh} 送的` : ''));

  const actions = document.createElement('div');
  actions.className = 'chat-gift-actions';
  element.appendChild(actions);
  let received = false;
  const showCollected = () => {
    received = true;
    element.classList.add('is-collected');
    const done = document.createElement('span');
    done.className = 'chat-gift-done';
    done.textContent = '✓ 已收進水桶的特殊收藏';
    const read = document.createElement('button');
    read.type = 'button';
    read.className = 'chat-gift-button';
    read.textContent = gift.letter ? '讀信' : '查看';
    read.addEventListener('click', () => showChatGiftLetter(gift));
    actions.replaceChildren(done, read);
  };
  if (loadChatGifts()[gift.id]) {
    showCollected();
    return { element };
  }
  const take = document.createElement('button');
  take.type = 'button';
  take.className = 'chat-gift-button chat-gift-button--take';
  take.textContent = '收下';
  take.addEventListener('click', () => {
    collectChatGift(gift.id);
    showCollected();
  });
  const hint = document.createElement('span');
  hint.className = 'chat-gift-hint';
  hint.textContent = '收下後對話會繼續';
  actions.append(take, hint);
  const play = async (token) => {
    scrollChatToBottom();
    while (!received) await chatWait(150, token);
    await chatWait(loadChatPrefs().speed === 'instant' ? 0 : 500, token);
  };
  return { element, play };
}

// ---- 看過的結局與重看這一話 ----
// 看過的結局另外存（{ 劇本 id: ['結局代號', …] }），和贈禮一樣，清除聊天紀錄也保留。
// 重看：把那一話的紀錄換成新的一次（使用者決定「蓋掉就蓋掉」），移到最後面重新聊；贈禮以 id 去重，不會重複領。
const chatEndingsKey = 'kana-chat-endings-v1';

function loadChatEndings() {
  try {
    const saved = JSON.parse(localStorage.getItem(chatEndingsKey));
    return saved && typeof saved === 'object' ? saved : {};
  } catch {
    return {};
  }
}

function recordChatEndings(entries) {
  const endings = loadChatEndings();
  let changed = false;
  entries.forEach(([scriptId, ending]) => {
    if (!ending) return;
    const list = endings[scriptId] || (endings[scriptId] = []);
    if (!list.includes(ending)) {
      list.push(ending);
      changed = true;
    }
  });
  if (!changed) return;
  try {
    localStorage.setItem(chatEndingsKey, JSON.stringify(endings));
  } catch (error) {
    console.error('無法儲存聊天結局紀錄。', error);
  }
}

// 開始記錄前就聊完的對話：把目前紀錄裡的結局補記進來。
function backfillChatEndings() {
  recordChatEndings(Object.entries(loadChatState().conversations)
    .filter(([, conversation]) => conversation.done)
    .map(([scriptId, conversation]) => [scriptId, conversation.ending]));
}

// 一話的所有結局（依節點順序；幾個節點共用同一個結局代號時只算一個）。
function getChatScriptEndings(script) {
  const endings = new Map();
  Object.entries(script.nodes).forEach(([key, node]) => {
    if (!node.end) return;
    const code = node.ending || key;
    if (!endings.has(code)) endings.set(code, node.endingTitle || code);
  });
  return [...endings].map(([code, title]) => ({ code, title }));
}

// 可以重看：這一話聊完了，而且這位角色沒有其他還沒聊完的對話。
function canReplayChatScript(scriptId, state = loadChatState()) {
  const conversation = state.conversations[scriptId];
  if (!conversation?.done) return false;
  return !Object.values(state.conversations).some((item) => item.characterId === conversation.characterId && !item.done);
}

function replayChatScript(scriptId) {
  const script = getChatScript(scriptId);
  const state = loadChatState();
  if (!script || !canReplayChatScript(scriptId, state)) return;
  const conversation = state.conversations[scriptId];
  state.conversations[scriptId] = {
    characterId: conversation.characterId,
    date: getLocalDateKey(new Date()),
    startedAt: Date.now(),
    cursor: script.start,
    delivered: false,
    log: [],
    done: false,
    replay: true
  };
  saveChatState(state);
  chatView.characterId = conversation.characterId;
  setChatPanel(null);
  renderChat();
}

// 「重看這一話」按鈕：按一次先變成確認，4 秒內再按一次才開始（避免誤按蓋掉紀錄）。
function createChatReplayButton(scriptId, className = '') {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `chat-replay ${className}`.trim();
  const idle = '↻ 重看這一話';
  button.textContent = idle;
  let timer = 0;
  button.addEventListener('click', () => {
    if (!button.classList.contains('is-confirming')) {
      button.classList.add('is-confirming');
      button.textContent = '再按一次開始重看';
      button.title = '這一話的聊天紀錄會換成重看的內容；看過的結局與贈禮都會保留。';
      timer = window.setTimeout(() => {
        button.classList.remove('is-confirming');
        button.textContent = idle;
        button.removeAttribute('title');
      }, 4000);
      return;
    }
    window.clearTimeout(timer);
    replayChatScript(scriptId);
  });
  return button;
}

// 對話結束的分隔線；可以重看時附上按鈕。
function createChatEndDivider(scriptId, state = loadChatState()) {
  const divider = createChatDivider('對話結束');
  divider.classList.add('chat-divider--end');
  if (canReplayChatScript(scriptId, state)) divider.appendChild(createChatReplayButton(scriptId, 'chat-replay--inline'));
  return divider;
}

// ---- 角色資料頁：每一話看過的結局（沒看過的顯示「？？？」）與重看按鈕 ----

function renderChatProfile() {
  const panel = document.getElementById('chatProfile');
  const character = getChatCharacter(chatView.characterId);
  if (!panel || !character) return;
  const state = loadChatState();
  const endingsSeen = loadChatEndings();
  panel.replaceChildren();

  const head = document.createElement('div');
  head.className = 'chat-profile-head';
  head.appendChild(createChatAvatar(character, 'chat-profile-avatar'));
  const names = document.createElement('div');
  names.className = 'chat-profile-names';
  const name = document.createElement('strong');
  name.textContent = character.name;
  const japanese = document.createElement('span');
  japanese.lang = 'ja';
  japanese.textContent = character.japanese || '';
  names.append(name, japanese);
  head.appendChild(names);

  const scripts = getChatScriptsOf(character.id);
  const received = scripts.filter((script) => state.conversations[script.id]);
  let seenTotal = 0;
  let total = 0;
  const list = document.createElement('ol');
  list.className = 'chat-profile-episodes';
  received.forEach((script) => {
    const conversation = state.conversations[script.id];
    const endings = getChatScriptEndings(script);
    const seen = new Set(endingsSeen[script.id] || []);
    const seenCount = endings.filter((ending) => seen.has(ending.code)).length;
    seenTotal += seenCount;
    total += endings.length;

    const item = document.createElement('li');
    item.className = 'chat-profile-episode';
    const title = document.createElement('div');
    title.className = 'chat-profile-episode-head';
    const number = document.createElement('span');
    number.className = 'chat-profile-number';
    number.textContent = `第 ${script.order} 話`;
    const label = document.createElement('strong');
    label.textContent = script.title;
    const count = document.createElement('span');
    count.className = 'chat-profile-count';
    count.textContent = `${seenCount} / ${endings.length}`;
    count.setAttribute('aria-label', `看過 ${seenCount} 個結局，共 ${endings.length} 個`);
    title.append(number, label, count);

    const chips = document.createElement('ul');
    chips.className = 'chat-profile-endings';
    endings.forEach((ending) => {
      const chip = document.createElement('li');
      const isSeen = seen.has(ending.code);
      chip.className = isSeen ? 'is-seen' : '';
      chip.textContent = isSeen ? ending.title : '？？？';
      if (conversation.done && conversation.ending === ending.code) {
        chip.classList.add('is-current');
        chip.title = '目前聊天紀錄裡的結局';
      }
      chips.appendChild(chip);
    });
    item.append(title, chips);

    if (!conversation.done) {
      const status = document.createElement('span');
      status.className = 'chat-profile-status';
      status.textContent = conversation.replay ? '重看中…' : '聊天中…';
      item.appendChild(status);
    } else if (canReplayChatScript(script.id, state)) {
      item.appendChild(createChatReplayButton(script.id));
    } else {
      const status = document.createElement('span');
      status.className = 'chat-profile-status';
      status.textContent = '先聊完目前的對話，才能重看';
      item.appendChild(status);
    }
    list.appendChild(item);
  });

  const summary = document.createElement('span');
  summary.className = 'chat-profile-total';
  summary.textContent = `結局 ${seenTotal} / ${total}`;
  head.appendChild(summary);
  panel.append(head, list);

  const rest = scripts.length - received.length;
  const note = document.createElement('p');
  note.className = 'chat-profile-note';
  note.textContent = (rest > 0 ? `還有 ${rest} 話還沒收到。` : '')
    + '重看會把那一話的聊天紀錄換成新的；看過的結局和收到的贈禮都會保留。';
  panel.appendChild(note);
}

// 標題列下方的兩個面板（外觀、角色資料）一次只開一個；name 為 null 時都關掉。
function setChatPanel(name) {
  const panels = { appearance: ['chatAppearance', 'chatAppearanceToggle'], profile: ['chatProfile', 'chatProfileToggle'] };
  const head = document.getElementById('chatHead');
  Object.entries(panels).forEach(([key, [panelId, toggleId]]) => {
    const panel = document.getElementById(panelId);
    const open = key === name;
    if (open) {
      panel.style.top = `${head.offsetTop + head.offsetHeight}px`;
      if (key === 'profile') renderChatProfile();
    }
    panel.classList.toggle('hidden', !open);
    document.getElementById(toggleId).setAttribute('aria-expanded', String(open));
  });
}

function isChatPanelOpen(name) {
  return !document.getElementById(name === 'profile' ? 'chatProfile' : 'chatAppearance').classList.contains('hidden');
}

// 投票：node.vote = { title, zh, counter, candidates: [{ choice, name, zh, icon, votes }] }。
// 每個候選人對應節點裡的一個選項；票數是劇本寫好的固定結果（原本的票＋使用者那一票），不是真的計票。
function getChatVote(node) {
  const vote = node?.vote;
  if (!vote?.candidates?.length) return null;
  const valid = vote.candidates.every((candidate) => node.choices?.some((choice) => choice.id === candidate.choice));
  return valid ? vote : null;
}

function getChatVoteTally(vote, choiceId) {
  const rows = vote.candidates.map((candidate) => ({
    ...candidate,
    total: candidate.votes + (candidate.choice === choiceId ? 1 : 0),
    mine: candidate.choice === choiceId
  }));
  const top = Math.max(...rows.map((row) => row.total));
  rows.forEach((row) => { row.winner = row.total === top; });
  return { rows, top, sum: rows.reduce((total, row) => total + row.total, 0) };
}

function createChatVoteTitle(vote) {
  const title = document.createElement('p');
  title.className = 'chat-vote-title';
  const ja = document.createElement('span');
  ja.lang = 'ja';
  renderChatRuby(ja, vote.title);
  title.appendChild(ja);
  if (vote.zh) {
    const zh = document.createElement('small');
    zh.textContent = vote.zh;
    title.appendChild(zh);
  }
  return title;
}

// 開票結果卡（放在對話紀錄裡）。animate 時從 0 開始數，回傳 { element, play }。
function createChatVoteResult(vote, choiceId) {
  const tally = getChatVoteTally(vote, choiceId);
  const card = document.createElement('section');
  card.className = 'chat-vote-result';
  card.setAttribute('aria-label', '開票結果');

  const head = document.createElement('div');
  head.className = 'chat-vote-result-head';
  const label = document.createElement('span');
  label.className = 'chat-vote-result-label';
  label.textContent = '開票結果';
  head.append(label);
  card.append(head, createChatVoteTitle(vote));

  const list = document.createElement('ol');
  list.className = 'chat-vote-rows';
  const parts = tally.rows.map((row) => {
    const item = document.createElement('li');
    item.className = 'chat-vote-row';
    if (row.mine) item.classList.add('is-mine');
    const icon = document.createElement('span');
    icon.className = 'chat-vote-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = row.icon || '';
    const name = document.createElement('span');
    name.className = 'chat-vote-name';
    const ja = document.createElement('span');
    ja.lang = 'ja';
    renderChatRuby(ja, row.name);
    name.appendChild(ja);
    if (row.mine) {
      const mine = document.createElement('small');
      mine.className = 'chat-vote-mine';
      mine.textContent = '你投的';
      name.appendChild(mine);
    }
    const bar = document.createElement('span');
    bar.className = 'chat-vote-bar';
    const fill = document.createElement('span');
    bar.appendChild(fill);
    const count = document.createElement('span');
    count.className = 'chat-vote-count';
    const badge = document.createElement('span');
    badge.className = 'chat-vote-badge';
    badge.textContent = '當選';
    item.append(icon, name, bar, count, badge);
    list.appendChild(item);
    return { row, item, fill, count };
  });
  card.appendChild(list);

  const foot = document.createElement('p');
  foot.className = 'chat-vote-foot';
  foot.textContent = `${vote.counter || ''}${vote.counter ? ' · ' : ''}共 ${tally.sum} 票`;
  card.appendChild(foot);

  const render = (progress) => {
    parts.forEach(({ row, item, fill, count }) => {
      const shown = Math.round(row.total * progress);
      count.textContent = `${shown} 票`;
      fill.style.width = `${(row.total * progress / tally.top) * 100}%`;
      item.classList.toggle('is-winner', progress >= 1 && row.winner);
    });
    card.classList.toggle('is-final', progress >= 1);
  };
  render(1);

  // 開票動畫：票數與長條一起往上數，最後亮出當選者；可按「略過」或點卡片直接看結果。
  const play = async (token) => {
    if (isChatMotionReduced() || loadChatPrefs().speed === 'instant') return;
    let skipped = false;
    const skip = document.createElement('button');
    skip.type = 'button';
    skip.className = 'chat-vote-skip';
    skip.textContent = '略過';
    skip.addEventListener('click', () => { skipped = true; });
    card.addEventListener('click', () => { skipped = true; });
    head.appendChild(skip);
    label.textContent = '開票中…';
    card.classList.add('is-counting');
    render(0);
    const duration = 1800 * (chatSpeedFactor[loadChatPrefs().speed] ?? 1);
    const start = performance.now();
    try {
      await chatWait(350, token);
      while (!skipped) {
        const progress = Math.min(1, (performance.now() - start - 350) / duration);
        render(Math.max(0, progress));
        if (progress >= 1) break;
        await chatWait(50, token);
      }
    } finally {
      render(1);
      skip.remove();
      label.textContent = '開票結果';
      card.classList.remove('is-counting');
    }
    await chatWait(skipped ? 150 : 700, token);
  };
  return { element: card, play };
}

// 投票卡（取代一般選項）：每張卡對應一個選項，只能投一次。
function createChatVotePanel(vote, node, onPick) {
  const panel = document.createElement('div');
  panel.className = 'chat-vote';
  const top = document.createElement('div');
  top.className = 'chat-vote-top';
  top.appendChild(createChatVoteTitle(vote));
  top.appendChild(createChatToolButton('translate', '顯示／隱藏翻譯', () => panel.classList.toggle('show-translation')));
  panel.appendChild(top);
  const hint = document.createElement('p');
  hint.className = 'chat-choices-label';
  hint.textContent = '投下你的一票（只能投一次）';
  panel.appendChild(hint);

  const cards = document.createElement('div');
  cards.className = 'chat-vote-cards';
  vote.candidates.forEach((candidate, index) => {
    const choice = node.choices.find((item) => item.id === candidate.choice);
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'chat-vote-card';
    card.style.setProperty('--chat-choice-index', index);
    const icon = document.createElement('span');
    icon.className = 'chat-vote-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = candidate.icon || '';
    const name = document.createElement('span');
    name.className = 'chat-vote-name';
    name.lang = 'ja';
    renderChatRuby(name, candidate.name);
    const translation = document.createElement('span');
    translation.className = 'chat-translation';
    translation.textContent = candidate.zh || '';
    card.setAttribute('aria-label', `投給${candidate.zh || getChatPlainText(candidate.name)}`);
    card.append(icon, name, translation);
    card.addEventListener('click', () => onPick(choice, card));
    cards.appendChild(card);
  });
  panel.appendChild(cards);
  return panel;
}

// ---- 渲染 ----

function isChatPanelVisible() {
  return Boolean(document.getElementById('chatDialog')?.open);
}

function updateChatPhoneClock() {
  const clock = document.getElementById('chatPhoneClock');
  if (clock) clock.textContent = formatChatTime(Date.now());
}

let chatClockTimer = 0;

function openChat() {
  const dialog = document.getElementById('chatDialog');
  if (dialog.open) return;
  ensureTodayChat();
  dialog.showModal();
  updateChatPhoneClock();
  window.clearInterval(chatClockTimer);
  chatClockTimer = window.setInterval(updateChatPhoneClock, 10 * 1000);
  renderChat();
}

// 關掉時讓進行中的打字動畫作廢；那段話還沒送完的話，下次打開會重播。
// close 事件是非同步派送的：同一段程式內關掉又打開時，事件到這裡視窗已經重開，
// 這時不能作廢新的打字動畫或清掉新的計時器（健檢 B-01）。
function handleChatClosed() {
  if (document.getElementById('chatDialog').open) return;
  chatView.token += 1;
  chatView.busy = false;
  window.clearInterval(chatClockTimer);
  setChatPanel(null);
  updateChatReminders();
}

function applyChatPrefs() {
  const prefs = loadChatPrefs();
  const app = document.getElementById('chatApp');
  if (!app) return;
  app.dataset.layout = prefs.layout;
  app.dataset.font = prefs.font;
  app.classList.toggle('chat-show-translation', prefs.translation);
  app.classList.toggle('chat-hide-furigana', !prefs.furigana);
  document.querySelectorAll('#chatAppearance [data-pref]').forEach((button) => {
    const active = String(prefs[button.dataset.pref]) === button.dataset.value;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  document.getElementById('chatPrefTranslation').checked = prefs.translation;
  document.getElementById('chatPrefFurigana').checked = prefs.furigana;
}

function renderChatContacts(state) {
  const list = document.getElementById('chatContacts');
  list.replaceChildren();
  getChatCharacters().forEach((character) => {
    const status = getChatCharacterStatus(character, state);
    const conversations = getChatConversationsOf(state, character.id);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chat-contact';
    button.classList.toggle('active', character.id === chatView.characterId);
    button.classList.toggle('is-locked', status === 'locked');
    button.setAttribute('aria-pressed', String(character.id === chatView.characterId));
    button.appendChild(createChatAvatar(character));

    const label = document.createElement('span');
    label.className = 'chat-contact-label';
    const name = document.createElement('strong');
    name.textContent = status === 'known' ? character.name : '？？？';
    const preview = document.createElement('span');
    const latest = conversations[conversations.length - 1];
    if (status === 'locked') preview.textContent = '尚未認識';
    else if (isChatConversationUnread(latest)) preview.textContent = '傳來一則新訊息';
    else if (status === 'ready') preview.textContent = '好像有人想找你聊天';
    else if (latest && !latest.done) preview.textContent = '等你回覆中…';
    else if (latest) preview.textContent = getChatScript(latest.scriptId)?.title || '聊過了';
    else preview.textContent = character.tagline || '';
    label.append(name, preview);
    button.appendChild(label);
    button.title = `${name.textContent}：${preview.textContent}`;
    button.setAttribute('aria-label', button.title);

    if (isChatConversationUnread(latest)) {
      const dot = document.createElement('span');
      dot.className = 'tab-reminder-dot';
      dot.setAttribute('aria-hidden', 'true');
      button.appendChild(dot);
    }
    button.addEventListener('click', () => {
      chatView.characterId = character.id;
      renderChat();
    });
    list.appendChild(button);
  });
  list.querySelector('.chat-contact.active')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  updateChatContactsFade();
}

// 左右還有沒顯示的聯絡人時，邊緣淡出提示可以捲動。
function updateChatContactsFade() {
  const list = document.getElementById('chatContacts');
  const max = list.scrollWidth - list.clientWidth;
  list.classList.toggle('fade-start', list.scrollLeft > 2);
  list.classList.toggle('fade-end', max - list.scrollLeft > 2);
}

// 依紀錄重畫整段聊天（不播動畫）。
function renderChatTranscript(log, character, conversations) {
  log.replaceChildren();
  let group = null;
  let groupDirection = '';
  const append = (direction, bubble) => {
    if (!group || groupDirection !== direction) {
      group = createChatGroup(direction, character);
      groupDirection = direction;
      log.appendChild(group);
    }
    group.querySelector('.chat-stack').appendChild(bubble);
  };

  conversations.forEach((conversation) => {
    const script = getChatScript(conversation.scriptId);
    if (!script) return;
    log.appendChild(createChatDivider(`${[formatChatDate(conversation.date), script.title].filter(Boolean).join(' · ')}${conversation.replay ? '（重看）' : ''}`));
    group = null;
    conversation.log.forEach((entry) => {
      const node = script.nodes[entry.node];
      if (!node) return;
      const addSystem = (system) => {
        if (!system) return;
        log.appendChild(createChatSystemNote(system, node));
        group = null;
      };
      if (entry.type === 'in') {
        addSystem(getChatNodeSystem(node, 'before'));
        getChatNodeParts(node).forEach((part) => {
          if (part.card) {
            log.appendChild(createChatCard(part.card).element);
            group = null;
            return;
          }
          const bubble = createChatPartBubble(part, entry.at);
          if (node.effect === 'glitch') bubble.classList.add('chat-bubble--glitch');
          append('in', bubble);
        });
        addSystem(getChatNodeSystem(node, 'after'));
      } else {
        const choice = node.choices?.find((item) => item.id === entry.choice);
        if (choice) append('out', createChatBubble(choice, 'out', entry.at, { read: true }));
        // 投過票：在回覆後面放靜態的開票結果（不重播動畫，也不會重複計票）。
        const vote = getChatVote(node);
        if (choice && vote?.candidates.some((candidate) => candidate.choice === choice.id)) {
          log.appendChild(createChatVoteResult(vote, choice.id).element);
          group = null;
        }
      }
    });
    if (conversation.done) {
      log.appendChild(createChatEndDivider(conversation.scriptId));
      group = null;
    }
  });
}

function setChatHeadNames(character, known) {
  document.getElementById('chatHeadName').textContent = known ? character.name : '？？？';
  document.getElementById('chatHeadJapanese').textContent = known ? character.japanese || '' : '';
}

// 第一段話送完：頭像翻面、名字揭曉（標題列、對話裡的頭像與名稱、聯絡人列）。
function revealChatCharacter(character) {
  const fresh = createChatAvatar(character, 'chat-head-avatar is-revealing');
  fresh.id = 'chatHeadAvatar';
  document.getElementById('chatHeadAvatar').replaceWith(fresh);
  setChatHeadNames(character, true);
  const headText = document.querySelector('.chat-head-text');
  headText.classList.remove('is-revealing');
  void headText.offsetWidth; // 重新觸發動畫
  headText.classList.add('is-revealing');
  document.querySelectorAll('#chatLog .chat-group--in').forEach((group) => {
    group.querySelector('.chat-group-avatar')?.replaceWith(createChatAvatar(character, 'chat-group-avatar is-revealing'));
    const sender = group.querySelector('.chat-sender');
    if (sender) sender.textContent = character.name;
  });
}

function setChatStatus(text, typing = false) {
  const status = document.getElementById('chatHeadStatus');
  status.textContent = text;
  status.classList.toggle('is-typing', typing);
  document.getElementById('chatHeadAvatar').classList.toggle('is-typing', typing);
}

function setChatFooterNote(text) {
  const footer = document.getElementById('chatChoices');
  footer.replaceChildren();
  if (!text) return;
  const note = document.createElement('p');
  note.className = 'chat-footer-note';
  note.textContent = text;
  footer.appendChild(note);
}

function scrollChatToBottom(smooth = true) {
  const log = document.getElementById('chatLog');
  log.scrollTo({ top: log.scrollHeight, behavior: smooth && !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto' });
}

function renderChat() {
  const app = document.getElementById('chatApp');
  if (!app) return;
  chatView.token += 1;
  chatView.busy = false;
  const state = loadChatState();
  applyChatPrefs();

  // 預設顯示有新訊息或正在聊的角色，其次是第一位認識的、再其次是條件已達成的角色。
  const open = getOpenChatConversation(state);
  if (!getChatCharacter(chatView.characterId)) {
    chatView.characterId = open?.characterId
      || getChatCharacters().find((item) => isChatCharacterKnown(item, state))?.id
      || getChatCharacters().find(isChatCharacterUnlocked)?.id
      || getChatCharacters()[0]?.id
      || null;
  }
  renderChatContacts(state);

  const character = getChatCharacter(chatView.characterId);
  const head = document.getElementById('chatHead');
  const log = document.getElementById('chatLog');
  const headAvatar = document.getElementById('chatHeadAvatar');
  if (!character) {
    head.classList.add('hidden');
    log.replaceChildren();
    setChatFooterNote('目前還沒有聊天對象。');
    return;
  }
  head.classList.remove('hidden');
  headAvatar.replaceWith(Object.assign(createChatAvatar(character, 'chat-head-avatar'), { id: 'chatHeadAvatar' }));

  const status = getChatCharacterStatus(character, state);
  document.querySelector('.chat-head-text').classList.remove('is-revealing');
  setChatHeadNames(character, status === 'known');
  // 角色資料頁只給認識的角色（還沒認識時不透露有幾話、幾個結局）。
  document.getElementById('chatProfileToggle').disabled = status !== 'known';
  if (isChatPanelOpen('profile')) {
    if (status === 'known') renderChatProfile();
    else setChatPanel(null);
  }
  const conversations = getChatConversationsOf(state, character.id);

  // 還沒認識、也還沒有訊息：顯示提示（未達成條件給解鎖提示；已達成只說有人想聊，不說是誰）。
  if (status !== 'known' && !conversations.length) {
    log.replaceChildren();
    const empty = document.createElement('div');
    empty.className = 'chat-empty';
    empty.append(createChatAvatar(character, 'chat-empty-avatar'));
    const hint = document.createElement('p');
    hint.textContent = status === 'locked'
      ? character.lockedHint || '還沒認識這位朋友。'
      : '好像有人想找你聊天……再等等，也許哪天就會傳訊息來。';
    empty.appendChild(hint);
    log.appendChild(empty);
    setChatStatus(status === 'locked' ? '尚未認識' : '');
    setChatFooterNote('');
    return;
  }

  renderChatTranscript(log, character, conversations);
  const current = conversations.find((conversation) => !conversation.done);

  if (!current) {
    setChatStatus('線上');
    const hasMore = Boolean(getNextChatScript(character.id, state));
    setChatFooterNote(hasMore ? '今天的對話結束了，之後可能還會再傳訊息來喔。' : '目前沒有新的對話了，敬請期待後續劇情。');
    scrollChatToBottom(false);
    return;
  }

  setChatStatus('線上');
  scrollChatToBottom(false);
  if (current.delivered) showChatChoices(current, character);
  else deliverChatNode(current, character);
}

// ---- 對話流程 ----

// expected：畫面上看到的進度（cursor、delivered）。同時開兩個分頁時，另一個分頁可能已經往下聊了；
// 儲存中的進度和畫面不一致就不寫，回傳 null，由呼叫端用最新進度重畫（健檢 E-03）。
function updateChatConversation(scriptId, update, expected = null) {
  const state = loadChatState();
  const conversation = state.conversations[scriptId];
  if (!conversation) return null;
  if (expected && (conversation.cursor !== expected.cursor || Boolean(conversation.delivered) !== expected.delivered)) return null;
  update(conversation);
  saveChatState(state);
  return { scriptId, ...conversation };
}

function chatWait(ms, token) {
  return new Promise((resolve, reject) => {
    window.setTimeout(() => (token === chatView.token ? resolve() : reject(new Error('chat-cancelled'))), ms);
  });
}

function getChatTypingMs(text) {
  const factor = chatSpeedFactor[loadChatPrefs().speed] ?? 1;
  return Math.min(chatTypingMaxMs, chatTypingBaseMs + getChatPlainText(text).length * chatTypingPerCharMs) * factor;
}

// 接在同一方的最後一組後面（「輸入中」的點點也放在這裡，換成訊息時版面不會跳動）。
function appendChatBubble(direction, character, bubble) {
  const log = document.getElementById('chatLog');
  let group = log.lastElementChild;
  if (!group?.classList.contains(`chat-group--${direction}`)) {
    group = createChatGroup(direction, character);
    log.appendChild(group);
  }
  bubble.classList.add('is-new');
  group.querySelector('.chat-stack').appendChild(bubble);
  scrollChatToBottom();
}

// 角色一段一段打字送出；全部送完才記成「已送達」，中途離開下次會重播這一段。
async function deliverChatNode(conversation, character) {
  const script = getChatScript(conversation.scriptId);
  const node = script?.nodes[conversation.cursor];
  if (!node) return;
  const token = chatView.token;
  chatView.busy = true;
  setChatFooterNote('');
  const log = document.getElementById('chatLog');
  const instant = loadChatPrefs().speed === 'instant';
  let typing = null;
  const at = Date.now();

  try {
    await chatWait(instant ? 0 : 450, token);
    const before = getChatNodeSystem(node, 'before');
    if (before) {
      log.appendChild(createChatSystemNote(before, node, true));
      scrollChatToBottom();
      await chatWait(instant ? 0 : 700, token);
    }
    for (const part of getChatNodeParts(node)) {
      if (part.card) {
        // 卡片不顯示「輸入中」，稍等一下直接出現，等它的動畫（或贈禮的「收下」）結束再繼續。
        await chatWait(instant ? 0 : 400, token);
        const card = createChatCard(part.card, true);
        log.appendChild(card.element);
        scrollChatToBottom();
        await card.play(token);
        await chatWait(instant ? 0 : 260, token);
        continue;
      }
      if (!instant) {
        typing = createChatTyping(character);
        appendChatBubble('in', character, typing);
        setChatStatus(part.image ? '傳送照片中…' : '輸入中…', true);
        await chatWait(part.image ? getChatTypingMs('') * 1.5 : getChatTypingMs(part.ja), token);
        typing.remove();
      }
      const bubble = createChatPartBubble(part, at);
      if (node.effect === 'glitch') bubble.classList.add('chat-bubble--glitch');
      appendChatBubble('in', character, bubble);
      setChatStatus('線上');
      await chatWait(instant ? 0 : 260, token);
    }
    const after = getChatNodeSystem(node, 'after');
    if (after) {
      // 系統訊息跳出後就接著顯示選項，不等它的動畫。
      log.appendChild(createChatSystemNote(after, node, true));
      scrollChatToBottom();
    }
  } catch {
    typing?.remove();
    return; // 畫面重畫了，這段動畫作廢
  }

  const wasKnown = isChatCharacterKnown(character);
  const saved = updateChatConversation(conversation.scriptId, (item) => {
    item.log.push({ type: 'in', node: item.cursor, at });
    item.delivered = true;
    if (node.end) {
      item.done = true;
      item.ending = node.ending || conversation.cursor;
      item.finishedAt = Date.now();
    }
  }, { cursor: conversation.cursor, delivered: false });
  chatView.busy = false;
  if (!saved) {
    // 另一個分頁已經送達或往下聊了：照儲存的進度重畫
    renderChat();
    return;
  }
  if (node.end) recordChatEndings([[conversation.scriptId, saved.ending]]);
  if (!wasKnown) revealChatCharacter(character);
  if (node.end || !wasKnown) checkAchievements();
  updateChatReminders();
  renderChatContacts(loadChatState());
  if (isChatPanelOpen('profile')) renderChatProfile();
  if (node.end) {
    log.appendChild(createChatEndDivider(conversation.scriptId));
    const ending = getChatScriptEndings(getChatScript(conversation.scriptId)).find((item) => item.code === saved.ending);
    const hasMore = Boolean(getNextChatScript(character.id, loadChatState()));
    setChatFooterNote(saved.replay
      ? `重看結束：${ending?.title || ''}。點標題列的頭像可以看看過的結局。`
      : hasMore ? '今天的對話結束了，之後可能還會再傳訊息來喔。' : '目前沒有新的對話了，敬請期待後續劇情。');
    scrollChatToBottom(); // 底部提示出現後對話區變矮，最後才捲，免得最後一則被擋住
    return;
  }
  showChatChoices(saved, character);
}

function showChatChoices(conversation, character) {
  const script = getChatScript(conversation.scriptId);
  const node = script?.nodes[conversation.cursor];
  const footer = document.getElementById('chatChoices');
  footer.replaceChildren();
  if (!node?.choices?.length) return;

  const vote = getChatVote(node);
  if (vote) {
    footer.appendChild(createChatVotePanel(vote, node, (choice, card) => sendChatChoice(conversation, character, choice, card)));
    scrollChatToBottom();
    return;
  }

  const label = document.createElement('p');
  label.className = 'chat-choices-label';
  label.textContent = '選一句回覆';
  footer.appendChild(label);

  node.choices.forEach((choice, index) => {
    const row = document.createElement('div');
    row.className = 'chat-choice-row';
    row.style.setProperty('--chat-choice-index', index);

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chat-choice';
    const text = document.createElement('span');
    text.className = 'chat-choice-text';
    text.lang = 'ja';
    renderChatRuby(text, choice.ja);
    const translation = document.createElement('span');
    translation.className = 'chat-translation';
    translation.textContent = choice.zh || '';
    button.append(text, translation);
    button.addEventListener('click', () => sendChatChoice(conversation, character, choice, row));
    row.appendChild(button);

    if (choice.zh) {
      row.appendChild(createChatToolButton('translate', '顯示／隱藏翻譯', () => row.classList.toggle('show-translation')));
    }
    footer.appendChild(row);
  });
  scrollChatToBottom();
}

async function sendChatChoice(conversation, character, choice, row) {
  if (chatView.busy) return;
  chatView.busy = true;
  const token = chatView.token;
  const footer = document.getElementById('chatChoices');
  footer.classList.add('is-sending');
  row.classList.add('is-picked');

  const at = Date.now();
  // 成就用：角色的訊息是前幾天送達的，今天才回。
  const lastIncoming = [...(conversation.log || [])].reverse().find((entry) => entry.type === 'in');
  const repliedLater = Number.isFinite(lastIncoming?.at) && getLocalDateKey(new Date(lastIncoming.at)) < getLocalDateKey(new Date(at));
  const saved = updateChatConversation(conversation.scriptId, (item) => {
    item.log.push({ type: 'out', node: item.cursor, choice: choice.id, at });
    item.cursor = choice.next;
    item.delivered = false;
  }, { cursor: conversation.cursor, delivered: true });
  if (!saved) {
    // 畫面是舊的（另一個分頁已經回覆過），這個選項不記，照儲存的進度重畫
    chatView.busy = false;
    renderChat();
    return;
  }
  if (repliedLater) {
    setAchievementFlag('lateReply');
    checkAchievements();
  }

  try {
    await chatWait(loadChatPrefs().speed === 'instant' ? 0 : 220, token);
  } catch {
    return;
  }
  footer.classList.remove('is-sending');
  footer.replaceChildren();
  const bubble = createChatBubble(choice, 'out', at);
  appendChatBubble('out', character, bubble);
  window.setTimeout(() => bubble.querySelector('.chat-read')?.classList.remove('is-pending'), 700);

  // 投票：先開票再讓角色接話。中途關掉的話，下次打開直接顯示結果（票早就記在選擇裡，不會重複算）。
  const vote = getChatVote(getChatScript(conversation.scriptId)?.nodes[conversation.cursor]);
  if (vote?.candidates.some((candidate) => candidate.choice === choice.id)) {
    const result = createChatVoteResult(vote, choice.id);
    document.getElementById('chatLog').appendChild(result.element);
    scrollChatToBottom();
    try {
      await chatWait(loadChatPrefs().speed === 'instant' ? 0 : 500, token);
      await result.play(token);
    } catch {
      return;
    }
  }
  chatView.busy = false;
  deliverChatNode(saved, character);
}

// ---- 紅點與入口 ----

function updateChatReminders() {
  const unread = hasUnreadChat();
  const headerButton = document.getElementById('chatToggle');
  if (headerButton) {
    headerButton.querySelector('.tab-reminder-dot')?.classList.toggle('hidden', !unread);
    const label = unread ? '聊天（有新訊息）' : '聊天';
    headerButton.setAttribute('aria-label', label);
    headerButton.title = label;
  }
}

function setupChatAppearance() {
  const groups = [
    ['chatLayoutOptions', 'layout', chatLayouts],
    ['chatFontOptions', 'font', chatFonts],
    ['chatSpeedOptions', 'speed', chatSpeeds]
  ];
  groups.forEach(([id, pref, options]) => {
    const container = document.getElementById(id);
    options.forEach((option) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `chat-option chat-option--${pref}-${option.id}`;
      button.dataset.pref = pref;
      button.dataset.value = option.id;
      button.textContent = option.label;
      if (pref === 'font') {
        const sample = document.createElement('span');
        sample.className = 'chat-option-sample';
        sample.lang = 'ja';
        sample.textContent = 'あア字';
        button.appendChild(sample);
      }
      button.addEventListener('click', () => {
        saveChatPrefs({ ...loadChatPrefs(), [pref]: option.id });
        applyChatPrefs();
      });
      container.appendChild(button);
    });
  });
  [['chatPrefTranslation', 'translation'], ['chatPrefFurigana', 'furigana']].forEach(([id, pref]) => {
    document.getElementById(id).addEventListener('change', (event) => {
      saveChatPrefs({ ...loadChatPrefs(), [pref]: event.target.checked });
      applyChatPrefs();
    });
  });

  document.getElementById('chatAppearanceToggle').addEventListener('click', () => {
    setChatPanel(isChatPanelOpen('appearance') ? null : 'appearance');
  });
  document.getElementById('chatProfileToggle').addEventListener('click', () => {
    setChatPanel(isChatPanelOpen('profile') ? null : 'profile');
  });

  const resetDialog = document.getElementById('chatResetDialog');
  document.getElementById('chatReset').addEventListener('click', () => resetDialog.showModal());
  document.getElementById('cancelChatReset').addEventListener('click', () => resetDialog.close());
  resetDialog.addEventListener('click', (event) => {
    if (event.target === resetDialog) resetDialog.close();
  });
  document.getElementById('confirmChatReset').addEventListener('click', () => {
    try {
      localStorage.removeItem(chatStateKey);
    } catch {}
    resetDialog.close();
    chatView.characterId = null;
    refreshChatAvailability();
    renderChat();
  });
}

function setupChat() {
  const dialog = document.getElementById('chatDialog');
  if (!dialog) return;
  chatLegacyStateKeys.forEach((key) => {
    try {
      localStorage.removeItem(key);
    } catch {}
  });
  setupChatAppearance();
  applyChatPrefs();
  backfillChatEndings();
  const contacts = document.getElementById('chatContacts');
  contacts.addEventListener('scroll', updateChatContactsFade, { passive: true });
  // 滑鼠滾輪（上下）在聯絡人列上改成左右捲動。
  contacts.addEventListener('wheel', (event) => {
    if (contacts.scrollWidth <= contacts.clientWidth || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    event.preventDefault();
    contacts.scrollLeft += event.deltaY;
  }, { passive: false });
  document.getElementById('chatToggle').addEventListener('click', openChat);
  document.getElementById('chatClose').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', handleChatClosed);
  ensureTodayChat();
  updateChatReminders();
  // 跨日時（網頁一直開著）重新檢查今天的訊息。
  window.setInterval(() => {
    const before = loadChatState().lastPickDate;
    ensureTodayChat();
    if (loadChatState().lastPickDate !== before) refreshChatAvailability();
  }, 60 * 1000);
}

// 成就數值：聊完的對話數（同一話重看不重複算）、認識的角色數。清除聊天紀錄後會變少，但已解鎖的成就不會收回。
function getChatAchievementValues() {
  const state = loadChatState();
  const characters = window.chatData?.characters || [];
  return {
    chatConversationsDone: Object.values(state.conversations).filter((conversation) => conversation.done).length,
    chatCharactersKnown: characters.filter((character) => isChatCharacterKnown(character, state)).length
  };
}
