// 片假名特殊音（外來語用的組合）：每個音的羅馬拼音與例詞。
// 大考第一部分用例詞出題；之後的片假名特殊音練習也從這裡取資料。
// 羅馬拼音沿用網站寫法：長音寫成兩個母音（paatii），促音重複子音（tisshu）。
const katakanaSpecialSounds = [
  { kana: 'ファ', romaji: 'fa', words: [{ word: 'ファイル', romaji: 'fairu', meaning: '檔案、文件夾' }, { word: 'ソファ', romaji: 'sofa', meaning: '沙發' }] },
  { kana: 'フィ', romaji: 'fi', words: [{ word: 'フィルム', romaji: 'firumu', meaning: '底片' }, { word: 'フィンランド', romaji: 'finrando', meaning: '芬蘭' }] },
  { kana: 'フェ', romaji: 'fe', words: [{ word: 'カフェ', romaji: 'kafe', meaning: '咖啡廳' }, { word: 'フェリー', romaji: 'ferii', meaning: '渡輪' }] },
  { kana: 'フォ', romaji: 'fo', words: [{ word: 'フォーク', romaji: 'fooku', meaning: '叉子' }, { word: 'フォント', romaji: 'fonto', meaning: '字型' }] },
  { kana: 'ティ', romaji: 'ti', words: [{ word: 'パーティー', romaji: 'paatii', meaning: '派對' }, { word: 'ティッシュ', romaji: 'tisshu', meaning: '面紙' }] },
  { kana: 'ディ', romaji: 'di', words: [{ word: 'メロディー', romaji: 'merodii', meaning: '旋律' }, { word: 'ディナー', romaji: 'dinaa', meaning: '晚餐' }] },
  { kana: 'デュ', romaji: 'dyu', words: [{ word: 'デュエット', romaji: 'dyuetto', meaning: '二重唱' }] },
  { kana: 'トゥ', romaji: 'tu', words: [{ word: 'タトゥー', romaji: 'tatuu', meaning: '刺青' }] },
  { kana: 'ウィ', romaji: 'wi', words: [{ word: 'ハロウィン', romaji: 'harowin', meaning: '萬聖節' }, { word: 'キウィ', romaji: 'kiwi', meaning: '奇異果' }] },
  { kana: 'ウェ', romaji: 'we', words: [{ word: 'ウェブ', romaji: 'webu', meaning: '網路、網頁' }, { word: 'ウェディング', romaji: 'wedingu', meaning: '婚禮' }] },
  { kana: 'ウォ', romaji: 'wo', words: [{ word: 'ウォーキング', romaji: 'wookingu', meaning: '健走' }, { word: 'ミネラルウォーター', romaji: 'mineraruwootaa', meaning: '礦泉水' }] },
  { kana: 'シェ', romaji: 'she', words: [{ word: 'シェフ', romaji: 'shefu', meaning: '主廚' }, { word: 'シェア', romaji: 'shea', meaning: '分享' }] },
  { kana: 'ジェ', romaji: 'je', words: [{ word: 'ジェット', romaji: 'jetto', meaning: '噴射機' }, { word: 'ジェスチャー', romaji: 'jesuchaa', meaning: '手勢' }] },
  { kana: 'チェ', romaji: 'che', words: [{ word: 'チェック', romaji: 'chekku', meaning: '檢查、確認' }, { word: 'チェス', romaji: 'chesu', meaning: '西洋棋' }] },
  { kana: 'ヴァ', romaji: 'va', words: [{ word: 'ヴァイオリン', romaji: 'vaiorin', meaning: '小提琴' }] },
  { kana: 'ツァ', romaji: 'tsa', words: [{ word: 'ピッツァ', romaji: 'pittsa', meaning: '披薩' }] }
];
