// ---- 釣魚 ----
// 場景畫在 192×108 的 canvas 上，再用 CSS 放大成像素風；只在釣魚小分頁看得到時才跑動畫。
// 流程：拋竿 → 等待（隨機秒數）→ 驚嘆號（可收竿的時間依稀有度）→ 收竿判定。拋竿後隨時能收竿，只有驚嘆號期間收竿才釣得到。
const fishingRecordsKey = 'kana-fishing-records-v1';
const fishingUnseenKey = 'kana-fishing-unseen-v1';
const fishingWidth = 192;
const fishingHeight = 108;
const fishingWaterTop = 52;
const fishingWaitRange = [2500, 8000];
const fishingCastMs = 500;
const fishingReactionMs = 1400;
// 釣到後先讓魚掛在竿尖一下，再跳出魚的視窗。
const fishingCatchPopupDelayMs = 600;
const fishingQuickReelMs = 300;
const fishingShadowCount = 5;
const fishingRareRarities = ['rare', 'superRare', 'legendary'];
const fishingSuperRareRarities = ['superRare', 'legendary'];
const fishingMissMessages = ['太早收竿了，什麼都沒有釣到。', '空空如也……', '魚還沒上鉤呢。'];

// 釣客（坐在碼頭邊，面朝右）；h 帽子、H 帽簷、k 頭髮與眼睛、s 皮膚、b 衣服、n 褲子
const fishingAngler = {
  palette: { h: '#d9473d', H: '#a8322b', k: '#2b2b3a', s: '#f6c79e', b: '#3f7bd0', n: '#3c4257' },
  pixels: [
    '....hhhh....',
    '...hhhhhh...',
    '...hhhhhhHHH',
    '...ksssss...',
    '...ksssks...',
    '...kssssss..',
    '....sss.....',
    '...bbbbb....',
    '..bbbbbbbss.',
    '..bbbbbb....',
    '..bbbbbb....',
    '..nnnnnnnn..',
    '..nnnnnnnn..',
    '........nn..',
    '........nn..',
    '........kk..'
  ]
};
const fishingAnglerX = 40;
const fishingAnglerY = 35;
const fishingPierEnd = 47;
const fishingBobber = { x: 128, y: 61 };

// 依裝置時間分成四個時段：清晨 5–9 點、白天 9–16 點、傍晚 16–19 點、夜晚 19–5 點。
const fishingScenePalettes = {
  dawn: {
    sky: ['#7584bd', '#d9a7c7', '#ffd5a8'],
    farHill: '#9a9cbc', hill: '#5f7d72',
    water: ['#a3b6da', '#839ecb', '#6a86b5'], shimmer: '#ffe0cc',
    shadow: 'rgba(30, 36, 70, 0.3)', line: 'rgba(255, 245, 240, 0.85)', overlay: 'rgba(255, 190, 210, 0.06)',
    sun: '#ffe7a8', cloud: '#ffe6ee', lantern: true
  },
  day: {
    sky: ['#8fd3ff', '#a6dcff', '#bfe6ff'],
    farHill: '#8cc59a', hill: '#5fae6b',
    water: ['#4aa3df', '#3b8fd0', '#2f7bbf'], shimmer: '#b5e2ff',
    shadow: 'rgba(8, 28, 52, 0.34)', line: 'rgba(255, 255, 255, 0.85)', overlay: null,
    sun: '#ffe680', cloud: '#ffffff', lantern: false
  },
  dusk: {
    sky: ['#3f3b7c', '#c8587b', '#ff9b52'],
    farHill: '#6e4262', hill: '#3e2d45',
    water: ['#655d92', '#4c487c', '#383766'], shimmer: '#ffb37a',
    shadow: 'rgba(20, 10, 30, 0.4)', line: 'rgba(255, 225, 200, 0.8)', overlay: 'rgba(255, 120, 60, 0.07)',
    sun: '#ff8a3d', cloud: '#f2a39c', lantern: true
  },
  night: {
    sky: ['#141b33', '#1b2440', '#232f4f'],
    farHill: '#22383f', hill: '#1b3030',
    water: ['#1e3d5f', '#183354', '#132a47'], shimmer: '#4f7aa6',
    shadow: 'rgba(0, 0, 0, 0.42)', line: 'rgba(200, 215, 235, 0.7)', overlay: 'rgba(8, 14, 40, 0.18)',
    cloud: '#3a4560', lantern: true
  }
};

function getFishingTimeOfDay(hour) {
  if (hour >= 5 && hour < 9) return 'dawn';
  if (hour >= 9 && hour < 16) return 'day';
  if (hour >= 16 && hour < 19) return 'dusk';
  return 'night';
}

const fishingState = {
  phase: 'idle',
  phaseStart: 0,
  biteAt: 0,
  biteEnd: 0,
  nibbles: [],
  pauseDepth: 0,
  pausedAt: 0,
  biteFish: null,
  caughtFish: null,
  catchCard: null,
  shadows: [],
  hookedShadow: null,
  running: false,
  lastFrame: 0,
  timeOfDay: 'day',
  timeCheckedAt: 0,
  ambient: [],
  nextAmbientAt: 0,
  lunarDay: 15,
  weather: 'clear',
  weatherStatus: '',
  weatherUpdatedAt: null,
  thunderAt: -Infinity,
  nextThunderAt: 0,
  boltX: 0
};
const fishingSpriteCache = new Map();

function loadFishingRecords() {
  const records = loadJsonObject(fishingRecordsKey) || {};
  return {
    fish: filterObjectEntries(records.fish, isPlainObject),
    casts: toSafeCount(records.casts),
    misses: toSafeCount(records.misses)
  };
}

function loadFishingUnseen() {
  try {
    const value = JSON.parse(localStorage.getItem(fishingUnseenKey) || '[]');
    return new Set(Array.isArray(value) ? value : []);
  } catch {
    return new Set();
  }
}

function updateFishingRecords(update) {
  const records = loadFishingRecords();
  update(records);
  saveJsonObject(fishingRecordsKey, records);
  return records;
}

function getFishRarity(rarityId) {
  return window.fishData.rarities.find((rarity) => rarity.id === rarityId) || { id: rarityId, name: rarityId, weight: 0, reactionMs: 1000 };
}

// 先依權重抽稀有度（只在有魚的稀有度之間），再從該稀有度的魚平均抽一隻。
const fishingTimeNames = { dawn: '清晨', day: '白天', dusk: '傍晚', night: '夜晚' };

const fishingRainWeathers = ['drizzle', 'rain', 'heavyRain', 'thunder'];

// 出沒條件：times 時段、lunarDays 農曆日（含頭尾）、weathers 天氣；沒填的條件不限制。
function isFishAvailable(item) {
  if (Array.isArray(item.times) && !item.times.includes(fishingState.timeOfDay)) return false;
  if (Array.isArray(item.lunarDays)) {
    const [first, last] = item.lunarDays;
    const day = Math.floor(fishingState.lunarDay);
    // 起日比迄日大代表跨月，例如 [29, 2]。
    const inRange = first <= last ? day >= first && day <= last : day >= first || day <= last;
    if (!inRange) return false;
  }
  return !Array.isArray(item.weathers) || item.weathers.includes(fishingState.weather);
}

// 只在魚的視窗顯示，圖鑑格子不透露（使用者決定）。
function getFishConditionText(item) {
  const parts = [];
  if (Array.isArray(item.times)) parts.push(item.times.map((time) => fishingTimeNames[time] || time).join('、'));
  if (Array.isArray(item.lunarDays)) parts.push(`農曆 ${item.lunarDays[0]}～${item.lunarDays[1] < item.lunarDays[0] ? '次月 ' : ''}${item.lunarDays[1]} 日`);
  if (Array.isArray(item.weathers)) {
    const isRain = fishingRainWeathers.every((kind) => item.weathers.includes(kind));
    const others = item.weathers.filter((kind) => !isRain || !fishingRainWeathers.includes(kind));
    parts.push([isRain ? '雨天' : '', ...others.map((kind) => fishingWeatherNames[kind] || kind)].filter(Boolean).join('、'));
  }
  return parts.join('・');
}

function pickFishingFish() {
  const { rarities } = window.fishData;
  const fish = window.fishData.fish.filter(isFishAvailable);
  const candidates = rarities.filter((rarity) => fish.some((item) => item.rarity === rarity.id));
  const total = candidates.reduce((sum, rarity) => sum + rarity.weight, 0);
  let roll = Math.random() * total;
  const rarity = candidates.find((item) => (roll -= item.weight) < 0) || candidates[candidates.length - 1];
  const pool = fish.filter((item) => item.rarity === rarity.id);
  return pool[Math.floor(Math.random() * pool.length)];
}

function getFishingAchievementValues() {
  const records = loadFishingRecords();
  const fish = window.fishData?.fish || [];
  const countOf = (item) => records.fish[item.id]?.count || 0;
  const sumWhere = (test) => fish.filter(test).reduce((sum, item) => sum + countOf(item), 0);
  const species = fish.filter((item) => countOf(item) > 0).length;
  return {
    fishCaught: sumWhere((item) => item.rarity !== 'junk'),
    junkCaught: sumWhere((item) => item.rarity === 'junk'),
    fishSpecies: species,
    fishDexPercent: fish.length ? Math.floor((species / fish.length) * 100) : 0,
    rareFishCaught: sumWhere((item) => fishingRareRarities.includes(item.rarity)),
    superRareFishCaught: sumWhere((item) => fishingSuperRareRarities.includes(item.rarity)),
    fishMisses: records.misses,
    moyuCaught: records.fish.moyu?.count || 0,
    early8Caught: records.fish.early8?.count || 0,
    ...getDriftBottleAchievementValues(),
    ...getPondLifeAchievementValues()
  };
}

// ---- 繪圖 ----

function getFishingSpriteCanvas(sprite, silhouette) {
  const cacheKey = silhouette ? `${silhouette}::${sprite.pixels.join('/')}` : sprite.pixels.join('/');
  if (fishingSpriteCache.has(cacheKey)) return fishingSpriteCache.get(cacheKey);
  const canvas = document.createElement('canvas');
  canvas.width = sprite.pixels[0].length;
  canvas.height = sprite.pixels.length;
  const context = canvas.getContext('2d');
  sprite.pixels.forEach((row, y) => {
    [...row].forEach((character, x) => {
      if (character === '.') return;
      context.fillStyle = silhouette || sprite.palette[character] || '#000';
      context.fillRect(x, y, 1, 1);
    });
  });
  fishingSpriteCache.set(cacheKey, canvas);
  return canvas;
}

// 場景裡（釣起來掛在竿上）的光暈：canvas 套不到 CSS 的 .fish-aura，改畫兩圈像素外框，
// 顏色循環和 styles.css 的 fish-aura-rainbow／fish-aura-abyss 一致。
const fishingAuraColors = {
  rainbow: { period: 6000, colors: [[255, 170, 220], [255, 225, 140], [150, 240, 190], [150, 205, 255], [200, 165, 255]] },
  abyss: { period: 4500, colors: [[120, 70, 220], [60, 150, 255]] }
};
const fishingAuraRingCache = new Map();

