// ---- 漂流瓶 ----
// 釣魚畫面開著時，每隔 3–8 分鐘有一個漂流瓶從右邊漂進水面，點到就打開信，關閉時信紙飛進水桶；沒點到就漂走。
// 水桶是漂流瓶收藏（圖鑑）的入口。信件資料在 data/bottle-letters.js。
// 排在 js/fishing.js 之後載入：共用 fishingState、場景尺寸與暫停釣魚計時的函式。
const driftBottleRecordsKey = 'kana-drift-bottles-v1';
// 只計算釣魚畫面看得到的時間（原本 5–20 分鐘，實測太難遇到，使用者改為 3–8 分鐘，暫定）。
const driftBottleDelayRange = [3 * 60000, 8 * 60000];
// 漂流的水道避開碼頭上方與浮標附近。
const driftBottleLaneRange = [68, 92];
const driftBottleSize = { width: 9, height: 4 };
const driftBucket = { x: 27, y: 39, width: 10, height: 8 };

const driftBottleState = {
  bottle: null,
  nextIn: 0,
  bucketBounceAt: -Infinity,
  letterFromBottle: false,
  leaving: false
};

function loadDriftBottleRecords() {
  try {
    const saved = JSON.parse(localStorage.getItem(driftBottleRecordsKey) || 'null');
    if (saved && typeof saved === 'object') {
      return { found: toSafeCount(saved.found), letters: saved.letters && typeof saved.letters === 'object' ? saved.letters : {} };
    }
  } catch {}
  return { found: 0, letters: {} };
}

function updateDriftBottleRecords(update) {
  const records = loadDriftBottleRecords();
  update(records);
  try {
    localStorage.setItem(driftBottleRecordsKey, JSON.stringify(records));
  } catch (error) {
    console.error('無法儲存漂流瓶紀錄。', error);
  }
  return records;
}

function getDriftBottleLetters() {
  return window.bottleLetterData?.letters || [];
}

function getDriftBottleAchievementValues() {
  const records = loadDriftBottleRecords();
  const letters = getDriftBottleLetters();
  const collected = letters.filter((letter) => records.letters[letter.id]).length;
  return {
    bottlesFound: records.found,
    bottleLetters: collected,
    bottleLetterPercent: letters.length ? Math.floor((collected / letters.length) * 100) : 0
  };
}

function scheduleDriftBottle() {
  driftBottleState.nextIn = driftBottleDelayRange[0] + Math.random() * (driftBottleDelayRange[1] - driftBottleDelayRange[0]);
}

// 一次最多一瓶；畫面上有青蛙或鴨子時不出現（可以點的東西一次只有一個）。測試時可以在主控台呼叫 spawnDriftBottle()。
function spawnDriftBottle() {
  if (driftBottleState.bottle || isPondCritterActive()) return;
  const [top, bottom] = driftBottleLaneRange;
  driftBottleState.bottle = { x: fishingWidth + 4, y: top + Math.random() * (bottom - top), phase: Math.random() * Math.PI * 2 };
  updateDriftBottleButton();
}

function updateDriftBottle(seconds) {
  const { bottle } = driftBottleState;
  if (!bottle) {
    driftBottleState.nextIn -= seconds * 1000;
    // 時間到了但青蛙或鴨子還在畫面上，就等牠們離開再出現。
    if (driftBottleState.nextIn <= 0 && !isPondCritterActive()) {
      spawnDriftBottle();
      scheduleDriftBottle();
    }
    return;
  }
  bottle.x -= getFishingCurrentSpeed() * seconds;
  // 漂出畫面就算了，不會怎樣（使用者決定）。
  if (bottle.x < -driftBottleSize.width - 2) driftBottleState.bottle = null;
  updateDriftBottleButton();
}

function getDriftBottleBob(bottle, now) {
  return Math.round(Math.sin(now / 600 + bottle.phase));
}

