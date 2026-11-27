const minnaLessonTwoTopic = {
  id: 'minna-lesson-2',
  title: '第 2 課',
  group: 'minna',
  marker: '2',
  summary: 'これ／それ／あれ與身邊物品',
  description: '指示詞「これ／それ／あれ」「この／その／あの」、身邊物品、語言與會話用語，以及「の」的用法。',
  lessons: [
    {
      id: 'demonstratives',
      title: '指示詞與疑問',
      description: '指稱物品的「これ／それ／あれ」、後接名詞的「この／その／あの」，以及「何」「そう」。',
      note: 'これ：離說話者近的東西；それ：離聽者近的東西；あれ：離雙方都遠的東西。「この／その／あの」後面一定要接名詞。',
      patterns: [
        {
          japanese: 'これ／それ／あれ は 名詞 です。',
          reading: 'これ／それ／あれ は めいし です。',
          romaji: 'Kore / sore / are wa meishi desu.',
          meaning: '這個／那個是……。',
          note: '「これ、それ、あれ」可單獨指稱物品。',
          examples: [
            { japanese: '「これは何ですか。」「それは辞書です。」', romaji: '"Kore wa nan desu ka." "Sore wa jisho desu."', meaning: '「這是什麼？」「那是字典。」' },
            { japanese: 'あれはコンピューターです。', romaji: 'Are wa konpyuutaa desu.', meaning: '那是電腦。' }
          ]
        },
        {
          japanese: 'この／その／あの 名詞',
          reading: 'この／その／あの めいし',
          romaji: 'Kono / sono / ano meishi',
          meaning: '這個／那個……。',
          note: '「この、その、あの」後面要直接接名詞。例如：この本、その雑誌、あの人。',
          examples: [
            { japanese: 'この本はワットさんのです。', romaji: 'Kono hon wa Watto-san no desu.', meaning: '這本書是華特先生的。' },
            { japanese: 'あの車はサントスさんのです。', romaji: 'Ano kuruma wa Santosu-san no desu.', meaning: '那輛車是桑托斯先生的。' }
          ]
        },
        {
          japanese: 'これは何ですか。',
          reading: 'これはなんですか。',
          romaji: 'Kore wa nan desu ka?',
          meaning: '這是什麼？',
          note: '用「何」詢問物品名稱。',
          type: 'phrase'
        },
        {
          japanese: 'そうです。／違います。',
          reading: 'そうです。／ちがいます。',
          romaji: 'Sou desu. / Chigaimasu.',
          meaning: '是的。／不是。',
          note: '可用於確認或否定對方的猜測。',
          type: 'phrase'
        }
      ],
      items: [
        { japanese: 'これ', reading: 'これ', accent: 0, romaji: 'kore', meaning: '這（離說話者近的東西）', example: { japanese: 'これは本です。', romaji: 'Kore wa hon desu.', meaning: '這是書。' } },
        { japanese: 'それ', reading: 'それ', accent: 0, romaji: 'sore', meaning: '那（離聽者近的東西）', example: { japanese: 'それは辞書ですか。', romaji: 'Sore wa jisho desu ka.', meaning: '那是字典嗎？' } },
        { japanese: 'あれ', reading: 'あれ', accent: 0, romaji: 'are', meaning: '那（離說話者、聽者都遠的東西）', example: { japanese: 'あれはテレビです。', romaji: 'Are wa terebi desu.', meaning: '那是電視。' } },
        { japanese: 'この〜', reading: 'この〜', romaji: 'kono ~', meaning: '這個～', example: { japanese: 'この鉛筆はだれのですか。', romaji: 'Kono enpitsu wa dare no desu ka.', meaning: '這枝鉛筆是誰的？' } },
        { japanese: 'その〜', reading: 'その〜', romaji: 'sono ~', meaning: '那個～（離聽者近）', example: { japanese: 'その雑誌は先生のです。', romaji: 'Sono zasshi wa sensei no desu.', meaning: '那本雜誌是老師的。' } },
        { japanese: 'あの〜', reading: 'あの〜', romaji: 'ano ~', meaning: '那個～（離雙方都遠）', example: { japanese: 'あのかばんはだれのですか。', romaji: 'Ano kaban wa dare no desu ka.', meaning: '那個包包是誰的？' } },
        { japanese: '何', reading: 'なん', accent: 1, romaji: 'nan', meaning: '什麼', example: { japanese: '「これは何ですか。」「名刺です。」', romaji: '"Kore wa nan desu ka." "Meishi desu."', meaning: '「這是什麼？」「是名片。」' } },
        { japanese: 'そう', reading: 'そう', accent: 1, romaji: 'sou', meaning: '是的', example: { japanese: '「それはカメラですか。」「はい、そうです。」', romaji: '"Sore wa kamera desu ka." "Hai, sou desu."', meaning: '「那是相機嗎？」「是的。」' } }
      ]
    },
    {
      id: 'books-stationery-and-languages',
      category: ['thing', 'smallThing'],
      title: '書籍、文具與語言',
      description: '書、字典、報紙、筆記本、筆，以及語言的說法。',
      patterns: [
        {
          japanese: '何の 名詞 ですか。',
          reading: 'なんの めいし ですか。',
          romaji: 'Nan no meishi desu ka?',
          meaning: '是什麼（方面）的……？',
          note: '「の」也可表示性質、內容。',
          examples: [
            { japanese: '「これは何の本ですか。」「日本語の本です。」', romaji: '"Kore wa nan no hon desu ka." "Nihongo no hon desu."', meaning: '「這是什麼書？」「是日語書。」' },
            { japanese: '「ワットさんは何の先生ですか。」「英語の先生です。」', romaji: '"Watto-san wa nan no sensei desu ka." "Eigo no sensei desu."', meaning: '「華特先生是什麼老師？」「是英語老師。」' }
          ]
        },
        {
          japanese: '名詞₁ ですか、名詞₂ ですか。',
          reading: 'めいし いち ですか、めいし に ですか。',
          romaji: 'Meishi 1 desu ka, meishi 2 desu ka?',
          meaning: '是……還是……？',
          note: '不確定是什麼東西時，可以連續舉例詢問。回答時不用「はい／いいえ」，直接說出答案。',
          examples: [
            { japanese: '「それはボールペンですか、シャープペンシルですか。」「シャープペンシルです。」', romaji: '"Sore wa boorupen desu ka, shaapupenshiru desu ka." "Shaapupenshiru desu."', meaning: '「那是原子筆還是自動鉛筆？」「是自動鉛筆。」' },
            { japanese: '「これは英語の辞書ですか、日本語の辞書ですか。」「日本語の辞書です。」', romaji: '"Kore wa eigo no jisho desu ka, nihongo no jisho desu ka." "Nihongo no jisho desu."', meaning: '「這是英語字典還是日語字典？」「是日語字典。」' }
          ]
        }
      ],
      items: [
        { japanese: '本', category: ['thing', 'smallThing', 'media'], reading: 'ほん', accent: 1, romaji: 'hon', meaning: '書', example: { japanese: 'それは私の本です。', romaji: 'Sore wa watashi no hon desu.', meaning: '那是我的書。' } },
        { japanese: '辞書', category: ['thing', 'smallThing', 'media'], reading: 'じしょ', accent: 1, romaji: 'jisho', meaning: '字典', example: { japanese: 'この辞書はだれのですか。', romaji: 'Kono jisho wa dare no desu ka.', meaning: '這本字典是誰的？' } },
        { japanese: '雑誌', category: ['thing', 'smallThing', 'media'], reading: 'ざっし', accent: 0, romaji: 'zasshi', meaning: '雜誌', example: { japanese: 'それは何の雑誌ですか。', romaji: 'Sore wa nan no zasshi desu ka.', meaning: '那是什麼雜誌？' } },
        { japanese: '新聞', category: ['thing', 'smallThing', 'media'], reading: 'しんぶん', accent: 0, romaji: 'shinbun', meaning: '報紙', example: { japanese: 'あれは日本の新聞です。', romaji: 'Are wa Nihon no shinbun desu.', meaning: '那是日本的報紙。' } },
        { japanese: 'ノート', reading: 'ノート', accent: 1, romaji: 'nooto', meaning: '筆記本', example: { japanese: 'それはノートですか、手帳ですか。', romaji: 'Sore wa nooto desu ka, techou desu ka.', meaning: '那是筆記本還是記事本？' } },
        { japanese: '手帳', reading: 'てちょう', accent: 0, romaji: 'techou', meaning: '記事本', example: { japanese: 'この手帳は私のではありません。', romaji: 'Kono techou wa watashi no dewa arimasen.', meaning: '這本記事本不是我的。' } },
        { japanese: '名刺', reading: 'めいし', accent: 0, romaji: 'meishi', meaning: '名片', example: { japanese: 'これは私の名刺です。', romaji: 'Kore wa watashi no meishi desu.', meaning: '這是我的名片。' } },
        { japanese: 'カード', reading: 'カード', accent: 1, romaji: 'kaado', meaning: '卡片', example: { japanese: 'これはわたしのカードです。', romaji: 'Kore wa watashi no kaado desu.', meaning: '這是我的卡片。' } },
        { japanese: '鉛筆', reading: 'えんぴつ', accent: 0, romaji: 'enpitsu', meaning: '鉛筆', example: { japanese: '「これは鉛筆ですか。」「いいえ、ボールペンです。」', romaji: '"Kore wa enpitsu desu ka." "Iie, boorupen desu."', meaning: '「這是鉛筆嗎？」「不，是原子筆。」' } },
        { japanese: 'ボールペン', reading: 'ボールペン', accent: 0, romaji: 'boorupen', meaning: '原子筆', example: { japanese: 'このボールペンは日本のです。', romaji: 'Kono boorupen wa Nihon no desu.', meaning: '這枝原子筆是日本的。' } },
        { japanese: 'シャープペンシル', reading: 'シャープペンシル', accent: 4, romaji: 'shaapupenshiru', meaning: '自動鉛筆', example: { japanese: 'あれはだれのシャープペンシルですか。', romaji: 'Are wa dare no shaapupenshiru desu ka.', meaning: '那是誰的自動鉛筆？' } },
        { japanese: '英語', category: 'language', reading: 'えいご', accent: 0, romaji: 'eigo', meaning: '英語', example: { japanese: 'これは英語の新聞です。', romaji: 'Kore wa eigo no shinbun desu.', meaning: '這是英文報紙。' } },
        { japanese: '日本語', category: 'language', sentenceZh: '日語', reading: 'にほんご', accent: 0, romaji: 'nihongo', meaning: '日語', example: { japanese: '「林さんは何の先生ですか。」「日本語の先生です。」', romaji: '"Rin-san wa nan no sensei desu ka." "Nihongo no sensei desu."', meaning: '「林老師是什麼老師？」「是日語老師。」' } },
        { japanese: '〜語', category: null, reading: '〜ご', romaji: '~go', meaning: '～語', example: { japanese: 'これは何語の本ですか。', romaji: 'Kore wa nanigo no hon desu ka.', meaning: '這是哪種語言的書？' } }
      ]
    },
    {
      id: 'personal-belongings',
      category: 'thing',
      title: '隨身物品',
      description: '鑰匙、鐘錶、傘、包包、手錶、學生證、眼鏡與帽子。',
      patterns: [
        {
          japanese: 'これは 名詞 ですか。',
          reading: 'これは めいし ですか。',
          romaji: 'Kore wa meishi desu ka?',
          meaning: '這是……嗎？',
          note: '句尾加「か」構成疑問句。',
          examples: [
            { japanese: '「これはかぎですか。」「はい、そうです。」', romaji: '"Kore wa kagi desu ka." "Hai, sou desu."', meaning: '「這是鑰匙嗎？」「是的。」' },
            { japanese: '「これは学生証ですか。」「いいえ、違います。名刺です。」', romaji: '"Kore wa gakuseishou desu ka." "Iie, chigaimasu. Meishi desu."', meaning: '「這是學生證嗎？」「不，不是。是名片。」' }
          ]
        },
        {
          japanese: '名詞₁ の 名詞₂',
          reading: 'めいし いち の めいし に',
          romaji: 'Meishi 1 no meishi 2',
          meaning: '……的……。',
          note: '「の」可表示物品的所屬關係。',
          examples: [
            { japanese: 'これはミラーさんの傘です。', romaji: 'Kore wa Miraa-san no kasa desu.', meaning: '這是米勒先生的傘。' },
            { japanese: '「それはだれのかばんですか。」「佐藤さんのかばんです。」', romaji: '"Sore wa dare no kaban desu ka." "Satou-san no kaban desu."', meaning: '「那是誰的包包？」「是佐藤小姐的包包。」' }
          ]
        },
        {
          japanese: 'それは 私の です。',
          reading: 'それは わたしの です。',
          romaji: 'Sore wa watashi no desu.',
          meaning: '那是我的。',
          note: '「の」表示所有。已知或重複的名詞可以省略，只留下「の」。例如：この辞書はだれの（辞書）ですか。',
          type: 'phrase'
        }
      ],
      items: [
        { japanese: 'かぎ', category: ['thing', 'smallThing'], reading: 'かぎ', accent: 2, romaji: 'kagi', meaning: '鑰匙', example: { japanese: 'これは車のかぎです。', romaji: 'Kore wa kuruma no kagi desu.', meaning: '這是車子的鑰匙。' } },
        { japanese: '時計', reading: 'とけい', accent: 0, romaji: 'tokei', meaning: '鐘錶', example: { japanese: 'それは日本の時計ですか。', romaji: 'Sore wa Nihon no tokei desu ka.', meaning: '那是日本的鐘錶嗎？' } },
        { japanese: '傘', category: ['thing', 'smallThing'], reading: 'かさ', accent: 1, romaji: 'kasa', meaning: '傘', example: { japanese: 'この傘は私のです。', romaji: 'Kono kasa wa watashi no desu.', meaning: '這把傘是我的。' } },
        { japanese: 'かばん', category: ['thing', 'smallThing'], reading: 'かばん', accent: 0, romaji: 'kaban', meaning: '皮包、提包', example: { japanese: 'そのかばんは私のではありません。', romaji: 'Sono kaban wa watashi no dewa arimasen.', meaning: '那個包包不是我的。' } },
        { japanese: '腕時計', reading: 'うでどけい', accent: 3, romaji: 'udedokei', meaning: '手錶', example: { japanese: 'あれはだれの腕時計ですか。', romaji: 'Are wa dare no udedokei desu ka.', meaning: '那是誰的手錶？' } },
        { japanese: '学生証', reading: 'がくせいしょう', accent: 0, romaji: 'gakuseishou', meaning: '學生證', example: { japanese: 'これはわたしの学生証です。', romaji: 'Kore wa watashi no gakuseishou desu.', meaning: '這是我的學生證。' } },
        { japanese: '眼鏡', category: ['thing', 'smallThing'], reading: 'めがね', accent: 1, romaji: 'megane', meaning: '眼鏡', example: { japanese: 'この眼鏡は先生のです。', romaji: 'Kono megane wa sensei no desu.', meaning: '這副眼鏡是老師的。' } },
        { japanese: '帽子', category: ['thing', 'smallThing'], reading: 'ぼうし', accent: 0, romaji: 'boushi', meaning: '帽子', example: { japanese: 'その帽子はわたしのじゃありません。', romaji: 'Sono boushi wa watashi no ja arimasen.', meaning: '那頂帽子不是我的。' } }
      ]
    },
    {
      id: 'electronics',
      category: 'thing',
      title: '電器與電子用品',
      description: 'CD、電視、收音機、相機、電腦與手機等。',
      items: [
        { japanese: 'CD', category: ['thing', 'smallThing', 'media'], reading: 'シーディー', accent: 3, romaji: 'shiidii', meaning: 'CD、光碟', example: { japanese: '「これは何のCDですか。」「日本語のCDです。」', romaji: '"Kore wa nan no shiidii desu ka." "Nihongo no shiidii desu."', meaning: '「這是什麼 CD？」「是日語 CD。」' } },
        { japanese: 'テレビ', reading: 'テレビ', accent: 1, romaji: 'terebi', meaning: '電視', example: { japanese: '「あれはテレビですか。」「いいえ、ラジオです。」', romaji: '"Are wa terebi desu ka." "Iie, rajio desu."', meaning: '「那是電視嗎？」「不，是收音機。」' } },
        { japanese: 'ラジオ', reading: 'ラジオ', accent: 1, romaji: 'rajio', meaning: '收音機', example: { japanese: 'これは日本のラジオです。', romaji: 'Kore wa Nihon no rajio desu.', meaning: '這是日本的收音機。' } },
        { japanese: 'カメラ', reading: 'カメラ', accent: 1, romaji: 'kamera', meaning: '照相機', example: { japanese: 'このカメラは山田さんのです。', romaji: 'Kono kamera wa Yamada-san no desu.', meaning: '這台相機是山田的。' } },
        { japanese: 'コンピューター', reading: 'コンピューター', accent: 3, romaji: 'konpyuutaa', meaning: '電腦', example: { japanese: 'あのコンピューターは先生のです。', romaji: 'Ano konpyuutaa wa sensei no desu.', meaning: '那台電腦是老師的。' } },
        { japanese: '携帯電話', reading: 'けいたいでんわ', accent: 5, romaji: 'keitai denwa', meaning: '手機', example: { japanese: 'あれは先生の携帯電話です。', romaji: 'Are wa sensei no keitai denwa desu.', meaning: '那是老師的手機。' } },
        { japanese: 'スマートフォン', reading: 'スマートフォン', accent: 4, romaji: 'sumaato fon', meaning: '智慧型手機', example: { japanese: 'このスマートフォンはだれのですか。', romaji: 'Kono sumaatofon wa dare no desu ka.', meaning: '這支智慧型手機是誰的？' } },
        { japanese: 'テープ', category: ['thing', 'smallThing'], sentenceZh: '錄音帶', reading: 'テープ', accent: 1, romaji: 'teepu', meaning: '帶子、錄音帶', example: { japanese: 'それは日本語のテープです。', romaji: 'Sore wa nihongo no teepu desu.', meaning: '那是日語的錄音帶。' } },
        { japanese: 'タブレット', reading: 'タブレット', accent: 1, romaji: 'taburetto', meaning: '平板電腦', example: { japanese: 'そのタブレットはあなたのですか。', romaji: 'Sono taburetto wa anata no desu ka.', meaning: '那台平板是你的嗎？' } }
      ]
    },
    {
      id: 'furniture-and-cars',
      category: 'thing',
      title: '家具與汽車',
      description: '桌子、椅子與汽車。',
      items: [
        { japanese: '机', reading: 'つくえ', accent: 0, romaji: 'tsukue', meaning: '桌子', example: { japanese: 'その机は私のです。', romaji: 'Sono tsukue wa watashi no desu.', meaning: '那張桌子是我的。' } },
        { japanese: 'いす', reading: 'いす', accent: 0, romaji: 'isu', meaning: '椅子', example: { japanese: 'それは大学のいすです。', romaji: 'Sore wa daigaku no isu desu.', meaning: '那是大學的椅子。' } },
        { japanese: '車', category: ['thing', 'vehicle', 'localVehicle'], sentenceZh: '車子', sentenceZhAction: '開車', reading: 'くるま', accent: 0, romaji: 'kuruma', meaning: '汽車、車子', example: { japanese: 'あれはだれの車ですか。', romaji: 'Are wa dare no kuruma desu ka.', meaning: '那是誰的車？' } },
        { japanese: '自動車', category: ['thing', 'vehicle', 'localVehicle'], sentenceZhAction: '開車', reading: 'じどうしゃ', accent: 2, romaji: 'jidousha', meaning: '汽車（正式說法）', example: { japanese: 'これは日本の自動車です。', romaji: 'Kore wa Nihon no jidousha desu.', meaning: '這是日本的汽車。' } }
      ]
    },
    {
      id: 'gifts-and-money',
      title: '伴手禮與金錢',
      description: '巧克力、咖啡、伴手禮，以及日圓與元。',
      items: [
        { japanese: 'チョコレート', category: ['thing', 'smallThing', 'gift'], reading: 'チョコレート', accent: 3, romaji: 'chokoreeto', meaning: '巧克力', example: { japanese: 'これはおみやげのチョコレートです。', romaji: 'Kore wa omiyage no chokoreeto desu.', meaning: '這是當伴手禮的巧克力。' } },
        { japanese: 'コーヒー', category: ['thing', 'smallThing', 'gift'], reading: 'コーヒー', accent: 3, romaji: 'koohii', meaning: '咖啡', example: { japanese: 'これはブラジルのコーヒーです。', romaji: 'Kore wa Burajiru no koohii desu.', meaning: '這是巴西的咖啡。' } },
        { japanese: 'おみやげ', category: ['thing', 'smallThing', 'gift'], reading: 'おみやげ', accent: 0, romaji: 'omiyage', meaning: '伴手禮、土產', example: { japanese: 'これは台湾のおみやげです。', romaji: 'Kore wa Taiwan no omiyage desu.', meaning: '這是台灣的伴手禮。' } },
        { japanese: '円', reading: 'えん', accent: 1, romaji: 'en', meaning: '日圓', example: { japanese: 'これは日本の五百円です。', romaji: 'Kore wa Nihon no gohyaku en desu.', meaning: '這是日本的 500 日圓。' } },
        { japanese: '元', reading: 'げん', accent: 1, romaji: 'gen', meaning: '元', example: { japanese: 'これは台湾の百元です。', romaji: 'Kore wa Taiwan no hyaku gen desu.', meaning: '這是台灣的 100 元。' } }
      ]
    },
    {
      id: 'conversation',
      title: '會話用語',
      description: '打招呼、道謝、回應與感嘆的說法。',
      items: [
        { japanese: 'これからお世話になります。', reading: 'これからおせわになります。', romaji: 'korekara osewa ni narimasu.', meaning: '今後將承蒙您的照顧。', example: { japanese: '山田です。これからお世話になります。', romaji: 'Yamada desu. Korekara osewa ni narimasu.', meaning: '我是山田，今後請多關照。' } },
        { japanese: 'こちらこそどうぞよろしくお願いします。', reading: 'こちらこそどうぞよろしくおねがいします。', romaji: 'kochira koso douzo yoroshiku onegaishimasu.', meaning: '哪裡哪裡，也請您多多指教', example: { japanese: '「どうぞよろしくお願いします。」「こちらこそどうぞよろしくお願いします。」', romaji: '"Douzo yoroshiku onegaishimasu." "Kochira koso douzo yoroshiku onegaishimasu."', meaning: '「請多指教。」「哪裡哪裡，也請您多多指教。」' } },
        { japanese: 'あのう', reading: 'あのう', romaji: 'anou', meaning: '那個……（客氣、躊躇地打招呼時）', example: { japanese: 'あのう、これはだれの傘ですか。', romaji: 'Anou, kore wa dare no kasa desu ka.', meaning: '那個……這是誰的傘？' } },
        { japanese: 'えっ。', reading: 'えっ。', romaji: 'e!', meaning: '咦……（聽到意外的消息時）', example: { japanese: '「これは私の車です。」「えっ、そうですか。」', romaji: '"Kore wa watashi no kuruma desu." "E! Sou desu ka."', meaning: '「這是我的車。」「咦，是這樣啊。」' } },
        { japanese: 'どうぞ。', reading: 'どうぞ。', romaji: 'douzo.', meaning: '請。（勸別人做某事時）', example: { japanese: 'コーヒー、どうぞ。', romaji: 'Koohii, douzo.', meaning: '請喝咖啡。' } },
        { japanese: 'どうもありがとうございます。', reading: 'どうもありがとうございます。', romaji: 'doumo arigatou gozaimasu.', meaning: '謝謝。', example: { japanese: '「どうぞ。」「どうもありがとうございます。」', romaji: '"Douzo." "Doumo arigatou gozaimasu."', meaning: '「請。」「謝謝。」' } },
        { japanese: 'そうですか。', reading: 'そうですか。', romaji: 'sou desu ka.', meaning: '這樣啊', example: { japanese: '「この辞書は先生のです。」「そうですか。」', romaji: '"Kono jisho wa sensei no desu." "Sou desu ka."', meaning: '「這本字典是老師的。」「這樣啊。」' } },
        { japanese: '違います。', reading: 'ちがいます。', romaji: 'chigaimasu.', meaning: '不是。', example: { japanese: '「それはノートですか。」「いいえ、違います。手帳です。」', romaji: '"Sore wa nooto desu ka." "Iie, chigaimasu. Techou desu."', meaning: '「那是筆記本嗎？」「不，不是。是記事本。」' } },
        { japanese: 'あ', reading: 'あ', romaji: 'a', meaning: '啊（意識到什麼時）', example: { japanese: 'あ、私のかぎです。', romaji: 'A, watashi no kagi desu.', meaning: '啊，是我的鑰匙。' } }
      ]
    }
  ],
  sentencePatterns: [
    { ja: 'これは{p}さんの{thing}です。', zh: '這是{p}的{thing}。', slots: { p: 'name', thing: 'thing' } },
    { ja: 'それは{thing}ですか。', zh: '那是{thing}嗎？', slots: { thing: 'thing' } },
    { ja: 'あれはだれの{thing}ですか。', zh: '那是誰的{thing}？', slots: { thing: 'thing' } },
    { ja: 'この{thing}は{p}さんのです。', zh: '這個{thing}是{p}的。', slots: { thing: 'thing', p: 'name' } },
    { ja: 'その{thing}は[私|わたし]のではありません。', zh: '那個{thing}不是我的。', slots: { thing: 'thing' } },
    { ja: 'それは{thing}ですか、{thing2}ですか。', zh: '那是{thing}還是{thing2}？', slots: { thing: 'thing', thing2: 'thing' } },
    { ja: 'これは{country}の{thing}です。', zh: '這是{country}的{thing}。', slots: { country: 'country', thing: 'thing' } },
    { ja: 'あの{job}は{p}さんです。', zh: '那位{job}是{p}。', slots: { job: 'occupation', p: 'name' } },
    { ja: 'これは{thing}です。', zh: '這是{thing}。', slots: { thing: 'thing' } },
    { ja: 'あれは{thing}ですか。', zh: '那是{thing}嗎？', slots: { thing: 'thing' } },
    { ja: 'その{thing}は[私|わたし]のです。', zh: '那個{thing}是我的。', slots: { thing: 'thing' } },
    { ja: '「これは[何|なん]ですか。」「{thing}です。」', zh: '「這是什麼？」「是{thing}。」', slots: { thing: 'thing' } },
    { ja: '「それは{thing}ですか。」「はい、そうです。」', zh: '「那是{thing}嗎？」「是的，沒錯。」', slots: { thing: 'thing' } },
    { ja: '「これは{p}さんの{thing}ですか。」「いいえ、[違|ちが]います。」', zh: '「這是{p}的{thing}嗎？」「不，不是。」', slots: { p: 'name', thing: 'thing' } },
    { ja: '「{p}さんは[何|なん]の[先生|せんせい]ですか。」「{language}の[先生|せんせい]です。」', zh: '「{p}是什麼老師？」「是{language}老師。」', slots: { p: 'name', language: 'language' } },
    { ja: '{p}さんは{language}の[先生|せんせい]です。', zh: '{p}是{language}老師。', slots: { p: 'name', language: 'language' } },
    { ja: 'これは{language}の{media}です。', zh: '這是{language}的{media}。', slots: { language: 'language', media: 'media' } },
    { ja: '「それは[何|なん]の{media}ですか。」「{language}の{media}です。」', zh: '「那是什麼{media}？」「是{language}的{media}。」', slots: { media: 'media', language: 'language' } },
    { ja: 'あのう、これは{p}さんの{thing}ですか。', zh: '那個……這是{p}的{thing}嗎？', slots: { p: 'name', thing: 'thing' } },
    { ja: '「これは{gift}です。どうぞ。」「どうもありがとうございます。」', zh: '「這是{gift}，請收下。」「謝謝。」', slots: { gift: 'gift' } },
    { ja: '「それは{thing}ですか。」「いいえ、[違|ちが]います。{thing2}です。」', zh: '「那是{thing}嗎？」「不，不是。是{thing2}。」', slots: { thing: 'thing', thing2: 'thing' } },
    { ja: '「この{thing}は{p}さんのです。」「そうですか。」', zh: '「這個{thing}是{p}的。」「這樣啊。」', slots: { thing: 'thing', p: 'name' } },
    { ja: '「{p}です。これからお[世話|せわ]になります。」「こちらこそどうぞよろしくお[願|ねが]いします。」', zh: '「我是{p}，今後請多關照。」「哪裡哪裡，也請您多多指教。」', slots: { p: 'name' } },
    { ja: 'あ、[私|わたし]の{thing}です。', zh: '啊，是我的{thing}。', slots: { thing: 'thing' } },
    { ja: 'えっ、{p}さんの{thing}ですか。', zh: '咦，是{p}的{thing}嗎？', slots: { p: 'name', thing: 'thing' } }
  ]
};