// 魚身外第一圈（相鄰 8 格）與第二圈（再往外一格）的像素座標。
function getFishingAuraRings(sprite) {
  const cacheKey = sprite.pixels.join('/');
  if (fishingAuraRingCache.has(cacheKey)) return fishingAuraRingCache.get(cacheKey);
  const isBody = (x, y) => sprite.pixels[y]?.[x] !== undefined && sprite.pixels[y][x] !== '.';
  const distance = new Map();
  const width = sprite.pixels[0].length;
  const height = sprite.pixels.length;
  for (let y = -2; y < height + 2; y += 1) {
    for (let x = -2; x < width + 2; x += 1) {
      if (isBody(x, y)) continue;
      let nearest = Infinity;
      for (let dy = -2; dy <= 2; dy += 1) {
        for (let dx = -2; dx <= 2; dx += 1) {
          if (isBody(x + dx, y + dy)) nearest = Math.min(nearest, Math.max(Math.abs(dx), Math.abs(dy)));
        }
      }
      if (nearest <= 2) distance.set(`${x},${y}`, nearest);
    }
  }
  const rings = [[], []];
  distance.forEach((value, key) => rings[value - 1].push(key.split(',').map(Number)));
  fishingAuraRingCache.set(cacheKey, rings);
  return rings;
}

function drawFishingAura(context, fish, left, top, now) {
  const aura = fishingAuraColors[fish.aura];
  if (!aura) return;
  const { colors, period } = aura;
  const phase = ((now % period) / period) * colors.length;
  const from = colors[Math.floor(phase)];
  const to = colors[(Math.floor(phase) + 1) % colors.length];
  const mix = phase % 1;
  const rgb = from.map((value, index) => Math.round(value + (to[index] - value) * mix)).join(', ');
  const pulse = 0.8 + 0.2 * Math.sin(now / 400);
  const [inner, outer] = getFishingAuraRings(fish.sprite);
  context.fillStyle = `rgba(${rgb}, ${(0.85 * pulse).toFixed(2)})`;
  inner.forEach(([x, y]) => context.fillRect(left + x, top + y, 1, 1));
  context.fillStyle = `rgba(${rgb}, ${(0.35 * pulse).toFixed(2)})`;
  outer.forEach(([x, y]) => context.fillRect(left + x, top + y, 1, 1));
}

// 圖鑑與結果卡用的放大魚圖。
function createFishSpriteElement(fish, scale, silhouette) {
  const source = getFishingSpriteCanvas(fish.sprite, silhouette);
  const canvas = document.createElement('canvas');
  canvas.width = source.width;
  canvas.height = source.height;
  canvas.getContext('2d').drawImage(source, 0, 0);
  canvas.className = 'fish-sprite';
  // 光暈只給已釣到的魚，剪影不透露。
  if (fish.aura && !silhouette) canvas.classList.add('fish-aura', `fish-aura--${fish.aura}`);
  canvas.style.width = `${source.width * scale}px`;
  canvas.setAttribute('aria-hidden', 'true');
  return canvas;
}

function drawFishingLine(context, fromX, fromY, toX, toY, controlX, controlY) {
  for (let step = 0; step <= 48; step += 1) {
    const t = step / 48;
    const x = (1 - t) ** 2 * fromX + 2 * (1 - t) * t * controlX + t ** 2 * toX;
    const y = (1 - t) ** 2 * fromY + 2 * (1 - t) * t * controlY + t ** 2 * toY;
    context.fillRect(Math.round(x), Math.round(y), 1, 1);
  }
}

function drawPixelLine(context, fromX, fromY, toX, toY) {
  const steps = Math.max(Math.abs(toX - fromX), Math.abs(toY - fromY));
  for (let step = 0; step <= steps; step += 1) {
    context.fillRect(Math.round(fromX + ((toX - fromX) * step) / steps), Math.round(fromY + ((toY - fromY) * step) / steps), 1, 1);
  }
}

function drawPixelDisc(context, centerX, centerY, radius, keep = () => true) {
  for (let y = centerY - radius; y <= centerY + radius; y += 1) {
    for (let x = centerX - radius; x <= centerX + radius; x += 1) {
      if ((x - centerX) ** 2 + (y - centerY) ** 2 <= radius * radius + radius && keep(x, y)) context.fillRect(x, y, 1, 1);
    }
  }
}

function drawShadowFish(context, shadow) {
  const length = shadow.length;
  const bodyLength = Math.round(length * 0.72);
  const maxHalf = Math.max(1, Math.round(length / 6));
  const headX = shadow.x + (shadow.dir * length) / 2;
  const y = Math.round(shadow.y);
  for (let index = 0; index < length; index += 1) {
    const x = Math.round(headX - shadow.dir * index);
    let half;
    if (index < bodyLength) {
      const u = (index / bodyLength) * 2 - 1;
      half = Math.round(maxHalf * Math.sqrt(Math.max(0, 1 - u * u)) + 0.3);
    } else {
      half = Math.round(((index - bodyLength) / (length - bodyLength)) * maxHalf * 0.9 + 0.5);
    }
    context.fillRect(x, y - half, 1, half * 2 + 1);
  }
}

function createFishingShadow(fromEdge) {
  const dir = Math.random() < 0.5 ? 1 : -1;
  return {
    x: fromEdge ? (dir === 1 ? -20 : fishingWidth + 20) : 60 + Math.random() * (fishingWidth - 70),
    y: fishingWaterTop + 12 + Math.random() * (fishingHeight - fishingWaterTop - 20),
    dir,
    speed: 4 + Math.random() * 8,
    length: 10 + Math.round(Math.random() * 8),
    wobble: Math.random() * Math.PI * 2,
    turnAt: performance.now() + 3000 + Math.random() * 6000,
    fleeing: false
  };
}

function updateFishingShadows(now, seconds) {
  const { shadows } = fishingState;
  const target = { x: fishingBobber.x, y: fishingBobber.y + 6 };
  shadows.forEach((shadow) => {
    if (shadow === fishingState.hookedShadow && !shadow.fleeing) {
      // 被魚餌吸引：游到浮標下方，頭對著浮標。
      const goalX = target.x - (shadow.dir * shadow.length) / 2;
      const dx = goalX - shadow.x;
      if (Math.abs(dx) > 1.5) shadow.dir = Math.sign(target.x - shadow.x) || shadow.dir;
      shadow.x += Math.sign(dx) * Math.min(Math.abs(dx), 16 * seconds);
      shadow.y += Math.sign(target.y - shadow.y) * Math.min(Math.abs(target.y - shadow.y), 8 * seconds);
      if (fishingState.phase === 'bite') shadow.x += Math.sin(now / 45) * 0.4;
      return;
    }
    const speed = shadow.fleeing ? 45 : shadow.speed;
    shadow.x += shadow.dir * speed * seconds;
    shadow.y += Math.sin(now / 900 + shadow.wobble) * 2 * seconds;
    shadow.y = Math.min(fishingHeight - 6, Math.max(fishingWaterTop + 10, shadow.y));
    if (!shadow.fleeing && now > shadow.turnAt) {
      shadow.dir *= -1;
      shadow.turnAt = now + 3000 + Math.random() * 6000;
    }
  });
  // 平常游到畫面邊緣就回頭；逃走的影子游出畫面後，從邊緣換一隻新的進來。
  fishingState.shadows = shadows.map((shadow) => {
    if (shadow.fleeing) return shadow.x > -24 && shadow.x < fishingWidth + 24 ? shadow : createFishingShadow(true);
    if ((shadow.x < -10 && shadow.dir < 0) || (shadow.x > fishingWidth + 10 && shadow.dir > 0)) shadow.dir *= -1;
    return shadow;
  });
}

