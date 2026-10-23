// Add new entries here. Keep the word, reading, romaji, meaning, and example fields together.
const dailyWords = [
  {
    word: '水',
    reading: 'みず',
    romaji: 'mizu',
    meaning: '水',
    example: {
      japanese: '水を飲みます。',
      romaji: 'Mizu o nomimasu.',
      meaning: '我喝水。'
    }
  },
  {
    word: '食べる',
    reading: 'たべる',
    romaji: 'taberu',
    meaning: '吃',
    example: {
      japanese: '毎朝、パンを食べます。',
      romaji: 'Maiasa, pan o tabemasu.',
      meaning: '我每天早上吃麵包。'
    }
  },
  {
    word: '学校',
    reading: 'がっこう',
    romaji: 'gakkou',
    meaning: '學校',
    example: {
      japanese: '毎日、学校へ行きます。',
      romaji: 'Mainichi, gakkou e ikimasu.',
      meaning: '我每天去學校。'
    }
  },
  {
    word: '友達',
    reading: 'ともだち',
    romaji: 'tomodachi',
    meaning: '朋友',
    example: {
      japanese: '友達と話します。',
      romaji: 'Tomodachi to hanashimasu.',
      meaning: '我和朋友聊天。'
    }
  },
  {
    word: '今日',
    reading: 'きょう',
    romaji: 'kyou',
    meaning: '今天',
    example: {
      japanese: '今日は天気がいいです。',
      romaji: 'Kyou wa tenki ga ii desu.',
      meaning: '今天天氣很好。'
    }
  },
  {
    word: '勉強',
    reading: 'べんきょう',
    romaji: 'benkyou',
    meaning: '學習、用功',
    example: {
      japanese: '毎晩、日本語を勉強します。',
      romaji: 'Maiban, nihongo o benkyou shimasu.',
      meaning: '我每晚學習日文。'
    }
  },
  {
    word: 'おいしい',
    reading: 'おいしい',
    romaji: 'oishii',
    meaning: '好吃、美味',
    example: {
      japanese: 'このケーキはおいしいです。',
      romaji: 'Kono keeki wa oishii desu.',
      meaning: '這個蛋糕很好吃。'
    }
  },
  {
    word: '猫',
    reading: 'ねこ',
    romaji: 'neko',
    meaning: '貓',
    example: {
      japanese: '猫がいます。',
      romaji: 'Neko ga imasu.',
      meaning: '有一隻貓。'
    }
  },
  {
    word: '犬',
    reading: 'いぬ',
    romaji: 'inu',
    meaning: '狗',
    example: {
      japanese: '犬が走っています。',
      romaji: 'Inu ga hashitte imasu.',
      meaning: '狗正在跑。'
    }
  },
  {
    word: '本',
    reading: 'ほん',
    romaji: 'hon',
    meaning: '書',
    example: {
      japanese: '毎晩、本を読みます。',
      romaji: 'Maiban, hon o yomimasu.',
      meaning: '我每晚讀書。'
    }
  },
  {
    word: '駅',
    reading: 'えき',
    romaji: 'eki',
    meaning: '車站',
    example: {
      japanese: '駅で友達に会います。',
      romaji: 'Eki de tomodachi ni aimasu.',
      meaning: '我在車站和朋友見面。'
    }
  },
  {
    word: '朝',
    reading: 'あさ',
    romaji: 'asa',
    meaning: '早上',
    example: {
      japanese: '朝ごはんを食べます。',
      romaji: 'Asagohan o tabemasu.',
      meaning: '我吃早餐。'
    }
  },
  {
    word: '夜',
    reading: 'よる',
    romaji: 'yoru',
    meaning: '夜晚',
    example: {
      japanese: '夜に日本語を勉強します。',
      romaji: 'Yoru ni nihongo o benkyou shimasu.',
      meaning: '我晚上學日文。'
    }
  },
  {
    word: '先生',
    reading: 'せんせい',
    romaji: 'sensei',
    meaning: '老師',
    example: {
      japanese: '先生に質問します。',
      romaji: 'Sensei ni shitsumon shimasu.',
      meaning: '我向老師提問。'
    }
  },
  {
    word: '学生',
    reading: 'がくせい',
    romaji: 'gakusei',
    meaning: '學生',
    example: {
      japanese: '私は学生です。',
      romaji: 'Watashi wa gakusei desu.',
      meaning: '我是學生。'
    }
  },
  {
    word: '家',
    reading: 'いえ',
    romaji: 'ie',
    meaning: '家',
    example: {
      japanese: '家に帰ります。',
      romaji: 'Ie ni kaerimasu.',
      meaning: '我回家。'
    }
  },
  {
    word: '車',
    reading: 'くるま',
    romaji: 'kuruma',
    meaning: '汽車',
    example: {
      japanese: '車で会社へ行きます。',
      romaji: 'Kuruma de kaisha e ikimasu.',
      meaning: '我開車去公司。'
    }
  },
  {
    word: '電車',
    reading: 'でんしゃ',
    romaji: 'densha',
    meaning: '電車',
    example: {
      japanese: '電車に乗ります。',
      romaji: 'Densha ni norimasu.',
      meaning: '我搭電車。'
    }
  },
  {
    word: '食堂',
    reading: 'しょくどう',
    romaji: 'shokudou',
    meaning: '餐廳、食堂',
    example: {
      japanese: '食堂で昼ごはんを食べます。',
      romaji: 'Shokudou de hirugohan o tabemasu.',
      meaning: '我在食堂吃午餐。'
    }
  },
  {
    word: 'コーヒー',
    reading: 'コーヒー',
    romaji: 'koohii',
    meaning: '咖啡',
    example: {
      japanese: '朝、コーヒーを飲みます。',
      romaji: 'Asa, koohii o nomimasu.',
      meaning: '我早上喝咖啡。'
    }
  },
  {
    word: 'りんご',
    reading: 'りんご',
    romaji: 'ringo',
    meaning: '蘋果',
    example: {
      japanese: 'りんごを一つください。',
      romaji: 'Ringo o hitotsu kudasai.',
      meaning: '請給我一顆蘋果。'
    }
  },
  {
    word: '大きい',
    reading: 'おおきい',
    romaji: 'ookii',
    meaning: '大的',
    example: {
      japanese: 'この犬は大きいです。',
      romaji: 'Kono inu wa ookii desu.',
      meaning: '這隻狗很大。'
    }
  },
  {
    word: '小さい',
    reading: 'ちいさい',
    romaji: 'chiisai',
    meaning: '小的',
    example: {
      japanese: '小さいかばんを買いました。',
      romaji: 'Chiisai kaban o kaimashita.',
      meaning: '我買了一個小包包。'
    }
  },
  {
    word: '新しい',
    reading: 'あたらしい',
    romaji: 'atarashii',
    meaning: '新的',
    example: {
      japanese: '新しい本を買いました。',
      romaji: 'Atarashii hon o kaimashita.',
      meaning: '我買了一本新書。'
    }
  },
  {
    word: '好き',
    reading: 'すき',
    romaji: 'suki',
    meaning: '喜歡',
    example: {
      japanese: '私は音楽が好きです。',
      romaji: 'Watashi wa ongaku ga suki desu.',
      meaning: '我喜歡音樂。'
    }
  },
  {
    word: '見る',
    reading: 'みる',
    romaji: 'miru',
    meaning: '看',
    example: {
      japanese: '週末に映画を見ます。',
      romaji: 'Shuumatsu ni eiga o mimasu.',
      meaning: '我週末看電影。'
    }
  },
  {
    word: '聞く',
    reading: 'きく',
    romaji: 'kiku',
    meaning: '聽、詢問',
    example: {
      japanese: '音楽を聞きます。',
      romaji: 'Ongaku o kikimasu.',
      meaning: '我聽音樂。'
    }
  },
  {
    word: '話す',
    reading: 'はなす',
    romaji: 'hanasu',
    meaning: '說、交談',
    example: {
      japanese: '友達と日本語で話します。',
      romaji: 'Tomodachi to nihongo de hanashimasu.',
      meaning: '我和朋友用日文交談。'
    }
  },
  {
    word: '買う',
    reading: 'かう',
    romaji: 'kau',
    meaning: '買',
    example: {
      japanese: 'パンを買います。',
      romaji: 'Pan o kaimasu.',
      meaning: '我買麵包。'
    }
  },
  {
    word: '行く',
    reading: 'いく',
    romaji: 'iku',
    meaning: '去',
    example: {
      japanese: '明日、図書館へ行きます。',
      romaji: 'Ashita, toshokan e ikimasu.',
      meaning: '我明天去圖書館。'
    }
  },
  {
    word: '来る',
    reading: 'くる',
    romaji: 'kuru',
    meaning: '來',
    example: {
      japanese: '友達が家に来ます。',
      romaji: 'Tomodachi ga ie ni kimasu.',
      meaning: '朋友會來我家。'
    }
  },
  {
    word: '待つ',
    reading: 'まつ',
    romaji: 'matsu',
    meaning: '等待',
    example: {
      japanese: 'ここで待ってください。',
      romaji: 'Koko de matte kudasai.',
      meaning: '請在這裡等。'
    }
  },
  {
    word: 'かわいい',
    reading: 'かわいい',
    romaji: 'kawaii',
    meaning: '可愛',
    example: {
      japanese: 'この猫はかわいいです。',
      romaji: 'Kono neko wa kawaii desu.',
      meaning: '這隻貓很可愛。'
    }
  },
  {
    word: '元気',
    reading: 'げんき',
    romaji: 'genki',
    meaning: '有精神、健康',
    example: {
      japanese: 'お元気ですか。',
      romaji: 'Ogenki desu ka?',
      meaning: '你好嗎？'
    }
  },
  {
    word: '天気',
    reading: 'てんき',
    romaji: 'tenki',
    meaning: '天氣',
    example: {
      japanese: '明日の天気は雨です。',
      romaji: 'Ashita no tenki wa ame desu.',
      meaning: '明天的天氣是雨天。'
    }
  }
];