function drawDriftBottle(context, now) {
  const { bottle } = driftBottleState;
  if (!bottle) return;
  const x = Math.round(bottle.x);
  const y = Math.round(bottle.y) + getDriftBottleBob(bottle, now);
  // 瓶子周圍的水紋
  context.fillStyle = 'rgba(255, 255, 255, 0.35)';
  context.fillRect(x - 2 + (Math.floor(now / 400) % 2), y + 4, driftBottleSize.width + 3, 1);
  // 瓶口朝左：c 軟木塞、k 外框、g 玻璃、p 信紙
  const rows = ['...kkkkk.', 'ckkgpppgk', 'ckkgpppgk', '...kkkkk.'];
  const colors = { c: '#a8743a', k: '#2d5a4e', g: 'rgba(170, 230, 210, 0.9)', p: '#f3e6c0' };
  rows.forEach((row, rowIndex) => {
    [...row].forEach((char, column) => {
      if (char === '.') return;
      context.fillStyle = colors[char];
      context.fillRect(x + column, y + rowIndex, 1, 1);
    });
  });
  context.fillStyle = '#ffffff';
  context.fillRect(x + 4, y + 1, 1, 1);
  // 偶爾閃一下，讓人比較容易注意到。
  if ((now + bottle.phase * 1000) % 2600 < 220) {
    context.fillRect(x + 6, y - 2, 1, 1);
    context.fillRect(x + 5, y - 1, 3, 1);
    context.fillRect(x + 6, y, 1, 1);
  }
}

// 水桶：收到的信越多，桶口露出的信紙越多。
function drawDriftBucket(context, now) {
  const { x, y, width, height } = driftBucket;
  const sinceBounce = now - driftBottleState.bucketBounceAt;
  const lift = sinceBounce >= 0 && sinceBounce < 360 ? (sinceBounce < 180 ? 2 : 1) : 0;
  const top = y - lift;
  const records = loadDriftBottleRecordsCached();
  const collected = getDriftBottleLetters().filter((letter) => records.letters[letter.id]).length;
  context.fillStyle = '#f3e6c0';
  if (collected >= 1) context.fillRect(x + 3, top - 3, 2, 3);
  if (collected >= 5) context.fillRect(x + 6, top - 2, 2, 2);
  if (collected >= 12) context.fillRect(x + 5, top - 4, 1, 4);
  context.fillStyle = '#d9c99a';
  if (collected >= 1) context.fillRect(x + 4, top - 3, 1, 3);
  // 提把
  context.fillStyle = '#4c5864';
  context.fillRect(x + 1, top - 2, 1, 2);
  context.fillRect(x + 2, top - 3, width - 4, 1);
  context.fillRect(x + width - 2, top - 2, 1, 2);
  // 桶身
  context.fillStyle = '#93a3b0';
  context.fillRect(x, top, width, 1);
  context.fillStyle = '#6f7f8c';
  context.fillRect(x + 1, top + 1, width - 2, height - 1);
  context.fillStyle = '#56636e';
  context.fillRect(x + width - 3, top + 1, 2, height - 1);
  context.fillRect(x + 1, top + 3, width - 2, 1);
  context.fillRect(x + 1, top + height - 2, width - 2, 1);
}

// 畫面每格都要畫水桶，紀錄讀一次快取一下，收到新信或重置時清掉。
let driftBottleRecordsCache = null;
function loadDriftBottleRecordsCached() {
  if (!driftBottleRecordsCache) driftBottleRecordsCache = loadDriftBottleRecords();
  return driftBottleRecordsCache;
}

// ---- 場景上的按鈕（點擊範圍比圖大一圈，也能用鍵盤選到）----

function placeDriftSceneButton(button, centerX, centerY) {
  button.style.left = `${(centerX / fishingWidth) * 100}%`;
  button.style.top = `${(centerY / fishingHeight) * 100}%`;
}

function updateDriftBottleButton() {
  const button = document.getElementById('driftBottleButton');
  if (!button) return;
  const { bottle } = driftBottleState;
  button.classList.toggle('hidden', !bottle);
  if (bottle) placeDriftSceneButton(button, bottle.x + driftBottleSize.width / 2, bottle.y + driftBottleSize.height / 2);
}

// ---- 信紙 ----

function getDriftBottleTypeName(typeId) {
  return window.bottleLetterData?.types.find((type) => type.id === typeId)?.name || '';
}

