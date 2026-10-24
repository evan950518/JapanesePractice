const baseKana = {
  hiragana: [
    { kana: 'あ', romaji: 'a', type: 'hiragana' },
    { kana: 'い', romaji: 'i', type: 'hiragana' },
    { kana: 'う', romaji: 'u', type: 'hiragana' },
    { kana: 'え', romaji: 'e', type: 'hiragana' },
    { kana: 'お', romaji: 'o', type: 'hiragana' },
    { kana: 'か', romaji: 'ka', type: 'hiragana' },
    { kana: 'き', romaji: 'ki', type: 'hiragana' },
    { kana: 'く', romaji: 'ku', type: 'hiragana' },
    { kana: 'け', romaji: 'ke', type: 'hiragana' },
    { kana: 'こ', romaji: 'ko', type: 'hiragana' },
    { kana: 'さ', romaji: 'sa', type: 'hiragana' },
    { kana: 'し', romaji: 'shi', type: 'hiragana' },
    { kana: 'す', romaji: 'su', type: 'hiragana' },
    { kana: 'せ', romaji: 'se', type: 'hiragana' },
    { kana: 'そ', romaji: 'so', type: 'hiragana' },
    { kana: 'た', romaji: 'ta', type: 'hiragana' },
    { kana: 'ち', romaji: 'chi', type: 'hiragana' },
    { kana: 'つ', romaji: 'tsu', type: 'hiragana' },
    { kana: 'て', romaji: 'te', type: 'hiragana' },
    { kana: 'と', romaji: 'to', type: 'hiragana' },
    { kana: 'な', romaji: 'na', type: 'hiragana' },
    { kana: 'に', romaji: 'ni', type: 'hiragana' },
    { kana: 'ぬ', romaji: 'nu', type: 'hiragana' },
    { kana: 'ね', romaji: 'ne', type: 'hiragana' },
    { kana: 'の', romaji: 'no', type: 'hiragana' },
    { kana: 'は', romaji: 'ha', type: 'hiragana' },
    { kana: 'ひ', romaji: 'hi', type: 'hiragana' },
    { kana: 'ふ', romaji: 'fu', type: 'hiragana' },
    { kana: 'へ', romaji: 'he', type: 'hiragana' },
    { kana: 'ほ', romaji: 'ho', type: 'hiragana' },
    { kana: 'ま', romaji: 'ma', type: 'hiragana' },
    { kana: 'み', romaji: 'mi', type: 'hiragana' },
    { kana: 'む', romaji: 'mu', type: 'hiragana' },
    { kana: 'め', romaji: 'me', type: 'hiragana' },
    { kana: 'も', romaji: 'mo', type: 'hiragana' },
    { kana: 'や', romaji: 'ya', type: 'hiragana' },
    { kana: 'ゆ', romaji: 'yu', type: 'hiragana' },
    { kana: 'よ', romaji: 'yo', type: 'hiragana' },
    { kana: 'ら', romaji: 'ra', type: 'hiragana' },
    { kana: 'り', romaji: 'ri', type: 'hiragana' },
    { kana: 'る', romaji: 'ru', type: 'hiragana' },
    { kana: 'れ', romaji: 're', type: 'hiragana' },
    { kana: 'ろ', romaji: 'ro', type: 'hiragana' },
    { kana: 'わ', romaji: 'wa', type: 'hiragana' },
    { kana: 'を', romaji: 'wo', type: 'hiragana' },
    { kana: 'ん', romaji: 'n', type: 'hiragana' }
  ],
  katakana: [
    { kana: 'ア', romaji: 'a', type: 'katakana' },
    { kana: 'イ', romaji: 'i', type: 'katakana' },
    { kana: 'ウ', romaji: 'u', type: 'katakana' },
    { kana: 'エ', romaji: 'e', type: 'katakana' },
    { kana: 'オ', romaji: 'o', type: 'katakana' },
    { kana: 'カ', romaji: 'ka', type: 'katakana' },
    { kana: 'キ', romaji: 'ki', type: 'katakana' },
    { kana: 'ク', romaji: 'ku', type: 'katakana' },
    { kana: 'ケ', romaji: 'ke', type: 'katakana' },
    { kana: 'コ', romaji: 'ko', type: 'katakana' },
    { kana: 'サ', romaji: 'sa', type: 'katakana' },
    { kana: 'シ', romaji: 'shi', type: 'katakana' },
    { kana: 'ス', romaji: 'su', type: 'katakana' },
    { kana: 'セ', romaji: 'se', type: 'katakana' },
    { kana: 'ソ', romaji: 'so', type: 'katakana' },
    { kana: 'タ', romaji: 'ta', type: 'katakana' },
    { kana: 'チ', romaji: 'chi', type: 'katakana' },
    { kana: 'ツ', romaji: 'tsu', type: 'katakana' },
    { kana: 'テ', romaji: 'te', type: 'katakana' },
    { kana: 'ト', romaji: 'to', type: 'katakana' },
    { kana: 'ナ', romaji: 'na', type: 'katakana' },
    { kana: 'ニ', romaji: 'ni', type: 'katakana' },
    { kana: 'ヌ', romaji: 'nu', type: 'katakana' },
    { kana: 'ネ', romaji: 'ne', type: 'katakana' },
    { kana: 'ノ', romaji: 'no', type: 'katakana' },
    { kana: 'ハ', romaji: 'ha', type: 'katakana' },
    { kana: 'ヒ', romaji: 'hi', type: 'katakana' },
    { kana: 'フ', romaji: 'fu', type: 'katakana' },
    { kana: 'ヘ', romaji: 'he', type: 'katakana' },
    { kana: 'ホ', romaji: 'ho', type: 'katakana' },
    { kana: 'マ', romaji: 'ma', type: 'katakana' },
    { kana: 'ミ', romaji: 'mi', type: 'katakana' },
    { kana: 'ム', romaji: 'mu', type: 'katakana' },
    { kana: 'メ', romaji: 'me', type: 'katakana' },
    { kana: 'モ', romaji: 'mo', type: 'katakana' },
    { kana: 'ヤ', romaji: 'ya', type: 'katakana' },
    { kana: 'ユ', romaji: 'yu', type: 'katakana' },
    { kana: 'ヨ', romaji: 'yo', type: 'katakana' },
    { kana: 'ラ', romaji: 'ra', type: 'katakana' },
    { kana: 'リ', romaji: 'ri', type: 'katakana' },
    { kana: 'ル', romaji: 'ru', type: 'katakana' },
    { kana: 'レ', romaji: 're', type: 'katakana' },
    { kana: 'ロ', romaji: 'ro', type: 'katakana' },
    { kana: 'ワ', romaji: 'wa', type: 'katakana' },
    { kana: 'ヲ', romaji: 'wo', type: 'katakana' },
    { kana: 'ン', romaji: 'n', type: 'katakana' }
  ]
};

const specialKana = [
  { kana: 'が', romaji: 'ga', type: 'hiragana', tag: 'voiced' },
  { kana: 'ぎ', romaji: 'gi', type: 'hiragana', tag: 'voiced' },
  { kana: 'ぐ', romaji: 'gu', type: 'hiragana', tag: 'voiced' },
  { kana: 'げ', romaji: 'ge', type: 'hiragana', tag: 'voiced' },
  { kana: 'ご', romaji: 'go', type: 'hiragana', tag: 'voiced' },
  { kana: 'ざ', romaji: 'za', type: 'hiragana', tag: 'voiced' },
  { kana: 'じ', romaji: 'ji', type: 'hiragana', tag: 'voiced' },
  { kana: 'ず', romaji: 'zu', type: 'hiragana', tag: 'voiced' },
  { kana: 'ぜ', romaji: 'ze', type: 'hiragana', tag: 'voiced' },
  { kana: 'ぞ', romaji: 'zo', type: 'hiragana', tag: 'voiced' },
  { kana: 'だ', romaji: 'da', type: 'hiragana', tag: 'voiced' },
  { kana: 'ぢ', romaji: 'ji', type: 'hiragana', tag: 'voiced' },
  { kana: 'づ', romaji: 'zu', type: 'hiragana', tag: 'voiced' },
  { kana: 'で', romaji: 'de', type: 'hiragana', tag: 'voiced' },
  { kana: 'ど', romaji: 'do', type: 'hiragana', tag: 'voiced' },
  { kana: 'ば', romaji: 'ba', type: 'hiragana', tag: 'voiced' },
  { kana: 'び', romaji: 'bi', type: 'hiragana', tag: 'voiced' },
  { kana: 'ぶ', romaji: 'bu', type: 'hiragana', tag: 'voiced' },
  { kana: 'べ', romaji: 'be', type: 'hiragana', tag: 'voiced' },
  { kana: 'ぼ', romaji: 'bo', type: 'hiragana', tag: 'voiced' },
  { kana: 'ぱ', romaji: 'pa', type: 'hiragana', tag: 'halfVoiced' },
  { kana: 'ぴ', romaji: 'pi', type: 'hiragana', tag: 'halfVoiced' },
  { kana: 'ぷ', romaji: 'pu', type: 'hiragana', tag: 'halfVoiced' },
  { kana: 'ぺ', romaji: 'pe', type: 'hiragana', tag: 'halfVoiced' },
  { kana: 'ぽ', romaji: 'po', type: 'hiragana', tag: 'halfVoiced' },
  { kana: 'きゃ', romaji: 'kya', type: 'hiragana', tag: 'yoon' },
  { kana: 'きゅ', romaji: 'kyu', type: 'hiragana', tag: 'yoon' },
  { kana: 'きょ', romaji: 'kyo', type: 'hiragana', tag: 'yoon' },
  { kana: 'しゃ', romaji: 'sha', type: 'hiragana', tag: 'yoon' },
  { kana: 'しゅ', romaji: 'shu', type: 'hiragana', tag: 'yoon' },
  { kana: 'しょ', romaji: 'sho', type: 'hiragana', tag: 'yoon' },
  { kana: 'ちゃ', romaji: 'cha', type: 'hiragana', tag: 'yoon' },
  { kana: 'ちゅ', romaji: 'chu', type: 'hiragana', tag: 'yoon' },
  { kana: 'ちょ', romaji: 'cho', type: 'hiragana', tag: 'yoon' },
  { kana: 'にゃ', romaji: 'nya', type: 'hiragana', tag: 'yoon' },
  { kana: 'にゅ', romaji: 'nyu', type: 'hiragana', tag: 'yoon' },
  { kana: 'にょ', romaji: 'nyo', type: 'hiragana', tag: 'yoon' },
  { kana: 'ひゃ', romaji: 'hya', type: 'hiragana', tag: 'yoon' },
  { kana: 'ひゅ', romaji: 'hyu', type: 'hiragana', tag: 'yoon' },
  { kana: 'ひょ', romaji: 'hyo', type: 'hiragana', tag: 'yoon' },
  { kana: 'みゃ', romaji: 'mya', type: 'hiragana', tag: 'yoon' },
  { kana: 'みゅ', romaji: 'myu', type: 'hiragana', tag: 'yoon' },
  { kana: 'みょ', romaji: 'myo', type: 'hiragana', tag: 'yoon' },
  { kana: 'りゃ', romaji: 'rya', type: 'hiragana', tag: 'yoon' },
  { kana: 'りゅ', romaji: 'ryu', type: 'hiragana', tag: 'yoon' },
  { kana: 'りょ', romaji: 'ryo', type: 'hiragana', tag: 'yoon' },
  { kana: 'ぎゃ', romaji: 'gya', type: 'hiragana', tag: 'yoon', voicing: 'voiced' },
  { kana: 'ぎゅ', romaji: 'gyu', type: 'hiragana', tag: 'yoon', voicing: 'voiced' },
  { kana: 'ぎょ', romaji: 'gyo', type: 'hiragana', tag: 'yoon', voicing: 'voiced' },
  { kana: 'じゃ', romaji: 'ja', type: 'hiragana', tag: 'yoon', voicing: 'voiced' },
  { kana: 'じゅ', romaji: 'ju', type: 'hiragana', tag: 'yoon', voicing: 'voiced' },
  { kana: 'じょ', romaji: 'jo', type: 'hiragana', tag: 'yoon', voicing: 'voiced' },
  { kana: 'びゃ', romaji: 'bya', type: 'hiragana', tag: 'yoon', voicing: 'voiced' },
  { kana: 'びゅ', romaji: 'byu', type: 'hiragana', tag: 'yoon', voicing: 'voiced' },
  { kana: 'びょ', romaji: 'byo', type: 'hiragana', tag: 'yoon', voicing: 'voiced' },
  { kana: 'ぴゃ', romaji: 'pya', type: 'hiragana', tag: 'yoon', voicing: 'halfVoiced' },
  { kana: 'ぴゅ', romaji: 'pyu', type: 'hiragana', tag: 'yoon', voicing: 'halfVoiced' },
  { kana: 'ぴょ', romaji: 'pyo', type: 'hiragana', tag: 'yoon', voicing: 'halfVoiced' },
  { kana: 'ー', romaji: 'long vowel', type: 'hiragana', tag: 'longVowel' },
  { kana: 'っ', romaji: 'small tsu', type: 'hiragana', tag: 'sokuon' },
  { kana: 'ガ', romaji: 'ga', type: 'katakana', tag: 'voiced' },
  { kana: 'ギ', romaji: 'gi', type: 'katakana', tag: 'voiced' },
  { kana: 'グ', romaji: 'gu', type: 'katakana', tag: 'voiced' },
  { kana: 'ゲ', romaji: 'ge', type: 'katakana', tag: 'voiced' },
  { kana: 'ゴ', romaji: 'go', type: 'katakana', tag: 'voiced' },
  { kana: 'ザ', romaji: 'za', type: 'katakana', tag: 'voiced' },
  { kana: 'ジ', romaji: 'ji', type: 'katakana', tag: 'voiced' },
  { kana: 'ズ', romaji: 'zu', type: 'katakana', tag: 'voiced' },
  { kana: 'ゼ', romaji: 'ze', type: 'katakana', tag: 'voiced' },
  { kana: 'ゾ', romaji: 'zo', type: 'katakana', tag: 'voiced' },
  { kana: 'ダ', romaji: 'da', type: 'katakana', tag: 'voiced' },
  { kana: 'ヂ', romaji: 'ji', type: 'katakana', tag: 'voiced' },
  { kana: 'ヅ', romaji: 'zu', type: 'katakana', tag: 'voiced' },
  { kana: 'デ', romaji: 'de', type: 'katakana', tag: 'voiced' },
  { kana: 'ド', romaji: 'do', type: 'katakana', tag: 'voiced' },
  { kana: 'バ', romaji: 'ba', type: 'katakana', tag: 'voiced' },
  { kana: 'ビ', romaji: 'bi', type: 'katakana', tag: 'voiced' },
  { kana: 'ブ', romaji: 'bu', type: 'katakana', tag: 'voiced' },
  { kana: 'ベ', romaji: 'be', type: 'katakana', tag: 'voiced' },
  { kana: 'ボ', romaji: 'bo', type: 'katakana', tag: 'voiced' },
  { kana: 'パ', romaji: 'pa', type: 'katakana', tag: 'halfVoiced' },
  { kana: 'ピ', romaji: 'pi', type: 'katakana', tag: 'halfVoiced' },
  { kana: 'プ', romaji: 'pu', type: 'katakana', tag: 'halfVoiced' },
  { kana: 'ペ', romaji: 'pe', type: 'katakana', tag: 'halfVoiced' },
  { kana: 'ポ', romaji: 'po', type: 'katakana', tag: 'halfVoiced' },
  { kana: 'キャ', romaji: 'kya', type: 'katakana', tag: 'yoon' },
  { kana: 'キュ', romaji: 'kyu', type: 'katakana', tag: 'yoon' },
  { kana: 'キョ', romaji: 'kyo', type: 'katakana', tag: 'yoon' },
  { kana: 'シャ', romaji: 'sha', type: 'katakana', tag: 'yoon' },
  { kana: 'シュ', romaji: 'shu', type: 'katakana', tag: 'yoon' },
  { kana: 'ショ', romaji: 'sho', type: 'katakana', tag: 'yoon' },
  { kana: 'チャ', romaji: 'cha', type: 'katakana', tag: 'yoon' },
  { kana: 'チュ', romaji: 'chu', type: 'katakana', tag: 'yoon' },
  { kana: 'チョ', romaji: 'cho', type: 'katakana', tag: 'yoon' },
  { kana: 'ニャ', romaji: 'nya', type: 'katakana', tag: 'yoon' },
  { kana: 'ニュ', romaji: 'nyu', type: 'katakana', tag: 'yoon' },
  { kana: 'ニョ', romaji: 'nyo', type: 'katakana', tag: 'yoon' },
  { kana: 'ヒャ', romaji: 'hya', type: 'katakana', tag: 'yoon' },
  { kana: 'ヒュ', romaji: 'hyu', type: 'katakana', tag: 'yoon' },
  { kana: 'ヒョ', romaji: 'hyo', type: 'katakana', tag: 'yoon' },
  { kana: 'ミャ', romaji: 'mya', type: 'katakana', tag: 'yoon' },
  { kana: 'ミュ', romaji: 'myu', type: 'katakana', tag: 'yoon' },
  { kana: 'ミョ', romaji: 'myo', type: 'katakana', tag: 'yoon' },
  { kana: 'リャ', romaji: 'rya', type: 'katakana', tag: 'yoon' },
  { kana: 'リュ', romaji: 'ryu', type: 'katakana', tag: 'yoon' },
  { kana: 'リョ', romaji: 'ryo', type: 'katakana', tag: 'yoon' },
  { kana: 'ギャ', romaji: 'gya', type: 'katakana', tag: 'yoon', voicing: 'voiced' },
  { kana: 'ギュ', romaji: 'gyu', type: 'katakana', tag: 'yoon', voicing: 'voiced' },
  { kana: 'ギョ', romaji: 'gyo', type: 'katakana', tag: 'yoon', voicing: 'voiced' },
  { kana: 'ジャ', romaji: 'ja', type: 'katakana', tag: 'yoon', voicing: 'voiced' },
  { kana: 'ジュ', romaji: 'ju', type: 'katakana', tag: 'yoon', voicing: 'voiced' },
  { kana: 'ジョ', romaji: 'jo', type: 'katakana', tag: 'yoon', voicing: 'voiced' },
  { kana: 'ビャ', romaji: 'bya', type: 'katakana', tag: 'yoon', voicing: 'voiced' },
  { kana: 'ビュ', romaji: 'byu', type: 'katakana', tag: 'yoon', voicing: 'voiced' },
  { kana: 'ビョ', romaji: 'byo', type: 'katakana', tag: 'yoon', voicing: 'voiced' },
  { kana: 'ピャ', romaji: 'pya', type: 'katakana', tag: 'yoon', voicing: 'halfVoiced' },
  { kana: 'ピュ', romaji: 'pyu', type: 'katakana', tag: 'yoon', voicing: 'halfVoiced' },
  { kana: 'ピョ', romaji: 'pyo', type: 'katakana', tag: 'yoon', voicing: 'halfVoiced' },
  { kana: 'ー', romaji: 'long vowel', type: 'katakana', tag: 'longVowel' },
  { kana: 'ッ', romaji: 'small tsu', type: 'katakana', tag: 'sokuon' }
];

const allKana = [...baseKana.hiragana, ...baseKana.katakana, ...specialKana];
const sampleWords = [
  { answer: 'あさ', romaji: 'asa', meaning: '早晨' },
  { answer: 'いえ', romaji: 'ie', meaning: '家' },
  { answer: 'えき', romaji: 'eki', meaning: '車站' },
  { answer: 'おはよう', romaji: 'ohayou', meaning: '早安' },
  { answer: 'がっこう', romaji: 'gakkou', meaning: '學校' },
  { answer: 'すし', romaji: 'sushi', meaning: '壽司' },
  { answer: 'たべる', romaji: 'taberu', meaning: '吃' },
  { answer: 'みず', romaji: 'mizu', meaning: '水' },
  { answer: 'ちょうしょく', romaji: 'choushoku', meaning: '早餐' },
  { answer: 'ほん', romaji: 'hon', meaning: '書' },
  { answer: 'きゃく', romaji: 'kyaku', meaning: '客人' },
  { answer: 'きっぷ', romaji: 'kippu', meaning: '車票' },
  { answer: 'ぱん', romaji: 'pan', meaning: '麵包' },
  { answer: 'ねこ', romaji: 'neko', meaning: '貓' },
  { answer: 'いぬ', romaji: 'inu', meaning: '狗' },
  { answer: 'こうえん', romaji: 'kouen', meaning: '公園' },
  { answer: 'はたらく', romaji: 'hataraku', meaning: '工作' },
  { answer: 'てんき', romaji: 'tenki', meaning: '天氣' },
  { answer: 'かばん', romaji: 'kaban', meaning: '包' },
  { answer: 'えいが', romaji: 'eiga', meaning: '電影' },
  { answer: 'じてんしゃ', romaji: 'jitensha', meaning: '自行車' },
  { answer: 'しんかんせん', romaji: 'shinkansen', meaning: '新幹線' },
  { answer: 'がくせい', romaji: 'gakusei', meaning: '學生' },
  { answer: 'せんせい', romaji: 'sensei', meaning: '老師' },
  { answer: 'しゅくだい', romaji: 'shukudai', meaning: '作業' },
  { answer: 'しょくどう', romaji: 'shokudou', meaning: '食堂' },
  { answer: 'びょういん', romaji: 'byouin', meaning: '醫院' },
  { answer: 'きょうしつ', romaji: 'kyoushitsu', meaning: '教室' },
  { answer: 'いちにち', romaji: 'ichinichi', meaning: '一天' },
  { answer: 'つくえ', romaji: 'tsukue', meaning: '桌子' },
  { answer: 'まど', romaji: 'mado', meaning: '窗戶' },
  { answer: 'みち', romaji: 'michi', meaning: '道路' },
  { answer: 'めがね', romaji: 'megane', meaning: '眼鏡' },
  { answer: 'かさ', romaji: 'kasa', meaning: '傘' },
  { answer: 'おかし', romaji: 'okashi', meaning: '點心' },
  { answer: 'ぎんこう', romaji: 'ginkou', meaning: '銀行' },
  { answer: 'でんしゃ', romaji: 'densha', meaning: '電車' },
  { answer: 'えきまえ', romaji: 'ekimae', meaning: '車站前' },
  { answer: 'ちけっと', katakana: 'チケット', romaji: 'chiketto', meaning: '票券' },
  { answer: 'ふくろう', romaji: 'fukurou', meaning: '貓頭鷹' },
  { answer: 'あめ', romaji: 'ame', meaning: '雨' },
  { answer: 'いちばん', romaji: 'ichiban', meaning: '第一、最' },
  { answer: 'よてい', romaji: 'yotei', meaning: '預定' },
  { answer: 'はじめる', romaji: 'hajimeru', meaning: '開始' },
  { answer: 'おわる', romaji: 'owaru', meaning: '結束' },
  { answer: 'きれい', romaji: 'kirei', meaning: '漂亮' },
  { answer: 'しずか', romaji: 'shizuka', meaning: '安靜' },
  { answer: 'あたらしい', romaji: 'atarashii', meaning: '新的' },
  { answer: 'むずかしい', romaji: 'muzukashii', meaning: '難的' },
  { answer: 'やさしい', romaji: 'yasashii', meaning: '簡單' },
  { answer: 'かんたん', romaji: 'kantan', meaning: '簡單' },
  { answer: 'てがみ', romaji: 'tegami', meaning: '信' },
  { answer: 'かいしゃ', romaji: 'kaisha', meaning: '公司' },
  { answer: 'しごと', romaji: 'shigoto', meaning: '工作' },
  { answer: 'あした', romaji: 'ashita', meaning: '明天' },
  { answer: 'きょう', romaji: 'kyou', meaning: '今天' },
  { answer: 'こんばん', romaji: 'konban', meaning: '今晚' },
  { answer: 'しゅうまつ', romaji: 'shuumatsu', meaning: '週末' },
  { answer: 'はたらきます', romaji: 'hatarakimasu', meaning: '工作' },
  { answer: 'べんきょう', romaji: 'benkyou', meaning: '學習' },
  { answer: 'がくしゅう', romaji: 'gakushuu', meaning: '學習' },
  { answer: 'かぞく', romaji: 'kazoku', meaning: '家人' },
  { answer: 'ははおや', romaji: 'hahaoya', meaning: '母親' },
  { answer: 'ちちおや', romaji: 'chichioya', meaning: '父親' },
  { answer: 'おとうさん', romaji: 'otousan', meaning: '爸爸' },
  { answer: 'おかあさん', romaji: 'okaasan', meaning: '媽媽' },
  { answer: 'あに', romaji: 'ani', meaning: '哥哥' },
  { answer: 'あね', romaji: 'ane', meaning: '姐姐' },
  { answer: 'かれ', romaji: 'kare', meaning: '他／男朋友' },
  { answer: 'かのじょ', romaji: 'kanojo', meaning: '她／女朋友' },
  { answer: 'せいかつ', romaji: 'seikatsu', meaning: '生活' },
  { answer: 'しぜん', romaji: 'shizen', meaning: '自然' },
  { answer: 'うんてん', romaji: 'unten', meaning: '開車' },
  { answer: 'うち', romaji: 'uchi', meaning: '家裡' },
  { answer: 'そと', romaji: 'soto', meaning: '外面' },
  { answer: 'きょうかしょ', romaji: 'kyoukasho', meaning: '教科書' },
  { answer: 'じしょ', romaji: 'jisho', meaning: '字典' },
  { answer: 'てんきよほう', romaji: 'tenkiyohou', meaning: '天氣預報' },
  { answer: 'たんじょうび', romaji: 'tanjoubi', meaning: '生日' },
  { answer: 'すき', romaji: 'suki', meaning: '喜歡' },
  { answer: 'きらい', romaji: 'kirai', meaning: '討厭' },
  { answer: 'しっています', romaji: 'shitteimasu', meaning: '知道' },
  { answer: 'わかります', romaji: 'wakarimasu', meaning: '理解' },
  { answer: 'おやすみ', romaji: 'oyasumi', meaning: '晚安' },
  { answer: 'はじめまして', romaji: 'hajimemashite', meaning: '初次見面' },
  { answer: 'よろしく', romaji: 'yoroshiku', meaning: '請多指教' },
  { answer: 'こんばんは', romaji: 'konbanwa', meaning: '晚上好' },
  { answer: 'くもり', romaji: 'kumori', meaning: '陰天' },
  { answer: 'はれ', romaji: 'hare', meaning: '晴天' },
  { answer: 'はやい', romaji: 'hayai', meaning: '快' },
  { answer: 'おそい', romaji: 'osoi', meaning: '慢' },
  { answer: 'おかね', romaji: 'okane', meaning: '錢' },
  { answer: 'かね', romaji: 'kane', meaning: '金屬' },
  { answer: 'あお', romaji: 'ao', meaning: '藍色' },
  { answer: 'あか', romaji: 'aka', meaning: '紅色' },
  { answer: 'しろ', romaji: 'shiro', meaning: '白色' },
  { answer: 'くろ', romaji: 'kuro', meaning: '黑色' },
  { answer: 'むぎ', romaji: 'mugi', meaning: '小麥' },
  { answer: 'こめ', romaji: 'kome', meaning: '米' },
  { answer: 'だれ', romaji: 'dare', meaning: '誰' },
  { answer: 'なに', romaji: 'nani', meaning: '什麼' },
  { answer: 'いつ', romaji: 'itsu', meaning: '何時' },
  { answer: 'どこ', romaji: 'doko', meaning: '哪裡' },
  { answer: 'どうして', romaji: 'doushite', meaning: '為什麼' },
  { answer: 'なぜ', romaji: 'naze', meaning: '為何' },
  { answer: 'きもち', romaji: 'kimochi', meaning: '心情' },
  { answer: 'しんぱい', romaji: 'shinpai', meaning: '擔心' },
  { answer: 'かんしゃ', romaji: 'kansha', meaning: '感謝' },
  { answer: 'うれしい', romaji: 'ureshii', meaning: '開心' },
  { answer: 'たのしい', romaji: 'tanoshii', meaning: '快樂' }
];

