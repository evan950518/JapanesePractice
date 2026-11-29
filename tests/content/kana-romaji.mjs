// 假名 → 羅馬拼音的比對工具（給 tests/content/ 的資料檢查用，不是網站程式）。
// 網站寫法（docs/features.md「各課內容」招呼語段）：修正式平文式，長音寫 ou／uu／ei（ー 重複前一個母音），
// 助詞は寫 wa、へ寫 e、を寫 o，ん後接母音或 y 時可加「'」。
// kanaToRomajiPattern(reading) 產生一個正規表達式，允許助詞兩種寫法；比對前兩邊都會去掉空白、標點與大小寫。

const base = {
  あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o',
  か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko', が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go',
  さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so', ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to', だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no',
  は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho', ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo',
  ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo', や: 'ya', ゆ: 'yu', よ: 'yo',
  ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro', わ: 'wa', を: 'o', ん: 'n', ゔ: 'vu',
  ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o', ゃ: 'ya', ゅ: 'yu', ょ: 'yo'
};
const combos = {
  きゃ: 'kya', きゅ: 'kyu', きょ: 'kyo', ぎゃ: 'gya', ぎゅ: 'gyu', ぎょ: 'gyo', しゃ: 'sha', しゅ: 'shu', しょ: 'sho', しぇ: 'she',
  じゃ: 'ja', じゅ: 'ju', じょ: 'jo', じぇ: 'je', ちゃ: 'cha', ちゅ: 'chu', ちょ: 'cho', ちぇ: 'che', ぢゃ: 'ja', ぢゅ: 'ju', ぢょ: 'jo',
  にゃ: 'nya', にゅ: 'nyu', にょ: 'nyo', ひゃ: 'hya', ひゅ: 'hyu', ひょ: 'hyo', びゃ: 'bya', びゅ: 'byu', びょ: 'byo',
  ぴゃ: 'pya', ぴゅ: 'pyu', ぴょ: 'pyo', みゃ: 'mya', みゅ: 'myu', みょ: 'myo', りゃ: 'rya', りゅ: 'ryu', りょ: 'ryo',
  ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo', てぃ: 'ti', でぃ: 'di', とぅ: 'tu', どぅ: 'du', うぃ: 'wi', うぇ: 'we', うぉ: 'wo',
  つぁ: 'tsa', つぃ: 'tsi', つぇ: 'tse', つぉ: 'tso', いぇ: 'ye', ゔぁ: 'va', ゔぃ: 'vi', ゔぇ: 've', ゔぉ: 'vo', てゅ: 'tyu', でゅ: 'dyu'
};

export function toHiragana(text) {
  return text.replace(/[ァ-ヶ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
}

// 把讀音切成「拍」並轉成羅馬拼音片段（每段是可接受寫法的陣列）。無法轉換的字元回傳 null。
export function kanaToRomajiOptions(reading) {
  const text = toHiragana(reading);
  const parts = [];
  let geminate = false;
  for (let i = 0; i < text.length; i += 1) {
    const two = text.slice(i, i + 2);
    let options;
    if (combos[two]) { options = [combos[two]]; i += 1; }
    else if (text[i] === 'っ') { geminate = true; continue; }
    else if (text[i] === 'ー') {
      const prev = parts[parts.length - 1];
      const vowel = prev ? prev[0].slice(-1) : '';
      if (!/[aiueo]/.test(vowel)) return null;
      parts.push([vowel]);
      continue;
    } else if (base[text[i]]) {
      options = [base[text[i]]];
      // 助詞：は→wa、へ→e、を→o（無法從讀音判斷是不是助詞，兩種都接受）
      if (text[i] === 'は') options = ['ha', 'wa'];
      if (text[i] === 'へ') options = ['he', 'e'];
      if (text[i] === 'を') options = ['o', 'wo'];
    } else if (/[\s、。，,.!?！？「」『』・〜~／/（）()…ー―-]/.test(text[i])) {
      continue;
    } else {
      return null;
    }
    if (geminate) {
      options = options.flatMap((o) => (o.startsWith('ch') ? ['t' + o, 'c' + o] : /^[aiueon]/.test(o) ? [o] : [o[0] + o]));
      geminate = false;
    }
    parts.push(options);
  }
  return parts;
}

export function normalizeRomaji(romaji) {
  return romaji.toLowerCase().replace(/[āīūēō]/g, (c) => ({ ā: 'aa', ī: 'ii', ū: 'uu', ē: 'ee', ō: 'ou' })[c])
    .replace(/[^a-z]/g, '');
}

// 回傳 true／false；讀音含無法轉換的字元時回傳 null（略過）。
export function romajiMatchesReading(romaji, reading) {
  const parts = kanaToRomajiOptions(reading);
  if (!parts) return null;
  const source = parts.map((options) => `(?:${options.join('|')})`).join('');
  return new RegExp(`^${source}$`).test(normalizeRomaji(romaji));
}

// 直接產生一個「建議寫法」（は→ha），用於報告。
export function kanaToRomaji(reading) {
  const parts = kanaToRomajiOptions(reading);
  return parts ? parts.map((o) => o[0]).join('') : null;
}
