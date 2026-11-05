const minnaLessonFourTopic = {
  id: 'minna-lesson-4',
  title: '第 4 課',
  group: 'minna',
  marker: '4',
  summary: '時間、動詞ます形與から／まで',
  description: '補充生字：課程、打工與會話用語。文法：動詞ます形與時態、時間的說法，以及助詞「から、まで、に、と」。',
  lessons: [
    {
      id: 'school-and-work',
      category: 'event',
      title: '課程與打工',
      description: '上課、講課、打工與參觀。',
      patterns: [
        {
          japanese: '名詞 は 〜から 〜まで です。',
          reading: 'めいし は 〜から 〜まで です。',
          romaji: 'Meishi wa ~ kara ~ made desu.',
          meaning: '……從……到……。',
          note: '「から」表示時間或地點範圍的起點，「まで」表示終點。例如：授業は午前8時から午後4時までです。郵便局は6時までです。駅までお願いします。'
        },
        {
          japanese: '時間 に 動詞',
          reading: 'じかん に どうし',
          romaji: 'Jikan ni doushi',
          meaning: '在……（時間點）做……',
          note: '「に」表示動作發生的時間點。例如：私は毎日、7時に起きます。「結束」等瞬間完成的動作也用「に」，例如：会議は3時半に終わりました。'
        },
        {
          japanese: '名詞₁ と 名詞₂',
          reading: 'めいし いち と めいし に',
          romaji: 'Meishi 1 to meishi 2',
          meaning: '……和……',
          note: '「と」連接名詞，表示並列。例如：土曜日と日曜日は休みです。私と陳さんは友達です。'
        }
      ],
      items: [
        { japanese: '授業', reading: 'じゅぎょう', romaji: 'jugyou', meaning: '課、上課', example: { japanese: '授業は午前八時から午後四時までです。', romaji: 'Jugyou wa gozen hachiji kara gogo yoji made desu.', meaning: '課從上午 8 點上到下午 4 點。' } },
        { japanese: '講義', reading: 'こうぎ', romaji: 'kougi', meaning: '課（講課）', example: { japanese: '講義は十時半からです。', romaji: 'Kougi wa juuji han kara desu.', meaning: '講課從 10 點半開始。' } },
        { japanese: 'アルバイト', reading: 'アルバイト', romaji: 'arubaito', meaning: '打工', example: { japanese: 'アルバイトは何時までですか。', romaji: 'Arubaito wa nanji made desu ka.', meaning: '打工到幾點？' } },
        { japanese: '見学', reading: 'けんがく', romaji: 'kengaku', meaning: '參觀', example: { japanese: '見学は二時からです。', romaji: 'Kengaku wa niji kara desu.', meaning: '參觀從 2 點開始。' } }
      ]
    },
    {
      id: 'time-and-conversation',
      title: '時間與會話用語',
      description: '昨晚、下一個，以及「知道了」「但是」等會話用語。',
      note: '日語是 SOV 語序，動詞放在句尾；時間、手段、受詞等放在主詞和動詞之間。會話中常省略主詞。時間唸法：4 時讀「よじ」、9 時讀「くじ」；「分」依前面的數字讀「ふん」或「ぷん」，並可能有促音。',
      patterns: [
        {
          japanese: '〜ます。／〜ません。',
          reading: '〜ます。／〜ません。',
          romaji: '~masu. / ~masen.',
          meaning: '（未來、習慣）做……。／不做……。',
          note: '例如：今晩12時半に寝ます。明日6時に起きません。8時に起きます。'
        },
        {
          japanese: '〜ました。／〜ませんでした。',
          reading: '〜ました。／〜ませんでした。',
          romaji: '~mashita. / ~masen deshita.',
          meaning: '（過去）做了……。／沒有做……。',
          note: '例如：昨日の晩、8時から10時まで日本語を勉強しました。昨日働きませんでした。休みました。'
        }
      ],
      items: [
        { japanese: '夕べ', reading: 'ゆうべ', romaji: 'yuube', meaning: '昨晚', example: { japanese: '夕べは何時に寝ましたか。', romaji: 'Yuube wa nanji ni nemashita ka.', meaning: '昨晚幾點睡的？' } },
        { japanese: '次の〜', reading: 'つぎの〜', romaji: 'tsugi no ~', meaning: '下一個……', example: { japanese: '次の授業は何時からですか。', romaji: 'Tsugi no jugyou wa nanji kara desu ka.', meaning: '下一堂課幾點開始？' } },
        { japanese: '分かりました', reading: 'わかりました', romaji: 'wakarimashita', meaning: '知道了、明白了', example: { japanese: '「明日は九時からです。」「分かりました。」', romaji: '"Ashita wa kuji kara desu." "Wakarimashita."', meaning: '「明天從 9 點開始。」「知道了。」' } },
        { japanese: 'でも', reading: 'でも', romaji: 'demo', meaning: '但是', example: { japanese: '今日は休みです。でも、明日は働きます。', romaji: 'Kyou wa yasumi desu. Demo, ashita wa hatarakimasu.', meaning: '今天休息。但是明天要工作。' } }
      ]
    }
  ],
  sentencePatterns: [
    { ja: '{event}は{t1}からです。', zh: '{event}從{t1}開始。', slots: { event: 'event', t1: 'timeDay' } },
    { ja: '{event}は{t1}から{t2}までです。', zh: '{event}從{t1}到{t2}。', slots: { event: 'event', t1: 'timeDay', t2: { category: 'timeDay', after: 't1' } } },
    { ja: '{event}は[何時|なんじ]までですか。', zh: '{event}到幾點？', slots: { event: 'event' } },
    { ja: '{p}さんは[毎日|まいにち]{t}に[起|お]きます。', zh: '{p}每天{t}起床。', slots: { p: 'name', t: 'timeMorning' } },
    { ja: '{p}さんは[明日|あした]{t}に[起|お]きません。', zh: '{p}明天{t}不起床。', slots: { p: 'name', t: 'timeMorning' } },
    { ja: '[夕|ゆう]べ、{p}さんは{t}に[寝|ね]ました。', zh: '昨晚{p}{t}睡了。', slots: { p: 'name', t: 'timeNight' } },
    { ja: '[昨日|きのう]、{p}さんは[働|はたら]きませんでした。', zh: '昨天{p}沒有工作。', slots: { p: 'name' } },
    { ja: '{p}さんは{t1}から{t2}まで[勉強|べんきょう]しました。', zh: '{p}從{t1}讀書讀到{t2}。', slots: { p: 'name', t1: 'timeDay', t2: { category: 'timeDay', after: 't1' } } },
    { ja: '{p}さんと{p2}さんは[友達|ともだち]です。', zh: '{p}和{p2}是朋友。', slots: { p: 'name', p2: 'name' } },
    { ja: '「{event}は{t1}からです。」「[分|わ]かりました。」', zh: '「{event}從{t1}開始。」「知道了。」', slots: { event: 'event', t1: 'timeDay' } },
    { ja: '[今日|きょう]は[休|やす]みです。でも、[明日|あした]は{event}です。', zh: '今天休息。但是明天有{event}。', slots: { event: 'event' } },
    { ja: '[次|つぎ]の{event}は{t1}からです。', zh: '下一次{event}從{t1}開始。', slots: { event: 'event', t1: 'timeDay' } },
    { ja: '{event}は[土曜日|どようび]と[日曜日|にちようび]です。', zh: '{event}在星期六和星期天。', slots: { event: 'event' } }
  ]
};