function drawFishingScene(context, now) {
  const { timeOfDay } = fishingState;
  const weather = fishingWeatherEffects[fishingState.weather];
  const palette = getFishingPalette(timeOfDay, fishingState.weather);
  const { phase } = fishingState;
  const seconds = now / 1000;

  // 天空
  const skyBands = [0, 18, 34];
  palette.sky.forEach((color, index) => {
    context.fillStyle = color;
    context.fillRect(0, skyBands[index], fishingWidth, fishingWaterTop - skyBands[index]);
  });
  const drawStars = (count, colors) => {
    for (let index = 0; index < count; index += 1) {
      const x = (index * 53 + 17) % fishingWidth;
      const y = (index * 29 + 5) % (timeOfDay === 'night' ? 34 : 16);
      if ((Math.floor(seconds * 1.5) + index) % 7 === 0) continue;
      context.fillStyle = colors[index % colors.length];
      context.fillRect(x, y, 1, 1);
    }
  };
  const drawClouds = (color, count) => {
    context.fillStyle = color;
    fishingCloudTracks.slice(0, count).forEach(([offset, y, speed]) => {
      const x = ((offset + seconds * speed) % (fishingWidth + 40)) - 20;
      context.fillRect(Math.round(x), y, 16, 3);
      context.fillRect(Math.round(x) + 3, y - 2, 8, 2);
      context.fillRect(Math.round(x) + 9, y - 3, 4, 1);
    });
  };
  if (weather.hideSky) drawFishingCloudCeiling(context, palette.cloud, seconds);
  if (timeOfDay === 'night') {
    if (!weather.hideSky) {
      drawStars(22, ['#fff6c8', '#cfd8ff', '#cfd8ff']);
      drawFishingMoon(context, fishingState.lunarDay);
    }
    drawClouds(palette.cloud, fishingState.weather === 'clear' ? 0 : weather.clouds);
  } else if (timeOfDay === 'day') {
    if (!weather.hideSky) {
      context.fillStyle = palette.sun;
      drawPixelDisc(context, 165, 13, 6);
    }
    drawClouds(palette.cloud, weather.clouds);
  } else {
    // 清晨與傍晚：太陽貼著山稜線，後面一圈光暈；清晨還剩幾顆星，傍晚有歸鳥。
    const dusk = timeOfDay === 'dusk';
    if (!weather.hideSky) {
      if (!dusk) drawStars(8, ['#fff3e0', '#e8e4ff']);
      const sunX = 150;
      const sunY = dusk ? 44 : 45;
      const radius = dusk ? 8 : 6;
      context.fillStyle = dusk ? 'rgba(255, 170, 90, 0.35)' : 'rgba(255, 236, 190, 0.45)';
      drawPixelDisc(context, sunX, sunY, radius + 3);
      context.fillStyle = palette.sun;
      drawPixelDisc(context, sunX, sunY, radius);
    }
    drawClouds(palette.cloud, weather.clouds);
    if (dusk) {
      context.fillStyle = '#2b2238';
      [[0, 16, 6], [14, 20, 4.5]].forEach(([offset, y, speed]) => {
        const x = Math.round(fishingWidth + 10 - ((offset + seconds * speed) % (fishingWidth + 30)));
        const flap = Math.floor(seconds * 4 + offset) % 2;
        context.fillRect(x, y + flap, 1, 1);
        context.fillRect(x + 1, y + 1 - flap, 1, 1);
        context.fillRect(x + 2, y + 1, 1, 1);
        context.fillRect(x + 3, y + 1 - flap, 1, 1);
        context.fillRect(x + 4, y + flap, 1, 1);
      });
    }
  }

  drawFishingAmbient(context, now, 'sky');
  if (weather.thunder) drawFishingLightningBolt(context, now);

  // 遠山
  for (let x = 0; x < fishingWidth; x += 1) {
    const far = Math.round(10 + 3 * Math.sin(x * 0.04) + 2 * Math.sin(x * 0.11 + 1));
    const near = Math.round(5 + 2 * Math.sin(x * 0.07 + 2) + 1.5 * Math.sin(x * 0.19));
    context.fillStyle = palette.farHill;
    context.fillRect(x, fishingWaterTop - far, 1, far);
    context.fillStyle = palette.hill;
    context.fillRect(x, fishingWaterTop - near, 1, near);
  }

  // 水面
  const waterBands = [fishingWaterTop, 64, 84];
  palette.water.forEach((color, index) => {
    context.fillStyle = color;
    context.fillRect(0, waterBands[index], fishingWidth, fishingHeight - waterBands[index]);
  });
  context.fillStyle = palette.shimmer;
  for (let index = 0; index < 14; index += 1) {
    if ((Math.floor(seconds * 2) + index) % 5 === 0) continue;
    const y = fishingWaterTop + 3 + ((index * 17) % (fishingHeight - fishingWaterTop - 6));
    const x = ((index * 71 + seconds * (3 + (index % 3))) % (fishingWidth + 20)) - 10;
    context.fillRect(Math.round(x), y, 3 + (index % 4), 1);
  }

  // 清晨與傍晚：太陽在水面上的倒影；夜晚接近滿月時有月光倒影
  const drawReflection = (centerX, color, maxWidth, alpha) => {
    context.fillStyle = color;
    for (let row = 0; row < 9; row += 1) {
      const y = fishingWaterTop + 1 + row * 3;
      const width = Math.max(2, maxWidth - row - ((Math.floor(seconds * 3) + row) % 3) * 2);
      context.globalAlpha = (0.65 - row * 0.06) * alpha;
      context.fillRect(centerX - Math.floor(width / 2) + ((row + Math.floor(seconds * 2)) % 2), y, width, 1);
    }
    context.globalAlpha = 1;
  };
  if (!weather.hideSky && (timeOfDay === 'dawn' || timeOfDay === 'dusk')) drawReflection(150, palette.sun, 12, 1);
  if (!weather.hideSky && timeOfDay === 'night' && getFishingMoonLight(fishingState.lunarDay) > 0.85) {
    drawReflection(fishingMoon.x, fishingMoon.color, 9, 0.55);
  }

  // 水中的魚影
  context.fillStyle = palette.shadow;
  fishingState.shadows.forEach((shadow) => drawShadowFish(context, shadow));
  drawFishingAmbient(context, now, 'water');
  drawDriftBottle(context, now);
  drawPondLife(context, now);
  if (weather.fog) drawFishingFog(context, timeOfDay);

  // 碼頭
  context.fillStyle = '#5c3b22';
  [6, 26, 44].forEach((x) => context.fillRect(x, 50, 3, 16));
  context.fillStyle = '#9a6a3e';
  context.fillRect(0, 47, fishingPierEnd + 1, 3);
  context.fillStyle = '#7a5030';
  context.fillRect(0, 50, fishingPierEnd + 1, 1);
  for (let x = 7; x < fishingPierEnd; x += 8) context.fillRect(x, 47, 1, 3);

  // 水桶（漂流瓶收藏，畫法在 drift-bottle.js）與燈籠
  drawDriftBucket(context, now);
  context.fillStyle = '#4a3020';
  context.fillRect(10, 36, 1, 11);
  context.fillRect(8, 35, 5, 1);
  context.fillStyle = palette.lantern ? '#ffd76a' : '#c99a4a';
  context.fillRect(8, 37, 5, 4);

  // 釣客
  const anglerX = fishingAnglerX;
  const anglerY = fishingAnglerY;
  context.drawImage(getFishingSpriteCanvas(fishingAngler), anglerX, anglerY);

  // 釣竿與釣線
  const handX = anglerX + 9;
  const handY = anglerY + 8;
  let tipX = anglerX + 48;
  let tipY = anglerY - 21;
  if (phase === 'bite') tipY += 4;
  if (phase === 'caught') {
    tipX = anglerX + 40;
    tipY = anglerY - 27;
  }
  context.fillStyle = '#7a4a2a';
  drawPixelLine(context, handX, handY, tipX, tipY);

  context.fillStyle = palette.line;
  const elapsed = now - fishingState.phaseStart;
  if (phase === 'idle' || phase === 'missed') {
    drawPixelLine(context, tipX, tipY, tipX, tipY + 8);
  } else if (phase === 'casting') {
    const t = Math.min(1, elapsed / fishingCastMs);
    const x = tipX + (fishingBobber.x - tipX) * t;
    const y = tipY + (fishingBobber.y - tipY) * t - Math.sin(t * Math.PI) * 18;
    drawPixelLine(context, tipX, tipY, x, y);
    drawFishingBobber(context, Math.round(x), Math.round(y), false);
  } else if (phase === 'waiting' || phase === 'bite') {
    const biting = phase === 'bite';
    const nibbling = !biting && fishingState.nibbles.some((time) => now >= time && now < time + 220);
    const bob = biting ? 2 + Math.round(Math.abs(Math.sin(now / 70))) : nibbling ? 1 : Math.round(Math.sin(now / 500));
    drawFishingLine(context, tipX, tipY, fishingBobber.x, fishingBobber.y + bob, biting ? (tipX + fishingBobber.x) / 2 : 116, biting ? (tipY + fishingBobber.y) / 2 : 44);
    drawFishingBobber(context, fishingBobber.x, fishingBobber.y + bob, biting);
    if (biting || nibbling) drawFishingRipples(context, now, biting ? 3 : 1);
  } else if (phase === 'caught' && fishingState.caughtFish) {
    const sprite = getFishingSpriteCanvas(fishingState.caughtFish.sprite);
    const swing = Math.round(Math.sin(now / 160));
    const left = tipX - sprite.width + 2;
    const top = tipY + 5 - Math.round(sprite.height / 2) + swing;
    drawPixelLine(context, tipX, tipY, tipX, tipY + 5);
    if (fishingState.caughtFish.aura) drawFishingAura(context, fishingState.caughtFish, left, top, now);
    context.drawImage(sprite, left, top);
  }

  drawFishingAmbient(context, now, 'front');
  if (weather.rain) drawFishingRain(context, now, weather.rain);
  if (weather.snow) drawFishingSnow(context, now, weather.snow);

  if (palette.overlay) {
    context.fillStyle = palette.overlay;
    context.fillRect(0, 0, fishingWidth, fishingHeight);
  }
  if (palette.lantern) {
    // 燈籠的光
    context.fillStyle = timeOfDay === 'night' ? 'rgba(255, 210, 110, 0.16)' : 'rgba(255, 210, 110, 0.1)';
    context.fillRect(4, 33, 13, 10);
    context.fillRect(6, 31, 9, 14);
  }
  if (weather.thunder) drawFishingThunderFlash(context, now);

  // 驚嘆號與失落
  if (phase === 'bite') drawFishingExclamation(context, anglerX + 5, anglerY - 13, now - fishingState.phaseStart);
  if (phase === 'missed') drawFishingGloom(context, anglerX, anglerY, now);
}

function drawFishingBobber(context, x, y, sinking) {
  context.fillStyle = '#e23b3b';
  context.fillRect(x - 1, y - 2, 3, 2);
  if (!sinking) {
    context.fillStyle = '#ffffff';
    context.fillRect(x - 1, y, 3, 1);
  }
}

function drawFishingRipples(context, now, rings) {
  context.fillStyle = 'rgba(255, 255, 255, 0.55)';
  for (let ring = 0; ring < rings; ring += 1) {
    const radius = 3 + ((now / 90 + ring * 4) % 12);
    const y = fishingBobber.y + 1;
    context.fillRect(Math.round(fishingBobber.x - radius), y, 2, 1);
    context.fillRect(Math.round(fishingBobber.x + radius - 1), y, 2, 1);
  }
}

// ---- 月相 ----
// 依裝置日期的農曆日決定月相：初一新月、初八上弦、十五滿月、廿三下弦。
const fishingMoon = { x: 164, y: 13, radius: 6, color: '#f5e9b8' };
const fishingLunarFormatter = (() => {
  try {
    return new Intl.DateTimeFormat('en-u-ca-chinese', { day: 'numeric' });
  } catch {
    return null;
  }
})();

function getFishingLunarDay(date) {
  try {
    const day = Number(fishingLunarFormatter.formatToParts(date).find((part) => part.type === 'day').value);
    if (day >= 1 && day <= 30) return day;
  } catch {}
  // 瀏覽器不支援農曆時，用平均朔望月從已知的新月（2000-01-06）推算。
  const synodicMs = 29.530589 * 86400000;
  const age = (((date - Date.UTC(2000, 0, 6, 18, 14)) % synodicMs) + synodicMs) % synodicMs;
  return Math.floor(age / 86400000) + 1;
}

// 月齡換成 0–1 的圓周位置，cos 為 1 是新月、-1 是滿月。
function getFishingMoonCos(lunarDay) {
  return Math.cos(((lunarDay - 0.5) / 29.53) * Math.PI * 2);
}

function getFishingMoonLight(lunarDay) {
  return (1 - getFishingMoonCos(lunarDay)) / 2;
}

function drawFishingMoon(context, lunarDay) {
  const { x: centerX, y: centerY, radius, color } = fishingMoon;
  const cos = getFishingMoonCos(lunarDay);
  const waxing = lunarDay <= 15;
  // 暗面淡淡畫出輪廓，新月時也找得到月亮在哪。
  context.fillStyle = 'rgba(245, 233, 184, 0.14)';
  drawPixelDisc(context, centerX, centerY, radius);
  // 每一列的亮暗分界在 cos × 半寬；上半月亮在右邊，下半月亮在左邊。
  context.fillStyle = color;
  drawPixelDisc(context, centerX, centerY, radius, (x, y) => {
    const nx = (x - centerX) / (radius + 0.5);
    const ny = (y - centerY) / (radius + 0.5);
    const halfWidth = Math.sqrt(Math.max(0, 1 - ny * ny));
    return waxing ? nx >= cos * halfWidth : nx <= -cos * halfWidth;
  });
}

