const greetingsTopic = {
  id: 'greetings',
  title: '招呼語',
  group: 'basic',
  icon: 'greeting',
  summary: '見面道別、問候與感謝道歉',
  description: '一天的招呼、初次見面、感謝與道歉，以及數字 1～10。',
  // 招呼語多半是長句，考卷單字題不受「讀音 8 個字以內、不含標點」的限制。
  examAllowLongWords: true,
  lessons: [
    {
      id: 'meeting-and-parting',
      title: '見面與道別',
      description: '依時段打招呼，以及道別的說法。',
      note: '「こんにちは」「こんばんは」的「は」念 wa。「こんばんは」的「ん」在 b 前面，念起來接近 m（kombanwa）。對熟人可以只說「おはよう」。',
      patterns: [
        {
          japanese: 'おはようございます。',
          reading: 'おはようございます。',
          romaji: 'Ohayou gozaimasu.',
          meaning: '早安。',
          note: '早上見面時說；「ございます」讓語氣更禮貌，對熟人可以只說「おはよう」。',
          type: 'phrase'
        },
        {
          japanese: 'さようなら。／じゃ、また。',
          reading: 'さようなら。／じゃ、また。',
          romaji: 'Sayounara. / Ja, mata.',
          meaning: '再見。／下次見。',
          note: '「さようなら」較正式，常用在放學或較久不會見面時；對朋友、同事多說「じゃ、また」。',
          type: 'phrase'
        }
      ],
      items: [
        { japanese: 'おはようございます。', reading: 'おはようございます。', romaji: 'ohayou gozaimasu.', meaning: '早安。（早上的招呼）', example: { japanese: 'ミラーさん、おはようございます。', romaji: 'Miraa-san, ohayou gozaimasu.', meaning: '米勒先生，早安。' } },
        { japanese: 'こんにちは。', reading: 'こんにちは。', romaji: 'konnichiwa.', meaning: '你好、午安。（白天的招呼）', example: { japanese: '山田先生、こんにちは。', romaji: 'Yamada sensei, konnichiwa.', meaning: '山田老師，您好。' } },
        { japanese: 'こんばんは。', reading: 'こんばんは。', romaji: 'konbanwa.', meaning: '晚上好。（晚上見面時的招呼）', example: { japanese: 'サントスさん、こんばんは。', romaji: 'Santosu-san, konbanwa.', meaning: '桑托斯先生，晚上好。' } },
        { japanese: 'おやすみなさい。', reading: 'おやすみなさい。', romaji: 'oyasuminasai.', meaning: '晚安。（睡前或晚上道別時）', example: { japanese: 'テレーザちゃん、おやすみなさい。', romaji: 'Tereeza-chan, oyasuminasai.', meaning: '小黛瑞莎，晚安。' } },
        { japanese: 'さようなら。', reading: 'さようなら。', romaji: 'sayounara.', meaning: '再見。（較正式的道別）', example: { japanese: '先生、さようなら。', romaji: 'Sensei, sayounara.', meaning: '老師再見。' } },
        { japanese: 'じゃ、また。', reading: 'じゃ、また。', romaji: 'ja, mata.', meaning: '那麼，下次見。（對熟人的道別）', example: { japanese: '木村さん、じゃ、また。', romaji: 'Kimura-san, ja, mata.', meaning: '木村小姐，下次見。' } }
      ]
    },
    {
      id: 'first-meeting',
      title: '初次見面與問候',
      description: '自我介紹、詢問姓名與問候近況。',
      note: '自我介紹時，在自己的名字後面加「です」，不加「さん」。',
      patterns: [
        {
          japanese: '初めまして。〜です。どうぞよろしくお願いします。',
          reading: 'はじめまして。〜です。どうぞよろしくおねがいします。',
          romaji: 'Hajimemashite. ~ desu. Douzo yoroshiku onegaishimasu.',
          meaning: '初次見面，我是……。請多指教。',
          note: '初次見面時的自我介紹，依序是開場、報上名字、請對方多關照。',
          examples: [
            { japanese: '初めまして。ミラーです。どうぞよろしくお願いします。', romaji: 'Hajimemashite. Miraa desu. Douzo yoroshiku onegaishimasu.', meaning: '初次見面，我是米勒。請多指教。' }
          ]
        },
        {
          japanese: '「お元気ですか。」「はい、元気です。」',
          reading: '「おげんきですか。」「はい、げんきです。」',
          romaji: '"Ogenki desu ka." "Hai, genki desu."',
          meaning: '「你好嗎？」「是的，我很好。」',
          note: '問候一段時間沒見的人；每天見面的人不太這樣問。',
          type: 'phrase'
        }
      ],
      items: [
        { japanese: '初めまして。', reading: 'はじめまして。', romaji: 'hajimemashite.', meaning: '初次見面。', example: { japanese: '初めまして。カリナです。', romaji: 'Hajimemashite. Karina desu.', meaning: '初次見面，我是卡麗娜。' } },
        { japanese: '〜です。', reading: '〜です。', romaji: '~ desu.', meaning: '我是……。（自我介紹時接在名字後）', example: { japanese: 'シュミットです。', romaji: 'Shumitto desu.', meaning: '我是舒密特。' } },
        { japanese: 'どうぞよろしくお願いします。', reading: 'どうぞよろしくおねがいします。', romaji: 'douzo yoroshiku onegaishimasu.', meaning: '請多關照、請多指教。', example: { japanese: '初めまして。グプタです。どうぞよろしくお願いします。', romaji: 'Hajimemashite. Guputa desu. Douzo yoroshiku onegaishimasu.', meaning: '初次見面，我是古普塔，請多指教。' } },
        { japanese: 'お名前は？', reading: 'おなまえは？', romaji: 'onamae wa?', meaning: '您貴姓？您叫什麼名字？', example: { japanese: '「すみません、お名前は？」「ラオです。」', romaji: '"Sumimasen, onamae wa?" "Rao desu."', meaning: '「不好意思，請問您叫什麼名字？」「我是拉奧。」' } },
        { japanese: 'お元気ですか。', reading: 'おげんきですか。', romaji: 'ogenki desu ka.', meaning: '你好嗎？最近好嗎？', example: { japanese: '松本さん、お元気ですか。', romaji: 'Matsumoto-san, ogenki desu ka.', meaning: '松本先生，您最近好嗎？' } },
        { japanese: 'はい、元気です。', reading: 'はい、げんきです。', romaji: 'hai, genki desu.', meaning: '是的，我很好。', example: { japanese: '「イーさん、お元気ですか。」「はい、元気です。」', romaji: '"Ii-san, ogenki desu ka." "Hai, genki desu."', meaning: '「李小姐，妳好嗎？」「是的，我很好。」' } }
      ]
    },
    {
      id: 'thanks-and-meals',
      title: '感謝、道歉與用餐',
      description: '道謝、道歉、請對方用，以及用餐前後的招呼。',
      note: '「すみません」除了道歉，也用來向人搭話；「ごめんなさい」「ごめん」只用來道歉，「ごめん」是對熟人的說法。「ごちそうさま」較禮貌的說法是「ごちそうさまでした」。',
      patterns: [
        {
          japanese: '「どうぞ。」「どうも。」',
          reading: '「どうぞ。」「どうも。」',
          romaji: '"Douzo." "Doumo."',
          meaning: '「請。」「謝謝。」',
          note: '請對方收下或使用東西時說「どうぞ」；「どうも」是簡短的道謝，更禮貌時說「どうもありがとうございます」。',
          type: 'phrase'
        },
        {
          japanese: 'いただきます。／ごちそうさまでした。',
          reading: 'いただきます。／ごちそうさまでした。',
          romaji: 'Itadakimasu. / Gochisousama deshita.',
          meaning: '我開動了。／謝謝招待、我吃飽了。',
          note: '用餐前說「いただきます」，用餐後說「ごちそうさまでした」，自己一個人吃飯也會說。',
          type: 'phrase'
        }
      ],
      items: [
        { japanese: 'ありがとうございます。', reading: 'ありがとうございます。', romaji: 'arigatou gozaimasu.', meaning: '謝謝。（禮貌說法）', example: { japanese: '佐藤さん、ありがとうございます。', romaji: 'Satou-san, arigatou gozaimasu.', meaning: '佐藤小姐，謝謝您。' } },
        { japanese: 'どうも。', reading: 'どうも。', romaji: 'doumo.', meaning: '謝謝。（簡短說法）', example: { japanese: '「ミラーさん、これ、どうぞ。」「あ、どうも。」', romaji: '"Miraa-san, kore, douzo." "A, doumo."', meaning: '「米勒先生，這個請收下。」「啊，謝謝。」' } },
        { japanese: 'すみません。', reading: 'すみません。', romaji: 'sumimasen.', meaning: '對不起、不好意思。（也用來搭話）', example: { japanese: 'すみません、ワンさんですか。', romaji: 'Sumimasen, Wan-san desu ka.', meaning: '不好意思，請問是王先生嗎？' } },
        { japanese: 'ごめんなさい。', reading: 'ごめんなさい。', romaji: 'gomennasai.', meaning: '對不起。（向對方道歉）', example: { japanese: 'カリナさん、ごめんなさい。', romaji: 'Karina-san, gomennasai.', meaning: '卡麗娜小姐，對不起。' } },
        { japanese: 'ごめん。', reading: 'ごめん。', romaji: 'gomen.', meaning: '抱歉。（對熟人的道歉）', example: { japanese: 'テレーザちゃん、ごめん。', romaji: 'Tereeza-chan, gomen.', meaning: '小黛瑞莎，抱歉。' } },
        { japanese: 'どうぞ。', reading: 'どうぞ。', romaji: 'douzo.', meaning: '請。（請對方做某事或收下東西時）', example: { japanese: '木村さん、どうぞ。', romaji: 'Kimura-san, douzo.', meaning: '木村小姐，請。' } },
        { japanese: 'いただきます。', reading: 'いただきます。', romaji: 'itadakimasu.', meaning: '我開動了。（用餐前）', example: { japanese: '「どうぞ。」「いただきます。」', romaji: '"Douzo." "Itadakimasu."', meaning: '「請用。」「那我開動了。」' } },
        { japanese: 'ごちそうさま。', reading: 'ごちそうさま。', romaji: 'gochisousama.', meaning: '謝謝招待、我吃飽了。（用餐後）', example: { japanese: '山田さん、ごちそうさまでした。', romaji: 'Yamada-san, gochisousama deshita.', meaning: '山田先生，謝謝您的招待。' } }
      ]
    },
    {
      id: 'numbers-1-10',
      title: '數字 1～10',
      description: '先熟悉 1 到 10 的念法。',
      note: '4、7、9 各有兩種念法：し／よん、しち／なな、く／きゅう。卡片列出數數時常用的念法，和「數字」主題一致；「四月（しがつ）」「七月（しちがつ）」「九月（くがつ）」則用另一種念法。',
      // 和數字主題的卡片重複，今日詞卡不重複收（數字詞由數字主題約一週出現一次）。
      excludeFromDailyWord: true,
      items: [
        { japanese: '一', reading: 'いち', accent: 2, romaji: 'ichi', meaning: '1', example: { japanese: '一ページです。', romaji: 'Ichi peeji desu.', meaning: '是第 1 頁。' } },
        { japanese: '二', reading: 'に', accent: 1, romaji: 'ni', meaning: '2', example: { japanese: '二番です。', romaji: 'Niban desu.', meaning: '是 2 號。' } },
        { japanese: '三', reading: 'さん', accent: 0, romaji: 'san', meaning: '3', example: { japanese: '三月です。', romaji: 'Sangatsu desu.', meaning: '是三月。' } },
        { japanese: '四', reading: 'よん', accent: 1, romaji: 'yon', meaning: '4', example: { japanese: '四月です。', romaji: 'Shigatsu desu.', meaning: '是四月。' } },
        { japanese: '五', reading: 'ご', accent: 1, romaji: 'go', meaning: '5', example: { japanese: '五番です。', romaji: 'Goban desu.', meaning: '是 5 號。' } },
        { japanese: '六', reading: 'ろく', accent: 2, romaji: 'roku', meaning: '6', example: { japanese: '六月です。', romaji: 'Rokugatsu desu.', meaning: '是六月。' } },
        { japanese: '七', reading: 'なな', accent: 1, romaji: 'nana', meaning: '7', example: { japanese: '七月です。', romaji: 'Shichigatsu desu.', meaning: '是七月。' } },
        { japanese: '八', reading: 'はち', accent: 2, romaji: 'hachi', meaning: '8', example: { japanese: '八ページです。', romaji: 'Hachi peeji desu.', meaning: '是第 8 頁。' } },
        { japanese: '九', reading: 'きゅう', accent: 1, romaji: 'kyuu', meaning: '9', example: { japanese: '九月です。', romaji: 'Kugatsu desu.', meaning: '是九月。' } },
        { japanese: '十', reading: 'じゅう', accent: 1, romaji: 'juu', meaning: '10', example: { japanese: '十月です。', romaji: 'Juugatsu desu.', meaning: '是十月。' } }
      ]
    }
  ],
  sentencePatterns: [
    { ja: '{p}さん、おはようございます。', zh: '{p}，早安。', slots: { p: 'name' } },
    { ja: '{p}さん、こんにちは。', zh: '{p}，你好。', slots: { p: 'name' } },
    { ja: '{p}さん、こんばんは。', zh: '{p}，晚上好。', slots: { p: 'name' } },
    { ja: '「おはようございます。」「おはようございます。」', zh: '「早安。」「早安。」', slots: {} },
    { ja: 'おやすみなさい。', zh: '晚安。', slots: {} },
    { ja: '[先生|せんせい]、さようなら。', zh: '老師再見。', slots: {} },
    { ja: '{p}さん、じゃ、また。', zh: '{p}，下次見。', slots: { p: 'name' } },
    { ja: '[初|はじ]めまして。([私|わたし]は){p}です。', zh: '初次見面，我是{p}。', slots: { p: 'name' } },
    { ja: '「[初|はじ]めまして。([私|わたし]は){p}です。」「([私|わたし]は){p2}です。どうぞよろしくお[願|ねが]いします。」', zh: '「初次見面，我是{p}。」「我是{p2}，請多指教。」', slots: { p: 'name', p2: 'name' } },
    { ja: '「お[名前|なまえ]は？」「{p}です。」', zh: '「您叫什麼名字？」「我是{p}。」', slots: { p: 'name' } },
    { ja: '{p}さん、お[元気|げんき]ですか。', zh: '{p}，你好嗎？', slots: { p: 'name' } },
    { ja: '「お[元気|げんき]ですか。」「はい、[元気|げんき]です。」', zh: '「你好嗎？」「是的，我很好。」', slots: {} },
    { ja: '{p}さん、ありがとうございます。', zh: '{p}，謝謝。', slots: { p: 'name' } },
    { ja: '「どうぞ。」「どうも。」', zh: '「請。」「謝謝。」', slots: {} },
    { ja: 'すみません、{p}さんですか。', zh: '不好意思，請問是{p}嗎？', slots: { p: 'name' } },
    { ja: '{p}さん、ごめんなさい。', zh: '{p}，對不起。', slots: { p: 'name' } },
    { ja: '「どうぞ。」「いただきます。」', zh: '「請用。」「我開動了。」', slots: {} },
    { ja: 'ごちそうさまでした。', zh: '謝謝招待。', slots: {} }
  ]
};