const practiceHistoryKey = 'kana-practice-attempts-v1';
const dailyWordDismissedDateKey = 'kana-daily-word-dismissed-date-v1';
const otherTabVisitedDateKey = 'kana-other-tab-visited-date-v1';
const savedAnnouncementMessagesKey = 'kana-announcement-messages-v1';
const topicExamplesVisibleKey = 'kana-topic-examples-visible-v1';
const furiganaVisibleKey = 'kana-furigana-visible-v1';
const newTopicStatsKey = 'kana-topic-stats-new-v1';
const fortuneCollectionKey = 'kana-fortune-collection-v1';
const fortuneCollectionStartedKey = 'kana-fortune-collection-started-v1';
const fortuneCollectionUnseenKey = 'kana-fortune-collection-unseen-v1';
const announcementMessages = Array.isArray(window.announcementMessages) && window.announcementMessages.length
  ? window.announcementMessages
  : [
      '今天也要學一點日文！',
      '待辦：複習五十音，至少 10 題。',
      '垃圾話：先做事，後面再感傷。',
      '小提醒：たのしい = 很開心。'
    ];
const topicModules = [
  numberTopic,
  minnaLessonOneTopic,
  minnaLessonTwoTopic,
  minnaLessonThreeTopic,
  minnaLessonFourTopic,
  minnaLessonFiveTopic
];
const curatedTopicWords = new Set(topicModules.flatMap((topic) => (topic.dailyWords || []).map((item) => item.word)));
const topicLessonWords = topicModules
  .flatMap((topic) => topic.lessons.flatMap((lesson) => lesson.items))
  .filter((item) => !curatedTopicWords.has(item.japanese))
  .map((item) => ({
    word: item.japanese,
    reading: item.reading,
    romaji: item.romaji,
    meaning: item.meaning,
    example: item.example
  }));
const dailyWordPool = [...dailyWords, ...topicModules.flatMap((topic) => topic.dailyWords || []), ...topicLessonWords];
const statisticFeatures = [
  { key: 'seion', label: '清音' },
  { key: 'voiced', label: '濁音' },
  { key: 'halfVoiced', label: '半濁音' },
  { key: 'longVowel', label: '長音' },
  { key: 'sokuon', label: '促音' },
  { key: 'yoon', label: '拗音' }
];
const kanaSymbolsByLength = [...new Set(allKana.map((item) => item.kana))]
  .sort((first, second) => second.length - first.length);

const state = {
  currentTab: 'chart',
  otherSubtab: 'fortune',
  statsSubtab: 'practice',
  usageOpenDay: null,
  questionIndex: 0,
  currentQuestion: null,
  questionPool: [],
  questionList: [],
  answers: []
};

const topicPracticeState = {
  topicId: numberTopic.id,
  lessonId: numberTopic.lessons[0].id,
  practiceScope: 'lesson',
  direction: 'ja-to-zh',
  questionIndex: 0,
  questionList: [],
  answers: []
};

function setupThemeToggle() {
  const root = document.documentElement;
  const button = document.getElementById('themeToggle');

  const updateButton = () => {
    const isDark = root.dataset.theme === 'dark';
    const label = isDark ? '切換至一般模式' : '切換至深色模式';
    button.setAttribute('aria-label', label);
    button.setAttribute('title', label);
    button.setAttribute('aria-pressed', String(isDark));
  };

  updateButton();
  button.addEventListener('click', () => {
    const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = nextTheme;
    updateButton();

    try {
      localStorage.setItem('kana-practice-theme', nextTheme);
    } catch {}
    recordThemeToggle();
  });
}

function setupAnnouncementTicker() {
  const ticker = document.getElementById('announcementText');
  const marquee = ticker?.parentElement;
  const dialog = document.getElementById('announcementDialog');
  const form = document.getElementById('announcementForm');
  const input = document.getElementById('announcementInput');
  const saveCheckbox = document.getElementById('saveAnnouncement');
  const errorMessage = document.getElementById('announcementError');
  if (!ticker || !marquee || !dialog || !form || !input || !saveCheckbox || !errorMessage) return;

  let savedMessages = [];
  try {
    const storedMessages = JSON.parse(localStorage.getItem(savedAnnouncementMessagesKey) || '[]');
    if (Array.isArray(storedMessages)) {
      savedMessages = storedMessages.filter((message) => typeof message === 'string' && message.trim());
    }
  } catch (error) {
    console.error('無法讀取已儲存的大喇叭公告。', error);
  }

  const messages = [...announcementMessages, ...savedMessages];
  const priorityMessages = [];
  let previousMessage = '';
  let animation;

  const chooseRandomMessage = () => {
    const choices = messages.filter((message) => message !== previousMessage);
    const pool = choices.length ? choices : messages;
    return pool[Math.floor(Math.random() * pool.length)];
  };

  const playAnnouncement = () => {
    animation?.cancel();
    const message = priorityMessages.shift() || chooseRandomMessage();
    previousMessage = message;
    ticker.textContent = message;

    const startX = marquee.clientWidth;
    const endX = -ticker.getBoundingClientRect().width;
    const duration = ((startX - endX) / 55) * 1000;
    animation = ticker.animate(
      [
        { transform: `translateX(${startX}px)` },
        { transform: `translateX(${endX}px)` }
      ],
      { duration, easing: 'linear' }
    );
    animation.onfinish = () => {
      playAnnouncement();
    };
  };

  const closeDialog = () => {
    dialog.close();
  };
  dialog.addEventListener('close', () => {
    form.reset();
    errorMessage.textContent = '';
    errorMessage.classList.add('hidden');
  });

  document.getElementById('announcementCompose').addEventListener('click', () => {
    errorMessage.textContent = '';
    errorMessage.classList.add('hidden');
    dialog.showModal();
    input.focus();
  });
  document.getElementById('closeAnnouncementDialog').addEventListener('click', closeDialog);
  document.getElementById('cancelAnnouncement').addEventListener('click', closeDialog);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog();
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const message = input.value.trim();
    if (!message) {
      errorMessage.textContent = '請先輸入公告內容。';
      errorMessage.classList.remove('hidden');
      input.focus();
      return;
    }

    if (saveCheckbox.checked && !messages.includes(message)) {
      const updatedSavedMessages = [...savedMessages, message];
      try {
        localStorage.setItem(savedAnnouncementMessagesKey, JSON.stringify(updatedSavedMessages));
      } catch (error) {
        console.error('無法儲存大喇叭公告。', error);
        errorMessage.textContent = '公告無法儲存，請檢查瀏覽器儲存空間後再試。';
        errorMessage.classList.remove('hidden');
        return;
      }
      savedMessages = updatedSavedMessages;
      messages.push(message);
    }

    priorityMessages.push(message);
    recordAnnouncementInserted(message);
    closeDialog();
  });

  let resizeTimeout;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimeout);
    resizeTimeout = window.setTimeout(playAnnouncement, 100);
  });
  playAnnouncement();
}

function getKanaRows(type) {
  const source = type === 'katakana' ? baseKana.katakana : baseKana.hiragana;
  const map = new Map(source.map((item) => [item.kana, item]));

  const rows = [
    ['あ', 'い', 'う', 'え', 'お'],
    ['か', 'き', 'く', 'け', 'こ'],
    ['さ', 'し', 'す', 'せ', 'そ'],
    ['た', 'ち', 'つ', 'て', 'と'],
    ['な', 'に', 'ぬ', 'ね', 'の'],
    ['は', 'ひ', 'ふ', 'へ', 'ほ'],
    ['ま', 'み', 'む', 'め', 'も'],
    ['や', '', 'ゆ', '', 'よ'],
    ['ら', 'り', 'る', 'れ', 'ろ'],
    ['わ', '', '', '', 'を'],
    ['ん', '', '', '', '']
  ];

  const katakanaRows = [
    ['ア', 'イ', 'ウ', 'エ', 'オ'],
    ['カ', 'キ', 'ク', 'ケ', 'コ'],
    ['サ', 'シ', 'ス', 'セ', 'ソ'],
    ['タ', 'チ', 'ツ', 'テ', 'ト'],
    ['ナ', 'ニ', 'ヌ', 'ネ', 'ノ'],
    ['ハ', 'ヒ', 'フ', 'ヘ', 'ホ'],
    ['マ', 'ミ', 'ム', 'メ', 'モ'],
    ['ヤ', '', 'ユ', '', 'ヨ'],
    ['ラ', 'リ', 'ル', 'レ', 'ロ'],
    ['ワ', '', '', '', 'ヲ'],
    ['ン', '', '', '', '']
  ];

  const rowsToUse = type === 'katakana' ? katakanaRows : rows;

  return rowsToUse.map((row) => row.map((symbol) => {
    if (!symbol) return null;
    return map.get(symbol) || { kana: symbol, romaji: symbol, type };
  }));
}

function createKanaChartCard(item) {
  const card = document.createElement('div');
  card.className = 'kana-card';

  if (!item) {
    card.classList.add('empty');
    return card;
  }

  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = item.kana;
  button.title = `${item.kana} (${item.romaji})`;
  button.addEventListener('click', () => {
    playText(item.kana);
    openKanaStroke(item);
  });

  const romaji = document.createElement('div');
  romaji.className = 'romaji';
  romaji.textContent = item.romaji;

  const label = document.createElement('div');
  label.className = 'label';
  label.textContent = item.type === 'hiragana' ? '平假名' : '片假名';

  card.append(button, romaji, label);
  return card;
}

function buildChart(viewMode) {
  const container = document.getElementById('chartGrid');
  container.innerHTML = '';

  const familyKana = specialKana.filter((item) => item.type === viewMode);
  const sections = [
    { title: '清音', items: getKanaRows(viewMode).flat() },
    { title: '濁音・半濁音', items: familyKana.filter((item) => item.tag === 'voiced' || item.tag === 'halfVoiced') },
    { title: '拗音', items: familyKana.filter((item) => item.tag === 'yoon'), gridClass: 'chart-grid-yoon' }
  ];

  sections.forEach((section) => {
    const sectionElement = document.createElement('section');
    sectionElement.className = 'chart-section';
    const heading = document.createElement('h3');
    heading.textContent = section.title;
    const grid = document.createElement('div');
    grid.className = `chart-grid${section.gridClass ? ` ${section.gridClass}` : ''}`;
    section.items.forEach((item) => grid.appendChild(createKanaChartCard(item)));
    sectionElement.append(heading, grid);
    container.appendChild(sectionElement);
  });
}

// 筆順視窗：只有 kanaStrokeData 裡有的字（平、片假名清音）才會開啟。
let currentStrokeKana = null;

function openKanaStroke(item) {
  const strokes = typeof kanaStrokeData !== 'undefined' ? kanaStrokeData[item.kana] : null;
  if (!strokes) return;

  const dialog = document.getElementById('kanaStrokeDialog');
  currentStrokeKana = item;
  const title = document.getElementById('kanaStrokeTitle');
  title.textContent = item.kana;
  const romaji = document.createElement('span');
  romaji.className = 'kana-stroke-romaji';
  romaji.textContent = item.romaji;
  title.appendChild(romaji);
  document.getElementById('kanaStrokeCount').textContent =
    `${item.type === 'hiragana' ? '平假名' : '片假名'}・共 ${strokes.length} 畫`;

  if (!dialog.open) dialog.showModal();
  drawKanaStrokes(strokes);
}

function drawKanaStrokes(strokes) {
  const svgNs = 'http://www.w3.org/2000/svg';
  const svg = document.getElementById('kanaStrokeSvg');
  svg.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
  svg.innerHTML = '';

  const create = (tag, attributes) => {
    const element = document.createElementNS(svgNs, tag);
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
    svg.appendChild(element);
    return element;
  };

  // 田字格輔助線與淡色底字
  create('path', { class: 'kana-stroke-guide', d: 'M54.5 4V105M4 54.5H105' });
  strokes.forEach((stroke) => create('path', { class: 'kana-stroke-ghost', d: stroke.d }));

  const paths = strokes.map((stroke) => create('path', { class: 'kana-stroke-path', d: stroke.d }));
  const arrows = paths.map((path) => {
    // 箭頭放在筆畫結尾，方向沿著最後一小段的走向
    const length = path.getTotalLength();
    const end = path.getPointAtLength(length);
    const before = path.getPointAtLength(Math.max(0, length - 3));
    const angle = Math.atan2(end.y - before.y, end.x - before.x) * 180 / Math.PI;
    return create('path', {
      class: 'kana-stroke-arrow',
      d: 'M5 0L0 -2.6L0 2.6Z',
      transform: `translate(${end.x} ${end.y}) rotate(${angle}) translate(0.6 0)`
    });
  });
  const numbers = strokes.map((stroke, index) => {
    const text = create('text', { class: 'kana-stroke-number', x: stroke.n[0], y: stroke.n[1] });
    text.textContent = index + 1;
    return text;
  });

  let delay = 300;
  paths.forEach((path, index) => {
    const length = path.getTotalLength();
    const duration = Math.max(350, length * 9);
    path.style.strokeDasharray = `${length} ${length}`;
    path.animate(
      [{ strokeDashoffset: length }, { strokeDashoffset: 0 }],
      { duration, delay, easing: 'ease-in-out', fill: 'both' }
    );
    numbers[index].animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay, fill: 'both' });
    arrows[index].animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: delay + duration, fill: 'both' });
    delay += duration + 250;
  });
}