// ---- 天氣 ----
// 使用者開啟設定後，依定位向 Open-Meteo 查目前天氣（WMO 天氣代碼）；沒開、沒網路或沒權限都顯示晴天。
const fishingWeatherCacheKey = 'kana-fishing-weather-v1';
// 第一次定位後存約略座標（小數點後兩位），之後查天氣不再定位：用檔案打開網頁時瀏覽器不會記住定位授權，每次定位都會再問。
const fishingLocationKey = 'kana-fishing-location-v1';
const fishingWeatherRefreshMs = 30 * 60 * 1000;
const fishingWeatherRetryMs = 5 * 60 * 1000;
// gray：天空、山、水混入灰色的比例；hideSky：看不到日月星；rain／snow：雨滴、雪花數量。
const fishingWeatherEffects = {
  clear: { gray: 0, clouds: 2 },
  cloudy: { gray: 0.15, clouds: 4 },
  overcast: { gray: 0.5, clouds: 6, hideSky: true },
  fog: { gray: 0.4, clouds: 0, hideSky: true, fog: true },
  drizzle: { gray: 0.5, clouds: 6, hideSky: true, rain: 25 },
  rain: { gray: 0.6, clouds: 6, hideSky: true, rain: 55 },
  heavyRain: { gray: 0.7, clouds: 6, hideSky: true, rain: 95 },
  thunder: { gray: 0.75, clouds: 6, hideSky: true, rain: 80, thunder: true },
  snow: { gray: 0.45, clouds: 6, hideSky: true, snow: 45 }
};
const fishingWeatherNames = {
  clear: '晴', cloudy: '多雲', overcast: '陰', fog: '霧', drizzle: '毛毛雨',
  rain: '雨', heavyRain: '大雨', thunder: '雷雨', snow: '雪'
};
const fishingCloudTracks = [[0, 12, 0.8], [70, 22, 0.5], [130, 7, 0.6], [35, 28, 0.4], [165, 17, 0.7], [100, 3, 0.3]];
const fishingPaletteCache = new Map();
let fishingWeatherRequest = null;
// 天氣請求逾時（健檢 E-04）：網路一直沒回應時，15 秒後放棄並維持晴天；使用者按「重新定位」或剛打開開關時，
// 直接取消還在等的請求重新查詢。fishingWeatherRequestId 讓被取消的舊請求不會蓋掉新結果。
const fishingWeatherTimeoutMs = 15000;
let fishingWeatherRequestId = 0;
let fishingWeatherAbort = null;
let fishingWeatherAttemptAt = -Infinity;

function getFishingWeatherKind(code) {
  if (code <= 1) return 'clear';
  if (code === 2) return 'cloudy';
  if (code === 3) return 'overcast';
  if (code === 45 || code === 48) return 'fog';
  if (code >= 51 && code <= 57) return 'drizzle';
  if (code === 65 || code === 67 || code === 82) return 'heavyRain';
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return 'rain';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
  if (code >= 95) return 'thunder';
  return 'clear';
}

// 顏色往自己的灰階靠攏並稍微變暗。
function grayFishingColor(hex, amount, darken = 0.9) {
  const value = parseInt(hex.slice(1), 16);
  const rgb = [value >> 16, (value >> 8) & 255, value & 255];
  const gray = (rgb[0] * 0.3 + rgb[1] * 0.59 + rgb[2] * 0.11) * darken;
  return `rgb(${rgb.map((channel) => Math.round(channel + (gray - channel) * amount)).join(', ')})`;
}

function getFishingPalette(timeOfDay, weatherKind) {
  const key = `${timeOfDay}-${weatherKind}`;
  if (fishingPaletteCache.has(key)) return fishingPaletteCache.get(key);
  const base = fishingScenePalettes[timeOfDay];
  const { gray } = fishingWeatherEffects[weatherKind];
  const mix = (color) => grayFishingColor(color, gray);
  const palette = gray ? {
    ...base,
    sky: base.sky.map(mix),
    farHill: mix(base.farHill),
    hill: mix(base.hill),
    water: base.water.map(mix),
    shimmer: grayFishingColor(base.shimmer, gray, 0.75),
    cloud: grayFishingColor(base.cloud, Math.min(1, gray + 0.3), 0.8)
  } : base;
  fishingPaletteCache.set(key, palette);
  return palette;
}

// 天氣視窗顯示的日文名稱（為之後依天氣出現的魚種做準備）。
const fishingWeatherJapanese = {
  clear: { word: '晴れ', reading: 'はれ', romaji: 'hare' },
  cloudy: { word: '晴れ時々曇り', reading: 'はれときどきくもり', romaji: 'hare tokidoki kumori' },
  overcast: { word: '曇り', reading: 'くもり', romaji: 'kumori' },
  fog: { word: '霧', reading: 'きり', romaji: 'kiri' },
  drizzle: { word: '霧雨', reading: 'きりさめ', romaji: 'kirisame' },
  rain: { word: '雨', reading: 'あめ', romaji: 'ame' },
  heavyRain: { word: '大雨', reading: 'おおあめ', romaji: 'ooame' },
  thunder: { word: '雷雨', reading: 'らいう', romaji: 'raiu' },
  snow: { word: '雪', reading: 'ゆき', romaji: 'yuki' }
};

// 天氣視窗的像素圖示（16×16，同魚圖的格式）；晴、多雲在夜晚換成月亮。
const fishingWeatherIcons = {
  palette: {
    o: '#e39a2d', y: '#ffd84a', h: '#fff3b0', n: '#b8a463', m: '#f6e7a8', s: '#fff6c8',
    k: '#7d8ea3', c: '#ffffff', e: '#d9e2ec', d: '#4b5563', g: '#9aa5b4', G: '#7f8a99',
    r: '#3d8bff', b: '#ffd23f', w: '#ffffff', f: '#eef2f6'
  },
  pixels: {
    clearDay: [
      '................',
      '.......oo.......',
      '..o....oo....o..',
      '...o........o...',
      '......oooo......',
      '.....ohyyyo.....',
      '....ohyyyyyo....',
      '.oo.oyyyyyyo.oo.',
      '.oo.oyyyyyyo.oo.',
      '....oyyyyyyo....',
      '.....oyyyyo.....',
      '......oooo......',
      '...o........o...',
      '..o....oo....o..',
      '.......oo.......',
      '................'
    ],
    clearNight: [
      '................',
      '.............s..',
      '......nnnn......',
      '....nnmmn.......',
      '...nmmmn........',
      '...nmmn.....s...',
      '..nmmmn.........',
      '..nmmmn.........',
      '..nmmmn.........',
      '..nmmmmn........',
      '..nmmmmmnn......',
      '...nmmmmmmnnnn..',
      '....nnmmmmmmn...',
      '......nnnnnn....',
      '.s..............',
      '................'
    ],
    cloudyDay: [
      '................',
      '..........oooo..',
      '.........ohyyyo.',
      '.........oyyyyo.',
      '.........oyyyyo.',
      '......kkkkyyyyo.',
      '.....kcccckooo..',
      '..kkkccccccoo...',
      '.kccccccccccck..',
      'kccccccccccccck.',
      'kccccccccccccck.',
      'keeeeeeeeeeeeek.',
      '.kkkkkkkkkkkkk..',
      '................',
      '................',
      '................'
    ],
    cloudyNight: [
      '................',
      '...........nnn..',
      '.........nnmn...',
      '........nmmn....',
      '........nmmn....',
      '......kkkkmn....',
      '.....kcccck.....',
      '..kkkcccccckk...',
      '.kccccccccccck..',
      'kccccccccccccck.',
      'kccccccccccccck.',
      'keeeeeeeeeeeeek.',
      '.kkkkkkkkkkkkk..',
      '................',
      '................',
      '................'
    ],
    overcast: [
      '................',
      '.........ddd....',
      '........dGGGd...',
      '.......dGGGGGd..',
      '.......dGGGGGGd.',
      '......ddddGGGGd.',
      '.....dggggdGGGd.',
      '..dddggggggddd..',
      '.dgggggggggggd..',
      'dgggggggggggggd.',
      'dgggggggggggggd.',
      'dGGGGGGGGGGGGGd.',
      '.ddddddddddddd..',
      '................',
      '................',
      '................'
    ],
    fog: [
      '................',
      '......kkkk......',
      '.....kcccck.....',
      '..kkkcccccckk...',
      '.kccccccccccck..',
      'kccccccccccccck.',
      'kccccccccccccck.',
      'keeeeeeeeeeeeek.',
      '.kkkkkkkkkkkkk..',
      '................',
      '.ffffff..fffff..',
      '................',
      '...ffffffff.fff.',
      '................',
      '.fff..fffffffff.',
      '................'
    ],
    drizzle: [
      '................',
      '......kkkk......',
      '.....kcccck.....',
      '..kkkcccccckk...',
      '.kccccccccccck..',
      'kccccccccccccck.',
      'kccccccccccccck.',
      'keeeeeeeeeeeeek.',
      '.kkkkkkkkkkkkk..',
      '................',
      '....r.....r.....',
      '...r.....r......',
      '................',
      '.......r........',
      '......r.........',
      '................'
    ],
    rain: [
      '................',
      '......kkkk......',
      '.....kcccck.....',
      '..kkkcccccckk...',
      '.kccccccccccck..',
      'kccccccccccccck.',
      'kccccccccccccck.',
      'keeeeeeeeeeeeek.',
      '.kkkkkkkkkkkkk..',
      '................',
      '..r...r...r...r.',
      '.r...r...r...r..',
      '................',
      '....r...r...r...',
      '...r...r...r....',
      '................'
    ],
    heavyRain: [
      '......dddd......',
      '.....dggggd.....',
      '..dddggggggdd...',
      '.dgggggggggggd..',
      'dgggggggggggggd.',
      'dgggggggggggggd.',
      'dGGGGGGGGGGGGGd.',
      '.ddddddddddddd..',
      '................',
      '.r..r..r..r..r..',
      'r..r..r..r..r...',
      '..r..r..r..r..r.',
      '.r..r..r..r..r..',
      '..r..r..r..r..r.',
      'r..r..r..r..r...',
      '................'
    ],
    thunder: [
      '......dddd......',
      '.....dggggd.....',
      '..dddggggggdd...',
      '.dgggggggggggd..',
      'dgggggggggggggd.',
      'dgggggggggggggd.',
      'dGGGGGGGGGGGGGd.',
      '.ddddddddddddd..',
      '................',
      '.r.....bb....r..',
      'r.....bb....r...',
      '.....bbbb.......',
      '.......bb.......',
      '......bb........',
      '......b.........',
      '................'
    ],
    snow: [
      '................',
      '......kkkk......',
      '.....kcccck.....',
      '..kkkcccccckk...',
      '.kccccccccccck..',
      'kccccccccccccck.',
      'kccccccccccccck.',
      'keeeeeeeeeeeeek.',
      '.kkkkkkkkkkkkk..',
      '................',
      '...w.......w....',
      '..www.....www...',
      '...w...w...w....',
      '.......w........',
      '......www.......',
      '.......w........'
    ]
  }
};

// updatedAt：成功查到天氣的時間；失敗或查詢中時沒有，天氣視窗改顯示 status。
function setFishingWeather(kind, status, updatedAt = null) {
  fishingState.weather = kind;
  fishingState.weatherStatus = status;
  fishingState.weatherUpdatedAt = updatedAt;
  const statusElement = document.getElementById('settingsWeatherStatus');
  if (statusElement) statusElement.textContent = status;
  const dialog = document.getElementById('fishWeatherDialog');
  if (dialog && dialog.open) renderFishingWeatherDialog();
}