function showDriftBottleLetter(letter, { fromBottle, firstTime, count }) {
  const dialog = document.getElementById('bottleLetterDialog');
  driftBottleState.letterFromBottle = fromBottle;
  dialog.classList.toggle('is-catch', fromBottle);
  dialog.classList.remove('is-gift');
  document.getElementById('bottleLetterType').textContent = getDriftBottleTypeName(letter.type);
  document.getElementById('bottleLetterNew').classList.toggle('hidden', !firstTime);
  document.getElementById('bottleLetterTitle').textContent = letter.title;
  document.getElementById('bottleLetterBody').textContent = `「${letter.body}」`;
  document.getElementById('bottleLetterFooter').textContent = fromBottle
    ? `第 ${count} 次撿到這封信`
    : `撿到 ${count} 次・第一次撿到：${formatFishingDate(loadDriftBottleRecords().letters[letter.id].firstFound)}`;
  dialog.showModal();
}

// 贈禮的分類（registerChatGift 的 category）：特殊漂流瓶有編號（No. 001…），各自獨立，不必依序拿。
const chatGiftCategories = [
  { id: 'bottle', name: '特殊漂流瓶' },
  { id: 'memento', name: '紀念品' },
  { id: 'relic', name: '世界遺物' }
];

function getChatGiftCategoryName(gift) {
  const name = chatGiftCategories.find((category) => category.id === (gift.category || 'bottle'))?.name || '特殊收藏';
  return gift.number ? `${name} No. ${gift.number}` : name;
}

// 聊天角色送的贈禮（js/chat.js），借用同一張信紙顯示；直接關閉，不飛進水桶。
// 有信件（letter）的顯示信：日文附標音，下面是中文；沒有信件的（簽名卡、車票）顯示圖片與說明（description）。
function showChatGiftLetter(gift) {
  const dialog = document.getElementById('bottleLetterDialog');
  driftBottleState.letterFromBottle = false;
  dialog.classList.remove('is-catch');
  dialog.classList.add('is-gift');
  document.getElementById('bottleLetterType').textContent = getChatGiftCategoryName(gift);
  document.getElementById('bottleLetterNew').classList.add('hidden');
  document.getElementById('bottleLetterTitle').textContent = gift.zh;
  const parts = [];
  if (!gift.letter && gift.image) {
    const img = document.createElement('img');
    img.className = 'bottle-letter-image';
    img.src = gift.image;
    img.alt = gift.alt || '';
    img.addEventListener('error', () => img.remove());
    parts.push(img);
  }
  const text = gift.letter || gift.description;
  if (text) {
    const ja = document.createElement('span');
    ja.className = 'bottle-letter-ja';
    ja.lang = 'ja';
    renderChatRuby(ja, text.ja);
    const zh = document.createElement('span');
    zh.className = 'bottle-letter-zh';
    zh.textContent = text.zh;
    parts.push(ja, zh);
  }
  if (gift.letter && gift.description) {
    const note = document.createElement('span');
    note.className = 'bottle-letter-zh bottle-letter-note';
    note.textContent = gift.description.zh;
    parts.push(note);
  }
  document.getElementById('bottleLetterBody').replaceChildren(...parts);
  const record = loadChatGifts()[gift.id];
  document.getElementById('bottleLetterFooter').textContent = record
    ? `${gift.fromZh}送的・收下日期：${formatFishingDate(record.receivedOn)}`
    : `${gift.fromZh}送的`;
  dialog.showModal();
}

function openDriftBottle() {
  const letters = getDriftBottleLetters();
  if (!driftBottleState.bottle || !letters.length) return;
  driftBottleState.bottle = null;
  updateDriftBottleButton();
  // 每封信平均隨機，不優先沒收過的（使用者決定）。
  const letter = letters[Math.floor(Math.random() * letters.length)];
  const firstTime = !loadDriftBottleRecords().letters[letter.id];
  const records = updateDriftBottleRecords((saved) => {
    const entry = saved.letters[letter.id] || { count: 0, firstFound: getLocalDateKey(new Date()) };
    entry.count = toSafeCount(entry.count) + 1;
    saved.letters[letter.id] = entry;
    saved.found += 1;
  });
  driftBottleRecordsCache = null;
  refreshChatAvailability(); // 撿到漂流瓶可能讓聊天角色解鎖（js/chat.js）
  // 讀信時釣魚的計時暫停，關掉後再繼續，不會因為讀信讓魚溜走（使用者決定）。
  pauseFishingPhase();
  showDriftBottleLetter(letter, { fromBottle: true, firstTime, count: records.letters[letter.id].count });
  checkAchievements();
}

