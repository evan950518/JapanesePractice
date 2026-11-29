// 其他資料檔的機械性檢查：成就、魚、漂流瓶、運勢、大考、片假名特殊音、筆順、使用時間說明、大喇叭公告。
//   node tests/content/data-files.test.mjs
// 每一項都以程式實際讀取的欄位為準（js/*.js、app.js），規格見 docs/features.md 對應段落與各資料檔開頭註解。
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { loadSiteData, createReporter, ROOT } from './load-data.mjs';
import { romajiMatchesReading, kanaToRomaji } from './kana-romaji.mjs';

const report = createReporter('其他資料檔');
const data = await loadSiteData({
  sentenceSamples: 0,
  extra: () => {
    // 大考填空題：每一組替換值都實際套一次，再用網站的解析函式切出空格
    const dialogs = majorExams.flatMap((exam) => exam.dialogs.flatMap((dialog, index) => (dialog.swap && dialog.swap.length ? dialog.swap : [null]).map((swap, swapIndex) => {
      const applied = swap ? applyMajorExamSwap({ ...dialog, swap: [swap] }) : dialog;
      const lines = [parseMajorExamDialogText(applied.a), parseMajorExamDialogText(applied.b)];
      const blanks = lines.flat().filter((piece) => piece.isBlank);
      const groups = new Set();
      let usable = 0;
      blanks.forEach((piece) => { if (!piece.group) usable += 1; else if (!groups.has(piece.group)) { groups.add(piece.group); usable += 1; } });
      return { exam: exam.id, index, swapIndex, a: applied.a, b: applied.b, zh: applied.zh, wrong: applied.wrong, usable, blanks: blanks.map((piece) => ({ text: piece.text, accepted: piece.accepted })) };
    })));
    return {
      achievementValueKeys: Object.keys(computeAchievementValues()),
      achievementIconKeys: Object.keys(achievementIcons),
      dialogs,
      // 清音：baseKana 裡沒有 tag 的（濁音、拗音等都有 tag）
      seion: allKana.filter((item) => !item.tag).map((item) => item.kana)
    };
  }
});
if (data.pageErrors.length) report.fail('頁面錯誤', JSON.stringify(data.pageErrors));
const { extra } = data;
const isString = (value) => typeof value === 'string' && value.trim() !== '';
const duplicates = (list) => list.filter((value, index) => list.indexOf(value) !== index);