function renderFishingWeatherDialog() {
  const kind = fishingState.weather;
  const japanese = fishingWeatherJapanese[kind];
  const night = fishingState.timeOfDay === 'night';
  const iconKey = kind === 'clear' || kind === 'cloudy' ? `${kind}${night ? 'Night' : 'Day'}` : kind;
  const art = document.getElementById('fishWeatherArt');
  art.className = `fish-weather-art is-${kind}${night ? ' is-night' : ''}`;
  art.replaceChildren(createFishSpriteElement({ sprite: { pixels: fishingWeatherIcons.pixels[iconKey], palette: fishingWeatherIcons.palette } }, 6));
  document.getElementById('fishWeatherMeaning').textContent = fishingWeatherNames[kind];
  renderFurigana(document.getElementById('fishWeatherJapanese'), japanese.word, japanese.reading);
  document.getElementById('fishWeatherRomaji').textContent = japanese.romaji;
  const updatedAt = fishingState.weatherUpdatedAt;
  let status = '還沒開啟天氣功能，場景固定是晴天。可在右上角齒輪的設定裡開啟「依所在地天氣改變場景」。';
  if (siteSettings.fishingWeather && updatedAt) {
    const time = new Intl.DateTimeFormat('zh-TW', { hour: '2-digit', minute: '2-digit', hour12: false }).format(updatedAt);
    status = `依所在地天氣 · ${time} 更新`;
  } else if (siteSettings.fishingWeather) {
    status = fishingState.weatherStatus || '打開釣魚畫面時會查詢天氣。';
  }
  document.getElementById('fishWeatherStatus').textContent = status;
}

function loadFishingWeatherCache() {
  try {
    const cache = JSON.parse(localStorage.getItem(fishingWeatherCacheKey));
    return cache && Number.isFinite(cache.code) && Number.isFinite(cache.fetchedAt) ? cache : null;
  } catch {
    return null;
  }
}

function applyFishingWeatherCache(cache) {
  const kind = getFishingWeatherKind(cache.code);
  const time = new Intl.DateTimeFormat('zh-TW', { hour: '2-digit', minute: '2-digit', hour12: false }).format(cache.fetchedAt);
  setFishingWeather(kind, `目前天氣：${fishingWeatherNames[kind]}（${time} 更新）`, cache.fetchedAt);
}

function loadFishingLocation() {
  try {
    const location = JSON.parse(localStorage.getItem(fishingLocationKey));
    return location && typeof location.latitude === 'string' && typeof location.longitude === 'string' ? location : null;
  } catch {
    return null;
  }
}

function updateFishingRelocateButton() {
  const button = document.getElementById('settingsRelocate');
  if (button) button.classList.toggle('hidden', !siteSettings.fishingWeather);
}