// 從水桶打開的信直接關閉；剛撿到的信縮成一團飛進水桶，水桶跳一下。
function closeDriftBottleLetter() {
  const dialog = document.getElementById('bottleLetterDialog');
  if (!dialog.open || driftBottleState.leaving) return;
  const paper = dialog.querySelector('.bottle-letter-paper');
  const canvas = getFishingElements().canvas;
  const sceneRect = canvas.getBoundingClientRect();
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!driftBottleState.letterFromBottle || !sceneRect.width) {
    dialog.close();
    return;
  }
  driftBottleState.leaving = true;
  const paperRect = paper.getBoundingClientRect();
  const targetX = sceneRect.left + ((driftBucket.x + driftBucket.width / 2) / fishingWidth) * sceneRect.width;
  const targetY = sceneRect.top + (driftBucket.y / fishingHeight) * sceneRect.height;
  const dx = targetX - (paperRect.left + paperRect.width / 2);
  const dy = targetY - (paperRect.top + paperRect.height / 2);
  const keyframes = reduceMotion
    ? [{ opacity: 1 }, { opacity: 0 }]
    : [
        { transform: 'none', opacity: 1 },
        { offset: 0.3, transform: 'scale(0.82, 0.5) rotate(-6deg)', opacity: 1 },
        { transform: `translate(${dx}px, ${dy}px) scale(0.04) rotate(-28deg)`, opacity: 0.5 }
      ];
  const duration = reduceMotion ? 200 : 800;
  let backdrop = null;
  try {
    backdrop = dialog.animate([{ opacity: 1 }, { opacity: 0 }], { duration, pseudoElement: '::backdrop', fill: 'forwards' });
  } catch {}
  const animation = paper.animate(keyframes, { duration, easing: 'cubic-bezier(0.55, 0, 0.75, 0.2)', fill: 'forwards' });
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    dialog.close();
    animation.cancel();
    backdrop?.cancel();
    driftBottleState.bucketBounceAt = performance.now();
  };
  animation.onfinish = finish;
  // 動畫因故沒播完（例如分頁被藏起來）時，時間到也照樣收起來。
  window.setTimeout(finish, duration + 400);
}

// ---- 漂流瓶收藏（水桶）----

function sortDriftBottleLettersMixed(letters) {
  const hash = (text) => [...text].reduce((value, char) => (Math.imul(value, 31) + char.charCodeAt(0)) >>> 0, 7);
  return [...letters].sort((a, b) => hash(a.id) - hash(b.id));
}