// ---- 成就 ----
{
  const { categories, achievements } = data.achievementData;
  const categoryIds = new Set(categories.map((category) => category.id));
  duplicates(categories.map((category) => category.id)).forEach((id) => report.fail('成就分類 id 重複', id));
  duplicates(achievements.map((item) => item.id)).forEach((id) => report.fail('成就 id 重複', id));
  duplicates(achievements.map((item) => item.name)).forEach((name) => report.warn('成就名稱重複', name));
  // flag：程式裡真的會設定的事件（setAchievementFlag('x') 或 counters.flags.x = true）
  const sources = [join(ROOT, 'app.js'), ...readdirSync(join(ROOT, 'js')).map((name) => join(ROOT, 'js', name))].map((file) => readFileSync(file, 'utf8')).join('\n');
  const flags = new Set([...sources.matchAll(/setAchievementFlag\('(\w+)'\)|flags\.(\w+)\s*=\s*true/g)].map((m) => m[1] || m[2]));
  const values = new Set(extra.achievementValueKeys);
  const icons = new Set(extra.achievementIconKeys);
  for (const category of categories) if (category.icon && !icons.has(category.icon)) report.fail('成就分類圖示不在 achievementIcons', `${category.id}: ${category.icon}`);
  for (const item of achievements) {
    const where = `${item.id}（${item.name}）`;
    for (const key of ['id', 'name', 'description', 'category']) if (!isString(item[key])) report.fail('成就欄位缺少', `${where}.${key}`);
    if (!categoryIds.has(item.category)) report.fail('成就分類不存在', `${where}: ${item.category}`);
    if (item.icon && !icons.has(item.icon)) report.fail('成就圖示不在 achievementIcons', `${where}: ${item.icon}`);
    if (item.hidden && !isString(item.hint)) report.fail('隱藏成就沒有 hint', where);
    const condition = item.condition || {};
    if (condition.value) {
      if (!values.has(condition.value)) report.fail('成就條件的 value 不是 computeAchievementValues 算得出的數值', `${where}: ${condition.value}`);
      if (!(typeof condition.target === 'number' && condition.target > 0)) report.fail('成就條件的 target 不是正數', `${where}: ${condition.target}`);
    } else if (condition.flag) {
      if (!flags.has(condition.flag)) report.fail('成就條件的 flag 程式裡沒有地方會設定', `${where}: ${condition.flag}`);
    } else report.fail('成就沒有 condition.value 或 condition.flag', where);
  }
  const conditionKeys = achievements.map((item) => JSON.stringify(item.condition));
  duplicates(conditionKeys).forEach((key) => report.warn('兩個成就條件完全相同（會同時解鎖）', `${key}：${achievements.filter((item) => JSON.stringify(item.condition) === key).map((item) => item.id).join('、')}`));
  // 檔案開頭註解列出的 value／flag 和程式對照
  const header = readFileSync(join(ROOT, 'data', 'achievements.js'), 'utf8').split('window.achievementData')[0];
  const documentedValues = [...header.split('可用的 flag')[0].matchAll(/\b([a-z][A-Za-z0-9]+)\b(?= )/g)].map((m) => m[1]).filter((name) => /[A-Z]/.test(name));
  for (const name of new Set(documentedValues)) if (!values.has(name)) report.warn('achievements.js 註解列的 value 程式算不出來', name);
  for (const name of values) if (name !== 'flags' && !header.includes(name)) report.warn('程式算得出、但 achievements.js 註解沒列的 value', name);
  for (const name of flags) if (!header.includes(name)) report.warn('程式會設定、但 achievements.js 註解沒列的 flag', name);
}