function setupKanaStrokeDialog() {
  const dialog = document.getElementById('kanaStrokeDialog');
  document.getElementById('closeKanaStroke').addEventListener('click', () => dialog.close());
  document.getElementById('replayKanaStroke').addEventListener('click', () => {
    if (currentStrokeKana) drawKanaStrokes(kanaStrokeData[currentStrokeKana.kana]);
  });
  document.getElementById('playKanaStroke').addEventListener('click', () => {
    if (currentStrokeKana) playText(currentStrokeKana.kana);
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

function playText(text) {
  recordAudioPlay(text);
  if (!('speechSynthesis' in window)) {
    alert('這個瀏覽器不支援語音播放，請使用支援 Japanese TTS 的瀏覽器。');
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ja-JP';
  utterance.rate = 0.9;
  utterance.pitch = 1.1;
  window.speechSynthesis.speak(utterance);
}

const kanjiPattern = /[㐀-䶿一-鿿々〆ヶ]/u;
const kanjiRunPattern = /[㐀-䶿一-鿿々〆ヶ]+|[^㐀-䶿一-鿿々〆ヶ]+/gu;

function getFuriganaSegments(text, reading) {
  if (!reading || !kanjiPattern.test(text)) return [{ text }];

  const runs = text.match(kanjiRunPattern);
  const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`^${runs.map((run) => `(${kanjiPattern.test(run) ? '.+?' : escapeRegExp(run)})`).join('')}$`, 'u');
  const match = reading.match(pattern);
  if (!match) return [{ text, reading }];

  return runs.map((run, index) => (kanjiPattern.test(run) ? { text: run, reading: match[index + 1] } : { text: run }));
}

function renderFurigana(element, text, reading) {
  element.replaceChildren(...getFuriganaSegments(text, reading).map((segment) => {
    if (!segment.reading) return document.createTextNode(segment.text);
    const ruby = document.createElement('ruby');
    const annotation = document.createElement('rt');
    annotation.textContent = segment.reading;
    ruby.append(segment.text, annotation);
    return ruby;
  }));
}

function setupFuriganaToggle() {
  const toggle = document.getElementById('showFurigana');
  const applyFurigana = (visible) => {
    document.documentElement.classList.toggle('show-furigana', visible);
    toggle.checked = visible;
  };

  let visible = true;
  try {
    visible = localStorage.getItem(furiganaVisibleKey) !== 'false';
  } catch {}
  applyFurigana(visible);

  toggle.addEventListener('change', () => {
    applyFurigana(toggle.checked);
    try {
      localStorage.setItem(furiganaVisibleKey, String(toggle.checked));
    } catch {}
  });
}

function getLocalDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getDailyWord(date) {
  const dayNumber = Math.floor((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - Date.UTC(2026, 0, 1)) / 86400000);
  const index = ((dayNumber % dailyWordPool.length) + dailyWordPool.length) % dailyWordPool.length;
  return dailyWordPool[index];
}

function getDailyWordExample(word) {
  if (word.example) return { ...word.example, generated: false };

  const quotedWord = `「${word.word}」`;
  const romajiWord = (word.romaji || word.reading || word.word).replace(/[。．.!?！？]+$/u, '');
  return {
    japanese: `${quotedWord}を覚えます。`,
    romaji: `${romajiWord} o oboemasu.`,
    meaning: `我記住${quotedWord}這個詞。`,
    generated: true
  };
}

function setupDailyWord() {
  const dialog = document.getElementById('dailyWordDialog');
  const today = new Date();
  let currentWord = null;
  let currentExample = null;

  const renderDailyWord = (date) => {
    const word = getDailyWord(date);
    const example = getDailyWordExample(word);
    currentWord = word;
    currentExample = example;
    document.getElementById('dailyWordDate').textContent = new Intl.DateTimeFormat('zh-TW', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
    renderFurigana(document.getElementById('dailyWordJapanese'), word.word, word.reading);
    const reading = document.getElementById('dailyWordReading');
    reading.textContent = word.reading || '';
    reading.classList.toggle('hidden', !word.reading);
    document.getElementById('dailyWordRomaji').textContent = word.romaji;
    document.getElementById('dailyWordMeaning').textContent = word.meaning;
    document.getElementById('dailyWordExampleTitle').textContent = example.generated ? '補充例句' : '例句';
    document.getElementById('dailyWordExampleJapanese').textContent = example.japanese;
    document.getElementById('dailyWordExampleRomaji').textContent = example.romaji;
    document.getElementById('dailyWordExampleMeaning').textContent = example.meaning;
    dialog.dataset.date = getLocalDateKey(date);
  };

  const openDailyWord = () => {
    renderDailyWord(new Date());
    if (!dialog.open) dialog.showModal();
  };

  document.getElementById('dailyWordToggle').addEventListener('click', openDailyWord);
  document.getElementById('closeDailyWord').addEventListener('click', () => dialog.close());
  document.getElementById('playDailyWord').addEventListener('click', () => {
    if (currentWord) playText(currentWord.reading || currentWord.word);
  });
  document.getElementById('playDailyExample').addEventListener('click', () => {
    if (currentExample) playText(currentExample.japanese);
  });
  dialog.addEventListener('close', () => {
    try {
      localStorage.setItem(dailyWordDismissedDateKey, dialog.dataset.date);
    } catch {}
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  try {
    if (localStorage.getItem(dailyWordDismissedDateKey) !== getLocalDateKey(today)) {
      openDailyWord();
    }
  } catch {
    openDailyWord();
  }
}

function createSpeakerButton(label, text) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'daily-word-play';
  button.setAttribute('aria-label', label);
  button.title = label;
  button.innerHTML = '<svg class="speaker-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path class="speaker-body" d="M3 9v6h4l5 4V5L7 9H3Z" /><path class="speaker-wave" d="M16 9.5a4 4 0 0 1 0 5m2.5-7.5a7.5 7.5 0 0 1 0 10" /></svg>';
  button.addEventListener('click', () => playText(text));
  return button;
}

let activeTopic = numberTopic;

function getSelectedTopicLesson() {
  const selectedId = document.getElementById('numberLessonSelect').value;
  return activeTopic.lessons.find((lesson) => lesson.id === selectedId) || activeTopic.lessons[0];
}

// 純數字詞條依「千、百、十、個位」分段標音，長數字（如 9,999）才能在卡片內換行，也看得出每段的音變。
function renderNumberFurigana(element, item) {
  const value = /^[\d,]+$/.test(item.value) ? Number(item.value.replace(/,/g, '')) : NaN;
  const pieces = Number.isNaN(value) ? [] : getNumberPieces(value);
  const matches = pieces.length > 1
    && pieces.map((piece) => piece.kanji).join('') === item.japanese
    && pieces.map((piece) => piece.kana).join('') === item.reading;
  if (!matches) {
    renderFurigana(element, item.japanese, item.reading);
    return;
  }
  element.replaceChildren(...pieces.map((piece) => {
    const ruby = document.createElement('ruby');
    const annotation = document.createElement('rt');
    annotation.textContent = piece.kana;
    ruby.append(piece.kanji, annotation);
    return ruby;
  }));
}

function renderNumberLesson() {
  const lesson = getSelectedTopicLesson();
  topicPracticeState.topicId = activeTopic.id;
  topicPracticeState.lessonId = lesson.id;
  document.getElementById('numberLessonTitle').textContent = lesson.title;
  document.getElementById('numberLessonDescription').textContent = lesson.description;
  document.getElementById('topicPracticeDescription').textContent = activeTopic.randomPractice
    ? '單元練習從單字卡出題；全課總練習會隨機產生數字、歲數與金額題，練習音變。'
    : '每回合最多 10 題；全課總練習會從所有子單元隨機抽題。';
  document.getElementById('numberLessonNote').textContent = lesson.note || '';
  document.getElementById('numberLessonNote').classList.toggle('hidden', !lesson.note);

  const itemList = document.getElementById('numberLessonItems');
  itemList.innerHTML = '';
  lesson.items.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'number-term-card';

    const heading = document.createElement('div');
    heading.className = 'number-term-heading';
    const japanese = document.createElement('h4');
    japanese.lang = 'ja';
    renderNumberFurigana(japanese, item);
    heading.append(japanese, createSpeakerButton(`播放${item.japanese}的發音`, item.reading || item.japanese));

    const reading = document.createElement('p');
    reading.className = 'number-term-reading';
    reading.lang = 'ja';
    reading.textContent = item.reading;
    const romaji = document.createElement('p');
    romaji.className = 'number-term-romaji';
    romaji.textContent = item.romaji;
    const meaning = document.createElement('p');
    meaning.className = 'number-term-meaning';
    meaning.textContent = item.meaning;
    card.append(heading, reading, romaji, meaning);

    if (item.example) {
      const example = document.createElement('div');
      example.className = 'number-term-example';
      const exampleJapanese = document.createElement('p');
      exampleJapanese.lang = 'ja';
      exampleJapanese.textContent = item.example.japanese;
      const exampleRomaji = document.createElement('p');
      exampleRomaji.className = 'number-term-romaji';
      exampleRomaji.textContent = item.example.romaji;
      const exampleMeaning = document.createElement('p');
      exampleMeaning.textContent = item.example.meaning;
      example.append(exampleJapanese, exampleRomaji, exampleMeaning);
      const exampleSpeaker = createSpeakerButton('播放例句發音', item.example.japanese);
      exampleSpeaker.classList.add('number-term-example-play');
      card.append(example, exampleSpeaker);
    }

    itemList.appendChild(card);
  });

  const patternSection = document.getElementById('numberLessonPatterns');
  const patternList = document.getElementById('numberPatternList');
  patternList.innerHTML = '';
  patternSection.classList.toggle('hidden', !lesson.patterns?.length);
  (lesson.patterns || []).forEach((pattern) => {
    const card = document.createElement('article');
    card.className = 'number-pattern-card';
    const japanese = document.createElement('p');
    japanese.className = 'number-pattern-japanese';
    japanese.lang = 'ja';
    japanese.textContent = pattern.japanese;
    const reading = document.createElement('p');
    reading.className = 'number-term-reading';
    reading.lang = 'ja';
    reading.textContent = pattern.reading;
    const romaji = document.createElement('p');
    romaji.className = 'number-term-romaji';
    romaji.textContent = pattern.romaji;
    const meaning = document.createElement('p');
    meaning.textContent = pattern.meaning;
    card.append(japanese, reading, romaji, meaning);
    if (pattern.note) {
      const note = document.createElement('p');
      note.className = 'number-pattern-note';
      note.textContent = pattern.note;
      card.appendChild(note);
    }
    card.appendChild(createSpeakerButton('播放句型發音', pattern.reading || pattern.japanese));
    patternList.appendChild(card);
  });
}

const numberDigits = [
  null,
  ['一', 'いち', 'ichi'], ['二', 'に', 'ni'], ['三', 'さん', 'san'], ['四', 'よん', 'yon'], ['五', 'ご', 'go'],
  ['六', 'ろく', 'roku'], ['七', 'なな', 'nana'], ['八', 'はち', 'hachi'], ['九', 'きゅう', 'kyuu']
];
const numberHundreds = [null, ['ひゃく', 'hyaku'], ['にひゃく', 'nihyaku'], ['さんびゃく', 'sanbyaku'], ['よんひゃく', 'yonhyaku'], ['ごひゃく', 'gohyaku'],
  ['ろっぴゃく', 'roppyaku'], ['ななひゃく', 'nanahyaku'], ['はっぴゃく', 'happyaku'], ['きゅうひゃく', 'kyuuhyaku']];
const numberThousands = [null, ['せん', 'sen'], ['にせん', 'nisen'], ['さんぜん', 'sanzen'], ['よんせん', 'yonsen'], ['ごせん', 'gosen'],
  ['ろくせん', 'rokusen'], ['ななせん', 'nanasen'], ['はっせん', 'hassen'], ['きゅうせん', 'kyuusen']];

function getNumberPieces(number, naive = false) {
  if (number === 0) return [{ kanji: '零', kana: 'れい', romaji: 'rei' }];
  const pieces = [];
  const man = Math.floor(number / 10000);
  const thousands = Math.floor((number % 10000) / 1000);
  const hundreds = Math.floor((number % 1000) / 100);
  const tens = Math.floor((number % 100) / 10);
  const ones = number % 10;
  const digit = (value) => numberDigits[value];

  if (man) pieces.push({ kanji: `${digit(man)[0]}万`, kana: `${digit(man)[1]}まん`, romaji: `${digit(man)[2]}man` });
  if (thousands) {
    const [kana, romaji] = naive
      ? [`${thousands === 1 ? '' : digit(thousands)[1]}せん`, `${thousands === 1 ? '' : digit(thousands)[2]}sen`]
      : thousands === 1 && man ? ['いっせん', 'issen'] : numberThousands[thousands];
    pieces.push({ kanji: `${thousands === 1 ? '' : digit(thousands)[0]}千`, kana, romaji });
  }
  if (hundreds) {
    const [kana, romaji] = naive
      ? [`${hundreds === 1 ? '' : digit(hundreds)[1]}ひゃく`, `${hundreds === 1 ? '' : digit(hundreds)[2]}hyaku`]
      : numberHundreds[hundreds];
    pieces.push({ kanji: `${hundreds === 1 ? '' : digit(hundreds)[0]}百`, kana, romaji });
  }
  if (tens) {
    pieces.push({
      kanji: `${tens === 1 ? '' : digit(tens)[0]}十`,
      kana: `${tens === 1 ? '' : digit(tens)[1]}じゅう`,
      romaji: `${tens === 1 ? '' : digit(tens)[2]}juu`
    });
  }
  if (ones) pieces.push({ kanji: digit(ones)[0], kana: digit(ones)[1], romaji: digit(ones)[2] });
  return pieces;
}

function joinNumberPieces(pieces, counter = { kanji: '', kana: '', romaji: '' }) {
  // ん後面接母音或 y 時加「'」，避免 sen'ichi、ichiman'issen、nisen'en 被誤讀。
  const romaji = [...pieces.map((piece) => piece.romaji), counter.romaji]
    .reduce((joined, part) => joined + (/n$/.test(joined) && /^[aiueoy]/.test(part) ? "'" : '') + part, '');
  return {
    kanji: pieces.map((piece) => piece.kanji).join('') + counter.kanji,
    kana: pieces.map((piece) => piece.kana).join('') + counter.kana,
    romaji
  };
}

function formatNumberDigits(number) {
  return number.toLocaleString('en-US');
}

function getPlainNumber(number, naive = false) {
  return { ...joinNumberPieces(getNumberPieces(number, naive)), meaning: formatNumberDigits(number) };
}

function getAgeNumber(number, naive = false) {
  const meaning = `${number} 歲`;
  if (number === 20 && !naive) return { kanji: '二十歳', kana: 'はたち', romaji: 'hatachi', meaning };
  const pieces = getNumberPieces(number, naive).map((piece) => ({ ...piece }));
  const last = pieces[pieces.length - 1];
  if (!naive && number % 10 === 1) Object.assign(last, { kana: last.kana.replace(/いち$/, 'いっ'), romaji: last.romaji.replace(/ichi$/, 'is') });
  if (!naive && number % 10 === 8) Object.assign(last, { kana: last.kana.replace(/はち$/, 'はっ'), romaji: last.romaji.replace(/hachi$/, 'has') });
  if (!naive && number % 100 !== 0 && number % 10 === 0) Object.assign(last, { kana: last.kana.replace(/じゅう$/, 'じゅっ'), romaji: last.romaji.replace(/juu$/, 'jus') });
  return { ...joinNumberPieces(pieces, { kanji: '歳', kana: 'さい', romaji: 'sai' }), meaning };
}

function getYenNumber(number, naive = false) {
  const pieces = getNumberPieces(number, naive).map((piece) => ({ ...piece }));
  const last = pieces[pieces.length - 1];
  if (!naive && number % 10 === 4) Object.assign(last, { kana: last.kana.replace(/よん$/, 'よ'), romaji: last.romaji.replace(/yon$/, 'yo') });
  return { ...joinNumberPieces(pieces, { kanji: '円', kana: 'えん', romaji: 'en' }), meaning: `${formatNumberDigits(number)} 日圓` };
}

function randomInteger(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function getRandomYenAmount() {
  const kind = Math.random();
  if (kind < 0.25) return randomInteger(1, 99);
  if (kind < 0.55) return randomInteger(1, 99) * 10;
  if (kind < 0.85) return randomInteger(1, 99) * 100 + (Math.random() < 0.3 ? randomInteger(1, 99) : 0);
  return randomInteger(1, 99) * 1000 + (Math.random() < 0.3 ? randomInteger(1, 999) : 0);
}

const randomNumberKinds = {
  plain: {
    lessonId: (n) => (n < 10 ? 'digits' : n < 100 ? 'two-digit' : n < 1000 ? 'three-digit' : n < 10000 ? 'four-digit' : 'five-digit'),
    pick: () => {
      const kind = Math.random();
      if (kind < 0.1) return randomInteger(0, 9);
      if (kind < 0.3) return randomInteger(10, 99);
      if (kind < 0.6) return randomInteger(100, 999);
      if (kind < 0.85) return randomInteger(1000, 9999);
      return randomInteger(10000, 99999);
    },
    build: getPlainNumber
  },
  age: { lessonId: () => 'age', pick: () => randomInteger(1, 99), build: getAgeNumber },
  yen: { lessonId: () => 'yen', pick: getRandomYenAmount, build: getYenNumber }
};

function getNearbyNumbers(number, kind) {
  const digits = String(number).split('');
  const nearby = new Set();
  digits.forEach((digit, index) => {
    [-1, 1, 2].forEach((delta) => {
      const changed = [...digits];
      changed[index] = String((Number(digit) + delta + 10) % 10);
      nearby.add(Number(changed.join('')));
    });
  });
  if (digits.length > 1) nearby.add(Number([...digits].reverse().join('')));
  nearby.delete(number);
  const min = kind === 'plain' ? 0 : 1;
  const max = kind === 'age' ? 99 : 99999;
  return shuffleArray([...nearby].filter((value) => value >= min && value <= max));
}

function generateRandomNumberQuestion(topic) {
  const kindName = shuffleArray(Object.keys(randomNumberKinds))[0];
  const kind = randomNumberKinds[kindName];
  const number = kind.pick();
  const correct = kind.build(number);
  const nearbyNumbers = getNearbyNumbers(number, kindName);
  for (let attempt = 0; nearbyNumbers.length < 4 && attempt < 20; attempt += 1) {
    const extra = kind.pick();
    if (extra !== number && !nearbyNumbers.includes(extra)) nearbyNumbers.push(extra);
  }
  const nearby = nearbyNumbers.map((value) => kind.build(value));
  const naive = kind.build(number, true);
  const wrongReadings = [...new Set([naive.kana, ...nearby.map((item) => item.kana)])].filter((kana) => kana !== correct.kana);
  const wrongMeanings = [...new Set(nearby.map((item) => item.meaning))].filter((meaning) => meaning !== correct.meaning);
  return {
    japanese: correct.kana,
    reading: correct.kana,
    romaji: correct.romaji,
    meaning: correct.meaning,
    example: { japanese: correct.kanji, romaji: correct.romaji, meaning: correct.meaning },
    topic: topic.id,
    topicLesson: kind.lessonId(number),
    distractors: { japanese: wrongReadings.slice(0, 3), meaning: wrongMeanings.slice(0, 3) }
  };
}

const sentenceGeneratedWords = {
  age: () => {
    const age = getAgeNumber(randomInteger(1, 99));
    return { japanese: age.kanji, reading: age.kana, zh: age.meaning };
  },
  price: () => {
    const yen = getYenNumber(getRandomYenAmount());
    return { japanese: yen.kanji, reading: yen.kana, zh: yen.meaning };
  }
};

const sentenceBuiltInWords = {
  name: [
    ['佐藤', 'さとう', '佐藤'], ['鈴木', 'すずき', '鈴木'], ['高橋', 'たかはし', '高橋'], ['田中', 'たなか', '田中'],
    ['山田', 'やまだ', '山田'], ['中村', 'なかむら', '中村'], ['小林', 'こばやし', '小林'], ['山本', 'やまもと', '山本'],
    ['伊藤', 'いとう', '伊藤'], ['渡辺', 'わたなべ', '渡邊'], ['加藤', 'かとう', '加藤'], ['木村', 'きむら', '木村']
  ].map(([japanese, reading, zh]) => ({ japanese, reading, zh, isName: true })),
  timeMorning: [
    ['六時', 'ろくじ', '6 點', 6], ['六時半', 'ろくじはん', '6 點半', 6.5], ['七時', 'しちじ', '7 點', 7], ['八時', 'はちじ', '8 點', 8]
  ].map(([japanese, reading, zh, value]) => ({ japanese, reading, zh, value })),
  timeDay: [
    ['九時', 'くじ', '9 點', 9], ['十時', 'じゅうじ', '10 點', 10], ['十時半', 'じゅうじはん', '10 點半', 10.5],
    ['十二時', 'じゅうにじ', '12 點', 12], ['一時', 'いちじ', '1 點', 13], ['三時半', 'さんじはん', '3 點半', 15.5],
    ['四時', 'よじ', '4 點', 16], ['五時', 'ごじ', '5 點', 17]
  ].map(([japanese, reading, zh, value]) => ({ japanese, reading, zh, value })),
  timeNight: [
    ['十時', 'じゅうじ', '10 點', 22], ['十一時', 'じゅういちじ', '11 點', 23], ['十二時', 'じゅうにじ', '12 點', 24]
  ].map(([japanese, reading, zh, value]) => ({ japanese, reading, zh, value }))
};

function getSentenceWordPool(topic) {
  const pool = Object.fromEntries(Object.entries(sentenceBuiltInWords).map(([category, words]) => [category, [...words]]));
  const topicIndex = topicModules.indexOf(topic);
  topicModules.slice(0, topicIndex + 1).forEach((source) => {
    source.lessons.forEach((lesson) => {
      lesson.items.forEach((item) => {
        const category = item.category !== undefined ? item.category : lesson.category;
        if (category === undefined || category === null) return;
        const word = {
          japanese: item.japanese,
          reading: item.reading,
          zh: item.sentenceZh || item.meaning.split(/[、，（(]/)[0].trim(),
          zhAction: item.sentenceZhAction
        };
        [].concat(category).forEach((name) => {
          (pool[name] ||= []).push(word);
        });
      });
    });
  });
  return pool;
}

function fillSentencePattern(pattern, pool) {
  const values = {};
  const used = new Set();
  for (const [key, definition] of Object.entries(pattern.slots)) {
    const rule = typeof definition === 'object' && !Array.isArray(definition) ? definition : { category: definition };
    const generator = [].concat(rule.category).map((category) => sentenceGeneratedWords[category]).find(Boolean);
    if (generator && Math.random() < 0.75) {
      const word = generator();
      if (!used.has(word.japanese)) {
        values[key] = word;
        used.add(word.japanese);
        continue;
      }
    }
    const candidates = [].concat(rule.category)
      .flatMap((category) => pool[category] || [])
      .filter((word) => !used.has(word.japanese))
      .filter((word) => !rule.after || word.value > values[rule.after].value);
    if (!candidates.length) return null;
    const word = candidates[Math.floor(Math.random() * candidates.length)];
    values[key] = word;
    used.add(word.japanese);
  }
  return values;
}

function generateTopicSentence(topic) {
  const pool = getSentenceWordPool(topic);
  for (const pattern of shuffleArray(topic.sentencePatterns || [])) {
    for (let attempt = 0; attempt < 8; attempt += 1) {
      const values = fillSentencePattern(pattern, pool);
      if (values) return { pattern, values };
    }
  }
  return null;
}

function renderSentenceJapanese(element, template, values) {
  const nodes = [];
  let speech = '';
  let lastIndex = 0;
  const appendRuby = (text, reading, alwaysVisible = false) => {
    const ruby = document.createElement('ruby');
    if (alwaysVisible) ruby.className = 'furigana-always';
    const annotation = document.createElement('rt');
    annotation.textContent = reading;
    ruby.append(text, annotation);
    nodes.push(ruby);
  };

  template.replace(/\{(\w+)(?::\w+)?\}|\[([^|\]]+)\|([^\]]+)\]/g, (match, key, rubyText, rubyReading, offset) => {
    if (offset > lastIndex) nodes.push(document.createTextNode(template.slice(lastIndex, offset)));
    speech += template.slice(lastIndex, offset);
    if (key) {
      const word = values[key];
      if (word.isName) {
        appendRuby(word.japanese, word.reading, true);
      } else {
        getFuriganaSegments(word.japanese, word.reading).forEach((segment) => {
          if (segment.reading) appendRuby(segment.text, segment.reading);
          else nodes.push(document.createTextNode(segment.text));
        });
      }
      speech += word.japanese;
    } else {
      appendRuby(rubyText, rubyReading);
      speech += rubyText;
    }
    lastIndex = offset + match.length;
    return match;
  });
  nodes.push(document.createTextNode(template.slice(lastIndex)));
  speech += template.slice(lastIndex);
  element.replaceChildren(...nodes);
  return speech;
}

function renderSentenceChinese(template, values) {
  return template
    .replace(/\{(\w+)(?::(\w+))?\}/g, (match, key, modifier) => {
      const word = values[key];
      return modifier === 'action' ? (word.zhAction || word.zh) : word.zh;
    })
    .replace(/([㐀-鿿])(\d)/gu, '$1 $2');
}

function renderTopicSentence() {
  const panel = document.getElementById('topicSentencePanel');
  const sentence = generateTopicSentence(activeTopic);
  panel.classList.toggle('hidden', !sentence);
  if (!sentence) return;

  const japaneseFirst = Math.random() < 0.5;
  const createLine = (language) => {
    const line = document.createElement('div');
    line.className = 'topic-sentence-line';
    const label = document.createElement('span');
    label.className = 'topic-sentence-label';
    label.textContent = language === 'ja' ? '日文' : '中文';
    const text = document.createElement('p');
    text.className = `topic-sentence-text topic-sentence-text--${language}`;
    line.append(label, text);
    if (language === 'ja') {
      text.lang = 'ja';
      const speech = renderSentenceJapanese(text, sentence.pattern.ja, sentence.values);
      line.appendChild(createSpeakerButton('播放例句發音', speech));
    } else {
      text.textContent = renderSentenceChinese(sentence.pattern.zh, sentence.values);
    }
    return line;
  };

  const hiddenLanguage = japaneseFirst ? 'zh' : 'ja';
  document.getElementById('topicSentenceFirst').replaceChildren(createLine(japaneseFirst ? 'ja' : 'zh'));
  const second = document.getElementById('topicSentenceSecond');
  second.replaceChildren(createLine(hiddenLanguage));
  second.setAttribute('aria-hidden', 'true');
  second.inert = true;
  const wrap = document.getElementById('topicSentenceSecondWrap');
  wrap.classList.add('is-covered');
  const reveal = document.getElementById('topicSentenceReveal');
  reveal.textContent = `點一下顯示${hiddenLanguage === 'ja' ? '日文' : '中文'}`;
  reveal.classList.remove('hidden');
}

function revealTopicSentence() {
  const second = document.getElementById('topicSentenceSecond');
  second.removeAttribute('aria-hidden');
  second.inert = false;
  document.getElementById('topicSentenceSecondWrap').classList.remove('is-covered');
  document.getElementById('topicSentenceReveal').classList.add('hidden');
  bumpAchievementCounter('sentenceReveals');
}

function setupTopics() {
  document.getElementById('nextTopicSentence').addEventListener('click', () => {
    recordSentenceRefresh();
    renderTopicSentence();
  });
  document.getElementById('topicSentenceReveal').addEventListener('click', revealTopicSentence);
  const lessonSelect = document.getElementById('numberLessonSelect');
  lessonSelect.addEventListener('change', renderNumberLesson);

  const exampleToggle = document.getElementById('showTopicExamples');
  const itemList = document.getElementById('numberLessonItems');
  try {
    exampleToggle.checked = localStorage.getItem(topicExamplesVisibleKey) === 'true';
  } catch {}
  itemList.classList.toggle('hide-examples', !exampleToggle.checked);
  exampleToggle.addEventListener('change', () => {
    itemList.classList.toggle('hide-examples', !exampleToggle.checked);
    try {
      localStorage.setItem(topicExamplesVisibleKey, String(exampleToggle.checked));
    } catch {}
  });

  setupTopicDirectory();
  document.getElementById('startTopicPractice').addEventListener('click', () => startTopicPractice(false));
  document.getElementById('startTopicWholePractice').addEventListener('click', () => startTopicPractice(true));
  document.getElementById('restartTopicPractice').addEventListener('click', () => {
    startTopicPractice(topicPracticeState.practiceScope === 'topic');
  });
  document.getElementById('nextTopicQuestion').addEventListener('click', nextTopicQuestion);
  document.getElementById('playTopicPrompt').addEventListener('click', () => {
    const question = topicPracticeState.questionList[topicPracticeState.questionIndex];
    if (question) {
      const pronunciation = question.reading || question.japanese;
      const reading = document.getElementById('topicPromptReading');
      reading.textContent = question.romaji ? `${pronunciation} · ${question.romaji}` : pronunciation;
      reading.classList.remove('hidden');
      playText(pronunciation);
    }
  });
}

function setupTopicDirectory() {
  const directory = document.getElementById('topicDirectory');

  topicModules.forEach((topic, index) => {
    const termCount = topic.lessons.reduce((count, lesson) => count + lesson.items.length, 0);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'topic-directory-card';
    button.setAttribute('aria-label', `開啟主題：${topic.title}`);

    const marker = document.createElement('span');
    marker.className = 'topic-directory-marker';
    marker.textContent = String(index + 1).padStart(2, '0');

    const body = document.createElement('span');
    body.className = 'topic-directory-copy';
    const title = document.createElement('strong');
    title.textContent = topic.title;
    const description = document.createElement('span');
    description.textContent = topic.description;
    const count = document.createElement('span');
    count.className = 'topic-directory-count';
    count.textContent = `${topic.lessons.length} 個單元 · ${termCount} 個詞條`;
    body.append(title, description, count);

    const arrow = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    arrow.setAttribute('viewBox', '0 0 24 24');
    arrow.setAttribute('fill', 'none');
    arrow.setAttribute('stroke', 'currentColor');
    arrow.setAttribute('stroke-width', '1.8');
    arrow.setAttribute('stroke-linecap', 'round');
    arrow.setAttribute('stroke-linejoin', 'round');
    arrow.setAttribute('aria-hidden', 'true');
    const arrowPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    arrowPath.setAttribute('d', 'M5 12h14m-6-6 6 6-6 6');
    arrow.appendChild(arrowPath);

    button.append(marker, body, arrow);
    button.addEventListener('click', () => {
      activeTopic = topic;
      topicPracticeState.topicId = topic.id;
      document.getElementById('numberTopicTitle').textContent = topic.title;
      document.getElementById('numberTopicDescription').textContent = topic.description;
      const lessonSelect = document.getElementById('numberLessonSelect');
      lessonSelect.replaceChildren(...topic.lessons.map((lesson) => {
        const option = document.createElement('option');
        option.value = lesson.id;
        option.textContent = lesson.title;
        return option;
      }));
      lessonSelect.disabled = false;
      document.getElementById('topicDirectionGroup').disabled = false;
      document.getElementById('topicPracticeCard').classList.add('hidden');
      document.getElementById('topicsLanding').classList.add('hidden');
      document.getElementById('numberTopicPage').classList.remove('hidden');
      renderNumberLesson();
      renderTopicSentence();
      renderTopicExamRecord();
      document.getElementById('numberLessonTitle').focus();
    });
    directory.appendChild(button);
  });

  document.getElementById('topicsBackButton').addEventListener('click', () => {
    document.getElementById('numberTopicPage').classList.add('hidden');
    document.getElementById('topicsLanding').classList.remove('hidden');
    document.getElementById('topicsTitle').focus();
  });
}

function getTopicWordKey(topicId, lessonId, word) {
  return `${topicId}::${lessonId}::${word}`;
}

function getTopicWordPracticeStats(history) {
  const stats = new Map();
  history.forEach((attempt) => {
    if (!attempt.topic || !attempt.topicLesson) return;
    let word;
    try {
      word = JSON.parse(attempt.questionId)[4];
    } catch {
      return;
    }
    if (typeof word !== 'string') return;

    const key = getTopicWordKey(attempt.topic, attempt.topicLesson, word);
    const entry = stats.get(key) || { count: 0, lastCorrect: true };
    entry.count += 1;
    entry.lastCorrect = attempt.correct;
    stats.set(key, entry);
  });
  return stats;
}

function getTopicQuestionWeight(question, stats) {
  const entry = stats.get(getTopicWordKey(question.topic, question.topicLesson, question.japanese));
  if (!entry) return 1;
  return (1 / (entry.count + 1)) * (entry.lastCorrect ? 1 : 2);
}

function pickWeightedTopicQuestions(questions, count, stats) {
  const picked = questions
    .map((question) => ({ question, key: Math.random() ** (1 / getTopicQuestionWeight(question, stats)) }))
    .sort((first, second) => second.key - first.key)
    .slice(0, count)
    .map(({ question }) => question);
  return shuffleArray(picked);
}

function startTopicPractice(includeAllLessons = false) {
  const lesson = getSelectedTopicLesson();
  const topic = activeTopic;
  const direction = document.querySelector('input[name="topicDirection"]:checked').value;
  const allQuestions = topic.lessons.flatMap((topicLesson) => topicLesson.items.map((item) => ({
    ...item,
    topic: topic.id,
    topicLesson: topicLesson.id
  })));
  const questionPool = includeAllLessons
    ? allQuestions
    : allQuestions.filter((question) => question.topicLesson === lesson.id);
  let selectedQuestions;
  if (includeAllLessons && topic.randomPractice) {
    const generated = new Map();
    while (generated.size < 10) {
      const question = generateRandomNumberQuestion(topic);
      generated.set(question.japanese, question);
    }
    selectedQuestions = [...generated.values()];
  } else {
    selectedQuestions = pickWeightedTopicQuestions(questionPool, 10, getTopicWordPracticeStats(loadPracticeHistory()));
  }
  const mixedDirections = [
    ...Array(Math.floor(selectedQuestions.length / 2)).fill('ja-to-zh'),
    ...Array(Math.floor(selectedQuestions.length / 2)).fill('zh-to-ja')
  ];
  if (selectedQuestions.length % 2) {
    mixedDirections.push(Math.random() < 0.5 ? 'ja-to-zh' : 'zh-to-ja');
  }
  const directions = direction === 'mixed'
    ? shuffleArray(mixedDirections)
    : selectedQuestions.map(() => direction);
  const questions = selectedQuestions.map((question, index) => ({
    ...question,
    kind: 'topic',
    family: 'topic',
    direction: directions[index]
  }));
  topicPracticeState.lessonId = lesson.id;
  topicPracticeState.practiceScope = includeAllLessons ? 'topic' : 'lesson';
  topicPracticeState.direction = direction;
  topicPracticeState.questionList = questions;
  topicPracticeState.questionIndex = 0;
  topicPracticeState.answers = [];
  topicPracticeState.fastWrongStreak = 0;
  topicPracticeState.sessionStartedAt = Date.now();
  document.getElementById('numberLessonSelect').disabled = true;
  document.getElementById('topicDirectionGroup').disabled = true;
  document.getElementById('topicPracticeCard').classList.remove('hidden');
  renderTopicQuestion();
  document.getElementById('topicPracticeCard').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function renderTopicQuestion() {
  const question = topicPracticeState.questionList[topicPracticeState.questionIndex];
  const practiceContent = document.getElementById('topicPracticeContent');
  const summary = document.getElementById('topicSessionSummary');

  if (!question) {
    const correct = topicPracticeState.answers.filter((answer) => answer.correct).length;
    document.getElementById('numberLessonSelect').disabled = false;
    document.getElementById('topicDirectionGroup').disabled = false;
    practiceContent.classList.add('hidden');
    summary.classList.remove('hidden');
    document.getElementById('topicSessionScore').textContent = `答對 ${correct} / ${topicPracticeState.answers.length} 題`;
    const completedTopic = topicModules.find((topic) => topic.id === topicPracticeState.topicId) || activeTopic;
    const completedLesson = completedTopic.lessons.find((lesson) => lesson.id === topicPracticeState.lessonId);
    const completedLabel = topicPracticeState.practiceScope === 'topic'
      ? `${completedTopic.title}全課`
      : completedLesson.title;
    document.getElementById('topicSessionNote').textContent = `「${completedLabel}」熟悉度已更新。`;
    renderTopicSessionSummary();
    renderTopicStatistics(loadPracticeHistory());
    recordPracticeSessionComplete('topic', topicPracticeState.answers, topicPracticeState.sessionStartedAt);
    return;
  }

  const direction = question.direction;
  topicPracticeState.questionShownAt = performance.now();
  practiceContent.classList.remove('hidden');
  summary.classList.add('hidden');
  updatePreviousMissBadge(question, 'topicPreviousMiss');
  const directionLabel = direction === 'ja-to-zh' ? '日翻中' : '中翻日';
  const practiceModeLabel = topicPracticeState.direction === 'mixed' ? `混合 · ${directionLabel}` : directionLabel;
  const practiceTitle = topicPracticeState.practiceScope === 'topic'
    ? `${activeTopic.title}全課總練習`
    : getSelectedTopicLesson().title;
  document.getElementById('topicPracticeLabel').textContent = `${practiceTitle} · ${practiceModeLabel}`;
  document.getElementById('topicQuestionProgress').textContent = `第 ${topicPracticeState.questionIndex + 1} / ${topicPracticeState.questionList.length} 題`;
  const prompt = document.getElementById('topicPrompt');
  if (direction === 'ja-to-zh') {
    renderFurigana(prompt, question.japanese, question.reading);
  } else {
    prompt.textContent = question.meaning;
  }
  document.getElementById('topicPromptReading').textContent = '';
  document.getElementById('topicPromptReading').classList.add('hidden');
  document.getElementById('playTopicPrompt').classList.toggle('hidden', direction !== 'ja-to-zh');
  document.getElementById('topicFeedback').textContent = '選擇最合適的答案。';
  document.getElementById('topicFeedback').className = 'feedback';
  document.getElementById('topicAnswerDetails').classList.add('hidden');
  document.getElementById('topicAnswerExample').classList.add('hidden');
  const nextButton = document.getElementById('nextTopicQuestion');
  nextButton.textContent = topicPracticeState.questionIndex === topicPracticeState.questionList.length - 1 ? '查看本次摘要' : '下一題';
  nextButton.classList.add('hidden');

  const correctChoice = direction === 'ja-to-zh' ? question.meaning : question.japanese;
  const previousAttempt = getLatestQuestionAttempt(question);
  const previousWrongChoice = previousAttempt && !previousAttempt.correct ? previousAttempt.selectedAnswer : null;
  const questionChoices = question.distractors
    ? question.distractors[direction === 'ja-to-zh' ? 'meaning' : 'japanese']
    : [...new Set(topicPracticeState.questionList.map((item) => direction === 'ja-to-zh' ? item.meaning : item.japanese))];
  const choices = [correctChoice];
  if (!question.distractors && typeof previousWrongChoice === 'string' && previousWrongChoice !== correctChoice) {
    choices.push(previousWrongChoice);
  }
  const distractors = shuffleArray(questionChoices.filter((choice) => !choices.includes(choice)));
  choices.push(...distractors.slice(0, 4 - choices.length));
  const options = shuffleArray(choices);
  const readingByJapanese = new Map(activeTopic.lessons.flatMap((lesson) => lesson.items).map((item) => [item.japanese, item.reading]));
  const optionList = document.getElementById('topicAnswerOptions');
  optionList.innerHTML = '';
  options.forEach((choice) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-button';
    button.dataset.choice = choice;
    if (direction === 'zh-to-ja') {
      renderFurigana(button, choice, readingByJapanese.get(choice));
    } else {
      button.textContent = choice;
    }
    button.addEventListener('click', () => handleTopicAnswer(button, choice, question, correctChoice));
    optionList.appendChild(button);
  });
}

function renderTopicSessionSummary() {
  const summaryRows = document.getElementById('topicSummaryRows');
  summaryRows.innerHTML = '';

  topicPracticeState.answers.forEach(({ question, selected, correct }) => {
    const row = document.createElement('tr');
    const word = document.createElement('th');
    word.scope = 'row';
    word.lang = 'ja';
    renderFurigana(word, question.distractors ? question.example.japanese : question.japanese, question.reading);
    row.appendChild(word);

    [
      question.reading,
      question.romaji,
      question.meaning,
      question.direction === 'ja-to-zh' ? '日翻中' : '中翻日',
      selected,
      correct ? '答對' : '答錯'
    ].forEach((text, index) => {
      const cell = document.createElement('td');
      cell.textContent = text;
      if (index === 0) cell.lang = 'ja';
      if (index === 3) cell.className = 'summary-direction';
      if (index === 5) cell.className = `summary-result ${correct ? 'correct' : 'wrong'}`;
      row.appendChild(cell);
    });
    summaryRows.appendChild(row);
  });
}

function handleTopicAnswer(button, choice, question, correctChoice) {
  const correct = choice === correctChoice;
  topicPracticeState.answers.push({ question, selected: choice, correct });
  trackAnswerSpeed(topicPracticeState, correct);
  savePracticeAttempt(question, correct, choice);

  document.querySelectorAll('#topicAnswerOptions .answer-button').forEach((option) => {
    option.disabled = true;
    if (option.dataset.choice === correctChoice) option.classList.add('correct');
    if (!correct && option === button) option.classList.add('wrong');
  });
  const feedback = document.getElementById('topicFeedback');
  feedback.textContent = correct ? '正確！' : `答錯了，正確答案：${correctChoice}`;
  feedback.className = `feedback ${correct ? 'success' : 'error'}`;
  document.getElementById('topicPromptReading').textContent = `${question.reading} · ${question.romaji}`;
  document.getElementById('topicPromptReading').classList.remove('hidden');
  document.getElementById('topicAnswerReading').textContent = question.reading;
  document.getElementById('topicAnswerRomaji').textContent = question.romaji;
  document.getElementById('topicAnswerDetails').classList.remove('hidden');

  if (question.example) {
    document.getElementById('topicAnswerExampleJapanese').textContent = question.example.japanese;
    document.getElementById('topicAnswerExampleRomaji').textContent = question.example.romaji;
    document.getElementById('topicAnswerExampleMeaning').textContent = question.example.meaning;
    document.getElementById('topicAnswerExample').classList.remove('hidden');
  }
  document.getElementById('nextTopicQuestion').classList.remove('hidden');
}

function nextTopicQuestion() {
  topicPracticeState.questionIndex += 1;
  renderTopicQuestion();
}

function renderTopicStatistics(history) {
  const container = document.getElementById('topicStatistics');
  if (!container) return;
  container.innerHTML = '';

  const newTopics = loadStoredStringSet(newTopicStatsKey);
  const createFamiliarityRow = (label, attempts, isOverall = false, progressLabel = label, isNew = false) => {
    const correct = attempts.filter((attempt) => attempt.correct).length;
    const total = attempts.length;
    const accuracy = total ? Math.round((correct / total) * 100) : 0;
    const status = total === 0
      ? '尚未開始'
      : total < 5
        ? `累積中 · ${total} / 5 題`
        : accuracy >= 80
          ? '熟悉'
          : accuracy >= 60
            ? '學習中'
            : '建議複習';
    const progress = total < 5 ? Math.round((total / 5) * 100) : accuracy;

    const row = document.createElement('article');
  row.className = `topic-stat-row${isOverall ? ' topic-stat-row-overall' : ''}`;
    const heading = document.createElement('div');
    heading.className = 'topic-stat-heading';
    const name = document.createElement('strong');
  name.textContent = label;
    const value = document.createElement('span');
    value.textContent = !total
      ? status
      : total < 5
        ? `${status} · 答對 ${correct} 題`
        : `${status} · ${correct} / ${total} 題 · ${accuracy}%`;
    heading.append(name, value);

    const track = document.createElement('div');
    track.className = 'stat-track';
    track.setAttribute('role', 'progressbar');
    track.setAttribute('aria-label', `${progressLabel}熟悉度`);
    track.setAttribute('aria-valuemin', '0');
    track.setAttribute('aria-valuemax', '100');
    track.setAttribute('aria-valuenow', String(progress));
    const fill = document.createElement('span');
    fill.className = 'stat-fill';
    fill.style.width = `${progress}%`;
    track.appendChild(fill);
    row.append(heading, track);
    if (isNew) {
      const dot = document.createElement('span');
      dot.className = 'tab-reminder-dot';
      dot.setAttribute('role', 'img');
      dot.setAttribute('aria-label', '新開始統計');
      dot.title = '新開始統計';
      row.appendChild(dot);
    }
    return row;
  };

  topicModules.forEach((topic) => {
    const group = document.createElement('section');
    group.className = 'topic-stat-group';
    group.setAttribute('aria-label', `${topic.title}主題熟悉度`);

    const groupHeader = document.createElement('div');
    groupHeader.className = 'topic-stat-group-heading';
    const title = document.createElement('h4');
    title.textContent = topic.title;
    const unitCount = document.createElement('span');
    unitCount.textContent = `${topic.lessons.length} 個單元`;
    groupHeader.append(title, unitCount);
    group.appendChild(groupHeader);

    const topicAttempts = history.filter((attempt) => attempt.topic === topic.id);
    group.appendChild(createFamiliarityRow('總熟悉度', topicAttempts, true, `${topic.title}整體`, newTopics.has(topic.id)));

    const lessonList = document.createElement('div');
    lessonList.className = 'topic-stat-subunits';
    topic.lessons.forEach((lesson) => {
      const lessonAttempts = topicAttempts.filter((attempt) => attempt.topicLesson === lesson.id);
      lessonList.appendChild(createFamiliarityRow(lesson.title, lessonAttempts));
    });
    group.appendChild(lessonList);

    container.appendChild(group);
  });
}

function getKanaFeatures(item) {
  return [item.tag || 'seion', item.voicing].filter(Boolean);
}

function getEnabledFeatures() {
  const enabled = new Set(['seion']);
  [
    ['voiced', 'includeVoiced'],
    ['halfVoiced', 'includeHalfVoiced'],
    ['longVowel', 'includeLongVowel'],
    ['sokuon', 'includeSokuon'],
    ['yoon', 'includeYoon']
  ].forEach(([feature, id]) => {
    if (document.getElementById(id).checked) enabled.add(feature);
  });
  return enabled;
}

function getFilteredKana(enabledFeatures) {
  const selectedFamily = document.querySelector('input[name="kanaFamily"]:checked')?.value;

  return allKana.filter((item) => (
    item.type === selectedFamily &&
    item.tag !== 'longVowel' &&
    item.tag !== 'sokuon' &&
    getKanaFeatures(item).every((feature) => enabledFeatures.has(feature))
  ));
}

function toKatakana(text) {
  return Array.from(text, (character) => {
    const codePoint = character.codePointAt(0);
    return codePoint >= 0x3041 && codePoint <= 0x3096
      ? String.fromCodePoint(codePoint + 0x60)
      : character;
  }).join('');
}

function getKanaVowel(item) {
  if (item.tag === 'longVowel' || item.tag === 'sokuon') return null;
  return item.romaji.match(/[aiueo]$/)?.[0] || null;
}

function isLongVowelExtension(previousVowel, item) {
  if (!previousVowel || item.tag || !/^[aiueo]$/.test(item.romaji)) return false;
  return item.romaji === previousVowel ||
    (previousVowel === 'e' && item.romaji === 'i') ||
    (previousVowel === 'o' && item.romaji === 'u');
}

function analyzeKana(text) {
  const tokens = [];
  let index = 0;
  let previousVowel = null;

  while (index < text.length) {
    const kana = kanaSymbolsByLength.find((symbol) => text.startsWith(symbol, index));
    if (!kana) {
      previousVowel = null;
      index += String.fromCodePoint(text.codePointAt(index)).length;
      continue;
    }

    const item = allKana.find((entry) => entry.kana === kana);
    if (item.tag === 'longVowel') {
      tokens.push({ kana, features: ['longVowel'] });
    } else if (isLongVowelExtension(previousVowel, item)) {
      tokens.push({ kana, features: ['longVowel'] });
      previousVowel = null;
    } else {
      tokens.push({ kana, features: getKanaFeatures(item) });
      previousVowel = getKanaVowel(item);
    }

    index += kana.length;
  }

  return tokens;
}

function buildQuestionPool() {
  const enabledFeatures = getEnabledFeatures();
  const filtered = getFilteredKana(enabledFeatures);
  const questionMode = document.getElementById('questionMode').value;
  const questionType = document.getElementById('questionType').value;
  const selectedFamily = document.querySelector('input[name="kanaFamily"]:checked').value;

  const charPool = filtered.map((item) => ({
    answer: item.kana,
    altAnswer: item.romaji,
    kind: 'char',
    family: item.type,
    features: getKanaFeatures(item),
    kanaTargets: [item.kana]
  }));

  const regularWordPool = sampleWords.map((item) => {
    const answer = selectedFamily === 'katakana'
      ? item.katakana || toKatakana(item.answer)
      : item.answer;
    const kanaTokens = analyzeKana(answer);

    return {
      answer,
      altAnswer: item.romaji,
      meaning: item.meaning,
      kind: 'word',
      family: selectedFamily,
      features: [...new Set(kanaTokens.flatMap((token) => token.features))],
      kanaTargets: [...new Set(kanaTokens.map((token) => token.kana))]
    };
  }).filter((word) => word.features.every((feature) => enabledFeatures.has(feature)));
  const topicWordPool = topicModules.flatMap((topic) => topic.lessons.flatMap((lesson) => lesson.items.map((item) => ({
    answer: item.japanese,
    altAnswer: item.romaji,
    katakanaReading: item.reading ? toKatakana(item.reading) : '',
    meaning: item.meaning,
    kind: 'word',
    family: 'topic',
    displayFamily: selectedFamily,
    topic: topic.id,
    topicLesson: lesson.id,
    features: [],
    kanaTargets: []
  }))));
  const wordSource = document.getElementById('questionWordSource').value;
  const wordPool = wordSource === 'sample'
    ? regularWordPool
    : wordSource === 'topics'
      ? topicWordPool
      : [...regularWordPool, ...topicWordPool];

  let pool = [];

  if (questionType === 'char') pool = charPool;
  if (questionType === 'word') pool = wordPool;
  if (questionType === 'mixed') pool = shuffleArray([...charPool, ...wordPool]);

  if (questionMode === 'listen') {
    return pool.map((item) => ({ ...item, mode: 'listen' }));
  }

  if (questionMode === 'read') {
    return pool.map((item) => ({ ...item, mode: 'read' }));
  }

  if (questionMode === 'hear') {
    return pool.map((item) => ({ ...item, mode: 'hear' }));
  }

  return pool.map((item) => ({
    ...item,
    mode: ['listen', 'read', 'hear'][Math.floor(Math.random() * 3)]
  }));
}

function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildChoices(question, pool) {
  const previousAttempt = getLatestQuestionAttempt(question);
  const previousWrongChoice = previousAttempt && !previousAttempt.correct ? previousAttempt.selectedAnswer : null;
  const getChoiceText = (item) => (question.mode === 'read' ? item.altAnswer : item.answer);
  const correctChoice = getChoiceText(question);
  const isHomophone = (item) => question.mode !== 'read' &&
    item.altAnswer === question.altAnswer &&
    item.answer !== question.answer;
  const homophoneAnswers = new Set(pool.filter(isHomophone).map((item) => item.answer));

  const choices = [correctChoice];
  if (typeof previousWrongChoice === 'string' && previousWrongChoice !== correctChoice && !homophoneAnswers.has(previousWrongChoice)) {
    choices.push(previousWrongChoice);
  }

  const candidates = [...new Set(pool
    .filter((item) => item.kind === question.kind && !isHomophone(item))
    .map(getChoiceText)
    .filter(Boolean))]
    .filter((choice) => !choices.includes(choice));
  choices.push(...shuffleArray(candidates).slice(0, Math.max(0, 4 - choices.length)));

  return shuffleArray(choices);
}

function startPractice() {
  const pool = buildQuestionPool();
  if (!pool.length) {
    document.getElementById('feedback').textContent = '請至少勾選一種範圍。';
    document.getElementById('feedback').className = 'feedback error';
    return;
  }

  state.questionPool = pool;
  state.questionList = shuffleArray(pool).slice(0, 10);
  state.fastWrongStreak = 0;
  state.sessionStartedAt = Date.now();
  state.questionIndex = 0;
  state.answers = [];
  renderQuestion();
  document.getElementById('practiceCard').classList.remove('hidden');
}

function renderQuestion() {
  const practiceCard = document.getElementById('practiceCard');
  const practiceContent = document.getElementById('practiceContent');
  const sessionSummary = document.getElementById('sessionSummary');
  const promptText = document.getElementById('promptText');
  const answerOptions = document.getElementById('answerOptions');
  const feedback = document.getElementById('feedback');
  const nextButton = document.getElementById('nextQuestion');

  if (state.questionIndex >= state.questionList.length) {
    document.getElementById('questionProgress').textContent = `已完成 ${state.questionList.length} 題`;
    practiceContent.classList.add('hidden');
    sessionSummary.classList.remove('hidden');
    renderSessionSummary();
    recordPracticeSessionComplete('kana', state.answers, state.sessionStartedAt);
    practiceCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return;
  }

  practiceContent.classList.remove('hidden');
  sessionSummary.classList.add('hidden');
  document.getElementById('questionProgress').textContent = `第 ${state.questionIndex + 1} / ${state.questionList.length} 題`;

  const question = state.questionList[state.questionIndex];
  state.currentQuestion = question;
  state.questionShownAt = performance.now();
  updatePreviousMissBadge(question, 'promptPreviousMiss');

  if (question.mode === 'listen') {
    promptText.textContent = '聽音';
  } else if (question.mode === 'hear') {
    promptText.textContent = question.altAnswer;
  } else {
    const hasKanji = /[\u3400-\u4DBF\u4E00-\u9FFF]/.test(question.answer);
    const shouldShowKatakanaReading = question.kind === 'word' &&
      question.displayFamily === 'katakana' &&
      hasKanji &&
      question.katakanaReading;
    promptText.textContent = shouldShowKatakanaReading
      ? `${question.answer}（${question.katakanaReading}）`
      : question.answer;
  }

  feedback.textContent = '-';
  feedback.className = 'feedback';
  nextButton.textContent = '下一題';
  nextButton.classList.add('hidden');

  const choices = buildChoices(question, state.questionPool);
  answerOptions.innerHTML = '';

  choices.forEach((choice) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-button';
    button.textContent = choice;
    button.addEventListener('click', () => handleAnswer(button, choice));
    answerOptions.appendChild(button);
  });

  if (question.mode === 'hear' || question.mode === 'listen') {
    playText(question.answer);
  }
}

function renderSessionSummary() {
  const correctCount = state.answers.filter((answer) => answer.correct).length;
  const summaryRows = document.getElementById('summaryRows');
  document.getElementById('sessionScore').textContent = `答對 ${correctCount} / ${state.questionList.length} 題`;
  summaryRows.innerHTML = '';

  state.answers.forEach(({ question, selected, correct }, index) => {
    const row = document.createElement('tr');
    const correctAnswer = question.mode === 'read' ? question.altAnswer : question.answer;
    const resultText = correct ? '答對' : `答錯，正解：${correctAnswer}`;
    const cells = [
      question.answer,
      question.altAnswer || '—',
      question.kind === 'word' ? question.meaning : '—',
      selected,
      resultText
    ];

    cells.forEach((text, cellIndex) => {
      const cell = document.createElement(cellIndex === 0 ? 'th' : 'td');
      cell.textContent = text;
      if (cellIndex === 0) cell.scope = 'row';
      if (cellIndex === 4) cell.className = correct ? 'summary-result correct' : 'summary-result wrong';
      row.appendChild(cell);
    });

    row.dataset.question = String(index + 1);
    summaryRows.appendChild(row);
  });
}

function loadPracticeHistory() {
  try {
    const history = JSON.parse(localStorage.getItem(practiceHistoryKey) || '[]');
    return Array.isArray(history) ? history : [];
  } catch {
    return [];
  }
}

function getQuestionId(question) {
  return JSON.stringify([
    question.topic || null,
    question.topicLesson || null,
    question.kind || null,
    question.family || null,
    question.answer ?? question.japanese ?? null,
    question.direction || question.mode || null
  ]);
}

function getLatestQuestionAttempt(question) {
  const questionId = getQuestionId(question);
  const history = loadPracticeHistory();

  for (let index = history.length - 1; index >= 0; index -= 1) {
    if (history[index].questionId === questionId) return history[index];
  }

  return null;
}

function updatePreviousMissBadge(question, badgeId) {
  const previousAttempt = getLatestQuestionAttempt(question);
  document.getElementById(badgeId).classList.toggle(
    'hidden',
    !previousAttempt || previousAttempt.correct
  );
}

function updateStatsReminder() {
  const button = document.querySelector('.tab-button[data-tab="stats"]');
  const dot = button?.querySelector('.tab-reminder-dot');
  if (!button || !dot) return;
  const hasNewTopic = state.currentTab !== 'stats' && loadStoredStringSet(newTopicStatsKey).size > 0;
  dot.classList.toggle('hidden', !hasNewTopic);
  button.setAttribute('aria-label', hasNewTopic ? '統計（有新主題開始統計熟悉度）' : '統計');
}

function markNewTopicStats(topicId) {
  const newTopics = loadStoredStringSet(newTopicStatsKey);
  newTopics.add(topicId);
  try {
    localStorage.setItem(newTopicStatsKey, JSON.stringify([...newTopics]));
  } catch {}
  updateStatsReminder();
}

function savePracticeAttempt(question, correct, selectedAnswer) {
  state.practiceVisitAnswered = true;
  const history = loadPracticeHistory();
  const isFirstTopicAttempt = Boolean(question.topic) && !history.some((attempt) => attempt.topic === question.topic);
  history.push({
    timestamp: Date.now(),
    correct,
    questionId: getQuestionId(question),
    selectedAnswer,
    kind: question.kind,
    family: question.family,
    mode: question.direction || question.mode,
    topic: question.topic || null,
    topicLesson: question.topicLesson || null,
    features: question.features || [],
    kanaTargets: question.kanaTargets || []
  });

  try {
    localStorage.setItem(practiceHistoryKey, JSON.stringify(history));
  } catch {
    return;
  }
  if (isFirstTopicAttempt) markNewTopicStats(question.topic);
  checkAchievements();
}

function renderStatisticBars(container, rows, emptyMessage) {
  container.innerHTML = '';
  if (!rows.length) {
    const empty = document.createElement('p');
    empty.className = 'stat-empty-message';
    empty.textContent = emptyMessage;
    container.appendChild(empty);
    return;
  }

  rows.forEach(({ label, correct, total }) => {
    const row = document.createElement('div');
    row.className = 'stat-row';

    const heading = document.createElement('div');
    heading.className = 'stat-row-heading';
    const name = document.createElement('span');
    name.className = 'stat-row-label';
    name.textContent = label;
    const value = document.createElement('span');
    value.className = 'stat-row-value';
    const accuracy = total ? Math.round((correct / total) * 100) : 0;
    value.textContent = total ? `${correct} / ${total} 題 · ${accuracy}%` : '尚無題數';
    heading.append(name, value);

    const track = document.createElement('div');
    track.className = 'stat-track';
    track.setAttribute('role', 'progressbar');
    track.setAttribute('aria-label', `${label}答對率`);
    track.setAttribute('aria-valuemin', '0');
    track.setAttribute('aria-valuemax', '100');
    track.setAttribute('aria-valuenow', String(accuracy));
    const fill = document.createElement('span');
    fill.className = 'stat-fill';
    fill.style.width = `${accuracy}%`;
    track.appendChild(fill);

    row.append(heading, track);
    container.appendChild(row);
  });
}

function renderStatistics() {
  const allAttempts = loadPracticeHistory();
  const selectedPeriod = document.getElementById('statsPeriod').value;
  const selectedKind = document.getElementById('statsQuestionType').value;
  const selectedFamily = document.getElementById('statsKanaFamily').value;
  const cutoff = selectedPeriod === '7d' ? Date.now() - 7 * 24 * 60 * 60 * 1000 : 0;
  const periodAttempts = allAttempts.filter((attempt) => attempt.timestamp >= cutoff);
  const dateRange = document.getElementById('statsDateRange');
  if (periodAttempts.length) {
    const timestamps = periodAttempts.map((attempt) => attempt.timestamp);
    const dateFormatter = new Intl.DateTimeFormat('zh-TW', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
    const firstDate = dateFormatter.format(new Date(Math.min(...timestamps)));
    const lastDate = dateFormatter.format(new Date(Math.max(...timestamps)));
    dateRange.textContent = firstDate === lastDate
      ? `統計區間：${firstDate}`
      : `統計區間：${firstDate} 至 ${lastDate}`;
  } else {
    dateRange.textContent = '統計區間：目前沒有答題紀錄';
  }
  const topicAttempts = periodAttempts.filter((attempt) => attempt.topic);
  renderTopicStatistics(topicAttempts);
  const attempts = allAttempts.filter((attempt) => (
    attempt.timestamp >= cutoff &&
    !attempt.topic &&
    (selectedKind === 'all' || attempt.kind === selectedKind) &&
    (selectedFamily === 'all' || attempt.family === selectedFamily)
  ));
  const empty = document.getElementById('statsEmpty');
  const content = document.getElementById('statsContent');
  document.getElementById('clearStatistics').disabled = allAttempts.length === 0;

  if (!attempts.length) {
    empty.textContent = topicAttempts.length
      ? '目前沒有符合條件的常規練習紀錄；主題熟悉度顯示於下方。'
      : allAttempts.length
      ? '目前篩選條件下沒有答題紀錄。'
      : '尚無答題紀錄。完成練習後，統計會顯示在這裡。';
    empty.classList.remove('hidden');
    content.classList.add('hidden');
    return;
  }

  empty.classList.add('hidden');
  content.classList.remove('hidden');
  const correctCount = attempts.filter((attempt) => attempt.correct).length;
  document.getElementById('overallAccuracy').textContent = `${Math.round((correctCount / attempts.length) * 100)}%`;
  document.getElementById('overallCount').textContent = `${correctCount} / ${attempts.length}`;

  const featureCounts = new Map(statisticFeatures.map((feature) => [feature.key, { correct: 0, total: 0 }]));
  const kanaCounts = new Map();

  attempts.forEach((attempt) => {
    [...new Set(attempt.features || [])].forEach((feature) => {
      const count = featureCounts.get(feature);
      if (count) {
        count.total += 1;
        if (attempt.correct) count.correct += 1;
      }
    });

    [...new Set(attempt.kanaTargets || [])].forEach((kana) => {
      const count = kanaCounts.get(kana) || { correct: 0, total: 0 };
      count.total += 1;
      if (attempt.correct) count.correct += 1;
      kanaCounts.set(kana, count);
    });
  });

  renderStatisticBars(
    document.getElementById('featureStatistics'),
    statisticFeatures.map((feature) => ({ label: feature.label, ...featureCounts.get(feature.key) })),
    '目前沒有符合條件的音類紀錄。'
  );
  renderKanaStatistics(document.getElementById('kanaStatistics'), kanaCounts, selectedFamily);
}

function chunkArray(items, size) {
  const chunks = [];
  for (let index = 0; index < items.length; index += size) {
    chunks.push(items.slice(index, index + size));
  }
  return chunks;
}

function createKanaStatCell(item, kanaCounts) {
  const cell = document.createElement('div');
  cell.className = 'kana-stat-cell';
  if (!item) {
    cell.classList.add('is-blank');
    cell.setAttribute('aria-hidden', 'true');
    return cell;
  }

  const count = kanaCounts.get(item.kana);
  const accuracy = count ? Math.round((count.correct / count.total) * 100) : null;
  const level = accuracy === null ? 'none' : accuracy >= 80 ? 'good' : accuracy >= 60 ? 'mid' : 'low';
  cell.classList.add(`level-${level}`);
  const description = count
    ? `${item.kana}：答對 ${count.correct} / ${count.total} 題，${accuracy}%`
    : `${item.kana}：尚無紀錄`;
  cell.title = description;
  cell.setAttribute('role', 'img');
  cell.setAttribute('aria-label', description);

  const kana = document.createElement('span');
  kana.className = 'kana-stat-kana';
  kana.lang = 'ja';
  kana.textContent = item.kana;
  const value = document.createElement('span');
  value.className = 'kana-stat-value';
  value.textContent = count ? `${accuracy}%` : '—';
  const detail = document.createElement('span');
  detail.className = 'kana-stat-detail';
  detail.textContent = count ? `${count.correct}/${count.total}` : '';
  cell.append(kana, value, detail);
  return cell;
}

function renderKanaStatistics(container, kanaCounts, selectedFamily) {
  container.innerHTML = '';
  const families = selectedFamily === 'all' ? ['hiragana', 'katakana'] : [selectedFamily];

  families.forEach((family) => {
    const familyKana = specialKana.filter((item) => item.type === family);
    const groups = [
      { title: '清音', columns: 5, rows: getKanaRows(family), alwaysShow: true },
      {
        title: '濁音・半濁音',
        columns: 5,
        rows: chunkArray(familyKana.filter((item) => item.tag === 'voiced' || item.tag === 'halfVoiced'), 5)
      },
      { title: '拗音', columns: 6, rows: chunkArray(familyKana.filter((item) => item.tag === 'yoon'), 6) },
      {
        title: '長音・促音',
        columns: 5,
        rows: [familyKana.filter((item) => item.tag === 'longVowel' || item.tag === 'sokuon')]
      }
    ];

    const block = document.createElement('section');
    block.className = 'kana-stats-family';
    const heading = document.createElement('h4');
    heading.textContent = family === 'katakana' ? '片假名' : '平假名';
    block.appendChild(heading);

    groups.forEach((group) => {
      const items = group.rows.flat();
      if (!group.alwaysShow && !items.some((item) => item && kanaCounts.has(item.kana))) return;

      const groupSection = document.createElement('div');
      groupSection.className = 'kana-stats-group';
      const groupTitle = document.createElement('h5');
      groupTitle.textContent = group.title;
      const grid = document.createElement('div');
      grid.className = 'kana-stats-grid';
      grid.style.setProperty('--kana-columns', String(group.columns));
      items.forEach((item) => grid.appendChild(createKanaStatCell(item, kanaCounts)));
      groupSection.append(groupTitle, grid);
      block.appendChild(groupSection);
    });

    container.appendChild(block);
  });
}

function clearPracticeHistory() {
  if (!loadPracticeHistory().length) return;
  if (!window.confirm('確定清除這台裝置儲存的所有練習統計嗎？')) return;

  try {
    localStorage.removeItem(practiceHistoryKey);
    localStorage.removeItem(newTopicStatsKey);
  } catch {
    return;
  }
  renderStatistics();
}

function handleAnswer(button, choice) {
  const answerButtons = [...document.querySelectorAll('#answerOptions .answer-button')];
  const correctAnswer = state.currentQuestion.mode === 'read' ? state.currentQuestion.altAnswer : state.currentQuestion.answer;
  const correct = choice === correctAnswer;
  state.answers.push({
    question: state.currentQuestion,
    selected: choice,
    correct
  });
  trackAnswerSpeed(state, correct);
  savePracticeAttempt(state.currentQuestion, correct, choice);

  answerButtons.forEach((btn) => {
    const isCorrect = btn.textContent === correctAnswer;
    btn.disabled = true;
    if (isCorrect) btn.classList.add('correct');
    if (!correct && btn === button) btn.classList.add('wrong');
  });

  const feedback = document.getElementById('feedback');
  if (correct) {
    feedback.textContent = '正確！';
    feedback.className = 'feedback success';
  } else {
    feedback.textContent = `答錯了，正確是：${correctAnswer}`;
    feedback.className = 'feedback error';
  }

  document.getElementById('nextQuestion').classList.remove('hidden');
  if (state.questionIndex === state.questionList.length - 1) {
    document.getElementById('nextQuestion').textContent = '查看本次摘要';
  }
}

function nextQuestion() {
  state.questionIndex += 1;
  renderQuestion();
}

function updateOtherTabReminder() {
  const otherTabButton = document.querySelector('.tab-button[data-tab="other"]');
  const reminderDot = otherTabButton?.querySelector('.tab-reminder-dot');
  if (!otherTabButton || !reminderDot) return;
  let visitedToday = false;
  try {
    visitedToday = localStorage.getItem(otherTabVisitedDateKey) === getLocalDateKey(new Date());
  } catch (error) {
    console.error('無法讀取「其他」分頁的每日提醒狀態。', error);
  }
  const hasNewAchievement = hasUnseenAchievements();
  reminderDot.classList.toggle('hidden', visitedToday && !hasNewAchievement);
  otherTabButton.setAttribute(
    'aria-label',
    hasNewAchievement ? '其他（有新成就）' : visitedToday ? '其他' : '其他（今天尚未查看）'
  );
}

function setupTabs() {
  updateOtherTabReminder();
  updateStatsReminder();
  window.addEventListener('pagehide', () => {
    if (state.currentTab !== 'stats') return;
    try {
      localStorage.removeItem(newTopicStatsKey);
    } catch {}
  });

  document.querySelectorAll('.tab-button').forEach((button) => {
    button.addEventListener('click', () => {
      const target = button.dataset.tab;
      if (state.currentTab === 'stats' && target !== 'stats') {
        try {
          localStorage.removeItem(newTopicStatsKey);
        } catch {}
      }
      if (state.currentTab === 'other' && target !== 'other' && state.otherSubtab === 'achievements') {
        clearUnseenAchievements();
      }
      if (state.currentTab === 'practice' && target !== 'practice' && !state.practiceVisitAnswered) {
        setAchievementFlag('justLooking');
        checkAchievements();
      }
      if (target === 'practice' && state.currentTab !== 'practice') state.practiceVisitAnswered = false;
      if (target === 'stats' && state.currentTab !== 'stats') bumpAchievementCounter('statsViews');
      state.currentTab = target;
      updateStatsReminder();

      if (target === 'other') {
        try {
          localStorage.setItem(otherTabVisitedDateKey, getLocalDateKey(new Date()));
        } catch (error) {
          console.error('無法儲存「其他」分頁的每日提醒狀態。', error);
        }
        updateOtherTabReminder();
        if (state.otherSubtab === 'achievements') renderAchievementGallery();
      }

      document.querySelectorAll('.tab-button').forEach((item) => item.classList.toggle('active', item === button));
      document.querySelectorAll('.tab-panel').forEach((panel) => {
        panel.classList.toggle('active', panel.id === target);
      });
      if (target === 'stats') renderStatsSubtab();
    });
  });
}

function getFortuneEntryKey(sectionId, text) {
  return `${sectionId}::${text}`;
}

function loadStoredStringSet(storageKey) {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return new Set(Array.isArray(stored) ? stored.filter((key) => typeof key === 'string') : []);
  } catch {
    return new Set();
  }
}

function loadFortuneCollection() {
  return loadStoredStringSet(fortuneCollectionKey);
}

function loadUnseenFortuneEntries() {
  return loadStoredStringSet(fortuneCollectionUnseenKey);
}

function getFortuneCollectionStartDate() {
  try {
    let started = localStorage.getItem(fortuneCollectionStartedKey);
    if (!started && loadFortuneCollection().size) {
      started = getLocalDateKey(new Date());
      localStorage.setItem(fortuneCollectionStartedKey, started);
    }
    return started;
  } catch {
    return null;
  }
}

function updateFortuneCollectionReminder() {
  const button = document.getElementById('openFortuneCollection');
  if (!button) return;
  const hasUnseen = loadUnseenFortuneEntries().size > 0;
  button.querySelector('.tab-reminder-dot').classList.toggle('hidden', !hasUnseen);
  button.setAttribute('aria-label', hasUnseen ? '開啟運勢圖鑑（有新解鎖的詞條）' : '開啟運勢圖鑑');
}

function recordFortuneUnlocks(keys) {
  const collection = loadFortuneCollection();
  const newKeys = new Set(keys.filter((key) => !collection.has(key)));
  if (!newKeys.size) return newKeys;

  const unseen = loadUnseenFortuneEntries();
  newKeys.forEach((key) => {
    collection.add(key);
    unseen.add(key);
  });
  try {
    if (!localStorage.getItem(fortuneCollectionStartedKey)) {
      localStorage.setItem(fortuneCollectionStartedKey, getLocalDateKey(new Date()));
    }
    localStorage.setItem(fortuneCollectionKey, JSON.stringify([...collection]));
    localStorage.setItem(fortuneCollectionUnseenKey, JSON.stringify([...unseen]));
  } catch (error) {
    console.error('無法儲存運勢圖鑑紀錄。', error);
  }
  updateFortuneCollectionReminder();
  return newKeys;
}

function createFortuneNewBadge() {
  const badge = document.createElement('span');
  badge.className = 'fortune-new-badge';
  badge.textContent = 'NEW';
  badge.title = '第一次抽到，已收進圖鑑';
  return badge;
}

function getFortuneCollectionSections(data) {
  const byStars = (entries) => [...entries].sort((first, second) => second.stars - first.stars);
  const sections = data.categories.map((category) => ({
    id: category.id,
    name: category.name,
    kind: 'category',
    entries: byStars(category.entries)
  }));

  sections.push({
    id: 'advice',
    name: '🎲今日忠告',
    kind: 'advice',
    entries: data.advice.map((text) => ({ text }))
  });

  (data.easterEggs || []).forEach((egg) => {
    if (egg.type === 'replace' && egg.category) {
      sections.push({
        id: egg.category.id,
        name: egg.category.name,
        kind: 'egg',
        variant: egg.category.id,
        entries: byStars(egg.category.entries || [])
      });
    } else if (egg.type === 'bonus') {
      sections.push({
        id: egg.id,
        name: egg.name,
        kind: 'egg',
        variant: 'invincible',
        entries: (egg.entries || []).map((text) => ({ text, stars: egg.stars }))
      });
    }
  });

  return sections;
}

function createFortuneCollectionItem(section, entry, unlocked, isUnseen) {
  const item = document.createElement('article');
  item.className = 'fortune-collection-item';
  if (unlocked && isUnseen) {
    const dot = document.createElement('span');
    dot.className = 'tab-reminder-dot fortune-collection-new-dot';
    dot.setAttribute('role', 'img');
    dot.setAttribute('aria-label', '新解鎖');
    dot.title = '新解鎖';
    item.appendChild(dot);
  }

  if (!unlocked) {
    item.classList.add('is-locked');
    item.setAttribute('aria-label', '尚未解鎖');
    item.innerHTML = '<span class="fortune-collection-placeholder" aria-hidden="true"><span></span><span></span><span></span></span><svg class="fortune-collection-lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="5" y="10.5" width="14" height="10" rx="2.5" /><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" /><path d="M12 14.5v2.5" /></svg>';
    return item;
  }

  if (section.variant === 'invincible') {
    item.classList.add('fortune-invincible-card');
  } else if (section.variant) {
    item.classList.add(`fortune-category-card--easter-${section.variant}`);
  }

  if (entry.stars) {
    const rating = document.createElement('p');
    rating.className = 'fortune-rating';
    if (entry.stars > 5) {
      rating.textContent = '★'.repeat(entry.stars);
      rating.setAttribute('aria-label', `${entry.stars} 顆星`);
    } else {
      rating.textContent = `${'★'.repeat(entry.stars)}${'☆'.repeat(5 - entry.stars)}`;
      rating.setAttribute('aria-label', `${entry.stars} 顆星，共五顆星`);
    }
    item.appendChild(rating);
  }

  const text = document.createElement('p');
  text.className = 'fortune-category-text';
  text.textContent = entry.text;
  item.appendChild(text);
  return item;
}

function setupFortuneCollection() {
  const openButton = document.getElementById('openFortuneCollection');
  const dialog = document.getElementById('fortuneCollectionDialog');
  const container = document.getElementById('fortuneCollectionSections');
  const progress = document.getElementById('fortuneCollectionProgress');
  const startedLabel = document.getElementById('fortuneCollectionStarted');
  const resetDialog = document.getElementById('fortuneResetDialog');
  if (!openButton || !dialog || !container || !progress || !startedLabel || !resetDialog) return;

  const render = () => {
    const data = window.fortuneData;
    container.innerHTML = '';
    if (!data || !Array.isArray(data.categories) || !Array.isArray(data.advice)) {
      progress.textContent = '抽籤資料不完整，請檢查 data/fortune-data.js。';
      return;
    }

    const unlocked = loadFortuneCollection();
    const unseen = loadUnseenFortuneEntries();
    const sections = getFortuneCollectionSections(data);
    let unlockedTotal = 0;
    let entryTotal = 0;
    let eggDividerAdded = false;

    sections.forEach((section) => {
      const unlockedCount = section.entries.filter((entry) => unlocked.has(getFortuneEntryKey(section.id, entry.text))).length;
      unlockedTotal += unlockedCount;
      entryTotal += section.entries.length;

      if (section.kind === 'egg' && !eggDividerAdded) {
        const divider = document.createElement('p');
        divider.className = 'fortune-collection-divider';
        divider.textContent = '彩蛋';
        container.appendChild(divider);
        eggDividerAdded = true;
      }

      const discovered = section.kind !== 'egg' || unlockedCount > 0;
      const sectionElement = document.createElement('section');
      sectionElement.className = 'fortune-collection-section';
      const heading = document.createElement('div');
      heading.className = 'fortune-collection-section-heading';
      const title = document.createElement('h3');
      title.textContent = discovered ? section.name : '？？？';
      const count = document.createElement('span');
      count.textContent = `${unlockedCount} / ${section.entries.length}`;
      heading.append(title, count);

      const grid = document.createElement('div');
      grid.className = 'fortune-collection-grid';
      section.entries.forEach((entry) => {
        const key = getFortuneEntryKey(section.id, entry.text);
        grid.appendChild(createFortuneCollectionItem(section, entry, unlocked.has(key), unseen.has(key)));
      });

      sectionElement.append(heading, grid);
      container.appendChild(sectionElement);
    });

    const percent = entryTotal ? Math.round((unlockedTotal / entryTotal) * 100) : 0;
    progress.textContent = `已解鎖 ${unlockedTotal} / ${entryTotal}（${percent}%）`;
    const started = getFortuneCollectionStartDate();
    const startedDate = started ? new Date(`${started}T00:00:00`) : null;
    startedLabel.textContent = startedDate && !Number.isNaN(startedDate.getTime())
      ? `開始記錄：${new Intl.DateTimeFormat('zh-TW', { year: 'numeric', month: 'long', day: 'numeric' }).format(startedDate)}`
      : '開始記錄：抽到第一則詞條時開始';
    document.getElementById('resetFortuneCollection').disabled = unlockedTotal === 0;
  };

  openButton.addEventListener('click', () => {
    render();
    dialog.showModal();
    container.scrollTop = 0;
  });
  document.getElementById('closeFortuneCollection').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    try {
      localStorage.removeItem(fortuneCollectionUnseenKey);
    } catch {}
    updateFortuneCollectionReminder();
  });
  updateFortuneCollectionReminder();

  document.getElementById('resetFortuneCollection').addEventListener('click', () => resetDialog.showModal());
  document.getElementById('cancelFortuneReset').addEventListener('click', () => resetDialog.close());
  resetDialog.addEventListener('click', (event) => {
    if (event.target === resetDialog) resetDialog.close();
  });
  document.getElementById('confirmFortuneReset').addEventListener('click', () => {
    try {
      localStorage.removeItem(fortuneCollectionKey);
      localStorage.removeItem(fortuneCollectionStartedKey);
      localStorage.removeItem(fortuneCollectionUnseenKey);
    } catch (error) {
      console.error('無法重置運勢圖鑑紀錄。', error);
    }
    resetDialog.close();
    render();
  });
}

