// 聊天劇本（data/chat/*.js）的機械性檢查：圖走訪與欄位。新增劇本後跑一次：
//   node tests/content/chat.test.mjs
// 規格：docs/features.md「### 聊天」與 data/chat/sunglasses-fish.js、chat-characters.js 開頭註解。
//   - 劇本 id 唯一、characterId 存在、同角色 order 連續不重複、start 存在
//   - 節點：結尾 { end: true, ending } 不帶選項；其他節點 2～4 個選項、選項 id 不重複、next 都存在
//   - 從 start 走不到的孤立節點、走不到任何結尾的節點（死路或迴圈）
//   - ja 與 zh 的段數（\n）要一樣（不一樣時 getChatNodeLines 會把整段塞進同一個泡泡）
//   - image／cards 的 after 不超過段數、卡片 type 是 createChatCard 認得的、vote 的 choice 對得上選項
//   - 贈禮：欄位、id 唯一、分類、被哪張卡片引用；角色頭像與所有圖檔存在；解鎖條件引用的魚存在
//   - 標音 漢字[よみ]：括號格式、讀音只有假名；沒標音的漢字列為「△」
//   - 結局數和 features.md 的「30 話共 295 種結局」對照（只提示，不算失敗）
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadSiteData, createReporter, ROOT } from './load-data.mjs';

const report = createReporter('聊天劇本');
const data = await loadSiteData({ sentenceSamples: 0 });
const { characters, scripts, gifts } = data.chatData;
const fishIds = new Set(data.fishData.fish.map((fish) => fish.id));
const cardTypes = new Set(['report', 'timer', 'news', 'gift', 'wave', 'wish', 'wishFlip', 'letter', 'compare']);
const fileExists = (path) => existsSync(join(ROOT, path));
const pngSize = (path) => {
  if (!/\.png$/i.test(path) || !fileExists(path)) return null;
  const buffer = readFileSync(join(ROOT, path));
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
};
const kanjiRun = /[㐀-䶿一-鿿々〆ヶ]+/gu;
const rubyPattern = /([㐀-䶿一-鿿々〆ヶ]+)\[([^\]]+)\]/gu;

// 會用 renderChatRuby 顯示的日文欄位：檢查標音格式與漏標
const unannotated = new Map(); // 漢字 → 位置
function checkJapanese(text, where) {
  if (typeof text !== 'string') return;
  for (const match of text.matchAll(rubyPattern)) {
    if (!/^[ぁ-ゖァ-ヺー・]+$/u.test(match[2])) report.fail('標音讀音含假名以外的字元', `${where}：${match[0]}`);
  }
  const rest = text.replace(rubyPattern, '');
  if (/\[[ぁ-ゖァ-ヺー]+\]/u.test(rest)) report.fail('標音括號前面不是漢字（不會變成標音，會直接顯示括號）', `${where}：${rest.match(/.{0,4}\[[ぁ-ゖァ-ヺー]+\]/u)[0]}`);
  for (const kanji of rest.match(kanjiRun) || []) unannotated.set(kanji, [...(unannotated.get(kanji) || []), where]);
}

// ---- 角色 ----
const characterIds = new Set();
for (const character of characters) {
  if (characterIds.has(character.id)) report.fail('角色 id 重複', character.id);
  characterIds.add(character.id);
  for (const key of ['id', 'name', 'japanese', 'tagline']) if (!character[key]) report.fail('角色欄位缺少', `${character.id}.${key}`);
  if (character.avatar && !fileExists(character.avatar)) report.fail('角色頭像檔不存在', `${character.id}: ${character.avatar}`);
  if (!character.avatar && !character.avatarFish && !character.avatarEmoji) report.fail('角色沒有頭像', character.id);
  if (character.avatarFish && !fishIds.has(character.avatarFish)) report.fail('avatarFish 引用不存在的魚', `${character.id}: ${character.avatarFish}`);
  if (character.unlock) {
    const keys = Object.keys(character.unlock);
    for (const key of keys) if (!['fish', 'casts', 'bottles', 'fullMoon'].includes(key)) report.fail('不支援的解鎖條件', `${character.id}: ${key}`);
    if (keys.length > 1) report.warn('解鎖條件有多個欄位（isChatCharacterUnlocked 只看第一個符合的）', `${character.id}: ${JSON.stringify(character.unlock)}`);
    if (character.unlock.fish && !fishIds.has(character.unlock.fish)) report.fail('解鎖條件引用不存在的魚', `${character.id}: ${character.unlock.fish}`);
    if ('casts' in character.unlock && !(Number.isInteger(character.unlock.casts) && character.unlock.casts > 0)) report.fail('casts 不是正整數', character.id);
    if ('bottles' in character.unlock && !(Number.isInteger(character.unlock.bottles) && character.unlock.bottles > 0)) report.fail('bottles 不是正整數', character.id);
    if (!character.lockedHint) report.fail('有解鎖條件卻沒有 lockedHint', character.id);
  }
}