// ---- 魚 ----
const fishIds = new Set();
{
  const { rarities, fish } = data.fishData;
  const rarityIds = new Set(rarities.map((rarity) => rarity.id));
  duplicates(rarities.map((rarity) => rarity.id)).forEach((id) => report.fail('稀有度 id 重複', id));
  for (const rarity of rarities) {
    if (!(rarity.weight > 0)) report.fail('稀有度權重不是正數', rarity.id);
    if (!(rarity.reactionMs > 0)) report.fail('稀有度 reactionMs 不是正數', rarity.id);
  }
  duplicates(fish.map((item) => item.id)).forEach((id) => report.fail('魚 id 重複', id));
  duplicates(fish.map((item) => item.name)).forEach((name) => report.warn('魚的中文名稱重複', name));
  const times = new Set(['dawn', 'day', 'dusk', 'night']);
  const weathers = new Set(['clear', 'cloudy', 'overcast', 'fog', 'drizzle', 'rain', 'heavyRain', 'thunder', 'snow']);
  const sizes = new Map();
  for (const item of fish) {
    fishIds.add(item.id);
    const where = `${item.id}（${item.name}）`;
    for (const key of ['id', 'name', 'japanese', 'reading', 'rarity', 'description']) if (!isString(item[key])) report.fail('魚欄位缺少', `${where}.${key}`);
    if (!rarityIds.has(item.rarity)) report.fail('魚的稀有度不存在', `${where}: ${item.rarity}`);
    if (item.reading && !/^[ぁ-ゖァ-ヺー・\s]+$/u.test(item.reading)) report.fail('魚的 reading 不是純假名', `${where}: ${item.reading}`);
    (item.times || []).forEach((time) => { if (!times.has(time)) report.fail('魚的時段不認得', `${where}: ${time}`); });
    (item.weathers || []).forEach((weather) => { if (!weathers.has(weather)) report.fail('魚的天氣不認得', `${where}: ${weather}`); });
    if (item.lunarDays && !(item.lunarDays.length === 2 && item.lunarDays.every((day) => Number.isInteger(day) && day >= 1 && day <= 30))) report.fail('lunarDays 要是兩個 1～30 的整數', `${where}: ${JSON.stringify(item.lunarDays)}`);
    if (item.aura && !['rainbow', 'abyss'].includes(item.aura)) report.warn('aura 不是 rainbow／abyss（確認 styles.css 有 .fish-aura--名稱）', `${where}: ${item.aura}`);
    const sprite = item.sprite;
    if (!sprite || !Array.isArray(sprite.pixels) || !sprite.pixels.length) { report.fail('魚沒有像素圖', where); continue; }
    const widths = new Set(sprite.pixels.map((row) => row.length));
    if (widths.size !== 1) report.fail('像素圖每一列長度不同', `${where}：${[...widths].join('、')}`);
    const used = new Set(sprite.pixels.join('').replace(/\./g, ''));
    for (const char of used) if (!sprite.palette?.[char]) report.fail('像素圖用到 palette 沒有的字元（會畫成透明）', `${where}: ${char}`);
    for (const char of Object.keys(sprite.palette || {})) if (!used.has(char)) report.warn('palette 有沒用到的顏色', `${where}: ${char}`);
    for (const [char, color] of Object.entries(sprite.palette || {})) if (!/^#[0-9a-f]{3,8}$|^rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*(,\s*[\d.]+\s*)?\)$/i.test(color)) report.fail('palette 顏色格式不對', `${where}: ${char}=${color}`);
    const size = `${[...widths][0]}×${sprite.pixels.length}`;
    sizes.set(size, [...(sizes.get(size) || []), item.id]);
  }
  console.log(`魚 ${fish.length} 種，像素圖尺寸：${[...sizes].map(([size, ids]) => `${size}（${ids.length}）`).join('、')}`);
  for (const rarity of rarities) if (!fish.some((item) => item.rarity === rarity.id)) report.warn('稀有度沒有任何魚（不會被抽到）', rarity.id);
}

// ---- 漂流瓶 ----
{
  const { types, letters } = data.bottleLetterData;
  const typeIds = new Set(types.map((type) => type.id));
  duplicates(types.map((type) => type.id)).forEach((id) => report.fail('漂流瓶類型 id 重複', id));
  duplicates(letters.map((letter) => letter.id)).forEach((id) => report.fail('漂流瓶信件 id 重複', id));
  duplicates(letters.map((letter) => letter.title)).forEach((title) => report.warn('漂流瓶信件標題重複', title));
  duplicates(letters.map((letter) => letter.body)).forEach((body) => report.fail('漂流瓶信件內文重複', body.slice(0, 30)));
  for (const letter of letters) {
    const where = `${letter.id}（${letter.title}）`;
    for (const key of ['id', 'type', 'title', 'body']) if (!isString(letter[key])) report.fail('信件欄位缺少', `${where}.${key}`);
    if (!typeIds.has(letter.type)) report.fail('信件類型不存在', `${where}: ${letter.type}`);
    if (letter.fish && !fishIds.has(letter.fish)) report.fail('信件的 fish 引用不存在的魚', `${where}: ${letter.fish}`);
  }
  for (const type of types) if (!letters.some((letter) => letter.type === type.id)) console.log(`漂流瓶類型 ${type.id} 目前沒有信（規格：沒有信的類型不顯示）`);
}

// ---- 今日運勢 ----
{
  const fortune = data.fortuneData;
  // replace 彩蛋的 id 和它的 category.id 相同是正常的（同一個東西）
  const categoryIds = [...fortune.categories.map((category) => category.id), ...fortune.easterEggs.map((egg) => egg.id), ...fortune.easterEggs.filter((egg) => egg.category && egg.category.id !== egg.id).map((egg) => egg.category.id)];
  duplicates(fortune.easterEggs.map((egg) => egg.id)).forEach((id) => report.fail('彩蛋 id 重複', id));
  duplicates(fortune.categories.map((category) => category.id)).forEach((id) => report.fail('運勢類別 id 重複', id));
  if (fortune.categories.length < 3) report.fail('運勢類別少於 3 個（一次抽 3 個）', String(fortune.categories.length));
  const checkCategory = (category, where) => {
    for (let stars = 1; stars <= 5; stars += 1) if (!category.entries.some((entry) => entry.stars === stars)) report.fail('運勢類別缺少某個星級的詞條（抽到時會丟錯誤）', `${where} 缺 ${stars} 星`);
    category.entries.forEach((entry) => { if (!Number.isInteger(entry.stars) || entry.stars < 1 || entry.stars > 5 || !isString(entry.text)) report.fail('運勢詞條格式不對', `${where}: ${JSON.stringify(entry)}`); });
    duplicates(category.entries.map((entry) => entry.text)).forEach((text) => report.fail('同一類別的運勢詞條重複（圖鑑以文字當 key）', `${where}: ${text}`));
  };
  fortune.categories.forEach((category) => checkCategory(category, category.id));
  for (const egg of fortune.easterEggs) {
    if (!(egg.weight > 0)) report.fail('彩蛋權重不是正數', egg.id);
    if (egg.type === 'replace') { if (!egg.category) report.fail('replace 彩蛋沒有 category', egg.id); else checkCategory(egg.category, `彩蛋 ${egg.id}`); }
    else if (egg.type === 'bonus') {
      if (egg.stars !== 15) report.fail('bonus 彩蛋必須固定 15 星', egg.id);
      if (!Array.isArray(egg.entries) || !egg.entries.length) report.fail('bonus 彩蛋沒有 entries', egg.id);
      duplicates(egg.entries || []).forEach((text) => report.fail('彩蛋詞條重複', `${egg.id}: ${text}`));
    } else report.fail('彩蛋 type 不是 replace／bonus', `${egg.id}: ${egg.type}`);
  }
  duplicates(fortune.advice).forEach((text) => report.fail('今日忠告重複', text));
  if (!(fortune.easterEggChance >= 0 && fortune.easterEggChance <= 1)) report.fail('easterEggChance 不在 0～1', String(fortune.easterEggChance));
  // 三個類別各 1～5 星：總分 3～15，每一分都要有等級，而且不重疊
  for (let score = 3; score <= 15; score += 1) {
    const tiers = fortune.fortuneTiers.filter((tier) => score >= tier.min && score <= tier.max);
    if (tiers.length !== 1) report.fail('運勢等級對照沒有剛好涵蓋每個總分', `${score} 分對到 ${tiers.length} 個等級`);
  }
  if (new Set(categoryIds).size !== categoryIds.length) report.warn('運勢類別與彩蛋 id 有重複（圖鑑 key 會混在一起）', duplicates(categoryIds).join('、'));
}

// ---- 大考 ----
{
  const topicIds = data.topics.map((topic) => topic.id);
  duplicates(data.majorExams.map((exam) => exam.id)).forEach((id) => report.fail('大考 id 重複', id));
  for (const exam of data.majorExams) {
    for (const key of ['id', 'title']) if (!isString(exam[key])) report.fail('大考欄位缺少', `${exam.id}.${key}`);
    (exam.topicIds || []).forEach((id) => { if (!topicIds.includes(id)) report.fail('大考範圍引用不存在的主題', `${exam.id}: ${id}`); });
    const order = (exam.topicIds || []).map((id) => topicIds.indexOf(id));
    if (order.some((value, index) => index && value < order[index - 1])) report.warn('大考 topicIds 沒有依 topicModules 順序（註解要求依序）', `${exam.id}: ${exam.topicIds.join(', ')}`);
    if ((exam.dialogs || []).length < 4) report.fail('大考填空題庫少於 4 題（每次抽 4 題）', `${exam.id}: ${(exam.dialogs || []).length}`);
    exam.dialogs.forEach((dialog, index) => {
      const where = `${exam.id} 對話 #${index + 1}`;
      for (const key of ['a', 'b', 'zh']) if (!isString(dialog[key])) report.fail('大考對話欄位缺少', `${where}.${key}`);
      if (!Array.isArray(dialog.wrong) || dialog.wrong.length !== 3) report.fail('大考對話的 wrong 要剛好 3 個', `${where}: ${dialog.wrong?.length}`);
      const keys = new Set([dialog.a, dialog.b, dialog.zh, ...(dialog.wrong || [])].flatMap((text) => [...text.matchAll(/<(\w+)>/g)].map((m) => m[1])));
      for (const swap of dialog.swap || []) for (const key of keys) if (!(key in swap)) report.fail('替換組缺少樣板用到的 <key>', `${where}: <${key}> 不在 ${JSON.stringify(swap)}`);
      if (keys.size && !dialog.swap) report.fail('對話用到 <key> 卻沒有 swap', where);
      for (const text of [dialog.a, dialog.b]) {
        const rest = text.replace(/\[[^|\]]+\|[^\]]+\]/g, '').replace(/\{[^}]+\}/g, '').replace(/<\w+>/g, '');
        if (/[[\]{}|<>]/.test(rest)) report.fail('大考對話的括號沒有成對', `${where}: ${text}`);
      }
    });
  }
  console.log(`大考 ${data.majorExams.length} 份、填空題套用替換後共 ${extra.dialogs.length} 種；成就 ${data.achievementData.achievements.length} 個`);
  const seen = new Set();
  for (const dialog of extra.dialogs) {
    const where = `${dialog.exam} 對話 #${dialog.index + 1}${dialog.swapIndex ? `（替換組 ${dialog.swapIndex + 1}）` : ''}`;
    if (dialog.usable < 3) report.fail('可同時挖的空格少於 3 個（同標籤算 1 個）', `${where}：${dialog.usable} 個`);
    const texts = [dialog.a, dialog.b, dialog.zh, ...dialog.wrong].join(' ');
    if (/<\w+>|undefined/.test(texts)) report.fail('替換後還有沒換掉的 <key> 或 undefined', `${where}: ${texts}`);
    if (dialog.wrong.includes(dialog.zh)) report.fail('干擾選項和正確答案相同', `${where}: ${dialog.zh}`);
    duplicates(dialog.wrong).forEach((text) => report.fail('干擾選項重複', `${where}: ${text}`));
    for (const blank of dialog.blanks) if (!blank.accepted.length || blank.accepted.some((value) => !isString(value))) report.fail('空格沒有可接受的答案', `${where}: ${JSON.stringify(blank)}`);
    const key = `${dialog.exam}|${dialog.a}|${dialog.b}`;
    if (seen.has(key)) report.warn('同一份大考有內容完全相同的對話（替換後）', where);
    seen.add(key);
  }
}

