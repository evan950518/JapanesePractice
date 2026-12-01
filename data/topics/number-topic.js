const createNumberItems = (rows) => rows.map(([
  value,
  japanese,
  reading,
  romaji,
  meaning,
  exampleJapanese,
  exampleRomaji,
  exampleMeaning
]) => ({
  value,
  japanese,
  reading,
  romaji,
  meaning,
  ...(exampleJapanese ? {
    example: {
      japanese: exampleJapanese,
      romaji: exampleRomaji,
      meaning: exampleMeaning
    }
  } : {})
}));

const numberTopic = {
  id: 'numbers',
  randomPractice: true,
  title: '數字',
  group: 'basic',
  icon: 'number',
  summary: '0～99,999、歲數與日圓金額',
  description: '基本數字、歲數與日圓金額',
  lessons: [
    {
      id: 'digits',
      title: '0–9 基本數字',
      description: '先熟悉每個數字的常見讀法。',
      note: '0 可讀作「れい」或「ゼロ」；4、7、9 在數數時常讀作「よん、なな、きゅう」。',
      items: createNumberItems([
        ['0', '零', 'れい', 'rei', '0', '零は「ゼロ」とも言います。', 'Rei wa "zero" to mo iimasu.', '0 也可以說成「ゼロ」。'],
        ['1', '一', 'いち', 'ichi', '1', '一番です。', 'Ichiban desu.', '是第一名。'],
        ['2', '二', 'に', 'ni', '2', '二月です。', 'Nigatsu desu.', '是二月。'],
        ['3', '三', 'さん', 'san', '3', '三年生です。', 'Sannensei desu.', '是三年級學生。'],
        ['4', '四', 'よん', 'yon', '4', '四番です。', 'Yonban desu.', '是 4 號。'],
        ['5', '五', 'ご', 'go', '5', '五月です。', 'Gogatsu desu.', '是五月。'],
        ['6', '六', 'ろく', 'roku', '6', '六ページです。', 'Roku peeji desu.', '是第 6 頁。'],
        ['7', '七', 'なな', 'nana', '7', '七番です。', 'Nanaban desu.', '是 7 號。'],
        ['8', '八', 'はち', 'hachi', '8', '八月です。', 'Hachigatsu desu.', '是八月。'],
        ['9', '九', 'きゅう', 'kyuu', '9', '九ページです。', 'Kyuu peeji desu.', '是第 9 頁。']
      ])
    },
    {
      id: 'two-digit',
      title: '兩位數',
      description: '十位數加上個位數，依序組合讀音。',
      note: '例如 35 是「三十＋五」：さんじゅうご（sanjuugo）。',
      items: createNumberItems([
        ['10', '十', 'じゅう', 'juu', '10', '十番です。', 'Juuban desu.', '是 10 號。'],
        ['11', '十一', 'じゅういち', 'juuichi', '11', '十一月です。', 'Juuichigatsu desu.', '是十一月。'],
        ['12', '十二', 'じゅうに', 'juuni', '12', '十二月です。', 'Juunigatsu desu.', '是十二月。'],
        ['15', '十五', 'じゅうご', 'juugo', '15', '十五歳です。', 'Juugosai desu.', '是 15 歲。'],
        ['20', '二十', 'にじゅう', 'nijuu', '20', '二十ページです。', 'Nijuu peeji desu.', '是第 20 頁。'],
        ['21', '二十一', 'にじゅういち', 'nijuuichi', '21', '二十一歳です。', 'Nijuuissai desu.', '是 21 歲。'],
        ['35', '三十五', 'さんじゅうご', 'sanjuugo', '35', '三十五番です。', 'Sanjuugoban desu.', '是 35 號。'],
        ['42', '四十二', 'よんじゅうに', 'yonjuuni', '42', '四十二ページです。', 'Yonjuuni peeji desu.', '是第 42 頁。'],
        ['77', '七十七', 'ななじゅうなな', 'nanajuunana', '77', '七十七円です。', 'Nanajuunanaen desu.', '是 77 日圓。'],
        ['99', '九十九', 'きゅうじゅうきゅう', 'kyuujuukyuu', '99', '九十九点です。', 'Kyuujuukyuuten desu.', '是 99 分。']
      ])
    },
    {
      id: 'three-digit',
      title: '三位數',
      description: '百位數後接兩位數，留意部分百位的音變。',
      note: '300、600、800 的百位讀音會變化：さんびゃく、ろっぴゃく、はっぴゃく。',
      items: createNumberItems([
        ['100', '百', 'ひゃく', 'hyaku', '100', '百円です。', 'Hyakuen desu.', '是 100 日圓。'],
        ['101', '百一', 'ひゃくいち', 'hyakuichi', '101', '百一号室です。', 'Hyakuichi goushitsu desu.', '是 101 號房。'],
        ['110', '百十', 'ひゃくじゅう', 'hyakujuu', '110', '百十ページです。', 'Hyakujuu peeji desu.', '是第 110 頁。'],
        ['125', '百二十五', 'ひゃくにじゅうご', 'hyakunijuugo', '125', '百二十五円です。', 'Hyakunijuugoen desu.', '是 125 日圓。'],
        ['200', '二百', 'にひゃく', 'nihyaku', '200', '二百ページです。', 'Nihyaku peeji desu.', '是第 200 頁。'],
        ['300', '三百', 'さんびゃく', 'sanbyaku', '300', '三百番です。', 'Sanbyakuban desu.', '是 300 號。'],
        ['450', '四百五十', 'よんひゃくごじゅう', 'yonhyakugojuu', '450', '四百五十円です。', 'Yonhyakugojuuen desu.', '是 450 日圓。'],
        ['600', '六百', 'ろっぴゃく', 'roppyaku', '600', '六百円です。', 'Roppyakuen desu.', '是 600 日圓。'],
        ['800', '八百', 'はっぴゃく', 'happyaku', '800', '八百メートルです。', 'Happyaku meetoru desu.', '是 800 公尺。'],
        ['999', '九百九十九', 'きゅうひゃくきゅうじゅうきゅう', 'kyuuhyakukyuujuukyuu', '999', '九百九十九円です。', 'Kyuuhyakukyuujuukyuuen desu.', '是 999 日圓。']
      ])
    },
    {
      id: 'four-digit',
      title: '四位數',
      description: '千位數後接三位數，留意部分千位的音變。',
      note: '3,000、8,000 的千位讀音會變化：さんぜん、はっせん。1,000 直接讀「せん」，不說「いちせん」。',
      items: createNumberItems([
        ['1,000', '千', 'せん', 'sen', '1,000', '千メートルです。', 'Sen meetoru desu.', '是 1,000 公尺。'],
        ['1,234', '千二百三十四', 'せんにひゃくさんじゅうよん', 'sennihyakusanjuuyon', '1,234', '千二百三十四番です。', 'Sennihyakusanjuuyonban desu.', '是 1,234 號。'],
        ['2,000', '二千', 'にせん', 'nisen', '2,000', '二千年です。', 'Nisennen desu.', '是 2000 年。'],
        ['2,026', '二千二十六', 'にせんにじゅうろく', 'nisennijuuroku', '2,026', '二千二十六年です。', 'Nisennijuurokunen desu.', '是 2026 年。'],
        ['3,000', '三千', 'さんぜん', 'sanzen', '3,000', '三千人です。', 'Sanzennin desu.', '是 3,000 人。'],
        ['4,000', '四千', 'よんせん', 'yonsen', '4,000', '四千番です。', 'Yonsenban desu.', '是 4,000 號。'],
        ['5,800', '五千八百', 'ごせんはっぴゃく', 'gosenhappyaku', '5,800', '五千八百メートルです。', 'Gosenhappyaku meetoru desu.', '是 5,800 公尺。'],
        ['6,000', '六千', 'ろくせん', 'rokusen', '6,000', '六千人です。', 'Rokusennin desu.', '是 6,000 人。'],
        ['8,000', '八千', 'はっせん', 'hassen', '8,000', '八千メートルです。', 'Hassen meetoru desu.', '是 8,000 公尺。'],
        ['9,999', '九千九百九十九', 'きゅうせんきゅうひゃくきゅうじゅうきゅう', 'kyuusenkyuuhyakukyuujuukyuu', '9,999', '九千九百九十九番です。', 'Kyuusenkyuuhyakukyuujuukyuuban desu.', '是 9,999 號。']
      ])
    },
    {
      id: 'five-digit',
      title: '五位數（萬）',
      description: '「万（まん）」是一萬，萬位數後接四位數。',
      note: '10,000 要讀「いちまん」，不能只說「まん」；萬位本身沒有音變（さんまん、はちまん）。萬位後面的 1,000 讀作「いっせん」，例如 11,000 是いちまんいっせん。',
      items: createNumberItems([
        ['10,000', '一万', 'いちまん', 'ichiman', '10,000', '一万メートルです。', 'Ichiman meetoru desu.', '是 10,000 公尺。'],
        ['11,000', '一万千', 'いちまんいっせん', "ichiman'issen", '11,000', '一万千人です。', "Ichiman'issennin desu.", '是 11,000 人。'],
        ['15,000', '一万五千', 'いちまんごせん', 'ichimangosen', '15,000', '一万五千番です。', 'Ichimangosenban desu.', '是 15,000 號。'],
        ['20,000', '二万', 'にまん', 'niman', '20,000', '二万人です。', 'Nimannin desu.', '是 20,000 人。'],
        ['30,000', '三万', 'さんまん', 'sanman', '30,000', '三万メートルです。', 'Sanman meetoru desu.', '是 30,000 公尺。'],
        ['38,000', '三万八千', 'さんまんはっせん', 'sanmanhassen', '38,000', '三万八千人です。', 'Sanmanhassennin desu.', '是 38,000 人。'],
        ['40,000', '四万', 'よんまん', 'yonman', '40,000', '四万番です。', 'Yonmanban desu.', '是 40,000 號。'],
        ['70,000', '七万', 'ななまん', 'nanaman', '70,000', '七万メートルです。', 'Nanaman meetoru desu.', '是 70,000 公尺。'],
        ['80,000', '八万', 'はちまん', 'hachiman', '80,000', '八万人です。', 'Hachimannin desu.', '是 80,000 人。'],
        ['99,999', '九万九千九百九十九', 'きゅうまんきゅうせんきゅうひゃくきゅうじゅうきゅう', 'kyuumankyuusenkyuuhyakukyuujuukyuu', '99,999', '九万九千九百九十九番です。', 'Kyuumankyuusenkyuuhyakukyuujuukyuuban desu.', '是 99,999 號。']
      ])
    },
    {
      id: 'age',
      category: 'age',
      title: '歲數',
      description: '數字後面加「歳（さい）」表示年齡。',
      note: '1、8、10 歲有音變；20 歲通常特別讀作「はたち」。',
      patterns: [
        { japanese: '何歳ですか。', reading: 'なんさいですか。', romaji: 'Nansai desu ka?', meaning: '幾歲？', type: 'phrase' },
        { japanese: '私は二十歳です。', reading: 'わたしははたちです。', romaji: 'Watashi wa hatachi desu.', meaning: '我 20 歲。', type: 'phrase' }
      ],
      items: createNumberItems([
        ['1歲', '一歳', 'いっさい', 'issai', '1 歲', '一歳です。', 'Issai desu.', '1 歲。'],
        ['2歲', '二歳', 'にさい', 'nisai', '2 歲', '二歳です。', 'Nisai desu.', '2 歲。'],
        ['3歲', '三歳', 'さんさい', 'sansai', '3 歲', '三歳です。', 'Sansai desu.', '3 歲。'],
        ['4歲', '四歳', 'よんさい', 'yonsai', '4 歲', '四歳です。', 'Yonsai desu.', '4 歲。'],
        ['5歲', '五歳', 'ごさい', 'gosai', '5 歲', '五歳です。', 'Gosai desu.', '5 歲。'],
        ['6歲', '六歳', 'ろくさい', 'rokusai', '6 歲', '六歳です。', 'Rokusai desu.', '6 歲。'],
        ['7歲', '七歳', 'ななさい', 'nanasai', '7 歲', '七歳です。', 'Nanasai desu.', '7 歲。'],
        ['8歲', '八歳', 'はっさい', 'hassai', '8 歲', '八歳です。', 'Hassai desu.', '8 歲。'],
        ['10歲', '十歳', 'じゅっさい', 'jussai', '10 歲', '十歳です。', 'Jussai desu.', '10 歲。'],
        ['18歲', '十八歳', 'じゅうはっさい', 'juuhassai', '18 歲', '十八歳です。', 'Juuhassai desu.', '18 歲。'],
        ['20歲', '二十歳', 'はたち', 'hatachi', '20 歲', '二十歳です。', 'Hatachi desu.', '20 歲。']
      ])
    },
    {
      id: 'yen',
      category: 'price',
      title: '金額（日圓）',
      description: '日圓單位「円」讀作「えん」，放在金額後面。',
      note: '300、600、800 日圓也有百位音變；1,000 日圓讀作「せんえん」。',
      patterns: [
        { japanese: 'これはいくらですか。', reading: 'これはいくらですか。', romaji: 'Kore wa ikura desu ka?', meaning: '這個多少錢？', type: 'phrase' },
        { japanese: 'これは三百円です。', reading: 'これはさんびゃくえんです。', romaji: 'Kore wa sanbyakuen desu.', meaning: '這個是 300 日圓。', type: 'phrase' }
      ],
      items: createNumberItems([
        ['50円', '五十円', 'ごじゅうえん', 'gojuuen', '50 日圓', 'これは五十円です。', 'Kore wa gojuuen desu.', '這是 50 日圓。'],
        ['100円', '百円', 'ひゃくえん', 'hyakuen', '100 日圓', 'これは百円です。', 'Kore wa hyakuen desu.', '這是 100 日圓。'],
        ['300円', '三百円', 'さんびゃくえん', 'sanbyakuen', '300 日圓', 'これは三百円です。', 'Kore wa sanbyakuen desu.', '這是 300 日圓。'],
        ['500円', '五百円', 'ごひゃくえん', 'gohyakuen', '500 日圓', 'これは五百円です。', 'Kore wa gohyakuen desu.', '這是 500 日圓。'],
        ['600円', '六百円', 'ろっぴゃくえん', 'roppyakuen', '600 日圓', 'これは六百円です。', 'Kore wa roppyakuen desu.', '這是 600 日圓。'],
        ['800円', '八百円', 'はっぴゃくえん', 'happyakuen', '800 日圓', 'これは八百円です。', 'Kore wa happyakuen desu.', '這是 800 日圓。'],
        ['1,000円', '千円', 'せんえん', "sen'en", '1,000 日圓', 'これは千円です。', "Kore wa sen'en desu.", '這是 1,000 日圓。'],
        ['1,500円', '千五百円', 'せんごひゃくえん', 'sengohyakuen', '1,500 日圓', 'これは千五百円です。', 'Kore wa sengohyakuen desu.', '這是 1,500 日圓。'],
        ['2,000円', '二千円', 'にせんえん', "nisen'en", '2,000 日圓', 'これは二千円です。', "Kore wa nisen'en desu.", '這是 2,000 日圓。'],
        ['3,000円', '三千円', 'さんぜんえん', "sanzen'en", '3,000 日圓', 'これは三千円です。', "Kore wa sanzen'en desu.", '這是 3,000 日圓。']
      ])
    }
  ],
  dailyWords: [
    {
      word: '十', reading: 'じゅう', romaji: 'juu', meaning: '10',
      example: { japanese: '十まで数えてください。', romaji: 'Juu made kazoete kudasai.', meaning: '請數到十。' }
    },
    {
      word: '二十歳', reading: 'はたち', romaji: 'hatachi', meaning: '20 歲',
      example: { japanese: '二十歳です。', romaji: 'Hatachi desu.', meaning: '20 歲。' }
    },
    {
      word: '三百円', reading: 'さんびゃくえん', romaji: 'sanbyakuen', meaning: '300 日圓',
      example: { japanese: 'これは三百円です。', romaji: 'Kore wa sanbyakuen desu.', meaning: '這是 300 日圓。' }
    },
    {
      word: '八百円', reading: 'はっぴゃくえん', romaji: 'happyakuen', meaning: '800 日圓',
      example: { japanese: 'これは八百円です。', romaji: 'Kore wa happyakuen desu.', meaning: '這是 800 日圓。' }
    }
  ],
  sentencePatterns: [
    { ja: '{p}さんは{age}です。', zh: '{p}{age}。', slots: { p: 'name', age: 'age' } },
    { ja: '{p}さんは{age}ではありません。', zh: '{p}不是{age}。', slots: { p: 'name', age: 'age' } },
    { ja: 'これは{price}です。', zh: '這是{price}。', slots: { price: 'price' } },
    { ja: 'それは{price}ですか。', zh: '那是{price}嗎？', slots: { price: 'price' } },
    { ja: '{p}さんは[何歳|なんさい]ですか。', zh: '{p}幾歲？', slots: { p: 'name' } },
    { ja: '[私|わたし]は{age}です。', zh: '我{age}。', slots: { age: 'age' } },
    { ja: '「これはいくらですか。」「{price}です。」', zh: '「這個多少錢？」「{price}。」', slots: { price: 'price' } }
  ]
};