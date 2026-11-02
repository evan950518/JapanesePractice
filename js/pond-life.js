// ---- 青蛙與鴨子 ----
// 釣魚畫面開著時，每隔 2–5 分鐘出現一次：荷葉上的青蛙（順著水流漂）或鴨子（一隻或數隻，從左右任一邊游進來）。
// 點青蛙：青蛙跳進水裡、荷葉淡出；點鴨子：頭上冒出「ガー！」然後快速往左或往右游走。
// 和漂流瓶共用「可以點的東西一次只有一個」的限制。排在 js/drift-bottle.js 之後載入：共用場景尺寸、水流、場景按鈕的定位。
const pondLifeRecordsKey = 'kana-pond-life-v1';
// 只計算釣魚畫面看得到的時間。
const pondCritterDelayRange = [2 * 60000, 5 * 60000];
const pondDuckSwimSpeed = 7;
const pondDuckFleeSpeed = 50;
// 被嚇到後先頓一下（冒出叫聲），再加速游走。
const pondDuckStartleMs = 250;
const pondFrogJumpMs = 550;
const pondFrogSplashMs = 600;
const pondLilyFadeMs = 1500;

// 圖都是面朝左畫的，往右游時左右翻轉。
const pondLilyPadSprite = fishingDebrisSprites.lilyPad;
const pondFrogSprites = {
  sit: ['.G.G.', 'GkGkG', 'GGGGG', 'g...g'],
  jump: ['.G.G.', 'GkGkG', '.GGG.', 'G...G', 'g...g']
};
const pondFrogColors = { G: '#6cc04a', g: '#3f8a2e', k: '#1a2a14' };
const pondDuckSprites = {
  adult: ['.HH......', 'yHk......', '.HWBBBB..', '..BBBBBBT', '..bbbbbb.'],
  duckling: ['.YY...', 'oYk...', '.YYYY.', '..yyyy']
};
const pondDuckColors = {
  male: { H: '#2f7d4a', y: '#f0a030', k: '#111111', W: '#f4f4f4', B: '#8a6a4a', b: '#5e4632', T: '#2d2d2d' },
  female: { H: '#9a7550', y: '#e09030', k: '#111111', W: '#9a7550', B: '#a88058', b: '#7a5a3a', T: '#6a4a30' },
  duckling: { Y: '#f2d04a', y: '#c9a632', o: '#f0a030', k: '#111111' }
};
// 鴨群的組合與權重：一隻、一對、鴨媽媽帶 2–3 隻小鴨、三隻成鴨。
const pondDuckGroups = [
  { weight: 35, ducks: () => ['male'] },
  { weight: 25, ducks: () => ['male', 'female'] },
  { weight: 25, ducks: () => ['female', 'duckling', 'duckling', ...(Math.random() < 0.5 ? ['duckling'] : [])] },
  { weight: 15, ducks: () => ['male', 'female', 'male'] }
];

const pondLifeState = {
  critter: null,
  nextIn: 0
};

function loadPondLifeRecords() {
  try {
    const saved = JSON.parse(localStorage.getItem(pondLifeRecordsKey) || 'null');
    if (saved && typeof saved === 'object') return { frogs: Number(saved.frogs) || 0, ducks: Number(saved.ducks) || 0 };
  } catch {}
  return { frogs: 0, ducks: 0 };
}

function addPondLifeRecord(key) {
  const records = loadPondLifeRecords();
  records[key] += 1;
  try {
    localStorage.setItem(pondLifeRecordsKey, JSON.stringify(records));
  } catch (error) {
    console.error('無法儲存青蛙與鴨子紀錄。', error);
  }
}

function getPondLifeAchievementValues() {
  const records = loadPondLifeRecords();
  return { frogsScared: records.frogs, ducksScared: records.ducks, pondCrittersScared: records.frogs + records.ducks };
}

function isPondCritterActive() {
  return Boolean(pondLifeState.critter);
}

function schedulePondCritter() {
  const [min, max] = pondCritterDelayRange;
  pondLifeState.nextIn = min + Math.random() * (max - min);
}

function getPondDuckWidth(type) {
  return pondDuckSprites[type === 'duckling' ? 'duckling' : 'adult'][0].length;
}

// 測試時可以在主控台呼叫 spawnPondCritter('frog') 或 spawnPondCritter('ducks')。
function spawnPondCritter(kind = Math.random() < 0.5 ? 'frog' : 'ducks') {
  if (pondLifeState.critter || driftBottleState.bottle) return;
  const [top, bottom] = driftBottleLaneRange;
  const y = Math.round(top + Math.random() * (bottom - top));
  if (kind === 'frog') {
    pondLifeState.critter = { kind, x: fishingWidth + 4, y, phase: Math.random() * Math.PI * 2, t: 0, jumpAt: null };
  } else {
    let roll = Math.random() * pondDuckGroups.reduce((sum, group) => sum + group.weight, 0);
    const types = (pondDuckGroups.find((group) => (roll -= group.weight) < 0) || pondDuckGroups[0]).ducks();
    const dir = Math.random() < 0.5 ? 1 : -1;
    // 帶頭的在前面，後面的依序跟著；從畫面外游進來。
    let offset = 0;
    const ducks = types.map((type, index) => {
      const duck = { type, x: dir === 1 ? -getPondDuckWidth(type) - offset : fishingWidth + 2 + offset, phase: index * 0.9 };
      offset += type === 'duckling' ? 8 : 12;
      return duck;
    });
    pondLifeState.critter = { kind, dir, y, ducks, t: 0, fleeAt: null, speed: pondDuckSwimSpeed };
  }
  updatePondCritterButton();
}