const achievementIcons = {
  book: '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5Z" /><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3" />',
  pen: '<path d="M4 20l4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z" /><path d="m14 7 3 3" />',
  target: '<circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1" />',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2" /><path d="M3.5 10h17M8 3v4m8-4v4" />',
  compass: '<circle cx="12" cy="12" r="8.5" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />',
  dice: '<rect x="4" y="4" width="16" height="16" rx="3" /><circle cx="9" cy="9" r="1" /><circle cx="15" cy="15" r="1" /><circle cx="12" cy="12" r="1" />',
  collection: '<path d="M12 6.5C10.4 5.3 8.2 4.6 5.5 4.6H3.5v13.2h2c2.7 0 4.9.7 6.5 1.9 1.6-1.2 3.8-1.9 6.5-1.9h2V4.6h-2c-2.7 0-4.9.7-6.5 1.9Z" /><path d="M12 6.5v13.2" />',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" /><path d="M8 6H5.5a2.5 2.5 0 0 0 2.6 3.5M16 6h2.5a2.5 2.5 0 0 1-2.6 3.5M12 13v4m-4 3.5h8M10 17h4" />',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5" /><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3M12 14.5v2.5" />',
  mountain: '<path d="M3 20 9.5 9l4 6.5 2.5-3.5 5 8H3Z" />',
  flame: '<path d="M12 3c.8 3.2 5 5 5 10a5 5 0 0 1-10 0c0-2.3 1.2-3.8 2.3-4.8.2 1.7 1 2.8 2.2 3.3C11 8.6 11 5.8 12 3Z" />',
  repeat: '<path d="m17 2 3 3-3 3" /><path d="M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3" /><path d="M20 13v2a4 4 0 0 1-4 4H4" />',
  question: '<circle cx="12" cy="12" r="8.5" /><path d="M9.5 9.3a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.8-.9 1.5v.6" /><path d="M12 16.8v.2" />',
  droplet: '<path d="M12 3.5s6 6.3 6 10.5a6 6 0 0 1-12 0c0-4.2 6-10.5 6-10.5Z" />',
  cycle: '<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8" /><path d="M4 4v4h4" /><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16" /><path d="M20 20v-4h-4" />',
  archive: '<rect x="3" y="4" width="18" height="4.5" rx="1" /><path d="M5 8.5V19a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8.5M10 12.5h4" />',
  megaphone: '<path d="M3 10v4h4l11 5V5l-11 5H3Z" /><path d="m7 14 1.5 5h3L10 15M21 9v6" />',
  moon: '<path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />',
  sun: '<circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />',
  bolt: '<path d="M13 2.5 4.5 13.5h6.5l-1 8 8.5-11h-6.5l1-8Z" />',
  headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3" /><rect x="3" y="14" width="4.5" height="6.5" rx="1.5" /><rect x="16.5" y="14" width="4.5" height="6.5" rx="1.5" />',
  bulb: '<path d="M9 18h6m-5 3h4m-6.2-6.2a7 7 0 1 1 8.4 0c-.9.7-1.2 1.3-1.2 2.2h-6c0-.9-.3-1.5-1.2-2.2Z" />',
  crown: '<path d="m3 8 4.5 4L12 5l4.5 7L21 8l-2 11H5L3 8Z" />',
  star: '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.9L12 3.5Z" />',
  rain: '<path d="M7 15a4 4 0 1 1 .9-7.9A5 5 0 0 1 17.5 9 3 3 0 0 1 17 15H7Z" /><path d="m8.5 18-1 2.5m4.5-2.5-1 2.5m4.5-2.5-1 2.5" />',
  cross: '<circle cx="12" cy="12" r="8.5" /><path d="m9 9 6 6m0-6-6 6" />',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20Z" />',
  ear: '<path d="M7.5 9.5a4.5 4.5 0 1 1 9 0c0 3.2-3.2 3.7-3.2 6.5a2.6 2.6 0 0 1-5.1.6" /><path d="M10.2 9.8a1.8 1.8 0 1 1 3.4.9" />',
  badge: '<circle cx="12" cy="9" r="5.5" /><path d="m8.5 13.5-1.5 7 5-2.5 5 2.5-1.5-7" />',
  home: '<path d="M4 11 12 4l8 7" /><path d="M6 9.5V20h12V9.5M10 20v-5h4v5" />',
  wave: '<path d="M3 8c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 13c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 18c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />',
  chart: '<path d="M4 20V4M4 20h16" /><path d="M8 16v-4m4 4V8m4 8v-6" />',
  eye: '<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="2.8" />',
  hourglass: '<path d="M7 3h10M7 21h10M8 3v3.5a4 4 0 0 0 1.6 3.2L12 12l2.4-2.3A4 4 0 0 0 16 6.5V3M8 21v-3.5a4 4 0 0 1 1.6-3.2L12 12l2.4 2.3a4 4 0 0 1 1.6 3.2V21" />',
  alert: '<path d="M12 3.5 2.5 20h19L12 3.5Z" /><path d="M12 10v4.5M12 17.2v.3" />',
  burger: '<path d="M4 10a8 5 0 0 1 16 0H4Z" /><path d="M3.5 13.5h17M5 17h14a1 1 0 0 1-1 2.5H6A1 1 0 0 1 5 17Z" />',
  coffee: '<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z" /><path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5c-.6.8-.6 1.7 0 2.5m4-2.5c-.6.8-.6 1.7 0 2.5" />',
  search: '<circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" />',
  shuffle: '<path d="M3 7h4l10 10h4M3 17h4l3-3m4-4 3-3h4" /><path d="m18 4 3 3-3 3M18 14l3 3-3 3" />',
  bowl: '<path d="M3.5 11h17a8.5 8.5 0 0 1-17 0Z" /><path d="M9 4.5c-.6.9-.6 2 0 3m3-3c-.6.9-.6 2 0 3m3-3c-.6.9-.6 2 0 3" />',
  message: '<path d="M4.5 5h15a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 3.5V17h-1A1.5 1.5 0 0 1 3 15.5v-9A1.5 1.5 0 0 1 4.5 5Z" /><path d="M7.5 9.5h9m-9 3h6" />',
  clock: '<circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" />',
  cloud: '<path d="M7 18a4.5 4.5 0 1 1 1-8.9A5.5 5.5 0 0 1 18.5 11 3.5 3.5 0 0 1 17.5 18H7Z" />',
  exam: '<path d="M6 3h9l4 4v14H6V3Z" /><path d="M15 3v4h4" /><path d="m9.5 14 2 2 4-4" />',
  sword: '<path d="M14.5 3.5H20v5.5L9.5 19.5l-5-5L14.5 3.5Z" /><path d="m4 15.5 4.5 4.5M3 21l2.5-2.5" />',
  plane: '<path d="M21 4 3 11l7 2.5L12.5 21 21 4Z" /><path d="m10 13.5 4.5-4.5" />'
};