// force：剛打開設定開關時馬上查詢；relocate：按「重新定位」時不用存的座標（會跳出定位授權）。
function refreshFishingWeather(force = false, relocate = false) {
  updateFishingRelocateButton();
  if (!siteSettings.fishingWeather) {
    try {
      localStorage.removeItem(fishingLocationKey);
    } catch {}
    setFishingWeather('clear', '');
    return;
  }
  const cache = loadFishingWeatherCache();
  if (!force && cache && Date.now() - cache.fetchedAt < fishingWeatherRefreshMs) {
    applyFishingWeatherCache(cache);
    return;
  }
  if (fishingWeatherRequest && !force) return;
  if (!force && performance.now() - fishingWeatherAttemptAt < fishingWeatherRetryMs) return;
  if (fishingWeatherRequest) fishingWeatherAbort?.abort();
  fishingWeatherAttemptAt = performance.now();
  const requestId = ++fishingWeatherRequestId;
  const abort = new AbortController();
  fishingWeatherAbort = abort;
  const isCurrent = () => requestId === fishingWeatherRequestId;
  const savedLocation = relocate ? null : loadFishingLocation();
  if (!savedLocation && !navigator.geolocation) {
    setFishingWeather('clear', '這個瀏覽器無法定位，維持晴天。');
    return;
  }
  setFishingWeather(fishingState.weather, savedLocation ? '正在更新天氣……' : '正在取得位置與天氣……');
  const locating = savedLocation
    ? Promise.resolve(savedLocation)
    : new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, { maximumAge: 60 * 60 * 1000, timeout: 15000 });
    }).then((position) => {
      // 只取到小數點後兩位（約 1 公里），存在本機供之後查天氣。
      const location = {
        latitude: position.coords.latitude.toFixed(2),
        longitude: position.coords.longitude.toFixed(2)
      };
      if (siteSettings.fishingWeather) {
        try {
          localStorage.setItem(fishingLocationKey, JSON.stringify(location));
        } catch {}
      }
      return location;
    });
  // 查天氣這段另外計時（定位有自己的 15 秒逾時；授權視窗等使用者回應的時間不算）
  const withTimeout = (promise) => new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      abort.abort();
      reject(new Error('timeout'));
    }, fishingWeatherTimeoutMs);
    abort.signal.addEventListener('abort', () => reject(new Error('aborted')), { once: true });
    promise.then(resolve, reject).finally(() => clearTimeout(timer));
  });
  fishingWeatherRequest = locating
    .then(({ latitude, longitude }) => withTimeout(fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=weather_code`, { signal: abort.signal })))
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then((data) => {
      if (!isCurrent()) return;
      const code = Number(data?.current?.weather_code);
      if (!Number.isFinite(code)) throw new Error('沒有天氣代碼');
      const newCache = { code, fetchedAt: Date.now() };
      try {
        localStorage.setItem(fishingWeatherCacheKey, JSON.stringify(newCache));
      } catch {}
      if (siteSettings.fishingWeather) applyFishingWeatherCache(newCache);
    })
    .catch((error) => {
      if (!isCurrent() || !siteSettings.fishingWeather) return;
      const denied = error && error.code === 1;
      setFishingWeather('clear', denied ? '沒有定位權限，維持晴天。可在瀏覽器網址列左側允許位置存取。' : '無法取得天氣（可能沒有網路），暫時維持晴天。');
    })
    .finally(() => {
      if (!isCurrent()) return;
      fishingWeatherRequest = null;
      fishingWeatherAbort = null;
    });
}

function updateFishingThunder(now) {
  if (!fishingWeatherEffects[fishingState.weather].thunder || now < fishingState.nextThunderAt) return;
  fishingState.thunderAt = now;
  fishingState.boltX = 60 + Math.random() * (fishingWidth - 80);
  fishingState.nextThunderAt = now + 6000 + Math.random() * 10000;
}

// 陰天：天空上緣一片起伏的雲層。
function drawFishingCloudCeiling(context, color, seconds) {
  context.fillStyle = color;
  for (let x = 0; x < fishingWidth; x += 1) {
    const height = Math.round(5 + 2 * Math.sin(x * 0.09 + seconds * 0.15) + 1.5 * Math.sin(x * 0.23 - seconds * 0.1));
    context.fillRect(x, 0, 1, height);
  }
}

function drawFishingFog(context, timeOfDay) {
  context.fillStyle = timeOfDay === 'night' ? '#8a96a8' : '#e6eaee';
  for (let y = 26; y < 80; y += 1) {
    context.globalAlpha = 0.5 * Math.max(0, 1 - Math.abs(y - fishingWaterTop) / 26);
    context.fillRect(0, y, fishingWidth, 1);
  }
  context.globalAlpha = 1;
}

// 固定種子的亂數，讓雨滴落點每格畫面不會亂跳。
function fishingHash(seed) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

function drawFishingRain(context, now, count) {
  const seconds = now / 1000;
  const span = fishingHeight + 8;
  context.fillStyle = 'rgba(214, 226, 242, 0.55)';
  for (let index = 0; index < count; index += 1) {
    const speed = 110 + (index % 5) * 14;
    const y = ((fishingHash(index) * span + seconds * speed) % span) - 4;
    const x = ((fishingHash(index + 0.5) * (fishingWidth + 30) - y * 0.3) % (fishingWidth + 30) + fishingWidth + 30) % (fishingWidth + 30) - 10;
    context.fillRect(Math.round(x), Math.round(y), 1, 2);
    context.fillRect(Math.round(x) - 1, Math.round(y) + 2, 1, 1);
  }
  // 水面上的雨點波紋
  const splashes = Math.round(count / 5);
  context.fillStyle = '#ffffff';
  for (let index = 0; index < splashes; index += 1) {
    const cycle = seconds * 2.5 + index / splashes;
    const slot = Math.floor(cycle);
    const progress = cycle - slot;
    const x = fishingHash(slot * 31 + index) * fishingWidth;
    const y = fishingWaterTop + 4 + fishingHash(slot * 17 + index + 0.3) * (fishingHeight - fishingWaterTop - 6);
    context.globalAlpha = 0.45 * (1 - progress);
    drawFishingRing(context, x, y, 1 + progress * 3);
  }
  context.globalAlpha = 1;
}

function drawFishingSnow(context, now, count) {
  const seconds = now / 1000;
  const span = fishingHeight + 4;
  context.fillStyle = '#ffffff';
  for (let index = 0; index < count; index += 1) {
    const y = ((fishingHash(index) * span + seconds * (10 + (index % 4) * 3)) % span) - 2;
    const x = fishingHash(index + 0.5) * fishingWidth + Math.sin(seconds * 1.2 + index) * 3;
    context.globalAlpha = 0.7 + (index % 3) * 0.1;
    context.fillRect(Math.round(x), Math.round(y), 1, 1);
  }
  context.globalAlpha = 1;
}

// 閃電：鋸齒狀的光從雲層打到山後，只在第一下閃光時出現。
function drawFishingLightningBolt(context, now) {
  const elapsed = now - fishingState.thunderAt;
  if (elapsed > 110) return;
  context.fillStyle = '#fffbe8';
  let x = fishingState.boltX;
  for (let y = 4; y < fishingWaterTop - 4; y += 1) {
    if (y % 4 === 0) x += fishingHash(fishingState.thunderAt + y) < 0.5 ? -1 : 1;
    context.fillRect(Math.round(x), y, 1, 1);
  }
}

function drawFishingThunderFlash(context, now) {
  const elapsed = now - fishingState.thunderAt;
  const alpha = elapsed < 90 ? 0.4 : elapsed > 170 && elapsed < 240 ? 0.25 : 0;
  if (!alpha) return;
  context.fillStyle = `rgba(255, 255, 255, ${alpha})`;
  context.fillRect(0, 0, fishingWidth, fishingHeight);
}

// ---- 水流 ----
// 湖面有固定往左的水流：漂流瓶、漂浮物、落葉、載著青蛙的荷葉都順著它漂（使用者決定）。
// 每秒漂幾格，全程約 38 秒；雨天水流比較急，漂得比較快（使用者要求）。
const fishingCurrentSpeed = 5.5;
const fishingCurrentWeatherSpeed = { drizzle: 1.3, rain: 1.7, heavyRain: 2.2, thunder: 2.2 };

function getFishingCurrentSpeed() {
  return fishingCurrentSpeed * (fishingCurrentWeatherSpeed[fishingState.weather] || 1);
}

// 依字元表畫像素圖，'.' 是透明；flip 為 true 時左右翻轉。
function drawFishingPixelRows(context, rows, colors, x, y, flip = false) {
  rows.forEach((row, rowIndex) => {
    [...row].forEach((char, column) => {
      if (char === '.') return;
      context.fillStyle = colors[char];
      context.fillRect(x + (flip ? row.length - 1 - column : column), y + rowIndex, 1, 1);
    });
  });
}

// ---- 環境小變化 ----
// 不定時出現一個，間隔 8–20 秒（使用者要求頻率不要太高）；流星只在夜晚、落葉只在傍晚。
const fishingAmbientDelayRange = [8000, 20000];
const fishingAmbientKinds = [
  { kind: 'ripple', weight: 3 },
  { kind: 'bubbles', weight: 3 },
  { kind: 'fishJump', weight: 2 },
  { kind: 'meteor', weight: 3, times: ['night'], clearSky: true },
  { kind: 'leaves', weight: 3, times: ['dusk'] },
  { kind: 'debris', weight: 3 }
];
const fishingLeafColors = ['#e0662f', '#f0a03a', '#c8432e', '#e8c04a'];
// 順著水流漂過的東西（不能點）：樹葉、荷葉、樹枝。
const fishingDebrisSprites = {
  leaf: { rows: ['..gg...', '.gGGgg.', 'kGGGGGg', '.gGGgg.'], colors: { g: '#3f8a3a', G: '#5fae4a', k: '#6b4a2a' } },
  lilyPad: { rows: ['.LLLLLLL.', 'LLLLLL.LL', 'lLLLLLLLl', '.lllllll.'], colors: { L: '#4f9a4a', l: '#3a7a38' } },
  twig: { rows: ['...k.....', 'kkkkkkk..', '.....kkkk'], colors: { k: '#7a5532' } }
};

function scheduleFishingAmbient(now) {
  const [min, max] = fishingAmbientDelayRange;
  fishingState.nextAmbientAt = now + min + Math.random() * (max - min);
}

function pickFishingAmbientKind() {
  const skyHidden = fishingWeatherEffects[fishingState.weather].hideSky;
  const choices = fishingAmbientKinds.filter((item) => (!item.times || item.times.includes(fishingState.timeOfDay)) && !(item.clearSky && skyHidden));
  let roll = Math.random() * choices.reduce((sum, item) => sum + item.weight, 0);
  return choices.find((item) => (roll -= item.weight) < 0)?.kind || choices[0].kind;
}

// 波紋和氣泡避開碼頭與浮標附近，免得和魚咬餌搞混。
function pickFishingWaterSpot() {
  for (let tries = 0; tries < 10; tries += 1) {
    const x = 60 + Math.random() * (fishingWidth - 70);
    const y = fishingWaterTop + 8 + Math.random() * (fishingHeight - fishingWaterTop - 14);
    if (Math.abs(x - fishingBobber.x) > 16 || Math.abs(y - fishingBobber.y) > 8) return { x: Math.round(x), y: Math.round(y) };
  }
  return { x: 80, y: 92 };
}

function createFishingAmbient(now, kind = pickFishingAmbientKind()) {
  const random = (min, max) => min + Math.random() * (max - min);
  if (kind === 'ripple') return { kind, start: now, duration: 1800, ...pickFishingWaterSpot() };
  if (kind === 'bubbles') {
    const count = 2 + Math.floor(Math.random() * 3);
    const bubbles = Array.from({ length: count }, (_, index) => ({
      delay: index * 450 + random(0, 200),
      dx: Math.round(random(-3, 3)),
      dy: Math.round(random(-1, 1))
    }));
    return { kind, start: now, duration: bubbles[count - 1].delay + 800, bubbles, ...pickFishingWaterSpot() };
  }
  if (kind === 'fishJump') {
    return {
      kind, start: now, duration: 1500,
      x: Math.round(random(70, fishingWidth - 20)),
      y: Math.round(fishingWaterTop + random(3, 7)),
      dir: Math.random() < 0.5 ? 1 : -1
    };
  }
  if (kind === 'meteor') {
    // 起點限制在月亮（x 164）左邊，避免劃過月亮。
    return { kind, start: now, duration: 900, x: Math.round(random(55, 140)), y: Math.round(random(2, 14)) };
  }
  if (kind === 'debris') {
    // 從右邊漂進來、順著水流漂出左邊；水道在浮標下方，免得和魚咬餌搞混。
    const types = Object.keys(fishingDebrisSprites);
    const speed = getFishingCurrentSpeed();
    return {
      kind, start: now, speed,
      duration: ((fishingWidth + 14) / speed) * 1000,
      type: types[Math.floor(Math.random() * types.length)],
      y: Math.round(random(66, 100)),
      phase: random(0, Math.PI * 2)
    };
  }
  // 落葉：從畫面上方隨風往右飄落，落到水面後順著水流往左漂一下再淡出。
  const count = 1 + Math.floor(Math.random() * 3);
  const leaves = Array.from({ length: count }, (_, index) => ({
    delay: index * random(700, 1500),
    x: random(55, fishingWidth - 30),
    landY: random(fishingWaterTop + 6, fishingHeight - 8),
    fallMs: random(3500, 4800),
    sway: random(0, Math.PI * 2),
    color: fishingLeafColors[Math.floor(Math.random() * fishingLeafColors.length)]
  }));
  const duration = Math.max(...leaves.map((leaf) => leaf.delay + leaf.fallMs)) + 2500;
  return { kind, start: now, duration, leaves };
}

function updateFishingAmbient(now) {
  fishingState.ambient = fishingState.ambient.filter((event) => now - event.start < event.duration);
  if (now >= fishingState.nextAmbientAt) {
    fishingState.ambient.push(createFishingAmbient(now));
    scheduleFishingAmbient(now);
  }
}

// 水面上的橢圓圈（俯視角的波紋）。
function drawFishingRing(context, centerX, centerY, radius) {
  const steps = Math.max(8, Math.round(radius * 5));
  for (let step = 0; step < steps; step += 1) {
    const angle = (step / steps) * Math.PI * 2;
    context.fillRect(Math.round(centerX + Math.cos(angle) * radius), Math.round(centerY + Math.sin(angle) * radius * 0.35), 1, 1);
  }
}

function drawFishingRippleEvent(context, event, elapsed) {
  const t = elapsed / event.duration;
  context.fillStyle = '#ffffff';
  [0, 4].forEach((lag) => {
    const radius = 2 + t * 11 - lag;
    if (radius < 1) return;
    context.globalAlpha = 0.55 * (1 - t);
    drawFishingRing(context, event.x, event.y, radius);
  });
}

function drawFishingBubblesEvent(context, event, elapsed) {
  context.fillStyle = '#ffffff';
  event.bubbles.forEach((bubble) => {
    const t = elapsed - bubble.delay;
    if (t < 0 || t > 800) return;
    const x = event.x + bubble.dx;
    const y = event.y + bubble.dy;
    if (t < 250) {
      context.globalAlpha = 0.7;
      context.fillRect(x, y, 1, 1);
    } else if (t < 550) {
      // 浮上來的小泡泡：中間空心的一圈
      context.globalAlpha = 0.75;
      context.fillRect(x, y - 1, 2, 1);
      context.fillRect(x - 1, y, 1, 1);
      context.fillRect(x + 2, y, 1, 1);
      context.fillRect(x, y + 1, 2, 1);
    } else {
      // 破掉：四個小點往外散開
      const spread = 2 + Math.round((t - 550) / 90);
      context.globalAlpha = 0.6 * (1 - (t - 550) / 250);
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([dx, dy]) => context.fillRect(x + dx * spread, y + Math.round(dy * spread * 0.5), 1, 1));
    }
  });
}

function drawFishingJumpEvent(context, event, elapsed, timeOfDay) {
  const airMs = 900;
  const splash = (centerX, splashElapsed) => {
    const u = splashElapsed / 450;
    if (u < 0 || u > 1) return;
    context.fillStyle = '#ffffff';
    context.globalAlpha = 0.7 * (1 - u);
    drawFishingRing(context, centerX, event.y, 1 + u * 5);
    [-1, 0, 1].forEach((side) => {
      const height = Math.sin(u * Math.PI) * (side === 0 ? 4 : 3);
      context.fillRect(Math.round(centerX + side * (1 + u * 3)), Math.round(event.y - height), 1, 1);
    });
  };
  const landX = event.x + event.dir * 14;
  splash(event.x, elapsed);
  splash(landX, elapsed - airMs);
  if (elapsed < airMs) {
    // 遠處的小魚（頭在 0、尾鰭在 -5）：跳起時頭朝上、落下時頭朝下
    const p = elapsed / airMs;
    const x = event.x + event.dir * 14 * p;
    const y = event.y - 1 - Math.sin(p * Math.PI) * 9;
    const slope = Math.cos(p * Math.PI) * 0.7;
    context.globalAlpha = 1;
    context.fillStyle = timeOfDay === 'night' ? '#8fa3b8' : '#e4edf3';
    [[0, 0], [-1, 0], [-2, 0], [-3, 0], [-1, 1], [-2, 1], [-4, 0], [-5, -1], [-5, 1]].forEach(([fx, fy]) => {
      context.fillRect(Math.round(x + event.dir * fx), Math.round(y + fy - fx * slope), 1, 1);
    });
  }
}

function drawFishingMeteorEvent(context, event, elapsed) {
  const t = elapsed / event.duration;
  const headX = event.x - t * 34;
  const headY = event.y + t * 15;
  const fade = t > 0.7 ? (1 - t) / 0.3 : 1;
  context.fillStyle = '#fffbe0';
  for (let index = 0; index < 8; index += 1) {
    context.globalAlpha = fade * (1 - index / 8);
    context.fillRect(Math.round(headX + index * 2.2), Math.round(headY - index), 1, 1);
  }
}

function drawFishingLeavesEvent(context, event, elapsed) {
  event.leaves.forEach((leaf) => {
    const t = elapsed - leaf.delay;
    if (t < 0) return;
    let x;
    let y;
    let alpha = 1;
    let flat = false;
    if (t < leaf.fallMs) {
      const p = t / leaf.fallMs;
      x = leaf.x + p * 16 + Math.sin(t / 380 + leaf.sway) * 4;
      y = -3 + (leaf.landY + 3) * p;
    } else {
      // 浮在水面：順著水流慢慢往左漂、上下輕晃，最後淡出
      const floatMs = t - leaf.fallMs;
      x = leaf.x + 16 + Math.sin(leaf.fallMs / 380 + leaf.sway) * 4 - floatMs / 600;
      y = leaf.landY + (Math.floor(floatMs / 500) % 2);
      alpha = Math.max(0, 1 - floatMs / 2500);
      flat = true;
      if (floatMs < 450) {
        context.fillStyle = '#ffffff';
        context.globalAlpha = 0.5 * (1 - floatMs / 450);
        drawFishingRing(context, x + 1, leaf.landY + 1, 2 + floatMs / 110);
      }
    }
    // 飄落時兩種角度交替，看起來在翻轉
    const flip = !flat && Math.floor(t / 260) % 2 === 1;
    const pixels = flat ? [[0, 0], [1, 0], [2, 0]] : flip ? [[0, -1], [1, 0], [2, 0]] : [[0, 0], [1, 0], [2, -1]];
    context.globalAlpha = alpha;
    context.fillStyle = leaf.color;
    pixels.forEach(([dx, dy]) => context.fillRect(Math.round(x) + dx, Math.round(y) + dy, 1, 1));
  });
}

function drawFishingDebrisEvent(context, event, elapsed, now) {
  const sprite = fishingDebrisSprites[event.type];
  const x = Math.round(fishingWidth + 2 - (event.speed * elapsed) / 1000);
  const y = event.y + Math.round(Math.sin(now / 700 + event.phase));
  context.fillStyle = 'rgba(255, 255, 255, 0.3)';
  context.fillRect(x - 1 + (Math.floor(now / 450) % 2), y + sprite.rows.length, sprite.rows[0].length + 2, 1);
  drawFishingPixelRows(context, sprite.rows, sprite.colors, x, y);
}

// layer：sky（在遠山後面）、water（水面，魚影之上、碼頭之下）、front（最前面，在色調濾鏡之下）。
function drawFishingAmbient(context, now, layer) {
  const layers = { meteor: 'sky', ripple: 'water', bubbles: 'water', fishJump: 'water', debris: 'water', leaves: 'front' };
  fishingState.ambient.forEach((event) => {
    if (layers[event.kind] !== layer) return;
    const elapsed = now - event.start;
    if (event.kind === 'ripple') drawFishingRippleEvent(context, event, elapsed);
    else if (event.kind === 'bubbles') drawFishingBubblesEvent(context, event, elapsed);
    else if (event.kind === 'fishJump') drawFishingJumpEvent(context, event, elapsed, fishingState.timeOfDay);
    else if (event.kind === 'meteor') drawFishingMeteorEvent(context, event, elapsed);
    else if (event.kind === 'debris') drawFishingDebrisEvent(context, event, elapsed, now);
    else drawFishingLeavesEvent(context, event, elapsed);
  });
  context.globalAlpha = 1;
}

// 上鉤：驚嘆號從頭上彈出來，之後左右抖動、上下跳，旁邊閃著短線。
const fishingExclamationGlyph = ['rrr', 'rrr', 'rrr', 'rrr', '.r.', '.r.', '...', 'rrr', 'rrr'];

function drawFishingExclamation(context, x, y, elapsed) {
  let offsetY;
  if (elapsed < 120) offsetY = Math.round(6 - (elapsed / 120) * 10);
  else if (elapsed < 220) offsetY = Math.round(-4 + ((elapsed - 120) / 100) * 4);
  else offsetY = -(Math.floor(elapsed / 160) % 2);
  const offsetX = elapsed >= 220 && Math.floor(elapsed / 70) % 4 === 1 ? 1 : elapsed >= 220 && Math.floor(elapsed / 70) % 4 === 3 ? -1 : 0;
  const left = x + offsetX;
  const top = y + offsetY;
  const plot = (color, dx, dy) => {
    context.fillStyle = color;
    fishingExclamationGlyph.forEach((row, rowIndex) => {
      [...row].forEach((character, column) => {
        if (character === 'r') context.fillRect(left + column + dx, top + rowIndex + dy, 1, 1);
      });
    });
  };
  [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([dx, dy]) => plot('#2b2b3a', dx, dy));
  plot('#e23b3b', 0, 0);
  context.fillStyle = '#ff9a8a';
  context.fillRect(left, top, 1, 2);

  if (elapsed >= 120 && Math.floor(elapsed / 180) % 2 === 0) {
    context.fillStyle = '#ffd34d';
    context.fillRect(left - 3, top + 1, 1, 1);
    context.fillRect(left - 4, top, 1, 1);
    context.fillRect(left + 5, top + 1, 1, 1);
    context.fillRect(left + 6, top, 1, 1);
    context.fillRect(left - 3, top + 4, 2, 1);
    context.fillRect(left + 4, top + 4, 2, 1);
  }
}

// 沒釣到：頭上冒出漫畫的陰影線，旁邊一滴汗。
function drawFishingGloom(context, anglerX, anglerY, now) {
  const drift = Math.floor(now / 250) % 2;
  context.fillStyle = 'rgba(70, 82, 150, 0.85)';
  [1, 4, 7, 10].forEach((offset, index) => {
    const top = anglerY - 9 + ((index + drift) % 2);
    context.fillRect(anglerX + offset, top, 1, 3);
    context.fillRect(anglerX + offset, top + 4, 1, 2);
  });
  context.fillStyle = '#8fd0ff';
  context.fillRect(anglerX + 11, anglerY + 3 + drift, 1, 1);
  context.fillRect(anglerX + 10, anglerY + 4 + drift, 3, 2);
}

// ---- 流程 ----

function getFishingElements() {
  return {
    panel: document.getElementById('otherFishingPanel'),
    canvas: document.getElementById('fishingCanvas'),
    status: document.getElementById('fishingStatus'),
    action: document.getElementById('fishingAction')
  };
}

function setFishingPhase(phase, now = performance.now()) {
  fishingState.phase = phase;
  fishingState.phaseStart = now;
  const { action } = getFishingElements();
  action.textContent = phase === 'idle' || phase === 'caught' || phase === 'missed' ? '拋竿' : '收竿';
  // 釣到時按鈕停用、焦點會掉到 body；記下來，圖卡跳出前把焦點放回按鈕，關掉圖卡時才回得來（健檢 A-06）。
  if (phase === 'caught') fishingState.actionHadFocus = document.activeElement === action;
  action.disabled = phase === 'caught';
}

function setFishingStatus(text) {
  getFishingElements().status.textContent = text;
}

function scheduleFishingBite(now) {
  const wait = fishingWaitRange[0] + Math.random() * (fishingWaitRange[1] - fishingWaitRange[0]);
  fishingState.biteAt = now + wait;
  // 上鉤前偶爾輕碰浮標，混淆時機。
  const nibbleCount = Math.floor(Math.random() * 3);
  fishingState.nibbles = Array.from({ length: nibbleCount }, () => now + 800 + Math.random() * Math.max(0, wait - 1800));
}

function releaseHookedShadow() {
  if (fishingState.hookedShadow) {
    fishingState.hookedShadow.fleeing = true;
    fishingState.hookedShadow.dir = fishingState.hookedShadow.x < fishingBobber.x ? -1 : 1;
  }
  fishingState.hookedShadow = null;
}

// 讀漂流瓶的信或看收藏時，釣魚的計時暫停；恢復時把所有時間點往後挪，等待與驚嘆號都接著原本的進度。
function pauseFishingPhase() {
  if (fishingState.pauseDepth === 0) fishingState.pausedAt = performance.now();
  fishingState.pauseDepth += 1;
}

function resumeFishingPhase() {
  if (fishingState.pauseDepth === 0) return;
  fishingState.pauseDepth -= 1;
  if (fishingState.pauseDepth > 0) return;
  const paused = performance.now() - fishingState.pausedAt;
  fishingState.phaseStart += paused;
  fishingState.biteAt += paused;
  fishingState.biteEnd += paused;
  fishingState.nibbles = fishingState.nibbles.map((time) => time + paused);
}

function updateFishingPhase(now) {
  const { phase } = fishingState;
  const elapsed = now - fishingState.phaseStart;
  if (phase === 'casting' && elapsed >= fishingCastMs) {
    setFishingPhase('waiting', now);
    scheduleFishingBite(now);
    setFishingStatus('等待魚上鉤……');
  } else if (phase === 'waiting') {
    if (!fishingState.hookedShadow && fishingState.biteAt - now < 2200) {
      const free = fishingState.shadows.filter((shadow) => !shadow.fleeing);
      free.sort((first, second) => Math.abs(first.x - fishingBobber.x) - Math.abs(second.x - fishingBobber.x));
      fishingState.hookedShadow = free[0] || null;
    }
    if (now >= fishingState.biteAt) {
      fishingState.biteFish = pickFishingFish();
      fishingState.biteAt = now;
      fishingState.biteEnd = now + getFishRarity(fishingState.biteFish.rarity).reactionMs;
      setFishingPhase('bite', now);
      setFishingStatus('有東西上鉤了！');
    }
  } else if (phase === 'bite' && now > fishingState.biteEnd) {
    // 驚嘆號期間沒收竿：魚溜走，釣客和太早收竿一樣露出尷尬的樣子（不算空竿）。
    releaseHookedShadow();
    fishingState.biteFish = null;
    setFishingPhase('missed', now);
    setFishingStatus('魚溜走了……');
  } else if (phase === 'caught' && fishingState.catchCard && elapsed >= fishingCatchPopupDelayMs) {
    const { fish, count, firstTime } = fishingState.catchCard;
    fishingState.catchCard = null;
    const { action } = getFishingElements();
    action.disabled = false;
    if (fishingState.actionHadFocus && document.activeElement === document.body) action.focus({ preventScroll: true });
    fishingState.actionHadFocus = false;
    openFishCard(fish, { count, firstTime });
  } else if (phase === 'missed' && elapsed >= fishingReactionMs) {
    setFishingPhase('idle', now);
  }
}

function handleFishingAction() {
  const now = performance.now();
  const { phase } = fishingState;
  if (phase === 'idle' || phase === 'caught' || phase === 'missed') {
    fishingState.caughtFish = null;
    updateFishingRecords((records) => {
      records.casts += 1;
    });
    refreshChatAvailability(); // 拋竿次數可能讓聊天角色解鎖（js/chat.js）
    setFishingPhase('casting', now);
    setFishingStatus('拋竿！');
    return;
  }

  if (phase === 'bite') {
    const fish = fishingState.biteFish;
    const reaction = now - fishingState.biteAt;
    const firstTime = !loadFishingRecords().fish[fish.id];
    const records = updateFishingRecords((saved) => {
      const today = getLocalDateKey(new Date());
      const entry = saved.fish[fish.id] || { count: 0, firstCaught: today };
      entry.count = toSafeCount(entry.count) + 1;
      entry.lastCaught = today;
      saved.fish[fish.id] = entry;
    });
    if (firstTime) {
      const unseen = loadFishingUnseen();
      unseen.add(fish.id);
      try {
        localStorage.setItem(fishingUnseenKey, JSON.stringify([...unseen]));
      } catch {}
      updateFishDexReminder();
      refreshChatAvailability(); // 釣到新魚可能讓聊天角色解鎖（js/chat.js）
    }
    fishingState.shadows = fishingState.shadows.filter((shadow) => shadow !== fishingState.hookedShadow);
    fishingState.shadows.push(createFishingShadow(true));
    fishingState.hookedShadow = null;
    fishingState.caughtFish = fish;
    setFishingPhase('caught', now);
    setFishingStatus(`釣到了${fish.name}！`);
    fishingState.catchCard = { fish, count: records.fish[fish.id].count, firstTime };
    // 大喇叭：超稀有以上插播，傳說另有特效。
    if (fish.rarity === 'legendary') broadcastAnnouncement(`🐉 傳說現身！釣到了「${fish.name}」！`, 'fish-legendary');
    else if (fish.rarity === 'superRare') broadcastAnnouncement(`🎣 釣到了超稀有的「${fish.name}」！`, 'fish-superRare');
    if (reaction <= fishingQuickReelMs && fish.rarity !== 'junk') setAchievementFlag('quickReel');
    checkAchievements();
    return;
  }

  // 拋竿中或等待中收竿：沒釣到。
  releaseHookedShadow();
  updateFishingRecords((records) => {
    records.misses += 1;
  });
  setFishingPhase('missed', now);
  setFishingStatus(fishingMissMessages[Math.floor(Math.random() * fishingMissMessages.length)]);
  checkAchievements();
}

function createFishRarityBadge(rarityId) {
  const badge = document.createElement('span');
  badge.className = `fish-rarity fish-rarity--${rarityId}`;
  badge.textContent = getFishRarity(rarityId).name;
  return badge;
}

function createFishJapaneseRow(fish) {
  const row = document.createElement('div');
  row.className = 'fish-japanese-row';
  const name = document.createElement('p');
  name.className = 'fish-japanese furigana-always';
  name.lang = 'ja';
  renderFurigana(name, fish.japanese, fish.reading);
  const play = document.createElement('button');
  play.className = 'daily-word-play';
  play.type = 'button';
  play.setAttribute('aria-label', `播放「${fish.japanese}」的發音`);
  play.title = '播放發音';
  play.innerHTML = '<svg class="speaker-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path class="speaker-body" d="M3 9v6h4l5 4V5L7 9H3Z" /><path class="speaker-wave" d="M16 9.5a4 4 0 0 1 0 5m2.5-7.5a7.5 7.5 0 0 1 0 10" /></svg>';
  play.addEventListener('click', () => playText(fish.reading));
  row.append(name, play);
  return row;
}

function isFishingVisible() {
  const { panel } = getFishingElements();
  return Boolean(panel && panel.offsetParent !== null && !document.hidden);
}

function runFishingFrame(now) {
  if (!isFishingVisible()) {
    fishingState.running = false;
    return;
  }
  window.requestAnimationFrame(runFishingFrame);
  // 像素動畫 30 fps 就夠了，省電。
  if (now - fishingState.lastFrame < 33) return;
  const seconds = Math.min(0.1, (now - fishingState.lastFrame) / 1000);
  fishingState.lastFrame = now;
  if (now - fishingState.timeCheckedAt > 60000) {
    const date = new Date();
    fishingState.timeOfDay = getFishingTimeOfDay(date.getHours());
    fishingState.lunarDay = getFishingLunarDay(date);
    fishingState.timeCheckedAt = now;
    refreshFishingWeather();
  }
  if (!fishingState.pauseDepth) {
    updateFishingPhase(now);
    updateDriftBottle(seconds);
    updatePondLife(seconds);
  }
  updateFishingShadows(now, seconds);
  updateFishingAmbient(now);
  updateFishingThunder(now);
  drawFishingScene(getFishingElements().canvas.getContext('2d'), now);
}

function startFishingScene() {
  if (fishingState.running || !isFishingVisible()) return;
  fishingState.running = true;
  fishingState.lastFrame = 0;
  fishingState.timeCheckedAt = -Infinity;
  // 暫停期間（離開小分頁）的事件不補播，回來後重新計時。
  fishingState.ambient = [];
  scheduleFishingAmbient(performance.now());
  window.requestAnimationFrame(runFishingFrame);
}

// ---- 圖鑑 ----

function updateFishDexReminder() {
  document.querySelector('#openFishDex .tab-reminder-dot')?.classList.toggle('hidden', loadFishingUnseen().size === 0);
}

function formatFishingDate(dateKey) {
  const date = new Date(`${dateKey}T00:00:00`);
  return Number.isNaN(date.getTime()) ? dateKey : new Intl.DateTimeFormat('zh-TW', { year: 'numeric', month: 'long', day: 'numeric' }).format(date);
}

// 魚的介紹視窗：圖鑑點開時顯示次數與日期；剛釣到時（catchInfo）顯示「釣到了！」，點任何地方都能關閉。
function openFishCard(fish, catchInfo) {
  const dialog = document.getElementById('fishDetailDialog');
  const record = loadFishingRecords().fish[fish.id];
  if (!record) return;
  dialog.classList.toggle('is-catch', Boolean(catchInfo));
  dialog.dataset.rarity = fish.rarity;

  const eyebrow = document.getElementById('fishDetailRarity');
  eyebrow.replaceChildren(createFishRarityBadge(fish.rarity));
  if (catchInfo) eyebrow.prepend(document.createTextNode(fish.rarity === 'junk' ? '釣到了…… ' : '釣到了！ '));
  const title = document.getElementById('fishDetailTitle');
  title.textContent = fish.name;
  if (catchInfo?.firstTime) {
    const badge = document.createElement('span');
    badge.className = 'fish-new-badge';
    badge.title = '第一次釣到，已收進圖鑑';
    badge.textContent = 'NEW';
    title.appendChild(badge);
  }

  const art = document.createElement('div');
  art.className = `fish-detail-art fish-card--${fish.rarity}`;
  art.appendChild(createFishSpriteElement(fish, 6));
  if (catchInfo?.firstTime) {
    const ribbon = document.createElement('span');
    ribbon.className = 'fish-new-ribbon';
    ribbon.textContent = 'NEW!';
    ribbon.setAttribute('aria-hidden', 'true');
    art.appendChild(ribbon);
  }
  const divider = document.createElement('hr');
  divider.className = 'fish-detail-divider';
  const description = document.createElement('p');
  description.className = 'fish-description';
  description.textContent = fish.description;
  const meta = document.createElement('p');
  meta.className = 'fish-meta';
  meta.textContent = catchInfo
    ? `第 ${catchInfo.count} 次釣到`
    : `釣到 ${record.count} 次・第一次釣到：${formatFishingDate(record.firstCaught)}`;
  const extras = [];
  const condition = getFishConditionText(fish);
  if (condition) {
    const time = document.createElement('p');
    time.className = 'fish-time';
    time.textContent = `出沒條件：${condition}`;
    extras.push(time);
  }
  document.getElementById('fishDetailBody').replaceChildren(art, divider, createFishJapaneseRow(fish), description, ...extras, meta);
  dialog.showModal();
}

function renderFishDex() {
  const container = document.getElementById('fishDexSections');
  const progress = document.getElementById('fishDexProgress');
  const { rarities, fish } = window.fishData;
  const records = loadFishingRecords();
  const unseen = loadFishingUnseen();
  container.replaceChildren();
  let caughtSpecies = 0;

  rarities.forEach((rarity) => {
    const members = fish.filter((item) => item.rarity === rarity.id);
    if (!members.length) return;
    const caughtCount = members.filter((item) => records.fish[item.id]).length;
    caughtSpecies += caughtCount;

    const section = document.createElement('section');
    section.className = 'fortune-collection-section';
    const heading = document.createElement('div');
    heading.className = 'fortune-collection-section-heading';
    const title = document.createElement('h3');
    title.appendChild(createFishRarityBadge(rarity.id));
    const count = document.createElement('span');
    count.textContent = `${caughtCount} / ${members.length}`;
    heading.append(title, count);

    const grid = document.createElement('div');
    grid.className = 'fish-dex-grid';
    members.forEach((item) => {
      const record = records.fish[item.id];
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `fish-dex-item fish-card--${item.rarity}`;
      if (!record) {
        card.classList.add('is-locked');
        card.disabled = true;
        card.setAttribute('aria-label', '尚未釣到');
        card.appendChild(createFishSpriteElement(item, 2, '#000000'));
        const name = document.createElement('span');
        name.className = 'fish-dex-name';
        name.textContent = '？？？';
        card.appendChild(name);
      } else {
        if (unseen.has(item.id)) {
          const dot = document.createElement('span');
          dot.className = 'tab-reminder-dot fortune-collection-new-dot';
          dot.setAttribute('aria-label', '新釣到');
          card.appendChild(dot);
        }
        card.appendChild(createFishSpriteElement(item, 2));
        const name = document.createElement('span');
        name.className = 'fish-dex-name';
        name.textContent = item.name;
        const times = document.createElement('span');
        times.className = 'fish-dex-count';
        times.textContent = `× ${record.count}`;
        card.append(name, times);
        card.addEventListener('click', () => openFishCard(item));
      }
      grid.appendChild(card);
    });

    section.append(heading, grid);
    container.appendChild(section);
  });

  const percent = fish.length ? Math.round((caughtSpecies / fish.length) * 100) : 0;
  const totalCaught = Object.values(records.fish).reduce((sum, record) => sum + (record.count || 0), 0);
  progress.textContent = `已收集 ${caughtSpecies} / ${fish.length} 種（${percent}%）・總共釣起 ${totalCaught} 次`;
  renderCollectionProgressBar('fishDexProgressBar', percent);
  document.getElementById('resetFishDex').disabled = totalCaught === 0 && records.casts === 0;
}

function setupFishing() {
  const { canvas, action } = getFishingElements();
  if (!canvas || !action || !window.fishData) return;
  fishingState.shadows = Array.from({ length: fishingShadowCount }, () => createFishingShadow(false));
  action.addEventListener('click', handleFishingAction);
  document.addEventListener('visibilitychange', startFishingScene);
  // 天氣只在釣魚畫面開著時查詢；載入網頁時先顯示上次的結果。
  if (siteSettings.fishingWeather) {
    const cache = loadFishingWeatherCache();
    if (cache) applyFishingWeatherCache(cache);
    else setFishingWeather('clear', '打開釣魚畫面時會查詢天氣。');
  }
  updateFishingRelocateButton();
  document.addEventListener('settingschange', (event) => {
    if (event.detail.key === 'fishingWeather') refreshFishingWeather(true);
  });
  document.getElementById('settingsRelocate').addEventListener('click', () => refreshFishingWeather(true, true));

  const weatherDialog = document.getElementById('fishWeatherDialog');
  document.getElementById('openFishWeather').addEventListener('click', () => {
    renderFishingWeatherDialog();
    weatherDialog.showModal();
    // 快取過期時順便更新，結果出來會直接更新視窗。
    refreshFishingWeather();
  });
  document.getElementById('closeFishWeather').addEventListener('click', () => weatherDialog.close());
  weatherDialog.addEventListener('click', (event) => {
    if (event.target === weatherDialog) weatherDialog.close();
  });

  const dexDialog = document.getElementById('fishDexDialog');
  const detailDialog = document.getElementById('fishDetailDialog');
  const resetDialog = document.getElementById('fishResetDialog');
  document.getElementById('openFishDex').addEventListener('click', () => {
    renderFishDex();
    dexDialog.showModal();
    document.getElementById('fishDexSections').scrollTop = 0;
  });
  document.getElementById('closeFishDex').addEventListener('click', () => dexDialog.close());
  document.getElementById('closeFishDetail').addEventListener('click', () => detailDialog.close());
  [dexDialog, detailDialog, resetDialog].forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
  });
  detailDialog.addEventListener('click', (event) => {
    if (detailDialog.classList.contains('is-catch') && !event.target.closest('.daily-word-play')) detailDialog.close();
  });
  detailDialog.addEventListener('close', () => window.speechSynthesis && window.speechSynthesis.cancel());
  dexDialog.addEventListener('close', () => {
    try {
      localStorage.removeItem(fishingUnseenKey);
    } catch {}
    updateFishDexReminder();
  });

  document.getElementById('resetFishDex').addEventListener('click', () => resetDialog.showModal());
  document.getElementById('cancelFishReset').addEventListener('click', () => resetDialog.close());
  document.getElementById('confirmFishReset').addEventListener('click', () => {
    try {
      localStorage.removeItem(fishingRecordsKey);
      localStorage.removeItem(fishingUnseenKey);
    } catch (error) {
      console.error('無法重置釣魚紀錄。', error);
    }
    resetDialog.close();
    renderFishDex();
    updateFishDexReminder();
  });
  updateFishDexReminder();
  setupDriftBottle();
  setupPondLife();
}