// ---- 片假名特殊音 ----
{
  duplicates(data.katakanaSpecialSounds.map((sound) => sound.kana)).forEach((kana) => report.fail('特殊音重複', kana));
  const words = [];
  for (const sound of data.katakanaSpecialSounds) {
    if (romajiMatchesReading(sound.romaji, sound.kana) === false) report.fail('特殊音羅馬拼音和假名不一致', `${sound.kana}: ${sound.romaji}（${kanaToRomaji(sound.kana)}）`);
    if (!sound.words?.length) report.fail('特殊音沒有例詞', sound.kana);
    for (const word of sound.words || []) {
      words.push(word.word);
      if (!word.word.includes(sound.kana)) report.fail('例詞裡沒有這個特殊音', `${sound.kana}: ${word.word}`);
      if (!isString(word.meaning)) report.fail('例詞沒有意思', `${sound.kana}: ${word.word}`);
      const match = romajiMatchesReading(word.romaji, word.word);
      if (match === false) report.fail('例詞羅馬拼音和假名不一致', `${word.word}: ${word.romaji}（由假名轉換：${kanaToRomaji(word.word)}）`);
    }
  }
  duplicates(words).forEach((word) => report.warn('特殊音例詞重複', word));
}

// ---- 筆順 ----
{
  const strokeKeys = new Set(Object.keys(data.kanaStrokeData));
  for (const kana of extra.seion) if (!strokeKeys.has(kana)) report.fail('清音沒有筆順資料', kana);
  for (const [kana, strokes] of Object.entries(data.kanaStrokeData)) {
    if (!Array.isArray(strokes) || !strokes.length) { report.fail('筆順資料是空的', kana); continue; }
    strokes.forEach((stroke, index) => {
      if (!/^M[\d.,\s-]/.test(stroke.d || '')) report.fail('筆畫路徑格式不對', `${kana} 第 ${index + 1} 筆`);
      if (!Array.isArray(stroke.n) || stroke.n.length !== 2 || stroke.n.some((value) => typeof value !== 'number' || value < 0 || value > 109)) report.fail('筆畫編號位置不在 109×109 內', `${kana} 第 ${index + 1} 筆: ${JSON.stringify(stroke.n)}`);
    });
  }
  console.log(`清音 ${extra.seion.length} 個，筆順資料 ${strokeKeys.size} 個`);
}