const achievementStateKey = 'kana-achievements-v1';
const achievementCountersKey = 'kana-achievement-counters-v1';
const achievementToastQueue = [];
let achievementToastActive = false;
let lastAudioText = '';
let sameAudioCount = 0;
const themeToggleTimes = [];
const sentenceRefreshTimes = [];

function loadJsonObject(storageKey) {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey) || 'null');
    return value && typeof value === 'object' && !Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
}

function saveJsonObject(storageKey, value) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(value));
  } catch (error) {
    console.error('無法儲存成就資料。', error);
  }
}

function loadAchievementState() {
  const state = loadJsonObject(achievementStateKey) || {};
  return {
    unlocked: state.unlocked && typeof state.unlocked === 'object' ? state.unlocked : {},
    unseen: Array.isArray(state.unseen) ? state.unseen : []
  };
}

function loadAchievementCounters() {
  const counters = loadJsonObject(achievementCountersKey) || {};
  counters.flags = counters.flags && typeof counters.flags === 'object' ? counters.flags : {};
  counters.fortuneDrawsByDate = counters.fortuneDrawsByDate && typeof counters.fortuneDrawsByDate === 'object' ? counters.fortuneDrawsByDate : {};
  return counters;
}

function updateAchievementCounters(update) {
  const counters = loadAchievementCounters();
  update(counters);
  saveJsonObject(achievementCountersKey, counters);
}