function renderDriftBottleDex() {
  const container = document.getElementById('bottleDexSections');
  const progress = document.getElementById('bottleDexProgress');
  const letters = getDriftBottleLetters();
  const records = loadDriftBottleRecords();
  container.replaceChildren();
  let collected = 0;

  // 不分類型，全部放在同一格；資料檔是依類型排的，所以用 id 算出固定的混合順序，每次打開順序都一樣。
  const grid = document.createElement('div');
  grid.className = 'bottle-dex-grid';
  sortDriftBottleLettersMixed(letters).forEach((letter) => {
    const record = records.letters[letter.id];
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'bottle-dex-item';
    const name = document.createElement('span');
    name.className = 'bottle-dex-title';
    if (!record) {
      card.classList.add('is-locked');
      card.disabled = true;
      card.setAttribute('aria-label', '尚未撿到');
      name.textContent = '？？？';
      card.appendChild(name);
    } else {
      collected += 1;
      name.textContent = letter.title;
      const times = document.createElement('span');
      times.className = 'bottle-dex-count';
      times.textContent = `× ${record.count}`;
      card.append(name, times);
      card.addEventListener('click', () => showDriftBottleLetter(letter, { fromBottle: false, firstTime: false, count: record.count }));
    }
    grid.appendChild(card);
  });
  container.appendChild(grid);

  // 特殊收藏：聊天角色送的贈禮，背卡不同；不算進上面的收集進度，也沒收到時整區不顯示（不預告怎麼拿）。
  // 「重置收藏」只清漂流瓶的信，不會清掉贈禮（清掉的話要重看那一話、走到同一個結局才拿得回來）。
  const gifts = getCollectedChatGifts();
  if (gifts.length) {
    const section = document.createElement('section');
    section.className = 'fortune-collection-section bottle-dex-special';
    const heading = document.createElement('div');
    heading.className = 'fortune-collection-section-heading';
    const title = document.createElement('h3');
    title.textContent = '特殊收藏';
    const count = document.createElement('span');
    count.textContent = `${gifts.length} 件`;
    heading.append(title, count);
    section.appendChild(heading);
    // 依分類分組（特殊漂流瓶、紀念品、世界遺物），只列有收到的分類。
    chatGiftCategories.forEach((category) => {
      const inCategory = gifts.filter(({ gift }) => (gift.category || 'bottle') === category.id);
      if (!inCategory.length) return;
      const subheading = document.createElement('h4');
      subheading.className = 'bottle-dex-subheading';
      subheading.textContent = category.name;
      const specialGrid = document.createElement('div');
      specialGrid.className = 'bottle-dex-grid';
      inCategory.forEach(({ gift }) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `bottle-dex-item bottle-dex-gift bottle-dex-gift--${category.id}`;
        if (gift.number) {
          const number = document.createElement('span');
          number.className = 'bottle-dex-number';
          number.textContent = `No. ${gift.number}`;
          card.appendChild(number);
        }
        const name = document.createElement('span');
        name.className = 'bottle-dex-title';
        name.textContent = gift.zh;
        const from = document.createElement('span');
        from.className = 'bottle-dex-count';
        from.textContent = `${gift.fromZh}送的`;
        card.append(name, from);
        card.addEventListener('click', () => showChatGiftLetter(gift));
        specialGrid.appendChild(card);
      });
      section.append(subheading, specialGrid);
    });
    container.appendChild(section);
  }

  const percent = letters.length ? Math.round((collected / letters.length) * 100) : 0;
  progress.textContent = `已收集 ${collected} / ${letters.length} 封（${percent}%）・總共撿到 ${records.found} 個漂流瓶`;
  const bar = document.getElementById('bottleDexProgressBar');
  bar.setAttribute('aria-valuenow', String(percent));
  bar.querySelector('span').style.width = `${percent}%`;
}

function setupDriftBottle() {
  scheduleDriftBottle();
  const letterDialog = document.getElementById('bottleLetterDialog');
  const dexDialog = document.getElementById('bottleDexDialog');
  const resetDialog = document.getElementById('bottleResetDialog');
  placeDriftSceneButton(document.getElementById('openBottleDex'), driftBucket.x + driftBucket.width / 2, driftBucket.y + driftBucket.height / 2 - 2);

  document.getElementById('driftBottleButton').addEventListener('click', openDriftBottle);
  // 點信紙任何地方都會收起來（和釣到魚的視窗一樣）。
  letterDialog.addEventListener('click', closeDriftBottleLetter);
  letterDialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeDriftBottleLetter();
  });
  letterDialog.addEventListener('close', () => {
    driftBottleState.leaving = false;
    if (driftBottleState.letterFromBottle) {
      driftBottleState.letterFromBottle = false;
      resumeFishingPhase();
    }
  });

  document.getElementById('openBottleDex').addEventListener('click', () => {
    renderDriftBottleDex();
    pauseFishingPhase();
    dexDialog.showModal();
    document.getElementById('bottleDexSections').scrollTop = 0;
  });
  dexDialog.addEventListener('close', resumeFishingPhase);
  document.getElementById('closeBottleDex').addEventListener('click', () => dexDialog.close());
  [dexDialog, resetDialog].forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
  });

  // 漂流瓶收藏有自己的重置按鈕，不影響釣魚紀錄與成就（使用者決定）。
  document.getElementById('resetBottleDex').addEventListener('click', () => resetDialog.showModal());
  document.getElementById('cancelBottleReset').addEventListener('click', () => resetDialog.close());
  document.getElementById('confirmBottleReset').addEventListener('click', () => {
    try {
      localStorage.removeItem(driftBottleRecordsKey);
    } catch (error) {
      console.error('無法重置漂流瓶紀錄。', error);
    }
    driftBottleRecordsCache = null;
    resetDialog.close();
    renderDriftBottleDex();
  });
}
