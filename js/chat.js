// 聊天：網站裡的角色每天傳來一段對話，使用者從 2～4 個日文選項中回覆，角色依選項接話（劇本式）。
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
  return {
    conversations: saved.conversations && typeof saved.conversations === 'object' ? saved.conversations : {},
    lastPickDate: saved.lastPickDate || '',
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

// 解鎖條件寫在 data/chat/chat-characters.js；聊過一次就一直算解鎖（滿月過了也能看紀錄）。
function isChatCharacterUnlocked(character) {
  const unlock = character.unlock;
  if (!unlock) return true;
  if (Object.values(loadChatState().conversations).some((conversation) => conversation.characterId === character.id)) return true;
  if (unlock.fish) return (loadFishingRecords().fish[unlock.fish]?.count || 0) > 0;
  if (unlock.casts) return loadFishingRecords().casts >= unlock.casts;
  if (unlock.bottles) return loadDriftBottleRecords().found >= unlock.bottles;
  if (unlock.fullMoon) {
    const lunarDay = getFishingLunarDay(new Date());
    return lunarDay >= 13 && lunarDay <= 17;
  }
  return false;
}

// 「認識了」＝ 對方至少有一段話完整送達（第一話開頭就是自我介紹）。之前一律以「？？？」表示。
function isChatCharacterKnown(character, state = loadChatState()) {
  return Object.values(state.conversations).some((conversation) => conversation.characterId === character.id && conversation.log.some((entry) => entry.type === 'in'));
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

function getOpenChatConversation(state) {
  const entry = Object.entries(state.conversations).find(([, conversation]) => !conversation.done);
  return entry ? { scriptId: entry[0], ...entry[1] } : null;
}

// 有還沒送達的訊息（新對話、或上次離開時角色還在輸入）。
function isChatConversationUnread(conversation) {
  return Boolean(conversation && !conversation.done && !conversation.delivered);
}

function hasUnreadChat() {
  return Object.values(loadChatState().conversations).some(isChatConversationUnread);
}

// 每天最多一段新對話：還有沒聊完的就繼續那段（不累積）；今天已經來過就不再挑。
// 沒有可聊的角色時不記下今天，之後解鎖角色（例如剛釣到墨鏡魚）當天就會收到訊息。
function ensureTodayChat() {
  const state = loadChatState();
  const today = getLocalDateKey(new Date());
  if (getOpenChatConversation(state) || state.lastPickDate === today) return state;

  const candidates = getChatCharacters().filter((character) => isChatCharacterUnlocked(character) && getNextChatScript(character.id, state));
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
function getChatNodeParts(node) {
  const parts = getChatNodeLines(node);
  if (node.image?.src) {
    const after = Number.isInteger(node.image.after) ? node.image.after : parts.length;
    parts.splice(Math.max(0, Math.min(parts.length, after)), 0, { image: node.image });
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
  img.addEventListener('error', () => {
    const fallback = document.createElement('p');
    fallback.className = 'chat-photo-missing';
    fallback.textContent = `（照片無法顯示）${image.alt || ''}`;
    button.replaceWith(fallback);
  });
  button.appendChild(img);
  button.addEventListener('click', () => openChatPhoto(image));
  bubble.appendChild(button);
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
  text.textContent = system.text;
  note.appendChild(text);
  if (system.zh) {
    const translation = document.createElement('span');
    translation.textContent = system.zh;
    note.appendChild(translation);
  }
  return note;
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
  chatClockTimer = window.setInterval(updateChatPhoneClock, 10 * 1000);
  renderChat();
}

// 關掉時讓進行中的打字動畫作廢；那段話還沒送完的話，下次打開會重播。
function handleChatClosed() {
  chatView.token += 1;
  chatView.busy = false;
  window.clearInterval(chatClockTimer);
  document.getElementById('chatAppearance').classList.add('hidden');
  document.getElementById('chatAppearanceToggle').setAttribute('aria-expanded', 'false');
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
    log.appendChild(createChatDivider(`${formatChatDate(conversation.date)} · ${script.title}`));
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
      log.appendChild(createChatDivider('對話結束'));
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

function updateChatConversation(scriptId, update) {
  const state = loadChatState();
  const conversation = state.conversations[scriptId];
  if (!conversation) return null;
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
  });
  chatView.busy = false;
  if (!wasKnown) revealChatCharacter(character);
  updateChatReminders();
  renderChatContacts(loadChatState());
  if (node.end) {
    log.appendChild(createChatDivider('對話結束'));
    const hasMore = Boolean(getNextChatScript(character.id, loadChatState()));
    setChatFooterNote(hasMore ? '今天的對話結束了，之後可能還會再傳訊息來喔。' : '目前沒有新的對話了，敬請期待後續劇情。');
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
  const saved = updateChatConversation(conversation.scriptId, (item) => {
    item.log.push({ type: 'out', node: item.cursor, choice: choice.id, at });
    item.cursor = choice.next;
    item.delivered = false;
  });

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

  const toggle = document.getElementById('chatAppearanceToggle');
  const panel = document.getElementById('chatAppearance');
  toggle.addEventListener('click', () => {
    const head = document.getElementById('chatHead');
    panel.style.top = `${head.offsetTop + head.offsetHeight}px`;
    const open = panel.classList.toggle('hidden') === false;
    toggle.setAttribute('aria-expanded', String(open));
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