function updatePondLife(seconds) {
  const { critter } = pondLifeState;
  if (!critter) {
    pondLifeState.nextIn -= seconds * 1000;
    // 時間到了但漂流瓶還在畫面上，就等它漂走再出現。
    if (pondLifeState.nextIn <= 0 && !driftBottleState.bottle) {
      spawnPondCritter();
      schedulePondCritter();
    }
    return;
  }
  critter.t += seconds * 1000;
  if (critter.kind === 'frog') {
    critter.x -= getFishingCurrentSpeed() * seconds;
    const fadedOut = critter.jumpAt !== null && critter.t - critter.jumpAt > Math.max(pondLilyFadeMs, pondFrogJumpMs + pondFrogSplashMs);
    if (critter.x < -pondLilyPadSprite.rows[0].length - 2 || fadedOut) pondLifeState.critter = null;
  } else {
    if (critter.fleeAt !== null) {
      const since = critter.t - critter.fleeAt - pondDuckStartleMs;
      critter.speed = since < 0 ? 0 : pondDuckSwimSpeed + (pondDuckFleeSpeed - pondDuckSwimSpeed) * Math.min(1, since / 300);
    }
    critter.ducks.forEach((duck) => {
      duck.x += critter.dir * critter.speed * seconds;
    });
    const gone = critter.ducks.every((duck) => (critter.dir === 1 ? duck.x > fishingWidth + 2 : duck.x < -getPondDuckWidth(duck.type) - 2));
    if (gone) pondLifeState.critter = null;
  }
  updatePondCritterButton();
}

// ---- 畫面 ----

function getPondFrogJump(critter) {
  const p = Math.min(1, (critter.t - critter.jumpAt) / pondFrogJumpMs);
  return {
    p,
    x: critter.jumpX + critter.jumpDir * 16 * p,
    y: critter.jumpY - Math.sin(Math.PI * p) * 9 + 3 * p
  };
}

function drawPondSplash(context, x, y, elapsed) {
  const t = elapsed / pondFrogSplashMs;
  context.fillStyle = '#ffffff';
  context.globalAlpha = 0.6 * (1 - t);
  drawFishingRing(context, x, y, 1 + t * 6);
  // 水花往上噴再落下
  [-2, -1, 1, 2].forEach((dx, index) => {
    const lift = Math.sin(Math.PI * Math.min(1, t * 1.6)) * (3 + (index % 2));
    if (t < 0.65) context.fillRect(Math.round(x + dx * (1 + t * 2)), Math.round(y - lift), 1, 1);
  });
  context.globalAlpha = 1;
}

function drawPondFrog(context, critter, now) {
  const padX = Math.round(critter.x);
  const padY = critter.y + Math.round(Math.sin(now / 650 + critter.phase));
  const sinceJump = critter.jumpAt === null ? -1 : critter.t - critter.jumpAt;
  // 荷葉：被跳離後慢慢淡出
  context.globalAlpha = sinceJump < 0 ? 1 : Math.max(0, 1 - sinceJump / pondLilyFadeMs);
  context.fillStyle = 'rgba(255, 255, 255, 0.3)';
  context.fillRect(padX - 1 + (Math.floor(now / 450) % 2), padY + pondLilyPadSprite.rows.length, pondLilyPadSprite.rows[0].length + 2, 1);
  drawFishingPixelRows(context, pondLilyPadSprite.rows, pondLilyPadSprite.colors, padX, padY);
  context.globalAlpha = 1;
  if (sinceJump < 0) {
    drawFishingPixelRows(context, pondFrogSprites.sit, pondFrogColors, padX + 2, padY - 3);
    return;
  }
  const jump = getPondFrogJump(critter);
  if (jump.p < 1) {
    drawFishingPixelRows(context, pondFrogSprites.jump, pondFrogColors, Math.round(jump.x), Math.round(jump.y), critter.jumpDir === 1);
  } else {
    drawPondSplash(context, Math.round(jump.x) + 2, Math.round(jump.y) + 4, sinceJump - pondFrogJumpMs);
  }
}