function setAchievementFlag(flag) {
  updateAchievementCounters((counters) => {
    counters.flags[flag] = true;
  });
}

function initializeAchievementCounters() {
  const existing = loadAchievementCounters();
  if (existing.initialized) return;
  const history = loadPracticeHistory();
  const kanaAttempts = history.filter((attempt) => !attempt.topic).length;
  const topicAttempts = history.length - kanaAttempts;
  const collection = loadFortuneCollection();
  const collectionHas = (prefix) => [...collection].some((key) => key.startsWith(`${prefix}::`));
  let savedAnnouncements = 0;
  try {
    savedAnnouncements = (JSON.parse(localStorage.getItem(savedAnnouncementMessagesKey) || '[]') || []).length;
  } catch {}

  updateAchievementCounters((counters) => {
    counters.initialized = true;
    counters.kanaSessions = counters.kanaSessions || (kanaAttempts ? Math.max(1, Math.floor(kanaAttempts / 10)) : 0);
    counters.topicSessions = counters.topicSessions || (topicAttempts ? Math.max(1, Math.floor(topicAttempts / 10)) : 0);
    counters.fortuneDraws = counters.fortuneDraws || (collection.size ? 1 : 0);
    counters.announcementsInserted = counters.announcementsInserted || savedAnnouncements;
    if (collectionHas('mystery')) counters.flags.mysteryDrawn = true;
    if (collectionHas('toilet')) counters.flags.toiletDrawn = true;
    if (collectionHas('invincible')) counters.flags.invincibleDrawn = true;
  });
}

function computeAchievementValues() {
  const history = loadPracticeHistory();
  const counters = loadAchievementCounters();
  const kanaAttempts = history.filter((attempt) => !attempt.topic);
  const hasFeature = (attempt, features) => (attempt.features || []).some((feature) => features.includes(feature));

  let streak = 0;
  let longestStreak = 0;
  history.forEach((attempt) => {
    streak = attempt.correct ? streak + 1 : 0;
    longestStreak = Math.max(longestStreak, streak);
  });

  const days = [...new Set(history.map((attempt) => getLocalDateKey(new Date(attempt.timestamp))))].sort();
  const longestDayStreak = getLongestDateStreak(days);
  const visitDates = [...new Set([...(counters.visitDates || []), ...days])].sort();

  const topicAttemptsOf = (topic) => history.filter((attempt) => attempt.topic === topic.id);
  const topicsStarted = topicModules.filter((topic) => topicAttemptsOf(topic).length).length;
  const masteredTopics = topicModules.filter((topic) => {
    const attempts = topicAttemptsOf(topic);
    return attempts.length >= 20 && attempts.filter((attempt) => attempt.correct).length / attempts.length >= 0.8;
  }).length;

  const collection = loadFortuneCollection();
  const sections = window.fortuneData ? getFortuneCollectionSections(window.fortuneData) : [];
  const sectionEntries = sections.map((section) => section.entries.map((entry) => collection.has(getFortuneEntryKey(section.id, entry.text))));
  const collectionTotal = sectionEntries.reduce((total, entries) => total + entries.length, 0);
  const collectionUnlocked = sectionEntries.reduce((total, entries) => total + entries.filter(Boolean).length, 0);
  const brianEntries = sections.flatMap((section) => section.entries
    .filter((entry) => /brian/i.test(entry.text))
    .map((entry) => collection.has(getFortuneEntryKey(section.id, entry.text))));

  return {
    kanaSessions: counters.kanaSessions || 0,
    kanaAnswered: kanaAttempts.length,
    kanaCorrect: kanaAttempts.filter((attempt) => attempt.correct).length,
    voicedAnswered: kanaAttempts.filter((attempt) => hasFeature(attempt, ['voiced', 'halfVoiced'])).length,
    yoonAnswered: kanaAttempts.filter((attempt) => hasFeature(attempt, ['yoon'])).length,
    totalAnswered: history.length,
    totalCorrect: history.filter((attempt) => attempt.correct).length,
    totalWrong: history.filter((attempt) => !attempt.correct).length,
    longestStreak,
    perfectSessions: counters.perfectSessions || 0,
    activeDays: days.length,
    longestDayStreak,
    topicSessions: counters.topicSessions || 0,
    topicsStarted,
    allTopicsStarted: topicsStarted === topicModules.length ? 1 : 0,
    masteredTopics,
    fortuneDraws: counters.fortuneDraws || 0,
    maxFortuneDrawsInDay: Math.max(counters.maxFortuneDrawsInDayRecord || 0, ...Object.values(counters.fortuneDrawsByDate)),
    collectionUnlocked,
    collectionPercent: collectionTotal ? Math.floor((collectionUnlocked / collectionTotal) * 100) : 0,
    completedCollectionSections: sectionEntries.filter((entries) => entries.length && entries.every(Boolean)).length,
    maxDrawsWithoutEgg: counters.maxDrawsWithoutEgg || 0,
    louisaDraws: counters.categoryDraws?.louisa || 0,
    brianEntriesComplete: brianEntries.length && brianEntries.every(Boolean) ? 1 : 0,
    announcementsInserted: counters.announcementsInserted || 0,
    audioPlays: counters.audioPlays || 0,
    visitDays: visitDates.length,
    longestVisitStreak: getLongestDateStreak(visitDates),
    statsViews: counters.statsViews || 0,
    sentenceReveals: counters.sentenceReveals || 0,
    sentenceRefreshes: counters.sentenceRefreshes || 0,
    achievementsUnlocked: Object.keys(loadAchievementState().unlocked).length,
    ...getUsageAchievementValues(),
    ...getExamAchievementValues(),
    flags: counters.flags
  };
}

function getLongestDateStreak(sortedDateKeys) {
  let streak = 0;
  let longest = 0;
  let previous = null;
  sortedDateKeys.forEach((day) => {
    const time = new Date(`${day}T00:00:00`).getTime();
    streak = previous !== null && Math.round((time - previous) / 86400000) === 1 ? streak + 1 : 1;
    longest = Math.max(longest, streak);
    previous = time;
  });
  return longest;
}

function bumpAchievementCounter(name) {
  updateAchievementCounters((counters) => {
    counters[name] = (counters[name] || 0) + 1;
  });
  checkAchievements();
}

function recordSiteVisit() {
  const today = getLocalDateKey(new Date());
  updateAchievementCounters((counters) => {
    const visits = new Set(counters.visitDates || []);
    loadPracticeHistory().forEach((attempt) => visits.add(getLocalDateKey(new Date(attempt.timestamp))));
    visits.add(today);
    counters.visitDates = [...visits].sort();
  });
}

function recordSentenceRefresh() {
  const now = Date.now();
  sentenceRefreshTimes.push(now);
  while (sentenceRefreshTimes.length > 20) sentenceRefreshTimes.shift();
  updateAchievementCounters((counters) => {
    counters.sentenceRefreshes = (counters.sentenceRefreshes || 0) + 1;
    if (sentenceRefreshTimes.length === 20 && now - sentenceRefreshTimes[0] <= 30000) counters.flags.indecisive = true;
  });
  checkAchievements();
}

function isAchievementMet(achievement, values) {
  const condition = achievement.condition || {};
  if (condition.flag) return Boolean(values.flags[condition.flag]);
  if (condition.value) return (values[condition.value] || 0) >= condition.target;
  return false;
}

function getAchievementIcon(achievement) {
  const category = window.achievementData.categories.find((item) => item.id === achievement.category);
  return achievement.icon || category?.icon || 'trophy';
}

