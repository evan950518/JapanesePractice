const minnaLessonFourTopic = {
  id: 'minna-lesson-4',
  title: '第 4 課',
  group: 'minna',
  marker: '4',
  summary: '時間、星期與動詞ます形',
  description: '動詞ます形的四種時態、時刻與星期的說法、一天的時段、營業時間與助詞「から、まで、に、と」。',
  lessons: [
    {
      id: 'verbs',
      title: '動詞（ます形）',
      description: '起床、睡覺、工作、休息、念書與結束。',
      note: '日語是 SOV 語序，動詞放在句尾；時間等放在主詞和動詞之間。會話中常省略主詞。ます形有四種時態：〜ます（現在、未來、習慣）、〜ません（否定）、〜ました（過去）、〜ませんでした（過去否定）。',
      patterns: [
        {
          japanese: '〜ます。／〜ません。',
          reading: '〜ます。／〜ません。',
          romaji: '~masu. / ~masen.',
          meaning: '（未來、習慣）做……。／不做……。',
          note: '「ます」表示現在的習慣或未來要做的事，「ません」是否定。',
          examples: [
            { japanese: '今晩十二時半に寝ます。', romaji: 'Konban juuniji han ni nemasu.', meaning: '今晚 12 點半睡覺。' },
            { japanese: 'あした六時に起きません。八時に起きます。', romaji: 'Ashita rokuji ni okimasen. Hachiji ni okimasu.', meaning: '明天不是 6 點起床，是 8 點起床。' }
          ]
        },
        {
          japanese: '〜ました。／〜ませんでした。',
          reading: '〜ました。／〜ませんでした。',
          romaji: '~mashita. / ~masen deshita.',
          meaning: '（過去）做了……。／沒有做……。',
          note: '「ました」表示過去做了，「ませんでした」表示過去沒有做。',
          examples: [
            { japanese: 'きのうの晩、八時から十時まで日本語を勉強しました。', romaji: 'Kinou no ban, hachiji kara juuji made nihongo o benkyou shimashita.', meaning: '昨天晚上從 8 點到 10 點讀了日語。' },
            { japanese: 'きのう働きませんでした。休みました。', romaji: 'Kinou hatarakimasen deshita. Yasumimashita.', meaning: '昨天沒有工作，休息了。' }
          ]
        }
      ],
      items: [
        { japanese: '起きます', reading: 'おきます', accent: 3, romaji: 'okimasu', meaning: '起床', example: { japanese: 'ミラーさんは毎朝六時に起きます。', romaji: 'Miraa-san wa maiasa rokuji ni okimasu.', meaning: '米勒先生每天早上 6 點起床。' } },
        { japanese: '寝ます', reading: 'ねます', accent: 2, romaji: 'nemasu', meaning: '睡覺', example: { japanese: 'わたしは毎晩十一時に寝ます。', romaji: 'Watashi wa maiban juuichiji ni nemasu.', meaning: '我每天晚上 11 點睡覺。' } },
        { japanese: '働きます', reading: 'はたらきます', accent: 4, romaji: 'hatarakimasu', meaning: '工作', example: { japanese: '松本さんは九時から五時まで働きます。', romaji: 'Matsumoto-san wa kuji kara goji made hatarakimasu.', meaning: '松本先生從 9 點工作到 5 點。' } },
        { japanese: '休みます', reading: 'やすみます', accent: 4, romaji: 'yasumimasu', meaning: '休息', example: { japanese: '日曜日は休みます。', romaji: 'Nichiyoubi wa yasumimasu.', meaning: '星期天休息。' } },
        { japanese: '勉強します', reading: 'べんきょうします', accent: 6, romaji: 'benkyou shimasu', meaning: '念書', example: { japanese: '「きのう勉強しましたか。」「いいえ、勉強しませんでした。」', romaji: '"Kinou benkyou shimashita ka." "Iie, benkyou shimasen deshita."', meaning: '「昨天有念書嗎？」「不，沒有念書。」' } },
        { japanese: '終わります', reading: 'おわります', accent: 4, romaji: 'owarimasu', meaning: '結束', example: { japanese: '授業は四時に終わります。', romaji: 'Jugyou wa yoji ni owarimasu.', meaning: '課 4 點結束。' } }
      ]
    },
    {
      id: 'clock-time',
      timeTool: 'clock',
      title: '時刻',
      description: '現在、幾點幾分、半，以及上午與下午。',
      note: '時間唸法：4 時讀「よじ」、7 時讀「しちじ」、9 時讀「くじ」。「分」依前面的數字讀「ふん」或「ぷん」：1、3、4、6、8、10 分讀「ぷん」（いっぷん、さんぷん、よんぷん、ろっぷん、はっぷん、じゅっぷん），其他讀「ふん」（にふん、ごふん、ななふん、きゅうふん）。',
      patterns: [
        {
          japanese: '今 〜時〜分 です。',
          reading: 'いま 〜じ〜ふん です。',
          romaji: 'Ima ~ji ~fun desu.',
          meaning: '現在是……點……分。',
          note: '說現在的時間，問句用「今何時ですか」。',
          examples: [
            { japanese: '「今何時ですか。」「十一時二十分です。」', romaji: '"Ima nanji desu ka." "Juuichiji nijuppun desu."', meaning: '「現在幾點？」「11 點 20 分。」' },
            { japanese: '今四時半です。', romaji: 'Ima yoji han desu.', meaning: '現在 4 點半。' }
          ]
        },
        {
          japanese: '時間 に 動詞',
          reading: 'じかん に どうし',
          romaji: 'Jikan ni doushi',
          meaning: '在……（時間點）做……',
          note: '「に」表示動作發生的時間點，「結束」等瞬間完成的動作也用「に」。「今、きのう、毎朝」等不是具體時間點的詞不加「に」。',
          examples: [
            { japanese: '私は毎日、七時に起きます。', romaji: 'Watashi wa mainichi, shichiji ni okimasu.', meaning: '我每天 7 點起床。' },
            { japanese: '会議は三時半に終わりました。', romaji: 'Kaigi wa sanji han ni owarimashita.', meaning: '會議在 3 點半結束了。' }
          ]
        }
      ],
      items: [
        { japanese: '今', reading: 'いま', accent: 1, romaji: 'ima', meaning: '現在', example: { japanese: '「今、何時ですか。」「九時十分です。」', romaji: '"Ima, nanji desu ka." "Kuji juppun desu."', meaning: '「現在幾點？」「9 點 10 分。」' } },
        { japanese: '〜時', reading: '〜じ', romaji: '~ji', meaning: '……點', example: { japanese: 'わたしは七時に起きます。', romaji: 'Watashi wa shichiji ni okimasu.', meaning: '我 7 點起床。' } },
        { japanese: '〜分', reading: '〜ふん／〜ぷん', romaji: '~fun / ~pun', meaning: '……分', example: { japanese: '授業は八時十分からです。', romaji: 'Jugyou wa hachiji juppun kara desu.', meaning: '課從 8 點 10 分開始。' } },
        { japanese: '半', reading: 'はん', accent: 1, romaji: 'han', meaning: '半', example: { japanese: '映画は六時半からです。', romaji: 'Eiga wa rokuji han kara desu.', meaning: '電影 6 點半開始。' } },
        { japanese: '何時', reading: 'なんじ', accent: 1, romaji: 'nanji', meaning: '幾點', example: { japanese: '「毎朝何時に起きますか。」「六時に起きます。」', romaji: '"Maiasa nanji ni okimasu ka." "Rokuji ni okimasu."', meaning: '「每天早上幾點起床？」「6 點起床。」' } },
        { japanese: '何分', reading: 'なんぷん', accent: 1, romaji: 'nanpun', meaning: '幾分', example: { japanese: '「今、何時何分ですか。」「三時二十分です。」', romaji: '"Ima, nanji nanpun desu ka." "Sanji nijuppun desu."', meaning: '「現在幾點幾分？」「3 點 20 分。」' } },
        { japanese: '午前', reading: 'ごぜん', accent: 1, romaji: 'gozen', meaning: '上午', example: { japanese: '午前は授業です。', romaji: 'Gozen wa jugyou desu.', meaning: '上午有課。' } },
        { japanese: '午後', reading: 'ごご', accent: 1, romaji: 'gogo', meaning: '下午', example: { japanese: '試験は午後一時からです。', romaji: 'Shiken wa gogo ichiji kara desu.', meaning: '考試下午 1 點開始。' } }
      ]
    },
    {
      id: 'times-of-day',
      timeTool: 'days',
      title: '一天的時段',
      description: '早上、白天、晚上，以及今天早上、今晚、每天。',
      patterns: [
        {
          japanese: '名詞 も 動詞',
          reading: 'めいし も どうし',
          romaji: 'Meishi mo doushi',
          meaning: '……也（做）……',
          // 例外：用前後對照（は→も）說明換人、換時間，需要 5 句（健檢 F-03，2026-12-02 使用者決定）。
          allowManyExamples: true,
          note: '「も」加在「換掉、但結果一樣」的那個詞後面。換人：「私は」改成「私も」（別人做了，我也做了）。換時間：時間詞後面補「も」（別的時候做了，這時候也做了）；時間詞原本有「は」就把「は」改成「も」。一句通常只換一個地方。',
          examples: [
            { japanese: '私はきのうの晩勉強しました。', romaji: 'Watashi wa kinou no ban benkyou shimashita.', meaning: '我昨天晚上念書了。（原句）' },
            { japanese: '私もきのうの晩勉強しました。', romaji: 'Watashi mo kinou no ban benkyou shimashita.', meaning: '我昨天晚上也念書了。（換人：別人念了，我也念了）' },
            { japanese: '私はきのうの晩も勉強しました。', romaji: 'Watashi wa kinou no ban mo benkyou shimashita.', meaning: '我昨天晚上也念書了。（換時間：別的晚上念了，昨天晚上也念了）' },
            { japanese: '「ミラーさんは毎朝六時に起きます。」「私も六時に起きます。」', romaji: '"Miraa-san wa maiasa rokuji ni okimasu." "Watashi mo rokuji ni okimasu."', meaning: '「米勒先生每天早上 6 點起床。」「我也 6 點起床。」' },
            { japanese: 'きのうは働きました。きょうも働きます。', romaji: 'Kinou wa hatarakimashita. Kyou mo hatarakimasu.', meaning: '昨天工作了，今天也要工作。' }
          ]
        }
      ],
      items: [
        { japanese: '朝', reading: 'あさ', accent: 1, romaji: 'asa', meaning: '早上', example: { japanese: '土曜日の朝は休みます。', romaji: 'Doyoubi no asa wa yasumimasu.', meaning: '星期六早上休息。' } },
        { japanese: '昼', reading: 'ひる', accent: 2, romaji: 'hiru', meaning: '白天', example: { japanese: '昼は働きます。晩は勉強します。', romaji: 'Hiru wa hatarakimasu. Ban wa benkyou shimasu.', meaning: '白天工作，晚上念書。' } },
        { japanese: '晩', reading: 'ばん', accent: 0, romaji: 'ban', meaning: '晚上', example: { japanese: 'きのうの晩、八時から十時まで勉強しました。', romaji: 'Kinou no ban, hachiji kara juuji made benkyou shimashita.', meaning: '昨天晚上從 8 點念書念到 10 點。' } },
        { japanese: '夜', reading: 'よる', accent: 1, romaji: 'yoru', meaning: '晚上、夜裡', example: { japanese: '夜は十一時に寝ます。', romaji: 'Yoru wa juuichiji ni nemasu.', meaning: '晚上 11 點睡覺。' } },
        { japanese: 'けさ', reading: 'けさ', accent: 1, romaji: 'kesa', meaning: '今天早上', example: { japanese: 'けさは五時に起きました。', romaji: 'Kesa wa goji ni okimashita.', meaning: '今天早上 5 點就起床了。' } },
        { japanese: '今晩', reading: 'こんばん', accent: 1, romaji: 'konban', meaning: '今晚', example: { japanese: '今晩は勉強します。', romaji: 'Konban wa benkyou shimasu.', meaning: '今晚要念書。' } },
        { japanese: '夕べ', reading: 'ゆうべ', accent: 3, romaji: 'yuube', meaning: '昨晚', example: { japanese: '夕べは何時に寝ましたか。', romaji: 'Yuube wa nanji ni nemashita ka.', meaning: '昨晚幾點睡的？' } },
        { japanese: '毎朝', reading: 'まいあさ', accent: 1, romaji: 'maiasa', meaning: '每天早上', example: { japanese: 'サントスさんは毎朝勉強します。', romaji: 'Santosu-san wa maiasa benkyou shimasu.', meaning: '桑托斯先生每天早上念書。' } },
        { japanese: '毎晩', reading: 'まいばん', accent: 1, romaji: 'maiban', meaning: '每天晚上', example: { japanese: '毎晩、十時まで働きます。', romaji: 'Maiban, juuji made hatarakimasu.', meaning: '每天晚上工作到 10 點。' } },
        { japanese: '毎日', reading: 'まいにち', accent: 1, romaji: 'mainichi', meaning: '每天', example: { japanese: '「毎日働きますか。」「いいえ、土曜日と日曜日は休みます。」', romaji: '"Mainichi hatarakimasu ka." "Iie, doyoubi to nichiyoubi wa yasumimasu."', meaning: '「每天都工作嗎？」「不，星期六和星期天休息。」' } }
      ]
    },
    {
      id: 'days',
      timeTool: 'days',
      title: '前天到後天',
      description: '前天、昨天、今天、明天、後天。',
      note: '這些詞後面不加「に」。講義只寫假名，卡片照講義寫；漢字寫法是 一昨日、昨日、今日、明日、明後日。',
      items: [
        { japanese: 'おととい', category: 'pastDay', reading: 'おととい', accent: 3, romaji: 'ototoi', meaning: '前天', example: { japanese: 'おとといは働きませんでした。', romaji: 'Ototoi wa hatarakimasen deshita.', meaning: '前天沒有工作。' } },
        { japanese: 'きのう', category: 'pastDay', reading: 'きのう', accent: 2, romaji: 'kinou', meaning: '昨天', example: { japanese: 'きのうは十二時に寝ました。', romaji: 'Kinou wa juuniji ni nemashita.', meaning: '昨天 12 點睡了。' } },
        { japanese: 'きょう', reading: 'きょう', accent: 1, romaji: 'kyou', meaning: '今天', example: { japanese: 'きょうは何曜日ですか。', romaji: 'Kyou wa nan\'youbi desu ka.', meaning: '今天星期幾？' } },
        { japanese: 'あした', category: 'futureDay', reading: 'あした', accent: 3, romaji: 'ashita', meaning: '明天', example: { japanese: 'あしたは六時に起きます。', romaji: 'Ashita wa rokuji ni okimasu.', meaning: '明天 6 點起床。' } },
        { japanese: 'あさって', category: 'futureDay', reading: 'あさって', accent: 2, romaji: 'asatte', meaning: '後天', example: { japanese: 'あさっては試験です。', romaji: 'Asatte wa shiken desu.', meaning: '後天要考試。' } }
      ]
    },
    {
      id: 'weekdays',
      timeTool: 'days',
      category: 'weekday',
      title: '星期',
      description: '星期一到星期天，以及星期幾。',
      patterns: [
        {
          japanese: '名詞 は 何曜日 ですか。',
          reading: 'めいし は なんようび ですか。',
          romaji: 'Meishi wa nan\'youbi desu ka?',
          meaning: '……是星期幾？',
          note: '詢問星期幾。星期也可以加「に」表示時間點。',
          examples: [
            { japanese: '「試験は何曜日ですか。」「金曜日です。」', romaji: '"Shiken wa nan\'youbi desu ka." "Kin\'youbi desu."', meaning: '「考試是星期幾？」「星期五。」' },
            { japanese: '日曜日に休みます。', romaji: 'Nichiyoubi ni yasumimasu.', meaning: '星期天休息。' }
          ]
        }
      ],
      items: [
        { japanese: '月曜日', sentenceValue: 1, reading: 'げつようび', accent: 3, romaji: 'getsuyoubi', meaning: '星期一', example: { japanese: '月曜日から金曜日まで働きます。', romaji: 'Getsuyoubi kara kin\'youbi made hatarakimasu.', meaning: '從星期一工作到星期五。' } },
        { japanese: '火曜日', sentenceValue: 2, reading: 'かようび', accent: 2, romaji: 'kayoubi', meaning: '星期二', example: { japanese: '日本語の授業は火曜日です。', romaji: 'Nihongo no jugyou wa kayoubi desu.', meaning: '日語課在星期二。' } },
        { japanese: '水曜日', sentenceValue: 3, reading: 'すいようび', accent: 3, romaji: 'suiyoubi', meaning: '星期三', example: { japanese: '会議は水曜日の十時からです。', romaji: 'Kaigi wa suiyoubi no juuji kara desu.', meaning: '會議星期三 10 點開始。' } },
        { japanese: '木曜日', sentenceValue: 4, reading: 'もくようび', accent: 3, romaji: 'mokuyoubi', meaning: '星期四', example: { japanese: '木曜日はアルバイトです。', romaji: 'Mokuyoubi wa arubaito desu.', meaning: '星期四要打工。' } },
        { japanese: '金曜日', sentenceValue: 5, reading: 'きんようび', accent: 3, romaji: 'kin\'youbi', meaning: '星期五', example: { japanese: '試験は金曜日です。', romaji: 'Shiken wa kin\'youbi desu.', meaning: '考試在星期五。' } },
        { japanese: '土曜日', sentenceValue: 6, reading: 'どようび', accent: 2, romaji: 'doyoubi', meaning: '星期六', example: { japanese: '土曜日は何時に起きますか。', romaji: 'Doyoubi wa nanji ni okimasu ka.', meaning: '星期六幾點起床？' } },
        { japanese: '日曜日', sentenceValue: 7, reading: 'にちようび', accent: 3, romaji: 'nichiyoubi', meaning: '星期天', example: { japanese: 'デパートは日曜日も十時からです。', romaji: 'Depaato wa nichiyoubi mo juuji kara desu.', meaning: '百貨公司星期天也是 10 點開始營業。' } },
        { japanese: '何曜日', category: null, reading: 'なんようび', accent: 3, romaji: 'nan\'youbi', meaning: '星期幾', example: { japanese: '「休みは何曜日ですか。」「水曜日です。」', romaji: '"Yasumi wa nan\'youbi desu ka." "Suiyoubi desu."', meaning: '「休假是星期幾？」「星期三。」' } }
      ]
    },
    {
      id: 'institutions',
      category: ['place', 'institution'],
      title: '城市裡的機構',
      description: '百貨公司、銀行、郵局、圖書館與美術館。',
      patterns: [
        {
          japanese: '場所 は 〜から 〜まで です。',
          reading: 'ばしょ は 〜から 〜まで です。',
          romaji: 'Basho wa ~ kara ~ made desu.',
          meaning: '……從……（營業）到……。',
          note: '說營業時間時，「から」「まで」後面直接加「です」。',
          examples: [
            { japanese: '郵便局は九時から五時までです。', romaji: 'Yuubinkyoku wa kuji kara goji made desu.', meaning: '郵局從 9 點營業到 5 點。' },
            { japanese: '銀行は何時から何時までですか。', romaji: 'Ginkou wa nanji kara nanji made desu ka.', meaning: '銀行從幾點營業到幾點？' }
          ]
        }
      ],
      items: [
        { japanese: 'デパート', reading: 'デパート', accent: 2, romaji: 'depaato', meaning: '百貨公司', example: { japanese: 'デパートは十時から八時までです。', romaji: 'Depaato wa juuji kara hachiji made desu.', meaning: '百貨公司從 10 點營業到 8 點。' } },
        { japanese: '銀行', reading: 'ぎんこう', accent: 0, romaji: 'ginkou', meaning: '銀行', example: { japanese: '銀行は午前九時から午後三時までです。', romaji: 'Ginkou wa gozen kuji kara gogo sanji made desu.', meaning: '銀行從上午 9 點營業到下午 3 點。' } },
        { japanese: '郵便局', reading: 'ゆうびんきょく', accent: 3, romaji: 'yuubinkyoku', meaning: '郵局', example: { japanese: '郵便局は何時までですか。', romaji: 'Yuubinkyoku wa nanji made desu ka.', meaning: '郵局營業到幾點？' } },
        { japanese: '図書館', reading: 'としょかん', accent: 2, romaji: 'toshokan', meaning: '圖書館', example: { japanese: '図書館の休みは月曜日です。', romaji: 'Toshokan no yasumi wa getsuyoubi desu.', meaning: '圖書館星期一休館。' } },
        { japanese: '美術館', reading: 'びじゅつかん', accent: 3, romaji: 'bijutsukan', meaning: '美術館', example: { japanese: 'あの美術館は夜八時までです。', romaji: 'Ano bijutsukan wa yoru hachiji made desu.', meaning: '那間美術館開到晚上 8 點。' } }
      ]
    },
    {
      id: 'school-and-work',
      category: 'event',
      title: '課程、工作與活動',
      description: '上課、打工、參觀、休假、午休、考試、會議與電影。',
      items: [
        { japanese: '授業', reading: 'じゅぎょう', accent: 1, romaji: 'jugyou', meaning: '課、上課', example: { japanese: '授業は午前八時から午後四時までです。', romaji: 'Jugyou wa gozen hachiji kara gogo yoji made desu.', meaning: '課從上午 8 點上到下午 4 點。' } },
        { japanese: '講義', reading: 'こうぎ', accent: 3, romaji: 'kougi', meaning: '課（講課）', example: { japanese: '講義は十時半からです。', romaji: 'Kougi wa juuji han kara desu.', meaning: '講課從 10 點半開始。' } },
        { japanese: 'アルバイト', reading: 'アルバイト', accent: 3, romaji: 'arubaito', meaning: '打工', example: { japanese: 'アルバイトは何時までですか。', romaji: 'Arubaito wa nanji made desu ka.', meaning: '打工到幾點？' } },
        { japanese: '見学', reading: 'けんがく', accent: 0, romaji: 'kengaku', meaning: '參觀', example: { japanese: '見学は二時からです。', romaji: 'Kengaku wa niji kara desu.', meaning: '參觀從 2 點開始。' } },
        { japanese: '休み', category: null, reading: 'やすみ', accent: 3, romaji: 'yasumi', meaning: '休息、休假', example: { japanese: 'あしたは休みです。', romaji: 'Ashita wa yasumi desu.', meaning: '明天放假。' } },
        { japanese: '昼休み', reading: 'ひるやすみ', accent: 3, romaji: 'hiruyasumi', meaning: '午休', example: { japanese: '昼休みは十二時から一時までです。', romaji: 'Hiruyasumi wa juuniji kara ichiji made desu.', meaning: '午休從 12 點到 1 點。' } },
        { japanese: '試験', reading: 'しけん', accent: 2, romaji: 'shiken', meaning: '考試', example: { japanese: '試験は何時からですか。', romaji: 'Shiken wa nanji kara desu ka.', meaning: '考試幾點開始？' } },
        { japanese: '会議', reading: 'かいぎ', accent: 1, romaji: 'kaigi', meaning: '會議', example: { japanese: '会議は三時に終わりました。', romaji: 'Kaigi wa sanji ni owarimashita.', meaning: '會議 3 點結束了。' } },
        { japanese: '映画', reading: 'えいが', accent: 1, romaji: 'eiga', meaning: '電影', example: { japanese: '映画は何時に終わりますか。', romaji: 'Eiga wa nanji ni owarimasu ka.', meaning: '電影幾點結束？' } }
      ]
    },
    {
      id: 'particles',
      title: '助詞「から、まで、と」',
      description: '時間或地點的起點與終點，以及名詞的並列。',
      patterns: [
        {
          japanese: '名詞 は 〜から 〜まで です。',
          reading: 'めいし は 〜から 〜まで です。',
          romaji: 'Meishi wa ~ kara ~ made desu.',
          meaning: '……從……到……。',
          note: '「から」表示時間或地點範圍的起點，「まで」表示終點，也可以只用其中一個。',
          examples: [
            { japanese: 'デパートは午前十時から午後八時までです。', romaji: 'Depaato wa gozen juuji kara gogo hachiji made desu.', meaning: '百貨公司從上午 10 點開到下午 8 點。' },
            { japanese: '図書館は六時までです。', romaji: 'Toshokan wa rokuji made desu.', meaning: '圖書館開到 6 點。' }
          ]
        },
        {
          japanese: '名詞₁ と 名詞₂',
          reading: 'めいし いち と めいし に',
          romaji: 'Meishi 1 to meishi 2',
          meaning: '……和……',
          note: '「と」連接名詞，表示並列。',
          examples: [
            { japanese: '土曜日と日曜日は休みです。', romaji: 'Doyoubi to nichiyoubi wa yasumi desu.', meaning: '星期六和星期天休息。' },
            { japanese: 'ミラーさんと山田さんはIMCの社員です。', romaji: 'Miraa-san to Yamada-san wa IMC no shain desu.', meaning: '米勒先生和山田先生是 IMC 的員工。' }
          ]
        }
      ],
      items: [
        { japanese: '〜から', reading: '〜から', romaji: '~kara', meaning: '從……', example: { japanese: '銀行は九時からです。', romaji: 'Ginkou wa kuji kara desu.', meaning: '銀行 9 點開始營業。' } },
        { japanese: '〜まで', reading: '〜まで', romaji: '~made', meaning: '到……', example: { japanese: '郵便局は五時までです。', romaji: 'Yuubinkyoku wa goji made desu.', meaning: '郵局營業到 5 點。' } },
        { japanese: '〜と〜', reading: '〜と〜', romaji: '~ to ~', meaning: '……和……', example: { japanese: '休みは土曜日と日曜日です。', romaji: 'Yasumi wa doyoubi to nichiyoubi desu.', meaning: '休假是星期六和星期天。' } }
      ]
    },
    {
      id: 'phone-and-cities',
      title: '電話與世界時間',
      description: '號碼、電話中的「您那邊」，以及紐約、北京、洛杉磯、倫敦。',
      patterns: [
        {
          japanese: '名詞 は 何番 ですか。',
          reading: 'めいし は なんばん ですか。',
          romaji: 'Meishi wa nanban desu ka?',
          meaning: '……是幾號？',
          note: '詢問電話號碼等號碼。電話號碼一個數字一個數字唸，0 讀「ゼロ」或「れい」，中間的「-」讀「の」。',
          examples: [
            { japanese: 'すみません、図書館の電話番号は何番ですか。', romaji: 'Sumimasen, toshokan no denwa bangou wa nanban desu ka.', meaning: '不好意思，圖書館的電話號碼是幾號？' },
            { japanese: '「ミラーさんの部屋は何番ですか。」「三百五です。」', romaji: '"Miraa-san no heya wa nanban desu ka." "Sanbyaku go desu."', meaning: '「米勒先生的房間是幾號？」「305 號。」' }
          ]
        },
        {
          japanese: '都市 は 今 〜時 です。',
          reading: 'とし は いま 〜じ です。',
          romaji: 'Toshi wa ima ~ji desu.',
          meaning: '（某城市）現在是……點。',
          note: '說明某個城市現在的時間，問句用「〜は今何時ですか」。',
          examples: [
            { japanese: '「ペキンは今何時ですか。」「午後五時です。」', romaji: '"Pekin wa ima nanji desu ka." "Gogo goji desu."', meaning: '「北京現在幾點？」「下午 5 點。」' },
            { japanese: 'ロンドンは今午後三時です。', romaji: 'Rondon wa ima gogo sanji desu.', meaning: '倫敦現在是下午 3 點。' }
          ]
        }
      ],
      items: [
        { japanese: '番号', reading: 'ばんごう', accent: 3, romaji: 'bangou', meaning: '號碼', example: { japanese: 'これはわたしの電話番号です。', romaji: 'Kore wa watashi no denwa bangou desu.', meaning: '這是我的電話號碼。' } },
        { japanese: '何番', reading: 'なんばん', accent: 1, romaji: 'nanban', meaning: '幾號', example: { japanese: '大学の電話番号は何番ですか。', romaji: 'Daigaku no denwa bangou wa nanban desu ka.', meaning: '大學的電話號碼是幾號？' } },
        { japanese: 'そちら', reading: 'そちら', accent: 0, romaji: 'sochira', meaning: '那邊、您那邊（電話中指對方）', example: { japanese: '「そちらは何時から何時までですか。」「九時から五時までです。」', romaji: '"Sochira wa nanji kara nanji made desu ka." "Kuji kara goji made desu."', meaning: '「你們那邊從幾點開到幾點？」「從 9 點到 5 點。」' } },
        { japanese: 'ニューヨーク', category: ['city', 'worldCity'], reading: 'ニューヨーク', accent: 3, romaji: 'nyuuyooku', meaning: '紐約', example: { japanese: '「ニューヨークは今何時ですか。」「午前四時です。」', romaji: '"Nyuuyooku wa ima nanji desu ka." "Gozen yoji desu."', meaning: '「紐約現在幾點？」「上午 4 點。」' } },
        { japanese: 'ペキン', category: ['city', 'worldCity'], reading: 'ペキン', accent: 1, romaji: 'pekin', meaning: '北京', example: { japanese: 'ペキンは今午後三時です。', romaji: 'Pekin wa ima gogo sanji desu.', meaning: '北京現在是下午 3 點。' } },
        { japanese: 'ロサンゼルス', category: ['city', 'worldCity'], reading: 'ロサンゼルス', accent: 4, romaji: 'rosanzerusu', meaning: '洛杉磯', example: { japanese: 'ロサンゼルスの銀行は九時からです。', romaji: 'Rosanzerusu no ginkou wa kuji kara desu.', meaning: '洛杉磯的銀行 9 點開始營業。' } },
        { japanese: 'ロンドン', category: ['city', 'worldCity'], reading: 'ロンドン', accent: 1, romaji: 'rondon', meaning: '倫敦', example: { japanese: 'ワット先生はロンドンの人です。', romaji: 'Watto sensei wa Rondon no hito desu.', meaning: '瓦特老師是倫敦人。' } }
      ]
    },
    {
      id: 'conversation',
      title: '會話用語',
      description: '下一個、知道了、但是、真是辛苦啊。',
      items: [
        { japanese: '次の〜', reading: 'つぎの〜', romaji: 'tsugi no ~', meaning: '下一個……', example: { japanese: '次の授業は何時からですか。', romaji: 'Tsugi no jugyou wa nanji kara desu ka.', meaning: '下一堂課幾點開始？' } },
        { japanese: '分かりました', reading: 'わかりました', accent: 4, romaji: 'wakarimashita', meaning: '知道了、明白了', example: { japanese: '「あしたは九時からです。」「分かりました。」', romaji: '"Ashita wa kuji kara desu." "Wakarimashita."', meaning: '「明天從 9 點開始。」「知道了。」' } },
        { japanese: 'でも', reading: 'でも', accent: 1, romaji: 'demo', meaning: '但是', example: { japanese: 'きょうは休みです。でも、あしたは働きます。', romaji: 'Kyou wa yasumi desu. Demo, ashita wa hatarakimasu.', meaning: '今天休息。但是明天要工作。' } },
        { japanese: '大変ですね。', reading: 'たいへんですね。', romaji: 'taihen desu ne.', meaning: '真是辛苦啊。', example: { japanese: '「毎晩十二時まで働きます。」「大変ですね。」', romaji: '"Maiban juuniji made hatarakimasu." "Taihen desu ne."', meaning: '「我每天晚上工作到 12 點。」「真是辛苦啊。」' } }
      ]
    }
  ],
  sentencePatterns: [
    { ja: '{event}は{t1}からです。', zh: '{event}從{t1}開始。', slots: { event: 'event', t1: 'timeDay' } },
    { ja: '{event}は{t1}から{t2}までです。', zh: '{event}從{t1}到{t2}。', slots: { event: 'event', t1: 'timeDay', t2: { category: 'timeDay', after: 't1' } } },
    { ja: '{event}は[何時|なんじ]までですか。', zh: '{event}到幾點？', slots: { event: 'event' } },
    { ja: '{event}は{t}に[終|お]わります。', zh: '{event}{t}結束。', slots: { event: 'event', t: 'timeDay' } },
    { ja: '「{event}は[何時|なんじ]に[終|お]わりましたか。」「{t}に[終|お]わりました。」', zh: '「{event}幾點結束的？」「{t}結束的。」', slots: { event: 'event', t: 'timeDay' } },
    { ja: '{place}は{t1}から{t2}までです。', zh: '{place}從{t1}營業到{t2}。', slots: { place: 'institution', t1: 'timeDay', t2: { category: 'timeDay', after: 't1' } } },
    { ja: '「{place}は[何時|なんじ]からですか。」「{t}からです。」', zh: '「{place}幾點開始營業？」「{t}開始。」', slots: { place: 'institution', t: 'timeDay' } },
    { ja: '{place}の[休|やす]みは{w}です。', zh: '{place}的公休日是{w}。', slots: { place: 'institution', w: 'weekday' } },
    { ja: '{place}の[電話番号|でんわばんごう]は[何番|なんばん]ですか。', zh: '{place}的電話號碼是幾號？', slots: { place: 'institution' } },
    { ja: '「そちらは[何時|なんじ]から[何時|なんじ]までですか。」「{t1}から{t2}までです。」', zh: '「您那邊從幾點到幾點？」「從{t1}到{t2}。」', slots: { t1: 'timeDay', t2: { category: 'timeDay', after: 't1' } } },
    { ja: '「[今|いま]、[何時|なんじ]ですか。」「{c}です。」', zh: '「現在幾點？」「{c}。」', slots: { c: 'clock' } },
    { ja: '「{city}は[今|いま][何時|なんじ]ですか。」「[午前|ごぜん]{t}です。」', zh: '「{city}現在幾點？」「上午{t}。」', slots: { city: 'worldCity', t: 'timeMorning' } },
    { ja: '{city}は[今|いま][午後|ごご]{t}です。', zh: '{city}現在是下午{t}。', slots: { city: 'worldCity', t: 'timeMorning' } },
    { ja: '{p}さんは[毎朝|まいあさ]{t}に[起|お]きます。', zh: '{p}每天早上{t}起床。', slots: { p: 'name', t: 'timeMorning' }, examAlternatives: ['[毎朝|まいあさ]、{p}さんは{t}に[起|お]きます。'] },
    { ja: '{p}さんは[毎晩|まいばん]{t}に[寝|ね]ます。', zh: '{p}每天晚上{t}睡覺。', slots: { p: 'name', t: 'timeNight' }, examAlternatives: ['[毎晩|まいばん]、{p}さんは{t}に[寝|ね]ます。'] },
    { ja: '{d}(は){t}に[起|お]きます。', zh: '{d}{t}起床。', slots: { d: 'futureDay', t: 'timeMorning' } },
    { ja: '{d}(は)[働|はたら]きません。', zh: '{d}不工作。', slots: { d: 'futureDay' } },
    { ja: '{d}、{p}さんは[働|はたら]きませんでした。', zh: '{d}{p}沒有工作。', slots: { d: 'pastDay', p: 'name' }, examAlternatives: ['{p}さんは{d}[働|はたら]きませんでした。'] },
    { ja: '{d}(は){t}に[寝|ね]ました。', zh: '{d}{t}睡了。', slots: { d: 'pastDay', t: 'timeNight' } },
    { ja: '[夕|ゆう]べ、{p}さんは{t}に[寝|ね]ました。', zh: '昨晚{p}{t}睡了。', slots: { p: 'name', t: 'timeNight' }, examAlternatives: ['{p}さんは[夕|ゆう]べ{t}に[寝|ね]ました。'] },
    { ja: 'けさ(は){t}に[起|お]きました。', zh: '今天早上{t}起床了。', slots: { t: 'timeMorning' } },
    { ja: '[今晩|こんばん]、{p}さんは{t}まで[勉強|べんきょう]します。', zh: '今晚{p}要念書到{t}。', slots: { p: 'name', t: 'timeNight' }, examAlternatives: ['{p}さんは[今晩|こんばん]{t}まで[勉強|べんきょう]します。'] },
    { ja: '{p}さんは{t1}から{t2}まで[勉強|べんきょう]しました。', zh: '{p}從{t1}讀書讀到{t2}。', slots: { p: 'name', t1: 'timeDay', t2: { category: 'timeDay', after: 't1' } } },
    { ja: '[昼|ひる]は[働|はたら]きます。[晩|ばん]は[勉強|べんきょう]します。', zh: '白天工作，晚上念書。', slots: {} },
    { ja: '{p}さんは{w1}から{w2}まで[働|はたら]きます。', zh: '{p}從{w1}工作到{w2}。', slots: { p: 'name', w1: 'weekday', w2: { category: 'weekday', after: 'w1' } } },
    { ja: '{event}は{w}です。', zh: '{event}在{w}。', slots: { event: 'event', w: 'weekday' } },
    { ja: '「{event}は[何曜日|なんようび]ですか。」「{w}です。」', zh: '「{event}是星期幾？」「{w}。」', slots: { event: 'event', w: 'weekday' } },
    { ja: '[休|やす]みは{w1}と{w2}です。', zh: '休假是{w1}和{w2}。', slots: { w1: 'weekday', w2: { category: 'weekday', after: 'w1' } } },
    { ja: '{p}さんと{p2}さんは{job}です。', zh: '{p}和{p2}是{job}。', slots: { p: 'name', p2: 'name', job: 'occupation' } },
    { ja: '「{event}は{t1}からです。」「[分|わ]かりました。」', zh: '「{event}從{t1}開始。」「知道了。」', slots: { event: 'event', t1: 'timeDay' } },
    { ja: 'きょうは[休|やす]みです。でも、あしたは{event}です。', zh: '今天休息。但是明天有{event}。', slots: { event: 'event' } },
    { ja: '[次|つぎ]の{event}は{t1}からです。', zh: '下一次{event}從{t1}開始。', slots: { event: 'event', t1: 'timeDay' } },
    { ja: '「([私|わたし]は)[毎晩|まいばん]{t}まで[働|はたら]きます。」「[大変|たいへん]ですね。」', zh: '「我每天晚上工作到{t}。」「真是辛苦啊。」', slots: { t: 'timeNight' } },
    { ja: '{p}さんは[毎晩|まいばん][勉強|べんきょう]します。[私|わたし]も[毎晩|まいばん][勉強|べんきょう]します。', zh: '{p}每天晚上念書。我也每天晚上念書。', slots: { p: 'name' } },
    { ja: '{p}さんは{t}に[寝|ね]ました。{p2}さんも{t}に[寝|ね]ました。', zh: '{p}{t}睡了。{p2}也{t}睡了。', slots: { p: 'name', p2: 'name', t: 'timeNight' } },
    { ja: '{d}(は)[働|はたら]きました。きょうも[働|はたら]きます。', zh: '{d}工作了。今天也要工作。', slots: { d: 'pastDay' } },
    { ja: '[私|わたし]はおとといの[晩|ばん][勉強|べんきょう]しました。きのうの[晩|ばん]も[勉強|べんきょう]しました。', zh: '我前天晚上念書了。昨天晚上也念書了。', slots: {} }
  ]
};