function drawPondDucks(context, critter, now) {
  const fleeing = critter.fleeAt !== null;
  const startled = fleeing && critter.t - critter.fleeAt < pondDuckStartleMs;
  critter.ducks.forEach((duck) => {
    const isDuckling = duck.type === 'duckling';
    const rows = pondDuckSprites[isDuckling ? 'duckling' : 'adult'];
    const width = rows[0].length;
    const x = Math.round(duck.x);
    const y = critter.y + (isDuckling ? 1 : 0) + Math.round(Math.sin(now / 500 + duck.phase) * 0.6) - (startled ? 1 : 0);
    const bottom = y + rows.length;
    // 尾巴後面的水痕；逃走時拉長、閃動
    const wake = fleeing && !startled ? 6 : 3;
    const tailX = critter.dir === 1 ? x - wake : x + width;
    context.fillStyle = `rgba(255, 255, 255, ${fleeing ? 0.55 : 0.3})`;
    context.fillRect(tailX, bottom - 1 + (fleeing && Math.floor(now / 120) % 2 ? 1 : 0), wake, 1);
    context.fillRect(x, bottom, width, 1);
    drawFishingPixelRows(context, rows, pondDuckColors[duck.type], x, y, critter.dir === 1);
  });
}

function drawPondLife(context, now) {
  const { critter } = pondLifeState;
  if (!critter) return;
  if (critter.kind === 'frog') drawPondFrog(context, critter, now);
  else drawPondDucks(context, critter, now);
}

// ---- 點擊 ----

function getPondCritterBox(critter) {
  if (critter.kind === 'frog') {
    return { x: critter.x, y: critter.y - 3, width: pondLilyPadSprite.rows[0].length, height: pondLilyPadSprite.rows.length + 3 };
  }
  const left = Math.min(...critter.ducks.map((duck) => duck.x));
  const right = Math.max(...critter.ducks.map((duck) => duck.x + getPondDuckWidth(duck.type)));
  return { x: left, y: critter.y, width: right - left, height: pondDuckSprites.adult.length };
}

// 點擊範圍比圖大一圈；被點過（正在跳走、游走）就不能再點。
function updatePondCritterButton() {
  const button = document.getElementById('pondCritterButton');
  if (!button) return;
  const { critter } = pondLifeState;
  const clickable = critter && (critter.kind === 'frog' ? critter.jumpAt === null : critter.fleeAt === null);
  button.classList.toggle('hidden', !clickable);
  if (!clickable) return;
  const box = getPondCritterBox(critter);
  placeDriftSceneButton(button, box.x + box.width / 2, box.y + box.height / 2);
  button.style.width = `${(Math.max(box.width + 10, 20) / fishingWidth) * 100}%`;
  button.style.height = `${(Math.max(box.height + 10, 16) / fishingHeight) * 100}%`;
  const label = critter.kind === 'frog' ? '荷葉上有一隻青蛙漂過來，點一下' : '水面上有鴨子游過，點一下';
  if (button.getAttribute('aria-label') !== label) {
    button.setAttribute('aria-label', label);
    button.title = critter.kind === 'frog' ? '青蛙' : '鴨子';
  }
}

// 叫聲用場景上的對話框顯示（網站除了日文發音沒有其他音效，使用者決定）。
function showPondSpeech(text, x, y) {
  const speech = document.getElementById('pondSpeech');
  speech.textContent = text;
  placeDriftSceneButton(speech, x, y);
  speech.classList.remove('hidden', 'is-showing');
  void speech.offsetWidth;
  speech.classList.add('is-showing');
  window.clearTimeout(showPondSpeech.timer);
  showPondSpeech.timer = window.setTimeout(() => speech.classList.add('hidden'), 1200);
}

function scarePondCritter() {
  const { critter } = pondLifeState;
  if (!critter) return;
  if (critter.kind === 'frog') {
    if (critter.jumpAt !== null) return;
    critter.jumpAt = critter.t;
    critter.jumpX = Math.round(critter.x) + 2;
    critter.jumpY = critter.y - 3;
    // 往有空間的那邊跳，免得跳出畫面或跳到碼頭上。
    critter.jumpDir = critter.x < fishingPierEnd + 16 ? 1 : critter.x > fishingWidth - 30 ? -1 : (Math.random() < 0.5 ? 1 : -1);
    showPondSpeech('ケロッ', critter.jumpX + 2, critter.jumpY - 1);
    addPondLifeRecord('frogs');
  } else {
    if (critter.fleeAt !== null) return;
    critter.fleeAt = critter.t;
    critter.dir = Math.random() < 0.5 ? 1 : -1;
    // 叫聲冒在逃走方向最前面那隻的頭上。
    const front = critter.ducks.reduce((best, duck) => ((duck.x - best.x) * critter.dir > 0 ? duck : best));
    showPondSpeech('ガー！', front.x + getPondDuckWidth(front.type) / 2, critter.y - 2);
    addPondLifeRecord('ducks');
  }
  updatePondCritterButton();
  checkAchievements();
}

function setupPondLife() {
  schedulePondCritter();
  document.getElementById('pondCritterButton').addEventListener('click', scarePondCritter);
}