// ---- 贈禮 ----
const giftIds = new Map();
for (const gift of gifts) {
  if (giftIds.has(gift.id)) report.fail('贈禮 id 重複', gift.id);
  giftIds.set(gift.id, 0);
  for (const key of ['id', 'characterId', 'title', 'zh', 'from', 'fromZh', 'image', 'alt', 'category']) if (!gift[key]) report.fail('贈禮欄位缺少', `${gift.id}.${key}`);
  if (!characterIds.has(gift.characterId)) report.fail('贈禮的 characterId 不存在', `${gift.id}: ${gift.characterId}`);
  if (gift.category && !['bottle', 'memento', 'relic'].includes(gift.category)) report.fail('贈禮分類不在 bottle／memento／relic', `${gift.id}: ${gift.category}`);
  if (gift.image && !fileExists(gift.image)) report.fail('贈禮圖檔不存在', `${gift.id}: ${gift.image}`);
  if (!gift.letter && !gift.description) report.fail('贈禮沒有 letter 也沒有 description（收藏裡沒有內容可看）', gift.id);
  if (gift.letter && (!gift.letter.ja || !gift.letter.zh)) report.fail('贈禮 letter 缺 ja 或 zh', gift.id);
  if (gift.letter && gift.letter.ja && gift.letter.zh && gift.letter.ja.split('\n').length !== gift.letter.zh.split('\n').length) report.warn('贈禮信件 ja／zh 行數不同', `${gift.id}：${gift.letter.ja.split('\n').length} / ${gift.letter.zh.split('\n').length}`);
  if (gift.description && (!gift.description.ja || !gift.description.zh)) report.fail('贈禮 description 缺 ja 或 zh', gift.id);
  checkJapanese(gift.title, `贈禮 ${gift.id}.title`);
  checkJapanese(gift.letter?.ja, `贈禮 ${gift.id}.letter`);
  checkJapanese(gift.description?.ja, `贈禮 ${gift.id}.description`);
  checkJapanese(gift.from, `贈禮 ${gift.id}.from`);
}
const bottleNumbers = gifts.filter((gift) => gift.category === 'bottle').map((gift) => gift.number);
if (new Set(bottleNumbers).size !== bottleNumbers.length) report.fail('特殊漂流瓶編號重複', bottleNumbers.join(', '));