// ---- 使用時間說明 ----
{
  const comments = data.usageComments;
  const thresholdKeys = ['todayMinMinutes', 'lowDailyMinutes', 'highDailyMinutes', 'idleRatio', 'favoriteTabRatio', 'lateNightRatio', 'visitStreakDays', 'minMinutesForRatio', 'absentDays', 'fireMinutes', 'nightMinutes'];
  for (const key of thresholdKeys) if (typeof comments.thresholds?.[key] !== 'number') report.fail('使用時間門檻缺少或不是數字', key);
  for (const key of Object.keys(comments.thresholds || {})) if (!thresholdKeys.includes(key)) report.warn('使用時間門檻有程式沒讀的鍵', key);
  for (const key of ['idleRatio', 'favoriteTabRatio', 'lateNightRatio']) if (!(comments.thresholds[key] > 0 && comments.thresholds[key] <= 1)) report.fail('比例門檻不在 0～1', key);
  const vars = { glitch: ['days', 'time', 'night'], fire: ['time', 'night'], night: ['time', 'night'] };
  for (const id of ['glitch', 'fire', 'night']) {
    const list = comments.events?.[id];
    if (!Array.isArray(list) || !list.length) report.fail('特殊背卡沒有句子', id);
    for (const text of list || []) for (const [, name] of text.matchAll(/\{(\w+)\}/g)) if (!vars[id].includes(name)) report.fail('特殊背卡句子用了沒有提供的變數（會原樣顯示）', `${id}: ${text}`);
    duplicates(list || []).forEach((text) => report.fail('特殊背卡句子重複', `${id}: ${text}`));
  }
  const groups = comments.groups || {};
  for (const name of ['low', 'high', 'idle', 'lateNight', 'streak', 'normal']) if (!Array.isArray(groups[name]) || !groups[name].length) report.fail('使用時間組別沒有句子', name);
  for (const tab of ['chart', 'practice', 'topics', 'stats', 'other']) if (!Array.isArray(groups.favorite?.[tab]) || !groups.favorite[tab].length) report.warn('favorite 分頁沒有句子（該分頁最常用時不會選這組）', tab);
  const all = [...Object.entries(groups).flatMap(([name, list]) => (Array.isArray(list) ? list.map((text) => [name, text]) : Object.entries(list).flatMap(([tab, texts]) => texts.map((text) => [`favorite.${tab}`, text]))))];
  for (const [name, text] of all) {
    if (!isString(text)) report.fail('使用時間句子是空的', name);
    if (/\{\w+\}/.test(text)) report.fail('一般組別的句子有 {變數}（只有特殊背卡會替換，會原樣顯示）', `${name}: ${text}`);
  }
  duplicates(all.map(([, text]) => text)).forEach((text) => report.warn('使用時間句子重複', text));
}

// ---- 大喇叭公告（使用者自己編輯，只檢查格式） ----
{
  const messages = data.announcementMessages;
  if (!Array.isArray(messages) || !messages.length) report.fail('大喇叭公告不是非空陣列', typeof messages);
  (messages || []).forEach((message, index) => { if (!isString(message)) report.fail('大喇叭公告有非字串或空字串', `#${index + 1}: ${JSON.stringify(message)}`); });
  duplicates(messages || []).forEach((message) => report.warn('大喇叭公告重複', message));
}

report.finish();