function createAchievementIconElement(iconName) {
  const icon = document.createElement('span');
  icon.className = 'achievement-icon';
  icon.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${achievementIcons[iconName] || achievementIcons.trophy}</svg>`;
  return icon;
}

function checkAchievements({ backfill = false } = {}) {
  const data = window.achievementData;
  if (!data || !Array.isArray(data.achievements)) return [];
  const newlyUnlocked = [];
  for (let pass = 0; pass < 3; pass += 1) {
    const achievementState = loadAchievementState();
    const values = computeAchievementValues();
    const found = data.achievements.filter((achievement) => !achievementState.unlocked[achievement.id] && isAchievementMet(achievement, values));
    if (!found.length) break;
    const now = Date.now();
    found.forEach((achievement) => {
      achievementState.unlocked[achievement.id] = now;
      achievementState.unseen.push(achievement.id);
    });
    saveJsonObject(achievementStateKey, achievementState);
    newlyUnlocked.push(...found);
  }
  if (!newlyUnlocked.length) return newlyUnlocked;

  if ((backfill && newlyUnlocked.length > 1) || newlyUnlocked.length > 3) {
    enqueueAchievementToast({ icon: 'trophy', eyebrow: backfill ? '成就補發' : '達成成就', title: `已解鎖 ${newlyUnlocked.length} 個成就`, description: '到「其他 → 成就」查看。' });
  } else {
    newlyUnlocked.forEach((achievement) => {
      enqueueAchievementToast({
        icon: getAchievementIcon(achievement),
        eyebrow: achievement.hidden ? '解鎖隱藏成就' : '達成成就',
        title: achievement.name,
        description: achievement.description,
        secret: Boolean(achievement.hidden)
      });
    });
  }
  updateAchievementReminders();
  if (state.currentTab === 'other' && state.otherSubtab === 'achievements') renderAchievementGallery();
  return newlyUnlocked;
}

function enqueueAchievementToast(toast) {
  achievementToastQueue.push(toast);
  if (!achievementToastActive) showNextAchievementToast();
}

function showNextAchievementToast() {
  const container = document.getElementById('achievementToasts');
  if (achievementToastQueue.length > 2) {
    const merged = achievementToastQueue.splice(0).reduce((total, item) => total + (item.count || 1), 0);
    achievementToastQueue.push({ icon: 'trophy', eyebrow: '達成成就', title: `另外解鎖了 ${merged} 個成就`, description: '到「其他 → 成就」查看。', count: merged });
  }
  const toast = achievementToastQueue.shift();
  if (!container) return;
  if (!toast) {
    achievementToastActive = false;
    try {
      container.hidePopover();
    } catch {}
    return;
  }

  achievementToastActive = true;
  try {
    if (container.matches(':popover-open')) container.hidePopover();
    container.showPopover();
  } catch {}

  const element = document.createElement('button');
  element.type = 'button';
  element.className = `achievement-toast${toast.secret ? ' is-secret' : ''}`;
  element.setAttribute('aria-label', `${toast.eyebrow}：${toast.title}。點一下查看成就`);
  const text = document.createElement('span');
  text.className = 'achievement-toast-text';
  const eyebrow = document.createElement('span');
  eyebrow.className = 'achievement-toast-eyebrow';
  eyebrow.textContent = toast.eyebrow;
  const title = document.createElement('strong');
  title.textContent = toast.title;
  const description = document.createElement('span');
  description.className = 'achievement-toast-description';
  description.textContent = toast.description;
  text.append(eyebrow, title, description);
  element.append(createAchievementIconElement(toast.icon), text);
  element.addEventListener('click', () => {
    document.querySelectorAll('dialog[open]').forEach((dialog) => dialog.close());
    document.querySelector('.tab-button[data-tab="other"]').click();
    showOtherSubtab('achievements');
  });
  container.appendChild(element);
  requestAnimationFrame(() => requestAnimationFrame(() => element.classList.add('is-visible')));

  window.setTimeout(() => {
    element.classList.remove('is-visible');
    window.setTimeout(() => {
      element.remove();
      showNextAchievementToast();
    }, 450);
  }, 3600);
}

function recordPracticeSessionComplete(kind, answers, startedAt) {
  const correct = answers.filter((answer) => answer.correct).length;
  const now = new Date();
  const hour = now.getHours();
  const today = getLocalDateKey(now);
  const period = hour >= 5 && hour < 12 ? 'morning' : hour >= 12 && hour < 18 ? 'afternoon' : 'night';
  updateAchievementCounters((counters) => {
    const sessionKey = kind === 'kana' ? 'kanaSessions' : 'topicSessions';
    counters[sessionKey] = (counters[sessionKey] || 0) + 1;
    if (answers.length >= 5 && correct === answers.length) counters.perfectSessions = (counters.perfectSessions || 0) + 1;
    if (answers.length >= 5 && correct === 0) counters.flags.allWrong = true;
    if (hour >= 23 || hour < 4) counters.flags.nightOwl = true;
    if (hour >= 5 && hour < 7) counters.flags.earlyBird = true;
    if (hour === 3) counters.flags.krabbyPatty = true;
    if (startedAt && now.getTime() - startedAt > 30 * 60 * 1000) counters.flags.longSession = true;
    const periods = new Set(counters.sessionPeriods?.date === today ? counters.sessionPeriods.periods : []);
    periods.add(period);
    counters.sessionPeriods = { date: today, periods: [...periods] };
    if (periods.size === 3) counters.flags.threeMeals = true;
  });
  checkAchievements();
}

function trackAnswerSpeed(session, correct) {
  const elapsed = performance.now() - (session.questionShownAt || 0);
  session.fastWrongStreak = !correct && elapsed < 1000 ? (session.fastWrongStreak || 0) + 1 : 0;
  if (session.fastWrongStreak >= 5) setAchievementFlag('rapidWrong');
}

function recordFortuneDrawForAchievements({ categoryIds, hasBonus, starsList }) {
  const combo = [...categoryIds].sort().join('|');
  const today = getLocalDateKey(new Date());
  updateAchievementCounters((counters) => {
    counters.fortuneDraws = (counters.fortuneDraws || 0) + 1;
    counters.fortuneDrawsByDate = { [today]: (counters.fortuneDrawsByDate[today] || 0) + 1 };
    if (counters.lastFortuneCombo === combo) counters.flags.sameFortuneCombo = true;
    counters.lastFortuneCombo = combo;
    const hasEgg = hasBonus || categoryIds.includes('mystery') || categoryIds.includes('toilet');
    counters.drawsWithoutEgg = hasEgg ? 0 : (counters.drawsWithoutEgg || 0) + 1;
    counters.maxDrawsWithoutEgg = Math.max(counters.maxDrawsWithoutEgg || 0, counters.drawsWithoutEgg);
    counters.categoryDraws = counters.categoryDraws || {};
    categoryIds.forEach((id) => {
      counters.categoryDraws[id] = (counters.categoryDraws[id] || 0) + 1;
    });
    if (categoryIds.includes('mystery')) counters.flags.mysteryDrawn = true;
    if (categoryIds.includes('toilet')) counters.flags.toiletDrawn = true;
    if (hasBonus) counters.flags.invincibleDrawn = true;
    if (starsList.every((stars) => stars === 5)) counters.flags.chosenOne = true;
    if (starsList.every((stars) => stars === 1)) counters.flags.hellStart = true;
    counters.maxFortuneDrawsInDayRecord = Math.max(counters.maxFortuneDrawsInDayRecord || 0, counters.fortuneDrawsByDate[today]);
  });
  if (hasBonus) markUsageCrown();
  checkAchievements();
}

function recordAnnouncementInserted(message) {
  updateAchievementCounters((counters) => {
    counters.announcementsInserted = (counters.announcementsInserted || 0) + 1;
    if (/brian/i.test(message)) counters.flags.brianFan = true;
  });
  checkAchievements();
}

function recordThemeToggle() {
  const now = Date.now();
  themeToggleTimes.push(now);
  while (themeToggleTimes.length > 10) themeToggleTimes.shift();
  if (themeToggleTimes.length === 10 && now - themeToggleTimes[0] <= 10000) {
    setAchievementFlag('lightSwitch');
    checkAchievements();
  }
}

function recordAudioPlay(text) {
  sameAudioCount = text === lastAudioText ? sameAudioCount + 1 : 1;
  lastAudioText = text;
  updateAchievementCounters((counters) => {
    counters.audioPlays = (counters.audioPlays || 0) + 1;
    if (sameAudioCount >= 10) counters.flags.echo = true;
  });
  checkAchievements();
}

function renderAchievementGallery() {
  const container = document.getElementById('achievementList');
  const data = window.achievementData;
  if (!container || !data) return;
  const state = loadAchievementState();
  const values = computeAchievementValues();
  const unseen = new Set(state.unseen);
  const unlockedCount = data.achievements.filter((achievement) => state.unlocked[achievement.id]).length;
  const percent = data.achievements.length ? Math.round((unlockedCount / data.achievements.length) * 100) : 0;
  document.getElementById('achievementProgress').textContent = `已解鎖 ${unlockedCount} / ${data.achievements.length}（${percent}%）`;
  document.getElementById('resetAchievements').disabled = unlockedCount === 0;
  const dateFormatter = new Intl.DateTimeFormat('zh-TW', { year: 'numeric', month: '2-digit', day: '2-digit' });

  container.replaceChildren(...data.categories.map((category) => {
    const achievements = data.achievements.filter((achievement) => achievement.category === category.id);
    if (!achievements.length) return null;
    const section = document.createElement('section');
    section.className = 'achievement-section';
    const heading = document.createElement('div');
    heading.className = 'achievement-section-heading';
    const title = document.createElement('h4');
    title.append(createAchievementIconElement(category.icon), category.name);
    const count = document.createElement('span');
    count.textContent = `${achievements.filter((achievement) => state.unlocked[achievement.id]).length} / ${achievements.length}`;
    heading.append(title, count);

    const grid = document.createElement('div');
    grid.className = 'achievement-grid';
    achievements.forEach((achievement) => {
      const unlockedAt = state.unlocked[achievement.id];
      const concealed = achievement.hidden && !unlockedAt;
      const card = document.createElement('article');
      card.className = `achievement-card ${unlockedAt ? 'is-unlocked' : 'is-locked'}${achievement.hidden ? ' is-secret' : ''}`;
      card.appendChild(createAchievementIconElement(concealed ? 'lock' : getAchievementIcon(achievement)));
      const body = document.createElement('div');
      body.className = 'achievement-card-body';
      const name = document.createElement('h5');
      name.textContent = concealed ? '？？？' : achievement.name;
      const description = document.createElement('p');
      description.textContent = concealed ? (achievement.hint || '隱藏成就，達成條件未知。') : achievement.description;
      if (concealed) description.className = 'achievement-hint';
      body.append(name, description);

      const condition = achievement.condition || {};
      if (unlockedAt) {
        const date = document.createElement('p');
        date.className = 'achievement-date';
        date.textContent = `${dateFormatter.format(new Date(unlockedAt))} 解鎖`;
        body.appendChild(date);
      } else if (!concealed && condition.value && condition.target > 1) {
        const current = Math.min(values[condition.value] || 0, condition.target);
        const progress = document.createElement('div');
        progress.className = 'achievement-progress';
        const track = document.createElement('div');
        track.className = 'stat-track';
        track.setAttribute('role', 'progressbar');
        track.setAttribute('aria-label', `${achievement.name}進度`);
        track.setAttribute('aria-valuemin', '0');
        track.setAttribute('aria-valuemax', String(condition.target));
        track.setAttribute('aria-valuenow', String(current));
        const fill = document.createElement('span');
        fill.className = 'stat-fill';
        fill.style.width = `${(current / condition.target) * 100}%`;
        track.appendChild(fill);
        const label = document.createElement('span');
        label.textContent = `${current.toLocaleString('en-US')} / ${condition.target.toLocaleString('en-US')}`;
        progress.append(track, label);
        body.appendChild(progress);
      }
      card.appendChild(body);

      if (unseen.has(achievement.id)) {
        const dot = document.createElement('span');
        dot.className = 'tab-reminder-dot achievement-new-dot';
        dot.setAttribute('role', 'img');
        dot.setAttribute('aria-label', '新解鎖');
        card.appendChild(dot);
      }
      grid.appendChild(card);
    });

    section.append(heading, grid);
    return section;
  }).filter(Boolean));
}

function hasUnseenAchievements() {
  return loadAchievementState().unseen.length > 0;
}

function clearUnseenAchievements() {
  const achievementState = loadAchievementState();
  if (!achievementState.unseen.length) return;
  achievementState.unseen = [];
  saveJsonObject(achievementStateKey, achievementState);
  updateAchievementReminders();
}

function updateAchievementReminders() {
  const hasUnseen = hasUnseenAchievements();
  document.querySelector('#otherTabAchievements .tab-reminder-dot')?.classList.toggle('hidden', !hasUnseen);
  updateOtherTabReminder();
}

function showOtherSubtab(name) {
  if (state.otherSubtab === 'achievements' && name !== 'achievements') clearUnseenAchievements();
  state.otherSubtab = name;
  document.querySelectorAll('#other .other-subtab').forEach((button) => {
    const active = button.dataset.subtab === name;
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
  });
  document.getElementById('otherFortunePanel').classList.toggle('hidden', name !== 'fortune');
  document.getElementById('otherAchievementsPanel').classList.toggle('hidden', name !== 'achievements');
  if (name === 'achievements') renderAchievementGallery();
}

function setupAchievements() {
  document.querySelectorAll('#other .other-subtab').forEach((button) => {
    button.addEventListener('click', () => showOtherSubtab(button.dataset.subtab));
  });

  const resetDialog = document.getElementById('achievementResetDialog');
  document.getElementById('resetAchievements').addEventListener('click', () => resetDialog.showModal());
  document.getElementById('cancelAchievementReset').addEventListener('click', () => resetDialog.close());
  resetDialog.addEventListener('click', (event) => {
    if (event.target === resetDialog) resetDialog.close();
  });
  document.getElementById('confirmAchievementReset').addEventListener('click', () => {
    saveJsonObject(achievementStateKey, { unlocked: {}, unseen: [] });
    saveJsonObject(achievementCountersKey, { initialized: true, flags: {}, fortuneDrawsByDate: {} });
    resetDialog.close();
    updateAchievementReminders();
    checkAchievements({ backfill: true });
    renderAchievementGallery();
  });

  window.addEventListener('pagehide', () => {
    if (state.currentTab === 'other' && state.otherSubtab === 'achievements') clearUnseenAchievements();
  });

  recordSiteVisit();
  initializeAchievementCounters();
  checkAchievements({ backfill: true });
  updateAchievementReminders();
}

function setupDailyFortune() {
  const button = document.getElementById('drawFortune');
  const animation = document.getElementById('fortuneDrawAnimation');
  const status = document.getElementById('fortuneDrawStatus');
  const result = document.getElementById('fortuneResult');
  const error = document.getElementById('fortuneError');
  if (!button || !animation || !status || !result || !error) return;

  const data = window.fortuneData;
  const getRandomItem = (items) => items[Math.floor(Math.random() * items.length)];

  const getMatchingEntry = (category, stars) => {
    const matchingEntries = category.entries.filter((entry) => entry.stars === stars);
    if (matchingEntries.length === 0) {
      throw new Error(`${category.name}缺少 ${stars} 星詞條。`);
    }
    return getRandomItem(matchingEntries);
  };

  const createCategoryCard = ({ category, stars, entry }, isNew) => {
    const card = document.createElement('article');
    card.className = 'fortune-category-card';
    if (category.id === 'toilet' || category.id === 'mystery') {
      card.classList.add(`fortune-category-card--easter-${category.id}`);
    }

    const title = document.createElement('h3');
    title.textContent = category.name;
    if (isNew) title.appendChild(createFortuneNewBadge());

    const rating = document.createElement('p');
    rating.className = 'fortune-rating';
    rating.setAttribute('aria-label', `${stars} 顆星，共五顆星`);
    rating.textContent = `${'★'.repeat(stars)}${'☆'.repeat(5 - stars)}`;

    const text = document.createElement('p');
    text.className = 'fortune-category-text';
    text.textContent = entry.text;

    card.append(title, rating, text);
    return card;
  };

  const createInvincibleCard = (easterEgg, entry, isNew) => {
    const card = document.createElement('section');
    card.className = 'fortune-invincible-card';
    card.setAttribute('aria-label', '無敵運');

    const title = document.createElement('h3');
    title.textContent = easterEgg.name;
    if (isNew) title.appendChild(createFortuneNewBadge());

    const rating = document.createElement('p');
    rating.className = 'fortune-rating fortune-invincible-rating';
    rating.setAttribute('aria-label', '15 顆星，共十五顆星');
    rating.textContent = '★'.repeat(easterEgg.stars);

    const text = document.createElement('p');
    text.textContent = entry;

    card.append(title, rating, text);
    return card;
  };

  button.addEventListener('click', () => {
    if (!data || !Array.isArray(data.categories) || data.categories.length < 3
      || !Array.isArray(data.advice) || data.advice.length === 0
      || !Array.isArray(data.fortuneTiers)
      || !Number.isFinite(data.easterEggChance) || data.easterEggChance < 0 || data.easterEggChance > 1
      || !Array.isArray(data.easterEggs) || data.easterEggs.length === 0) {
      error.textContent = '抽籤資料不完整，請檢查 data/fortune-data.js。';
      error.classList.remove('hidden');
      return;
    }

    button.disabled = true;
    button.textContent = '抽籤中…';
    result.classList.add('hidden');
    error.classList.add('hidden');
    animation.classList.add('is-drawing');
    status.textContent = '正在為你抽出今日籤運…';

    window.setTimeout(() => {
      try {
        const shuffledCategories = [...data.categories];
        for (let index = shuffledCategories.length - 1; index > 0; index -= 1) {
          const swapIndex = Math.floor(Math.random() * (index + 1));
          [shuffledCategories[index], shuffledCategories[swapIndex]] =
            [shuffledCategories[swapIndex], shuffledCategories[index]];
        }

        const categoryResults = shuffledCategories.slice(0, 3).map((category) => {
          const stars = Math.floor(Math.random() * 5) + 1;
          return { category, stars, entry: getMatchingEntry(category, stars) };
        });

        let bonusResult = null;
        if (Math.random() < data.easterEggChance) {
          const invalidEgg = data.easterEggs.find((egg) => !Number.isFinite(egg.weight) || egg.weight <= 0
            || (egg.type === 'replace' && (!egg.category || !Array.isArray(egg.category.entries)))
            || (egg.type === 'bonus' && (!Array.isArray(egg.entries) || egg.entries.length === 0))
            || (egg.type !== 'replace' && egg.type !== 'bonus'));
          if (invalidEgg) throw new Error(`彩蛋「${invalidEgg.id}」資料不完整或權重無效。`);

          const totalWeight = data.easterEggs.reduce((total, egg) => total + egg.weight, 0);
          let weightedRoll = Math.random() * totalWeight;
          const selectedEgg = data.easterEggs.find((egg) => {
            weightedRoll -= egg.weight;
            return weightedRoll < 0;
          });
          if (!selectedEgg) throw new Error('無法依權重選出彩蛋。');

          if (selectedEgg.type === 'replace') {
            const replacedIndex = Math.floor(Math.random() * categoryResults.length);
            const stars = Math.floor(Math.random() * 5) + 1;
            categoryResults[replacedIndex] = {
              category: selectedEgg.category,
              stars,
              entry: getMatchingEntry(selectedEgg.category, stars)
            };
          } else {
            if (!Number.isInteger(selectedEgg.stars) || selectedEgg.stars !== 15) {
              throw new Error(`彩蛋「${selectedEgg.id}」必須固定為 15 星。`);
            }
            bonusResult = {
              egg: selectedEgg,
              entry: getRandomItem(selectedEgg.entries)
            };
          }
        }

        const score = categoryResults.reduce((total, item) => total + item.stars, 0)
          + (bonusResult ? bonusResult.egg.stars : 0);
        const level = bonusResult
          ? 'Brian'
          : data.fortuneTiers.find((item) => score >= item.min && score <= item.max)?.name;
        if (!level) throw new Error(`找不到總分 ${score} 對應的今日運勢等級。`);

        const advice = getRandomItem(data.advice);
        const categoryKeys = categoryResults.map((item) => getFortuneEntryKey(item.category.id, item.entry.text));
        const bonusKey = bonusResult ? getFortuneEntryKey(bonusResult.egg.id, bonusResult.entry) : null;
        const adviceKey = getFortuneEntryKey('advice', advice);
        const newKeys = recordFortuneUnlocks([...categoryKeys, ...(bonusKey ? [bonusKey] : []), adviceKey]);
        recordFortuneDrawForAchievements({
          categoryIds: categoryResults.map((item) => item.category.id),
          hasBonus: Boolean(bonusResult),
          starsList: categoryResults.map((item) => item.stars)
        });

        document.getElementById('fortuneLevel').textContent = level;
        const scoreElement = document.getElementById('fortuneScore');
        if (bonusResult) {
          const boldScore = document.createElement('strong');
          boldScore.textContent = score;
          scoreElement.replaceChildren('今日總分 ', boldScore, ' / 15');
        } else {
          scoreElement.textContent = `今日總分 ${score} / 15`;
        }
        const categoryContainer = document.getElementById('fortuneCategoryResults');
        categoryContainer.replaceChildren(...categoryResults.map((item, index) => createCategoryCard(item, newKeys.has(categoryKeys[index]))));
        const invincibleContainer = document.getElementById('fortuneInvincibleResult');
        if (bonusResult) {
          invincibleContainer.replaceChildren(createInvincibleCard(bonusResult.egg, bonusResult.entry, newKeys.has(bonusKey)));
          invincibleContainer.classList.remove('hidden');
        } else {
          invincibleContainer.replaceChildren();
          invincibleContainer.classList.add('hidden');
        }
        document.getElementById('fortuneAdvice').textContent = advice;
        document.getElementById('fortuneAdviceNew').classList.toggle('hidden', !newKeys.has(adviceKey));

        result.classList.remove('hidden');
        status.textContent = '籤詩已揭曉，不要不相信。';
      } catch (drawError) {
        error.textContent = `抽籤資料有誤：${drawError.message}`;
        error.classList.remove('hidden');
        status.textContent = '這次抽籤沒有完成，請檢查資料後再試一次。';
      } finally {
        animation.classList.remove('is-drawing');
        button.disabled = false;
        button.textContent = '再抽一次';
      }
    }, 1450);
  });
}

function setupChartType() {
  document.querySelectorAll('input[name="chartType"]').forEach((input) => {
    input.addEventListener('change', (event) => {
      buildChart(event.target.value);
    });
  });
}

function setupPracticeControls() {
  document.getElementById('startPractice').addEventListener('click', startPractice);
  document.getElementById('restartPractice').addEventListener('click', startPractice);
  document.getElementById('playPrompt').addEventListener('click', () => {
    if (state.currentQuestion) {
      playText(state.currentQuestion.answer);
    }
  });
  document.getElementById('nextQuestion').addEventListener('click', nextQuestion);
}

function setupStatisticsControls() {
  ['statsPeriod', 'statsQuestionType', 'statsKanaFamily'].forEach((id) => {
    document.getElementById(id).addEventListener('change', renderStatistics);
  });
  document.getElementById('clearStatistics').addEventListener('click', clearPracticeHistory);
}

const usageRecordKey = 'kana-usage-v1';
const usageCommentKey = 'kana-usage-comment-v1';
const usageLockKey = 'kana-usage-lock-v1';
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

function pickUsageComment(record) {
  const data = window.usageComments || {};
  const groups = data.groups || {};
  const limits = data.thresholds || {};
  const pickRandom = (items) => items[Math.floor(Math.random() * items.length)];
  const firstKey = Object.keys(record.days).sort()[0];
  const recentKeys = getRecentDateKeys(7).filter((key) => firstKey && key >= firstKey);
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
  if (averageMinutes < (limits.lowDailyMinutes ?? 5)) matched.push(groups.low);
  if (averageMinutes >= (limits.highDailyMinutes ?? 60)) matched.push(groups.high);
  if (total / 60 >= (limits.minMinutesForRatio ?? 3)) {
    if (idle / total >= (limits.idleRatio ?? 0.4)) matched.push(groups.idle);
    if (lateNight / total >= (limits.lateNightRatio ?? 0.3)) matched.push(groups.lateNight);
    const favorite = usageTabs.find((tab) => active && (tabSeconds[tab.id] || 0) / active >= (limits.favoriteTabRatio ?? 0.5));
    if (favorite) matched.push(groups.favorite?.[favorite.id]);
  }
  if (getCurrentVisitStreak(record) >= (limits.visitStreakDays ?? 5)) matched.push(groups.streak);

  const candidates = matched.filter((list) => Array.isArray(list) && list.length);
  const list = candidates.length ? pickRandom(candidates) : groups.normal;
  return Array.isArray(list) && list.length ? pickRandom(list) : '';
}

function getUsageComment(record) {
  // 每天 10:00 與 22:00 換一則；0–10 點仍沿用前一天 22:00 那則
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
  const stored = loadJsonObject(usageCommentKey);
  if (stored?.slot === slot && typeof stored.text === 'string' && stored.text) return stored.text;
  const text = pickUsageComment(record);
  saveJsonObject(usageCommentKey, { slot, text });
  return text;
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
    (byDate[key] = byDate[key] || []).push(achievement.name);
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
  return dateKeys.map((key) => {
    const day = record.days[key];
    if (day) return { key, kind: 'measured', tabs: day.tabs || {}, idle: day.idle || 0, firstOpen: day.firstOpen, crown: Boolean(day.crown) };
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
    if (achievementsByDate[day.key]) badges.appendChild(createUsageBadge('trophy', '當天解鎖成就'));
    if (day.crown) badges.appendChild(createUsageBadge('crown', '當天抽中無敵運'));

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
  if (achievementsByDate[day.key]) addLine(`解鎖成就：${achievementsByDate[day.key].join('、')}`, 'trophy');
  if (day.crown) addLine('抽中無敵運', 'crown');
  detail.replaceChildren(...lines);
}

function renderUsageStatistics() {
  const record = loadUsageRecord();
  const today = record.days[getLocalDateKey(new Date())];
  const todayTotal = getUsageTotalSeconds(today);
  const allTotal = Object.values(record.days).reduce((total, day) => total + getUsageTotalSeconds(day), 0);
  document.getElementById('usageComment').textContent = getUsageComment(record);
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

function showStatsSubtab(name) {
  state.statsSubtab = name;
  document.querySelectorAll('.stats-subtab').forEach((button) => {
    const active = button.dataset.subtab === name;
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
  });
  document.getElementById('statsPracticePanel').classList.toggle('hidden', name !== 'practice');
  document.getElementById('statsUsagePanel').classList.toggle('hidden', name !== 'usage');
  document.getElementById('statsExamPanel').classList.toggle('hidden', name !== 'exam');
  renderStatsSubtab();
}

function renderStatsSubtab() {
  if (state.statsSubtab === 'usage') renderUsageStatistics();
  else if (state.statsSubtab === 'exam') renderExamStatistics();
  else renderStatistics();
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

  document.querySelectorAll('.stats-subtab').forEach((button) => {
    button.addEventListener('click', () => showStatsSubtab(button.dataset.subtab));
  });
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
    } catch {}
    state.usageOpenDay = null;
    resetDialog.close();
    renderUsageStatistics();
  });
}

// ---- 考卷 ----
// 單字題整詞比對；句子題把正確答案切成「詞」，每個寫錯、漏寫或多寫的詞扣 1 分。姓氏不計分。
const topicExamResultsKey = 'kana-exam-results-v1';
const examWordCount = 12;
const examWordPoints = 5;
const examTranslateCount = 3;
const examTranslatePoints = 8;
const examListeningCount = 2;
const examListeningJapanesePoints = 5;
const examListeningChinesePoints = 3;
const examIgnoredCharacters = /[\s。、，,.．・？?！!「」『』〜～~…]/gu;
// 中文「那」分不出遠近，それ／あれ等互相算對；否定的ではありません／じゃありません也互相算對。
const examDemonstrativeGroups = [['それ', 'あれ'], ['その', 'あの'], ['そこ', 'あそこ'], ['そちら', 'あちら'], ['ではありません', 'じゃありません']];
// 樣板固定文字依這些詞切開（最長優先），其餘相連的字合成一個詞。
const examFixedWords = [
  'ありがとうございます', 'ではありません', 'じゃありません', 'ませんでした', 'ございます', 'ました', 'ません', 'ます', 'です',
  'から', 'まで', 'こそ', 'だれ', 'いつ', 'いくら', 'そう',
  'これ', 'それ', 'あれ', 'どれ', 'この', 'その', 'あの', 'どの', 'ここ', 'そこ', 'あそこ', 'どこ', 'こちら', 'そちら', 'あちら', 'どちら',
  'は', 'が', 'の', 'も', 'か', 'を', 'に', 'へ', 'で', 'と'
].sort((first, second) => second.length - first.length);
// 這些詞只在句首或標點後才算一個詞，避免「はいくら」被切成「はい／くら」。
const examChunkStartWords = ['あのう', 'いいえ', 'どうも', 'どうぞ', 'あとで', 'はい', 'でも'];
// 漢字後面的送り仮名＋ます形併成一個詞，例如 [分|わ]かりました → 分かりました；以助詞開頭的不併（[何|なに]もしません）。
const examVerbEndingPattern = /^(?![もはをがのへとでに])[ぁ-ゖ]{0,2}?(?:ませんでした|ました|ません|ます|まして)/u;

const topicExamState = {
  topic: null,
  questions: [],
  submitted: false,
  resultIndex: -1
};

function normalizeExamAnswer(text) {
  return String(text || '').normalize('NFKC').replace(examIgnoredCharacters, '');
}

function createExamToken(forms, segments, free = false) {
  return { forms: [...new Set(forms.map(normalizeExamAnswer).filter(Boolean))], segments, free };
}

function findExamFixedWord(text, index, atStart = false) {
  return (atStart && index === 0 && examChunkStartWords.find((candidate) => text.startsWith(candidate)))
    || examFixedWords.find((candidate) => text.startsWith(candidate, index));
}

// 漢字後面的送り仮名：ます形整段併入；其他最多併入 2 個假名（休み、歩いて、夕べ），遇到助詞等固定詞就停。
function getExamOkurigana(text) {
  const ending = text.match(examVerbEndingPattern);
  if (ending) return ending[0];
  let length = 0;
  while (length < 2 && /[ぁ-ゖ]/u.test(text[length] || '') && !findExamFixedWord(text, length)) length += 1;
  return text.slice(0, length);
}

// atStart：這段文字是否在句首或標點後（決定「はい」等詞能不能成立）。
function splitExamFixedText(text, atStart) {
  const tokens = [];
  text.split(examIgnoredCharacters).forEach((chunk, chunkIndex) => {
    const chunkAtStart = chunkIndex > 0 || atStart;
    let pending = '';
    let index = 0;
    while (index < chunk.length) {
      const word = findExamFixedWord(chunk, index, chunkAtStart && !pending);
      if (!word) {
        pending += chunk[index];
        index += 1;
        continue;
      }
      if (pending) tokens.push(pending);
      pending = '';
      tokens.push(word);
      index += word.length;
    }
    if (pending) tokens.push(pending);
  });
  return tokens.map((word) => {
    const group = examDemonstrativeGroups.find((items) => items.includes(word));
    return createExamToken(group || [word], [{ text: word }]);
  });
}

// 中文相同的詞互相算對，例如「課」可寫 授業 或 講義、「汽車」可寫 車 或 自動車（只用於中翻日）。
function getExamSlotSynonyms(pattern, values, pool) {
  return Object.fromEntries(Object.entries(pattern.slots).map(([key, definition]) => {
    const rule = typeof definition === 'object' && !Array.isArray(definition) ? definition : { category: definition };
    const word = values[key];
    const synonyms = [].concat(rule.category)
      .flatMap((category) => pool[category] || [])
      .filter((other) => other.zh === word.zh && other.japanese !== word.japanese);
    return [key, synonyms];
  }));
}

// 把樣板與填入的詞轉成作答行（對話每個「」一行），每行是一串詞。
function buildExamSentenceLines(template, values, synonyms = {}) {
  const lines = [[]];
  const currentLine = () => lines[lines.length - 1];
  const pushText = (text, atStart) => {
    text.split(/([「」])/).forEach((piece, index) => {
      if (piece === '「' || piece === '」') {
        if (currentLine().length) lines.push([]);
        return;
      }
      currentLine().push(...splitExamFixedText(piece, index > 0 || atStart));
    });
  };

  const pattern = /\{(\w+)(?::\w+)?\}|\[([^|\]]+)\|([^\]]+)\]/g;
  let lastIndex = 0;
  let match;
  while ((match = pattern.exec(template))) {
    pushText(template.slice(lastIndex, match.index), lastIndex === 0);
    lastIndex = pattern.lastIndex;
    const [, key, rubyText, rubyReading] = match;
    if (key) {
      const word = values[key];
      const token = createExamToken(
        [word, ...(synonyms[key] || [])].flatMap((option) => [option.japanese, option.reading]),
        [{ text: word.japanese, reading: word.reading, whole: word.isName }],
        Boolean(word.isName)
      );
      token.fallback = normalizeExamAnswer(word.reading || word.japanese);
      currentLine().push(token);
      continue;
    }
    const okurigana = getExamOkurigana(template.slice(lastIndex));
    lastIndex += okurigana.length;
    pattern.lastIndex = lastIndex;
    const segments = [{ text: rubyText, reading: rubyReading, whole: true }];
    if (okurigana) segments.push({ text: okurigana });
    currentLine().push(createExamToken([rubyText + okurigana, rubyReading + okurigana], segments));
  }
  pushText(template.slice(lastIndex), lastIndex === 0);
  return lines.filter((line) => line.length);
}

// 每個詞挑使用者實際寫的寫法（漢字或假名），再逐字比對，把差異歸到所屬的詞。
function gradeExamLine(tokens, answer) {
  const input = Array.from(normalizeExamAnswer(answer));
  const inputText = input.join('');
  const expected = [];
  const owners = [];
  tokens.forEach((token, tokenIndex) => {
    const written = token.forms
      .filter((form) => inputText.includes(form))
      .sort((first, second) => second.length - first.length)[0];
    Array.from(written || token.fallback || token.forms[token.forms.length - 1]).forEach((character) => {
      expected.push(character);
      owners.push(tokenIndex);
    });
  });

  const rows = expected.length + 1;
  const columns = input.length + 1;
  const distance = Array.from({ length: rows }, (_, row) => Array.from({ length: columns }, (_, column) => (row === 0 ? column : column === 0 ? row : 0)));
  for (let row = 1; row < rows; row += 1) {
    for (let column = 1; column < columns; column += 1) {
      const cost = expected[row - 1] === input[column - 1] ? 0 : 1;
      distance[row][column] = Math.min(distance[row - 1][column] + 1, distance[row][column - 1] + 1, distance[row - 1][column - 1] + cost);
    }
  }

  const wrong = new Set();
  let row = expected.length;
  let column = input.length;
  while (row > 0 || column > 0) {
    const same = row > 0 && column > 0 && expected[row - 1] === input[column - 1];
    if (row > 0 && column > 0 && distance[row][column] === distance[row - 1][column - 1] + (same ? 0 : 1)) {
      if (!same) wrong.add(owners[row - 1]);
      row -= 1;
      column -= 1;
    } else if (row > 0 && distance[row][column] === distance[row - 1][column] + 1) {
      wrong.add(owners[row - 1]);
      row -= 1;
    } else {
      wrong.add(owners[Math.max(row - 1, 0)]);
      column -= 1;
    }
  }
  const scoredWrong = [...wrong].filter((index) => !tokens[index].free);
  return { wrong: new Set(scoredWrong), deduction: scoredWrong.length };
}

function getExamWordQuestions(topic) {
  const topicIndex = topicModules.indexOf(topic);
  const sources = [topic, ...topicModules.slice(0, topicIndex).reverse()];
  const isUsable = (item) => !/[〜～。？?！!]/u.test(item.japanese) && (item.reading || item.japanese).length <= 8;
  const picked = [];
  const usedWords = new Set();
  const usedMeanings = new Set();
  sources.forEach((source) => {
    shuffleArray(source.lessons.flatMap((lesson) => lesson.items)).forEach((item) => {
      if (picked.length >= examWordCount || !isUsable(item) || usedWords.has(item.japanese) || usedMeanings.has(item.meaning)) return;
      usedWords.add(item.japanese);
      usedMeanings.add(item.meaning);
      picked.push({ item, source });
    });
  });

  const allItems = topicModules.flatMap((source) => source.lessons.flatMap((lesson) => lesson.items));
  return picked.map(({ item, source }) => ({
    type: 'word',
    item,
    sourceTitle: source === topic ? '' : source.title,
    accepted: new Set(allItems
      .filter((other) => other.meaning === item.meaning)
      .flatMap((other) => [other.japanese, other.reading])
      .map(normalizeExamAnswer)
      .filter(Boolean)),
    points: examWordPoints,
    score: 0
  }));
}

function pickExamSentences(topic, count, filter, avoidPatterns = new Set()) {
  const pool = getSentenceWordPool(topic);
  const patterns = shuffleArray((topic.sentencePatterns || []).filter(filter));
  const ordered = [...patterns.filter((pattern) => !avoidPatterns.has(pattern)), ...patterns.filter((pattern) => avoidPatterns.has(pattern))];
  // 樣板不夠時，同一個樣板可換詞重複出題。
  const sequence = [...ordered, ...shuffleArray(ordered), ...shuffleArray(ordered)];
  const picked = [];
  const seen = new Set();
  for (const pattern of sequence) {
    if (picked.length >= count) break;
    const values = fillSentencePattern(pattern, pool);
    if (!values) continue;
    const zh = renderSentenceChinese(pattern.zh, values);
    if (seen.has(zh)) continue;
    seen.add(zh);
    picked.push({ pattern, values, zh });
  }
  return picked;
}

function buildExamChineseChoices(topic, sentence) {
  const pool = getSentenceWordPool(topic);
  const choices = new Set([sentence.zh]);
  // 兩個干擾項用同一個樣板換詞（姓氏保留原本的，姓氏不計分），其餘取其他樣板。
  for (let attempt = 0; attempt < 16 && choices.size < 3; attempt += 1) {
    const values = fillSentencePattern(sentence.pattern, pool);
    if (!values) continue;
    Object.keys(values).forEach((key) => {
      if (sentence.values[key].isName) values[key] = sentence.values[key];
    });
    choices.add(renderSentenceChinese(sentence.pattern.zh, values));
  }
  const others = shuffleArray((topic.sentencePatterns || []).filter((pattern) => pattern !== sentence.pattern && !pattern.ja.includes('「')));
  for (const pattern of [...others, ...others]) {
    if (choices.size >= 4) break;
    const values = fillSentencePattern(pattern, pool);
    if (values) choices.add(renderSentenceChinese(pattern.zh, values));
  }
  return shuffleArray([...choices]);
}

function buildTopicExam(topic) {
  const translations = pickExamSentences(topic, examTranslateCount, () => true);
  const listenings = pickExamSentences(
    topic,
    examListeningCount,
    (pattern) => !pattern.ja.includes('「'),
    new Set(translations.map((sentence) => sentence.pattern))
  );
  const pool = getSentenceWordPool(topic);
  const translateQuestions = translations.map((sentence) => {
    const lines = buildExamSentenceLines(sentence.pattern.ja, sentence.values, getExamSlotSynonyms(sentence.pattern, sentence.values, pool));
    const zhLines = sentence.zh.match(/「[^」]*」/g);
    const prompts = lines.length > 1 && zhLines && zhLines.length === lines.length
      ? zhLines.map((line) => line.slice(1, -1))
      : [sentence.zh];
    return {
      type: 'translate',
      sentence,
      lines: lines.length === prompts.length ? lines.map((tokens, index) => ({ tokens, prompt: prompts[index] })) : [{ tokens: lines.flat(), prompt: sentence.zh }],
      points: examTranslatePoints,
      score: 0
    };
  });
  const listeningQuestions = listenings.map((sentence) => ({
    type: 'listening',
    sentence,
    speech: renderSentenceJapanese(document.createElement('p'), sentence.pattern.ja, sentence.values),
    lines: [{ tokens: buildExamSentenceLines(sentence.pattern.ja, sentence.values).flat(), prompt: '' }],
    choices: buildExamChineseChoices(topic, sentence),
    points: examListeningJapanesePoints + examListeningChinesePoints,
    japaneseScore: 0,
    chineseScore: 0,
    score: 0
  }));
  return [...getExamWordQuestions(topic), ...translateQuestions, ...listeningQuestions];
}

function loadTopicExamResults() {
  try {
    const parsed = JSON.parse(localStorage.getItem(topicExamResultsKey) || '{}');
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function saveTopicExamResults(results) {
  try {
    localStorage.setItem(topicExamResultsKey, JSON.stringify(results));
  } catch {}
}

function renderTopicExamRecord() {
  const record = document.getElementById('topicExamRecord');
  const results = loadTopicExamResults()[activeTopic.id] || [];
  if (!results.length) {
    record.textContent = '尚未考過';
    return;
  }
  const best = Math.max(...results.map((result) => result.score));
  record.textContent = `最高 ${best} 分 · 上次 ${results[results.length - 1].score} 分 · 共考 ${results.length} 次`;
}

function renderExamTokens(container, tokens, wrong = new Set()) {
  container.replaceChildren(...tokens.map((token, index) => {
    const span = document.createElement('span');
    span.className = `topic-exam-token${wrong.has(index) ? ' is-wrong' : ''}${token.free ? ' is-free' : ''}`;
    token.segments.forEach((segment) => {
      const parts = segment.whole ? [segment] : getFuriganaSegments(segment.text, segment.reading);
      parts.forEach((part) => {
        if (!part.reading || part.reading === part.text) {
          span.append(part.text);
          return;
        }
        const ruby = document.createElement('ruby');
        const annotation = document.createElement('rt');
        annotation.textContent = part.reading;
        ruby.append(part.text, annotation);
        span.appendChild(ruby);
      });
    });
    return span;
  }));
}

function createExamInput(label) {
  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'topic-exam-input';
  input.lang = 'ja';
  input.autocomplete = 'off';
  input.spellcheck = false;
  input.setAttribute('aria-label', label);
  return input;
}

function createExamSection(title, note) {
  const section = document.createElement('section');
  section.className = 'topic-exam-section-block';
  const heading = document.createElement('div');
  heading.className = 'topic-exam-section-heading';
  const h3 = document.createElement('h3');
  h3.textContent = title;
  const subtotal = document.createElement('span');
  subtotal.className = 'topic-exam-subtotal';
  subtotal.textContent = note;
  heading.append(h3, subtotal);
  section.appendChild(heading);
  return { section, subtotal };
}

function renderTopicExam() {
  const body = document.getElementById('topicExamBody');
  body.replaceChildren();
  const questions = topicExamState.questions;
  const words = questions.filter((question) => question.type === 'word');
  const translations = questions.filter((question) => question.type === 'translate');
  const listenings = questions.filter((question) => question.type === 'listening');
  let number = 0;

  const createQuestion = (question) => {
    number += 1;
    const element = document.createElement('div');
    element.className = `topic-exam-question topic-exam-question--${question.type}`;
    const marker = document.createElement('span');
    marker.className = 'topic-exam-number';
    marker.textContent = String(number);
    const content = document.createElement('div');
    content.className = 'topic-exam-question-content';
    const result = document.createElement('div');
    result.className = 'topic-exam-result hidden';
    element.append(marker, content);
    content.appendChild(result);
    question.element = element;
    question.resultElement = result;
    return { element, content, result };
  };

  if (words.length) {
    const { section } = createExamSection('一、單字中翻日', `${words.length} 題 · 每題 ${examWordPoints} 分`);
    words.forEach((question) => {
      const { element, content, result } = createQuestion(question);
      const prompt = document.createElement('p');
      prompt.className = 'topic-exam-prompt';
      prompt.textContent = question.item.meaning;
      if (question.sourceTitle) {
        const source = document.createElement('span');
        source.className = 'topic-exam-source';
        source.textContent = question.sourceTitle;
        prompt.appendChild(source);
      }
      question.input = createExamInput(`第 ${number} 題作答`);
      content.insertBefore(prompt, result);
      content.insertBefore(question.input, result);
      section.appendChild(element);
    });
    body.appendChild(section);
  }

  if (translations.length) {
    const { section } = createExamSection('二、句子中翻日', `${translations.length} 題 · 每題 ${examTranslatePoints} 分，錯一個詞扣 1 分`);
    translations.forEach((question) => {
      const { element, content, result } = createQuestion(question);
      question.lines.forEach((line, index) => {
        const row = document.createElement('div');
        row.className = 'topic-exam-line';
        if (question.lines.length > 1) {
          const speaker = document.createElement('span');
          speaker.className = 'topic-exam-speaker';
          speaker.textContent = String.fromCharCode(65 + index);
          row.appendChild(speaker);
        }
        const lineBody = document.createElement('div');
        lineBody.className = 'topic-exam-line-body';
        const prompt = document.createElement('p');
        prompt.className = 'topic-exam-prompt';
        prompt.textContent = line.prompt;
        line.input = createExamInput(`第 ${number} 題${question.lines.length > 1 ? ` ${String.fromCharCode(65 + index)} 欄` : ''}作答`);
        lineBody.append(prompt, line.input);
        row.appendChild(lineBody);
        content.insertBefore(row, result);
      });
      section.appendChild(element);
    });
    body.appendChild(section);
  }

  if (listenings.length) {
    const { section } = createExamSection('三、聽力', `${listenings.length} 題 · 日文 ${examListeningJapanesePoints} 分＋中文 ${examListeningChinesePoints} 分`);
    listenings.forEach((question) => {
      const { element, content, result } = createQuestion(question);
      const playRow = document.createElement('div');
      playRow.className = 'topic-exam-listen-row';
      const play = createSpeakerButton('播放題目', question.speech);
      const hint = document.createElement('span');
      hint.textContent = '聽句子，寫出日文並選出中文意思（可重播）。';
      playRow.append(play, hint);
      question.lines[0].input = createExamInput(`第 ${number} 題日文作答`);
      const choices = document.createElement('div');
      choices.className = 'topic-exam-choices';
      question.choiceInputs = question.choices.map((choice) => {
        const label = document.createElement('label');
        label.className = 'topic-exam-choice';
        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = `topic-exam-choice-${number}`;
        radio.value = choice;
        label.append(radio, choice);
        choices.appendChild(label);
        return radio;
      });
      content.insertBefore(playRow, result);
      content.insertBefore(question.lines[0].input, result);
      content.insertBefore(choices, result);
      section.appendChild(element);
    });
    body.appendChild(section);
  }

  if (!questions.length) {
    const empty = document.createElement('p');
    empty.className = 'topic-exam-empty';
    empty.textContent = '這個主題還沒有可以出題的內容。';
    body.appendChild(empty);
  }
}

function startTopicExam() {
  topicExamState.topic = activeTopic;
  topicExamState.questions = buildTopicExam(activeTopic);
  topicExamState.submitted = false;
  topicExamState.resultIndex = -1;
  topicExamState.startedAt = Date.now();
  document.getElementById('topicExamDialogTitle').textContent = `${activeTopic.title}考卷`;
  document.getElementById('topicExamScore').textContent = '滿分 100 分。數字請用漢字或假名作答；姓氏不計分。';
  document.getElementById('submitTopicExam').classList.remove('hidden');
  document.getElementById('retakeTopicExam').classList.add('hidden');
  renderTopicExam();
  const dialog = document.getElementById('topicExamDialog');
  if (!dialog.open) dialog.showModal();
  document.getElementById('topicExamBody').scrollTop = 0;
  const firstInput = document.querySelector('#topicExamBody .topic-exam-input');
  if (firstInput) firstInput.focus();
}

function getTopicExamTotals() {
  const sum = (type) => topicExamState.questions.filter((question) => question.type === type).reduce((total, question) => total + question.score, 0);
  const max = (type) => topicExamState.questions.filter((question) => question.type === type).reduce((total, question) => total + question.points, 0);
  return {
    word: sum('word'), wordMax: max('word'),
    translate: sum('translate'), translateMax: max('translate'),
    listening: sum('listening'), listeningMax: max('listening'),
    total: sum('word') + sum('translate') + sum('listening')
  };
}

function renderTopicExamScore() {
  const totals = getTopicExamTotals();
  document.getElementById('topicExamScore').textContent =
    `總分 ${totals.total} / 100 · 單字 ${totals.word}/${totals.wordMax} · 句子 ${totals.translate}/${totals.translateMax} · 聽力 ${totals.listening}/${totals.listeningMax}`;
}

function renderExamQuestionResult(question) {
  const result = question.resultElement;
  result.replaceChildren();
  result.classList.remove('hidden');
  question.element.classList.toggle('is-full', question.score === question.points);

  const scoreLine = document.createElement('p');
  scoreLine.className = 'topic-exam-points';
  scoreLine.textContent = question.overridden
    ? `${question.score} / ${question.points} 分（已改判）`
    : `${question.score} / ${question.points} 分`;
  result.appendChild(scoreLine);

  const answerLabel = document.createElement('span');
  answerLabel.className = 'topic-exam-answer-label';
  answerLabel.textContent = '正確答案';
  if (question.type === 'word') {
    const answer = document.createElement('p');
    answer.className = 'topic-exam-answer furigana-always';
    answer.lang = 'ja';
    const word = document.createElement('span');
    renderFurigana(word, question.item.japanese, question.item.reading);
    answer.append(answerLabel, word);
    result.appendChild(answer);
  } else {
    question.lines.forEach((line, index) => {
      const answer = document.createElement('p');
      answer.className = 'topic-exam-answer furigana-always';
      answer.lang = 'ja';
      const label = answerLabel.cloneNode(true);
      if (question.lines.length > 1) label.textContent = `${String.fromCharCode(65 + index)} 欄`;
      const tokens = document.createElement('span');
      renderExamTokens(tokens, line.tokens, question.overridden ? new Set() : line.grade.wrong);
      answer.append(label, tokens);
      result.appendChild(answer);
    });
    if (question.type === 'listening') {
      const meaning = document.createElement('p');
      meaning.className = 'topic-exam-answer';
      const label = answerLabel.cloneNode(true);
      label.textContent = '中文';
      meaning.append(label, question.sentence.zh);
      result.appendChild(meaning);
    }
  }

  if (question.score < question.points) {
    const override = document.createElement('button');
    override.type = 'button';
    override.className = 'topic-exam-override';
    override.textContent = '我覺得這題對';
    override.addEventListener('click', () => {
      question.overridden = true;
      if (question.type === 'listening') {
        question.japaneseScore = examListeningJapanesePoints;
        question.score = question.japaneseScore + question.chineseScore;
      } else {
        question.score = question.points;
      }
      renderExamQuestionResult(question);
      renderTopicExamScore();
      updateStoredTopicExamScore();
    });
    // 聽力的中文是選擇題，選錯不能改判；只有日文部分可改。
    if (question.type !== 'listening' || question.japaneseScore < examListeningJapanesePoints) result.appendChild(override);
  }
}

// 存進紀錄的分數欄位：總分與各部分 [得分, 滿分]。
function getTopicExamScoreFields() {
  const totals = getTopicExamTotals();
  return {
    score: totals.total,
    parts: {
      word: [totals.word, totals.wordMax],
      translate: [totals.translate, totals.translateMax],
      listening: [totals.listening, totals.listeningMax]
    }
  };
}

function updateStoredTopicExamScore() {
  const results = loadTopicExamResults();
  const list = results[topicExamState.topic.id];
  const entry = list && list[topicExamState.resultIndex];
  if (!entry) return;
  Object.assign(entry, getTopicExamScoreFields());
  entry.overrides = (entry.overrides || 0) + 1;
  saveTopicExamResults(results);
  renderTopicExamRecord();
  checkAchievements();
}

function countTopicExamAnswers() {
  return topicExamState.questions.reduce((count, question) => count
    + (question.input && question.input.value.trim() ? 1 : 0)
    + (question.lines || []).filter((line) => line.input && line.input.value.trim()).length
    + ((question.choiceInputs || []).some((radio) => radio.checked) ? 1 : 0), 0);
}

function submitTopicExam() {
  if (topicExamState.submitted) return;
  topicExamState.submitted = true;
  topicExamState.questions.forEach((question) => {
    if (question.type === 'word') {
      const answer = normalizeExamAnswer(question.input.value);
      question.score = answer && question.accepted.has(answer) ? examWordPoints : 0;
      question.input.disabled = true;
      return;
    }
    let deduction = 0;
    let scorable = 0;
    question.lines.forEach((line) => {
      line.grade = normalizeExamAnswer(line.input.value)
        ? gradeExamLine(line.tokens, line.input.value)
        : { wrong: new Set(line.tokens.map((_, index) => index)), deduction: Infinity };
      deduction += line.grade.deduction;
      scorable += line.tokens.filter((token) => !token.free).length;
      line.input.disabled = true;
    });
    // 短句詞數少，全部寫錯時扣分可能扣不完；每個詞都錯就直接 0 分。
    if (deduction >= scorable) deduction = Infinity;
    if (question.type === 'translate') {
      question.score = Math.max(0, examTranslatePoints - deduction);
      return;
    }
    question.japaneseScore = Math.max(0, examListeningJapanesePoints - deduction);
    const selected = question.choiceInputs.find((radio) => radio.checked);
    question.chineseScore = selected && selected.value === question.sentence.zh ? examListeningChinesePoints : 0;
    question.score = question.japaneseScore + question.chineseScore;
    question.choiceInputs.forEach((radio) => {
      radio.disabled = true;
      const label = radio.parentElement;
      if (radio.value === question.sentence.zh) label.classList.add('correct');
      else if (radio.checked) label.classList.add('wrong');
    });
  });

  topicExamState.questions.forEach(renderExamQuestionResult);
  renderTopicExamScore();
  const results = loadTopicExamResults();
  const list = results[topicExamState.topic.id] = (results[topicExamState.topic.id] || []).slice(-49);
  list.push({
    date: new Date().toISOString(),
    ...getTopicExamScoreFields(),
    seconds: Math.round((Date.now() - topicExamState.startedAt) / 1000),
    answered: countTopicExamAnswers(),
    overrides: 0
  });
  topicExamState.resultIndex = list.length - 1;
  saveTopicExamResults(results);
  renderTopicExamRecord();
  checkAchievements();
  document.getElementById('submitTopicExam').classList.add('hidden');
  document.getElementById('retakeTopicExam').classList.remove('hidden');
  document.getElementById('topicExamBody').scrollTop = 0;
}

function hasTopicExamProgress() {
  return countTopicExamAnswers() > 0;
}

// 考卷成就的數值，每次從考卷紀錄即時計算（舊紀錄沒有作答時間、各部分分數時略過該項）。
function getExamAchievementValues() {
  const results = loadTopicExamResults();
  const byTopic = topicModules.map((topic) => (Array.isArray(results[topic.id]) ? results[topic.id] : []));
  const all = byTopic.flat();
  const isFull = (entry, part) => Boolean(entry.parts?.[part] && entry.parts[part][1] > 0 && entry.parts[part][0] === entry.parts[part][1]);
  const examsByDay = {};
  all.forEach((entry) => {
    const day = getLocalDateKey(new Date(entry.date));
    examsByDay[day] = (examsByDay[day] || 0) + 1;
  });
  const topicsTaken = byTopic.filter((list) => list.length).length;
  return {
    examsTaken: all.length,
    examBestScore: Math.max(0, ...all.map((entry) => entry.score)),
    examTopicsTaken: topicsTaken,
    examAllTopics: topicsTaken === topicModules.length ? 1 : 0,
    examSpeedrun: all.some((entry) => entry.seconds != null && entry.seconds <= 120 && entry.score >= 90) ? 1 : 0,
    examMarathon: all.some((entry) => entry.seconds >= 1800) ? 1 : 0,
    examBareRun: all.some((entry) => entry.answered > 0 && entry.score < 20) ? 1 : 0,
    examJustPass: all.some((entry) => entry.score === 60) ? 1 : 0,
    examComeback: byTopic.some((list) => list.some((entry, index) => index > 0 && entry.score - list[index - 1].score >= 30)) ? 1 : 0,
    examTranslatePerfect: all.some((entry) => isFull(entry, 'translate')) ? 1 : 0,
    examListeningPerfect: all.some((entry) => isFull(entry, 'listening')) ? 1 : 0,
    examOverrides: all.reduce((total, entry) => total + (entry.overrides || 0), 0),
    examBlank: all.some((entry) => entry.answered === 0) ? 1 : 0,
    maxExamsInDay: Math.max(0, ...Object.values(examsByDay))
  };
}

function formatExamDuration(seconds) {
  if (seconds == null) return '—';
  const minutes = Math.floor(seconds / 60);
  return minutes ? `${minutes} 分 ${seconds % 60} 秒` : `${seconds} 秒`;
}

function createExamStatRow(label, valueText, percent) {
  const row = document.createElement('div');
  row.className = 'stat-row';
  const heading = document.createElement('div');
  heading.className = 'stat-row-heading';
  const name = document.createElement('span');
  name.className = 'stat-row-label';
  name.textContent = label;
  const value = document.createElement('span');
  value.className = 'stat-row-value';
  value.textContent = valueText;
  heading.append(name, value);
  const track = document.createElement('div');
  track.className = 'stat-track';
  track.setAttribute('role', 'progressbar');
  track.setAttribute('aria-label', label);
  track.setAttribute('aria-valuemin', '0');
  track.setAttribute('aria-valuemax', '100');
  track.setAttribute('aria-valuenow', String(percent ?? 0));
  const fill = document.createElement('span');
  const level = percent == null ? '' : percent >= 80 ? ' exam-level-good' : percent >= 60 ? ' exam-level-ok' : ' exam-level-low';
  fill.className = `stat-fill${level}`;
  fill.style.width = `${percent ?? 0}%`;
  track.appendChild(fill);
  row.append(heading, track);
  return row;
}

function renderExamStatistics() {
  const results = loadTopicExamResults();
  const entries = topicModules.flatMap((topic) => (Array.isArray(results[topic.id]) ? results[topic.id] : []).map((entry) => ({ ...entry, topic })));
  document.getElementById('examStatsEmpty').classList.toggle('hidden', entries.length > 0);
  document.getElementById('examStatsContent').classList.toggle('hidden', !entries.length);
  document.getElementById('resetExamResults').disabled = !entries.length;
  if (!entries.length) return;

  const average = (values) => (values.length ? values.reduce((total, value) => total + value, 0) / values.length : null);
  const timed = entries.filter((entry) => entry.seconds != null).map((entry) => entry.seconds);
  document.getElementById('examStatsCount').textContent = `${entries.length} 次`;
  document.getElementById('examStatsAverage').textContent = `${Math.round(average(entries.map((entry) => entry.score)))} 分`;
  document.getElementById('examStatsBest').textContent = `${Math.max(...entries.map((entry) => entry.score))} 分`;
  document.getElementById('examStatsTime').textContent = timed.length ? formatExamDuration(Math.round(average(timed))) : '—';

  document.getElementById('examTopicStatistics').replaceChildren(...topicModules.map((topic) => {
    const scores = entries.filter((entry) => entry.topic === topic).map((entry) => entry.score);
    if (!scores.length) return createExamStatRow(topic.title, '尚未考過', null);
    const best = Math.max(...scores);
    return createExamStatRow(topic.title, `最高 ${best} · 平均 ${Math.round(average(scores))} · ${scores.length} 次`, best);
  }));

  document.getElementById('examPartStatistics').replaceChildren(...[
    ['word', '單字中翻日'],
    ['translate', '句子中翻日'],
    ['listening', '聽力']
  ].map(([part, label]) => {
    const withPart = entries.filter((entry) => entry.parts?.[part]?.[1] > 0);
    if (!withPart.length) return createExamStatRow(label, '尚無資料', null);
    const earned = withPart.reduce((total, entry) => total + entry.parts[part][0], 0);
    const possible = withPart.reduce((total, entry) => total + entry.parts[part][1], 0);
    const percent = Math.round((earned / possible) * 100);
    return createExamStatRow(label, `${percent}%`, percent);
  }));

  const dateFormat = new Intl.DateTimeFormat('zh-TW', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false });
  document.getElementById('examHistoryRows').replaceChildren(...entries
    .sort((first, second) => new Date(second.date) - new Date(first.date))
    .slice(0, 10)
    .map((entry) => {
      const row = document.createElement('tr');
      const part = (name) => (entry.parts?.[name] ? `${entry.parts[name][0]} / ${entry.parts[name][1]}` : '—');
      [
        dateFormat.format(new Date(entry.date)),
        entry.topic.title,
        `${entry.score}${entry.overrides ? '（含改判）' : ''}`,
        part('word'),
        part('translate'),
        part('listening'),
        formatExamDuration(entry.seconds)
      ].forEach((text, index) => {
        const cell = document.createElement(index === 0 ? 'th' : 'td');
        if (index === 0) cell.scope = 'row';
        if (index === 2) cell.className = `exam-history-score exam-text-${entry.score >= 80 ? 'good' : entry.score >= 60 ? 'ok' : 'low'}`;
        cell.textContent = text;
        row.appendChild(cell);
      });
      return row;
    }));
}

function setupTopicExam() {
  const dialog = document.getElementById('topicExamDialog');
  const quitDialog = document.getElementById('topicExamQuitDialog');
  const resetDialog = document.getElementById('examResetDialog');
  document.getElementById('resetExamResults').addEventListener('click', () => resetDialog.showModal());
  document.getElementById('cancelExamReset').addEventListener('click', () => resetDialog.close());
  resetDialog.addEventListener('click', (event) => {
    if (event.target === resetDialog) resetDialog.close();
  });
  document.getElementById('confirmExamReset').addEventListener('click', () => {
    try {
      localStorage.removeItem(topicExamResultsKey);
    } catch {}
    resetDialog.close();
    renderExamStatistics();
    renderTopicExamRecord();
  });
  const requestClose = () => {
    if (!topicExamState.submitted && hasTopicExamProgress()) quitDialog.showModal();
    else dialog.close();
  };

  document.getElementById('startTopicExam').addEventListener('click', startTopicExam);
  document.getElementById('retakeTopicExam').addEventListener('click', startTopicExam);
  document.getElementById('submitTopicExam').addEventListener('click', submitTopicExam);
  document.getElementById('closeTopicExam').addEventListener('click', requestClose);
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    requestClose();
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) requestClose();
  });
  dialog.addEventListener('close', () => window.speechSynthesis && window.speechSynthesis.cancel());
  // 用輸入法選字時的 Enter 不處理；選完字後按 Enter 跳到下一格，不會交卷。
  document.getElementById('topicExamBody').addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' || event.isComposing || event.keyCode === 229 || !event.target.matches('.topic-exam-input')) return;
    event.preventDefault();
    const inputs = [...document.querySelectorAll('#topicExamBody .topic-exam-input:not(:disabled)')];
    const next = inputs[inputs.indexOf(event.target) + 1];
    if (next) next.focus();
  });

  document.getElementById('cancelTopicExamQuit').addEventListener('click', () => quitDialog.close());
  document.getElementById('confirmTopicExamQuit').addEventListener('click', () => {
    quitDialog.close();
    dialog.close();
  });
  quitDialog.addEventListener('click', (event) => {
    if (event.target === quitDialog) quitDialog.close();
  });
}

function init() {
  buildChart('hiragana');
  setupTabs();
  setupDailyFortune();
  setupFortuneCollection();
  setupChartType();
  setupThemeToggle();
  setupFuriganaToggle();
  setupAnnouncementTicker();
  setupDailyWord();
  setupKanaStrokeDialog();
  setupTopics();
  setupTopicExam();
  setupPracticeControls();
  setupStatisticsControls();
  setupUsageTracking();
  setupAchievements();
}

init();