// ---- 劇本 ----
const scriptIds = new Set();
let totalEndings = 0;
const imagesUsed = new Set();
for (const script of scripts) {
  const where = `${script.id}（${script.title}）`;
  if (scriptIds.has(script.id)) report.fail('劇本 id 重複', script.id);
  scriptIds.add(script.id);
  for (const key of ['id', 'characterId', 'title', 'start', 'nodes']) if (!script[key]) report.fail('劇本欄位缺少', `${where}.${key}`);
  if (!characterIds.has(script.characterId)) report.fail('劇本 characterId 不存在', `${where}: ${script.characterId}`);
  if (!Number.isInteger(script.order)) report.fail('劇本 order 不是整數', where);
  const nodes = script.nodes || {};
  if (!nodes[script.start]) report.fail('start 節點不存在', `${where}: ${script.start}`);

  for (const [key, node] of Object.entries(nodes)) {
    const at = `${script.id}.${key}`;
    if (typeof node.ja !== 'string' || !node.ja.trim()) report.fail('節點沒有 ja', at);
    if (typeof node.zh !== 'string' || !node.zh.trim()) report.fail('節點沒有 zh', at);
    const lines = (node.ja || '').split('\n');
    const zhLines = (node.zh || '').split('\n');
    if (lines.length !== zhLines.length) report.fail('ja 與 zh 段數不同（整段會塞進同一個泡泡、翻譯對不上）', `${at}：ja ${lines.length} 段、zh ${zhLines.length} 段`);
    if (lines.some((line) => !line.trim())) report.fail('節點有空白的段落（會出現空泡泡）', at);
    checkJapanese(node.ja, at);
    if (node.end) {
      if (node.choices) report.fail('結尾節點不應有選項', at);
      if (!node.ending) report.warn('結尾節點沒有 ending（用節點代號當結局代號）', at);
    } else {
      const choices = node.choices || [];
      if (choices.length < 1) report.fail('非結尾節點沒有選項（死路）', at);
      else if (choices.length < 2 || choices.length > 4) report.warn('選項數不在 2～4（註解寫 2～4 個）', `${at}：${choices.length} 個`);
      const ids = new Set();
      for (const choice of choices) {
        if (!choice.id) report.fail('選項沒有 id', at);
        if (ids.has(choice.id)) report.fail('同一節點選項 id 重複', `${at}: ${choice.id}`);
        ids.add(choice.id);
        if (!choice.ja || !choice.zh) report.fail('選項缺 ja 或 zh', `${at}: ${choice.id}`);
        if (!nodes[choice.next]) report.fail('選項的 next 指向不存在的節點', `${at}: ${choice.id} → ${choice.next}`);
        checkJapanese(choice.ja, `${at} 選項 ${choice.id}`);
      }
      if (node.ending || node.endingTitle) report.warn('非結尾節點帶 ending（不會被記錄）', at);
    }
    const checkAfter = (after, what) => {
      if (after === undefined) return;
      if (!Number.isInteger(after) || after < 0 || after > lines.length) report.fail('after 超出段數（會被夾到最前或最後）', `${at} ${what} after=${after}，共 ${lines.length} 段`);
    };
    if (node.image) {
      if (!node.image.src) report.fail('image 沒有 src', at);
      else { imagesUsed.add(node.image.src); if (!fileExists(node.image.src)) report.fail('照片檔不存在', `${at}: ${node.image.src}`); }
      if (!node.image.alt) report.fail('照片沒有 alt（載入失敗時沒有替代文字）', at);
      // 縮圖預設裁成 3:2（js/chat.js createChatImageBubble），圖片本身不是 3:2 又沒寫 ratio 時會被裁掉一部分
      const size = node.image.src && pngSize(node.image.src);
      if (size && !node.image.ratio && Math.abs(size.width / size.height - 1.5) > 0.02) report.warn('照片不是 3:2 又沒寫 image.ratio（縮圖會裁切）', `${at}: ${node.image.src} ${size.width}×${size.height}`);
      checkAfter(node.image.after, 'image');
      checkJapanese(node.image.title, `${at} image.title`);
      checkJapanese(node.image.caption, `${at} image.caption`);
    }
    for (const [index, card] of (node.cards || []).entries()) {
      if (!cardTypes.has(card.type)) report.fail('卡片 type 不認得（會顯示空卡片）', `${at} cards[${index}].type=${card.type}`);
      checkAfter(card.after, `cards[${index}]`);
      if (card.type === 'gift') {
        if (!giftIds.has(card.gift)) report.fail('贈禮卡片引用不存在的贈禮', `${at}: ${card.gift}`);
        else giftIds.set(card.gift, giftIds.get(card.gift) + 1);
      }
      if (card.image) { imagesUsed.add(card.image); if (!fileExists(card.image)) report.fail('卡片圖檔不存在', `${at}: ${card.image}`); }
      checkJapanese(card.title, `${at} cards[${index}].title`);
      checkJapanese(card.ja, `${at} cards[${index}].ja`);
      checkJapanese(card.text, `${at} cards[${index}].text`);
      for (const line of card.lines || []) checkJapanese(line.ja, `${at} cards[${index}].lines`);
    }
    if (node.system) {
      if (!node.system.text) report.fail('system 沒有 text', at);
      if (node.system.tone && !['info', 'warning', 'error', 'ok'].includes(node.system.tone)) report.fail('system.tone 不在 info／warning／error／ok', `${at}: ${node.system.tone}`);
      if (node.system.position && !['before', 'after'].includes(node.system.position)) report.fail('system.position 不在 before／after', `${at}: ${node.system.position}`);
      checkJapanese(node.system.text, `${at} system`);
    }
    if (node.effect && node.effect !== 'glitch') report.fail('不認得的 effect', `${at}: ${node.effect}`);
    if (node.vote) {
      const choiceIds = new Set((node.choices || []).map((choice) => choice.id));
      const candidates = node.vote.candidates || [];
      for (const candidate of candidates) if (!choiceIds.has(candidate.choice)) report.fail('投票候選的 choice 對不到選項', `${at}: ${candidate.choice}`);
      for (const id of choiceIds) if (!candidates.some((candidate) => candidate.choice === id)) report.fail('有選項沒有對應的投票卡（投票時選不到）', `${at}: ${id}`);
    }
  }

  // 圖走訪：從 start 能到的節點；能走到結尾的節點
  const reachable = new Set();
  const stack = nodes[script.start] ? [script.start] : [];
  while (stack.length) {
    const key = stack.pop();
    if (reachable.has(key) || !nodes[key]) continue;
    reachable.add(key);
    for (const choice of nodes[key].choices || []) stack.push(choice.next);
  }
  for (const key of Object.keys(nodes)) if (!reachable.has(key)) report.fail('從 start 走不到的孤立節點', `${script.id}.${key}`);
  const canEnd = new Set(Object.keys(nodes).filter((key) => nodes[key].end));
  let changed = true;
  while (changed) {
    changed = false;
    for (const [key, node] of Object.entries(nodes)) {
      if (!canEnd.has(key) && (node.choices || []).some((choice) => canEnd.has(choice.next))) { canEnd.add(key); changed = true; }
    }
  }
  for (const key of reachable) if (!canEnd.has(key)) report.fail('走不到任何結尾的節點（死路或迴圈）', `${script.id}.${key}`);
  const cycleCheck = (key, path) => {
    if (path.includes(key)) return report.warn('劇本有迴圈（可以結束，但會重複）', `${script.id}: ${[...path, key].join(' → ')}`);
    for (const choice of nodes[key]?.choices || []) cycleCheck(choice.next, [...path, key]);
  };
  if (nodes[script.start]) cycleCheck(script.start, []);
  const endings = new Map();
  for (const [key, node] of Object.entries(nodes)) if (node.end) endings.set(node.ending || key, node.endingTitle);
  totalEndings += endings.size;
  for (const [code, title] of endings) if (!title) report.warn('結局沒有 endingTitle（角色資料頁會顯示代號）', `${script.id}: ${code}`);
}
for (const id of characterIds) {
  const orders = scripts.filter((script) => script.characterId === id).map((script) => script.order).sort((a, b) => a - b);
  if (!orders.length) report.warn('角色沒有任何劇本', id);
  if (orders.some((order, index) => order !== index + 1)) report.fail('同一角色的 order 不是從 1 連續', `${id}: ${orders.join(', ')}`);
}
for (const [id, count] of giftIds) {
  if (count === 0) report.fail('贈禮沒有任何卡片會送出（拿不到）', id);
  if (count > 1) report.warn('同一個贈禮在多張卡片送出', `${id}：${count} 處`);
}
for (const [kanji, places] of unannotated) report.warn('聊天日文有沒標音的漢字（features.md：選項的漢字都附標音）', `${kanji}：${places.slice(0, 4).join('、')}${places.length > 4 ? ` 等 ${places.length} 處` : ''}`);

console.log(`劇本 ${scripts.length} 話、結局 ${totalEndings} 種（features.md：30 話共 295 種）、贈禮 ${gifts.length} 個`);
if (scripts.length !== 30 || totalEndings !== 295) report.warn('劇本／結局數和 features.md 不同', `${scripts.length} 話、${totalEndings} 種`);
report.finish();
