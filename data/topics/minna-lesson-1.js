const minnaLessonOneTopic = {
  id: 'minna-lesson-1',
  title: '第 1 課',
  group: 'minna',
  marker: '1',
  summary: '自我介紹、國籍與職業',
  description: '人物稱呼、職業身分、國家與自我介紹。',
  lessons: [
    {
      id: 'people-and-titles',
      title: '人物與稱呼',
      description: '人稱、指稱與對人的稱呼。',
      patterns: [
        {
          japanese: '名詞₁ は 名詞₂ です。',
          reading: 'めいし いち は めいし に です。',
          romaji: 'Meishi 1 wa meishi 2 desu.',
          meaning: '……是……。',
          note: '「は」提示句子的主題，後面的名詞述語描述主題。',
          examples: [
            { japanese: '私はミラーです。', romaji: 'Watashi wa Miraa desu.', meaning: '我是米勒。' },
            { japanese: 'ワットさんは先生です。', romaji: 'Watto-san wa sensei desu.', meaning: '華特先生是老師。' }
          ]
        },
        {
          japanese: '〜さん',
          reading: '〜さん',
          romaji: '~san',
          meaning: '先生、小姐、女士。',
          note: '加在姓名後表示敬稱，不能用在自己的名字後。',
          examples: [
            { japanese: 'あの人は木村さんです。', romaji: 'Ano hito wa Kimura-san desu.', meaning: '那個人是木村小姐。' },
            { japanese: '「山田さんですか。」「はい、山田です。」', romaji: '"Yamada-san desu ka." "Hai, Yamada desu."', meaning: '「您是山田先生嗎？」「是的，我是山田。」' }
          ]
        }
      ],
      items: [
        { japanese: 'わたし', reading: 'わたし', accent: 0, romaji: 'watashi', meaning: '我', example: { japanese: 'わたしはマイク・ミラーです。', romaji: 'Watashi wa Maiku Miraa desu.', meaning: '我是麥克·米勒。' } },
        { japanese: '私たち', reading: 'わたしたち', accent: 3, romaji: 'watashitachi', meaning: '我們', example: { japanese: '私たちは学生です。', romaji: 'Watashitachi wa gakusei desu.', meaning: '我們是學生。' } },
        { japanese: 'あなた', reading: 'あなた', accent: 2, romaji: 'anata', meaning: '你、您', example: { japanese: 'あなたは学生ですか。', romaji: 'Anata wa gakusei desu ka.', meaning: '你是學生嗎？' } },
        { japanese: 'あの人', reading: 'あのひと', accent: 2, romaji: 'ano hito', meaning: '他、她、那個人', example: { japanese: 'あの人は学生じゃありません。', romaji: 'Ano hito wa gakusei ja arimasen.', meaning: '那個人不是學生。' } },
        { japanese: 'あの方', reading: 'あのかた', accent: 3, romaji: 'ano kata', meaning: '「あの人」的禮貌說法', example: { japanese: 'あの方は佐藤さんです。', romaji: 'Ano kata wa Satou-san desu.', meaning: '那位是佐藤小姐。' } },
        { japanese: '〜さん', reading: '〜さん', romaji: '~san', meaning: '接在人名後的稱呼，可譯為先生、小姐或女士', example: { japanese: '木村さんは日本人です。', romaji: 'Kimura-san wa Nihonjin desu.', meaning: '木村小姐是日本人。' } },
        { japanese: '〜ちゃん', reading: '〜ちゃん', romaji: '~chan', meaning: '接在小孩子名字後的親暱稱呼，可代替「〜さん」', example: { japanese: 'テレーザちゃんは九歳です。', romaji: 'Tereeza-chan wa kyuusai desu.', meaning: '小黛瑞莎 9 歲。' } },
        { japanese: 'だれ', reading: 'だれ', accent: 1, romaji: 'dare', meaning: '誰、哪位', example: { japanese: 'あの人はだれですか。', romaji: 'Ano hito wa dare desu ka.', meaning: '那個人是誰？' } },
        { japanese: 'どなた', reading: 'どなた', accent: 1, romaji: 'donata', meaning: '「だれ」的禮貌說法', example: { japanese: 'あの方はどなたですか。', romaji: 'Ano kata wa donata desu ka.', meaning: '那位是哪位？' } },
        { japanese: '皆さん', reading: 'みなさん', accent: 2, romaji: 'minasan', meaning: '大家、各位', example: { japanese: '皆さん、おはようございます。', romaji: 'Minasan, ohayou gozaimasu.', meaning: '大家早安。' } }
      ]
    },
    {
      id: 'occupations',
      category: 'occupation',
      title: '職業與身分',
      description: '常見職業與身分名稱。',
      patterns: [
        {
          japanese: '名詞₁ は 名詞₂ です。',
          reading: 'めいし いち は めいし に です。',
          romaji: 'Meishi 1 wa meishi 2 desu.',
          meaning: '……是……。',
          note: '常用來介紹自己的職業與身分。',
          examples: [
            { japanese: '私はエンジニアです。', romaji: 'Watashi wa enjinia desu.', meaning: '我是工程師。' },
            { japanese: '松本さんは銀行員です。', romaji: 'Matsumoto-san wa ginkouin desu.', meaning: '松本先生是銀行職員。' }
          ]
        },
        {
          japanese: '名詞₁ は 名詞₂ じゃ ありません。',
          reading: 'めいし いち は めいし に じゃ ありません。',
          romaji: 'Meishi 1 wa meishi 2 ja arimasen.',
          meaning: '……不是……。',
          note: '「ではありません」是禮貌的否定形式，口語常說「じゃありません」。',
          examples: [
            { japanese: 'サントスさんは学生じゃありません。', romaji: 'Santosu-san wa gakusei ja arimasen.', meaning: '桑托斯先生不是學生。' },
            { japanese: '私は医者じゃありません。', romaji: 'Watashi wa isha ja arimasen.', meaning: '我不是醫生。' }
          ]
        },
        {
          japanese: '名詞₁ も 名詞₂ です。',
          reading: 'めいし いち も めいし に です。',
          romaji: 'Meishi 1 mo meishi 2 desu.',
          meaning: '……也是……。',
          note: '「も」取代「は」表示「也」。否定句不用「も」，改回「は」。',
          examples: [
            { japanese: 'ミラーさんは会社員です。グプタさんも会社員です。', romaji: 'Miraa-san wa kaishain desu. Guputa-san mo kaishain desu.', meaning: '米勒先生是公司職員，古普塔先生也是公司職員。' },
            { japanese: '「あの方も先生ですか。」「はい、先生です。」', romaji: '"Ano kata mo sensei desu ka." "Hai, sensei desu."', meaning: '「那位也是老師嗎？」「是的，是老師。」' }
          ]
        }
      ],
      items: [
        { japanese: '先生', reading: 'せんせい', accent: 3, romaji: 'sensei', meaning: '老師', example: { japanese: '山田先生は日本人です。', romaji: 'Yamada sensei wa Nihonjin desu.', meaning: '山田老師是日本人。' } },
        { japanese: '教師', reading: 'きょうし', accent: 1, romaji: 'kyoushi', meaning: '教師', example: { japanese: 'ワットさんはさくら大学の教師です。', romaji: 'Watto-san wa Sakura daigaku no kyoushi desu.', meaning: '瓦特先生是櫻花大學的教師。' } },
        { japanese: '学生', reading: 'がくせい', accent: 0, romaji: 'gakusei', meaning: '學生', example: { japanese: 'カリナさんは富士大学の学生です。', romaji: 'Karina-san wa Fuji daigaku no gakusei desu.', meaning: '卡麗娜小姐是富士大學的學生。' } },
        { japanese: '四年生', reading: 'よねんせい', accent: 2, romaji: 'yonensei', meaning: '四年級學生', example: { japanese: 'わたしは四年生です。', romaji: 'Watashi wa yonensei desu.', meaning: '我是四年級學生。' } },
        { japanese: '会社員', reading: 'かいしゃいん', accent: 3, romaji: 'kaishain', meaning: '公司職員', example: { japanese: '山田さんは会社員です。', romaji: 'Yamada-san wa kaishain desu.', meaning: '山田先生是公司職員。' } },
        { japanese: '社員', category: null, reading: 'しゃいん', accent: 1, romaji: 'shain', meaning: '公司職員（和公司名一起使用）', example: { japanese: 'ミラーさんはIMCの社員です。', romaji: 'Miraa-san wa IMC no shain desu.', meaning: '米勒先生是 IMC 公司的職員。' } },
        { japanese: '銀行員', reading: 'ぎんこういん', accent: 3, romaji: 'ginkouin', meaning: '銀行行員', example: { japanese: 'あの方は銀行員です。', romaji: 'Ano kata wa ginkouin desu.', meaning: '那位是銀行行員。' } },
        { japanese: '公務員', reading: 'こうむいん', accent: 3, romaji: 'koumuin', meaning: '公務員', example: { japanese: 'あの人は公務員です。', romaji: 'Ano hito wa koumuin desu.', meaning: '那個人是公務員。' } },
        { japanese: '医者', reading: 'いしゃ', accent: 0, romaji: 'isha', meaning: '醫生', example: { japanese: 'ワンさんは医者です。', romaji: 'Wan-san wa isha desu.', meaning: '王先生是醫生。' } },
        { japanese: '研究者', reading: 'けんきゅうしゃ', accent: 3, romaji: 'kenkyuusha', meaning: '研究人員', example: { japanese: 'イーさんは研究者です。', romaji: 'Ii-san wa kenkyuusha desu.', meaning: '李小姐是研究人員。' } },
        { japanese: 'エンジニア', reading: 'エンジニア', accent: 3, romaji: 'enjinia', meaning: '工程師', example: { japanese: 'ラオさんはインドのエンジニアです。', romaji: 'Rao-san wa Indo no enjinia desu.', meaning: '拉奧先生是印度的工程師。' } },
        { japanese: '専攻', category: null, reading: 'せんこう', accent: 0, romaji: 'senkou', meaning: '專攻、主修', example: { japanese: 'イーさんの専攻は何ですか。', romaji: 'Ii-san no senkou wa nan desu ka.', meaning: '李小姐的主修是什麼？' } },
        { japanese: 'お仕事', category: null, reading: 'おしごと', accent: 0, romaji: 'oshigoto', meaning: '工作、職業（禮貌說法）', example: { japanese: 'お仕事は何ですか。', romaji: 'Oshigoto wa nan desu ka.', meaning: '您的工作是什麼？' } }
      ]
    },
    {
      id: 'countries-and-nationalities',
      category: 'country',
      title: '國家與國籍',
      description: '國名與表示國籍的接尾詞。',
      patterns: [
        {
          japanese: '名詞₁ の 名詞₂',
          reading: 'めいし いち の めいし に',
          romaji: 'Meishi 1 no meishi 2',
          meaning: '……的……。',
          note: '「の」接在名詞後，連接另一個名詞，可表示所屬、所有或性質。例如：大学の学生（大學的學生）、日本語の先生（日文老師）。',
          examples: [
            { japanese: 'あの人はさくら大学の学生です。', romaji: 'Ano hito wa Sakura daigaku no gakusei desu.', meaning: '那個人是櫻花大學的學生。' },
            { japanese: 'ワットさんはさくら大学の先生です。', romaji: 'Watto-san wa Sakura daigaku no sensei desu.', meaning: '華特先生是櫻花大學的老師。' }
          ]
        },
        {
          japanese: '〜人',
          reading: '〜じん',
          romaji: '~jin',
          meaning: '……人、……國人。',
          note: '加在國名後表示國籍或所屬民族。',
          examples: [
            { japanese: '私は台湾人です。', romaji: 'Watashi wa Taiwanjin desu.', meaning: '我是台灣人。' },
            { japanese: '「カリナさんはインドネシア人ですか。」「はい、インドネシア人です。」', romaji: '"Karina-san wa Indoneshiajin desu ka." "Hai, Indoneshiajin desu."', meaning: '「卡莉娜小姐是印尼人嗎？」「是的，是印尼人。」' }
          ]
        }
      ],
      items: [
        { japanese: '〜人', category: null, reading: '〜じん', romaji: '~jin', meaning: '表示國籍的接尾詞', example: { japanese: 'テレサちゃんはブラジル人です。', romaji: 'Teresa-chan wa Burajirujin desu.', meaning: '德蕾莎是巴西人。' } },
        { japanese: 'アメリカ', reading: 'アメリカ', accent: 0, romaji: 'amerika', meaning: '美國', example: { japanese: 'ミラーさんはアメリカ人です。', romaji: 'Miraa-san wa Amerikajin desu.', meaning: '米勒先生是美國人。' } },
        { japanese: 'イギリス', reading: 'イギリス', accent: 0, romaji: 'igirisu', meaning: '英國', example: { japanese: 'ワット先生はイギリス人です。', romaji: 'Watto sensei wa Igirisujin desu.', meaning: '瓦特老師是英國人。' } },
        { japanese: 'インド', reading: 'インド', accent: 1, romaji: 'indo', meaning: '印度', example: { japanese: 'グプタさんはインド人です。', romaji: 'Guputa-san wa Indojin desu.', meaning: '古普塔先生是印度人。' } },
        { japanese: 'インドネシア', reading: 'インドネシア', accent: 4, romaji: 'indoneshia', meaning: '印度尼西亞、印尼', example: { japanese: 'カリナさんはインドネシアから来ました。', romaji: 'Karina-san wa Indoneshia kara kimashita.', meaning: '卡麗娜小姐從印尼來。' } },
        { japanese: '韓国', reading: 'かんこく', accent: 1, romaji: 'kankoku', meaning: '韓國', example: { japanese: 'イーさんは韓国人です。', romaji: 'Ii-san wa Kankokujin desu.', meaning: '李小姐是韓國人。' } },
        { japanese: 'タイ', reading: 'タイ', accent: 1, romaji: 'tai', meaning: '泰國', example: { japanese: 'タワポンさんはタイ人です。', romaji: 'Tawapon-san wa Taijin desu.', meaning: '塔瓦朋先生是泰國人。' } },
        { japanese: '台湾', reading: 'たいわん', accent: 3, romaji: 'taiwan', meaning: '台灣', example: { japanese: '私たちは台湾人です。', romaji: 'Watashitachi wa Taiwanjin desu.', meaning: '我們是台灣人。' } },
        { japanese: '中国', reading: 'ちゅうごく', accent: 1, romaji: 'chuugoku', meaning: '中國', example: { japanese: 'ワンさんは中国人です。', romaji: 'Wan-san wa Chuugokujin desu.', meaning: '王先生是中國人。' } },
        { japanese: 'ドイツ', reading: 'ドイツ', accent: 1, romaji: 'doitsu', meaning: '德國', example: { japanese: 'シュミットさんはドイツ人です。', romaji: 'Shumitto-san wa Doitsujin desu.', meaning: '舒密特先生是德國人。' } },
        { japanese: 'フランス', reading: 'フランス', accent: 0, romaji: 'furansu', meaning: '法國', example: { japanese: 'ジャンさんはフランス人です。', romaji: 'Jan-san wa Furansujin desu.', meaning: '尚先生是法國人。' } },
        { japanese: '日本', reading: 'にほん', accent: 2, romaji: 'nihon', meaning: '日本', example: { japanese: 'さくら大学は日本の大学です。', romaji: 'Sakura daigaku wa Nihon no daigaku desu.', meaning: '櫻花大學是日本的大學。' } },
        { japanese: 'ブラジル', reading: 'ブラジル', accent: 0, romaji: 'burajiru', meaning: '巴西', example: { japanese: 'サントスさんはブラジル人です。', romaji: 'Santosu-san wa Burajirujin desu.', meaning: '桑托斯先生是巴西人。' } }
      ]
    },
    {
      id: 'age',
      title: '年齡',
      description: '年齡的詢問與表達。',
      patterns: [
        {
          japanese: '何歳ですか。',
          reading: 'なんさいですか。',
          romaji: 'Nansai desu ka?',
          meaning: '幾歲？',
          note: '用於直接詢問年齡，句尾加「か」變成疑問句。',
          type: 'phrase'
        },
        {
          japanese: 'おいくつですか。',
          reading: 'おいくつですか。',
          romaji: 'Oikutsu desu ka?',
          meaning: '您多少歲？',
          note: '這是更禮貌的說法。',
          type: 'phrase'
        },
        {
          japanese: '名詞₁ は 何歳ですか。',
          reading: 'めいし いち は なんさいですか。',
          romaji: 'Meishi 1 wa nansai desu ka?',
          meaning: '……幾歲？',
          note: '在「何歳ですか」前加上詢問對象。',
          examples: [
            { japanese: '陳さんは何歳ですか。', romaji: 'Chin-san wa nansai desu ka.', meaning: '陳先生／小姐幾歲？' },
            { japanese: '「テレーザさんは何歳ですか。」「9歳です。」', romaji: '"Tereeza-san wa nansai desu ka." "Kyuusai desu."', meaning: '「特蕾莎幾歲？」「9 歲。」' }
          ]
        }
      ],
      items: [
        { japanese: '〜歳', reading: '〜さい', romaji: '~sai', meaning: '……歲', example: { japanese: 'わたしは二十二歳です。', romaji: 'Watashi wa nijuunisai desu.', meaning: '我 22 歲。' } },
        { japanese: '何歳', reading: 'なんさい', accent: 1, romaji: 'nansai', meaning: '幾歲', example: { japanese: 'テレーザちゃんは何歳ですか。', romaji: 'Tereeza-chan wa nansai desu ka.', meaning: '小黛瑞莎幾歲？' } },
        { japanese: '二十歳', category: 'age', reading: 'はたち', accent: 1, romaji: 'hatachi', meaning: '二十歲', example: { japanese: '木村さんは二十歳です。', romaji: 'Kimura-san wa hatachi desu.', meaning: '木村小姐二十歲。' } },
        { japanese: 'おいくつ', reading: 'おいくつ', accent: 0, romaji: 'oikutsu', meaning: '「なんさい」的禮貌說法', example: { japanese: '失礼ですが、おいくつですか。', romaji: 'Shitsurei desu ga, oikutsu desu ka.', meaning: '不好意思，請問您幾歲？' } },
        { japanese: '何', reading: 'なん', accent: 1, romaji: 'nan', meaning: '什麼', example: { japanese: '専攻は何ですか。', romaji: 'Senkou wa nan desu ka.', meaning: '你主修什麼？' } }
      ]
    },
    {
      id: 'places',
      title: '場所與機構',
      description: '場所、機構與台灣地名。',
      patterns: [
        {
          japanese: '名詞₁ の 名詞₂',
          reading: 'めいし いち の めいし に',
          romaji: 'Meishi 1 no meishi 2',
          meaning: '……的……。',
          note: '在指稱場所、公司、機構時很常見。',
          examples: [
            { japanese: '私はIMCの社員です。', romaji: 'Watashi wa IMC no shain desu.', meaning: '我是 IMC 的員工。' },
            { japanese: 'シュミットさんはパワー電気のエンジニアです。', romaji: 'Shumitto-san wa Pawaa denki no enjinia desu.', meaning: '施密特先生是 Power 電氣的工程師。' }
          ]
        }
      ],
      items: [
        { japanese: '大学', category: 'organization', reading: 'だいがく', accent: 0, romaji: 'daigaku', meaning: '大學', example: { japanese: 'わたしは清華大学の学生です。', romaji: 'Watashi wa Seika daigaku no gakusei desu.', meaning: '我是清華大學的學生。' } },
        { japanese: '病院', category: null, reading: 'びょういん', accent: 0, romaji: 'byouin', meaning: '醫院', example: { japanese: 'ワンさんは神戸病院の医者です。', romaji: 'Wan-san wa Koube byouin no isha desu.', meaning: '王先生是神戶醫院的醫生。' } },
        { japanese: '新竹', category: 'city', reading: 'しんちく', romaji: 'shinchiku', meaning: '新竹', example: { japanese: 'わたしの大学は新竹です。', romaji: 'Watashi no daigaku wa Shinchiku desu.', meaning: '我的大學在新竹。' } },
        { japanese: '清華', category: 'organization', reading: 'せいか', romaji: 'seika', meaning: '清華', example: { japanese: '清華は新竹の大学です。', romaji: 'Seika wa Shinchiku no daigaku desu.', meaning: '清華是新竹的大學。' } },
        { japanese: 'タイペイ', category: 'city', reading: 'タイペイ', romaji: 'taipei', meaning: '台北', example: { japanese: 'あの人はタイペイの人です。', romaji: 'Ano hito wa Taipei no hito desu.', meaning: '那個人是台北人。' } },
        { japanese: '台南', category: 'city', reading: 'たいなん', romaji: 'tainan', meaning: '台南', example: { japanese: '私は台南の人です。', romaji: 'Watashi wa Tainan no hito desu.', meaning: '我是台南人。' } },
        { japanese: '高雄', category: 'city', reading: 'たかお', romaji: 'takao', meaning: '高雄', example: { japanese: '高雄から来ました。', romaji: 'Takao kara kimashita.', meaning: '我從高雄來。' } }
      ]
    },
    {
      id: 'responses',
      title: '基本應答',
      description: '簡短的肯定與否定回答。',
      patterns: [
        {
          japanese: 'はい。',
          reading: 'はい。',
          romaji: 'Hai.',
          meaning: '是、對。',
          note: '對是非疑問句作肯定回答，也可以用完整句回答。例如：はい、私は学生です。（是的，我是學生。）',
          type: 'phrase'
        },
        {
          japanese: 'いいえ。',
          reading: 'いいえ。',
          romaji: 'Iie.',
          meaning: '不、不是。',
          note: '對是非疑問句作否定回答，也可以用完整否定句回答。例如：いいえ、私は学生ではありません。（不，我不是學生。）',
          type: 'phrase'
        }
      ],
      items: [
        { japanese: 'はい', reading: 'はい', accent: 1, romaji: 'hai', meaning: '是、對', example: { japanese: '「学生ですか。」「はい、学生です。」', romaji: '"Gakusei desu ka." "Hai, gakusei desu."', meaning: '「你是學生嗎？」「是的，我是學生。」' } },
        { japanese: 'いいえ', reading: 'いいえ', accent: 3, romaji: 'iie', meaning: '不、不是', example: { japanese: '「先生ですか。」「いいえ、先生じゃありません。」', romaji: '"Sensei desu ka." "Iie, sensei ja arimasen."', meaning: '「您是老師嗎？」「不，我不是老師。」' } }
      ]
    },
    {
      id: 'introductions',
      title: '初次見面與自我介紹',
      description: '初次見面、介紹自己與詢問姓名的常用說法。',
      patterns: [
        {
          japanese: '初めまして。',
          reading: 'はじめまして。',
          romaji: 'Hajimemashite.',
          meaning: '初次見面。',
          note: '第一次見面時的開場寒暄，帶有禮貌感。',
          type: 'phrase'
        },
        {
          japanese: 'どうぞよろしくお願いします。',
          reading: 'どうぞよろしくおねがいします。',
          romaji: 'Douzo yoroshiku onegaishimasu.',
          meaning: '請多關照、請多指教。',
          note: '常用於初次見面時的結尾招呼。',
          type: 'phrase'
        },
        {
          japanese: 'お名前は？',
          reading: 'おなまえは？',
          romaji: 'Onamae wa?',
          meaning: '您貴姓？您叫什麼名字？',
          note: '用「は」提示主題，句尾加「？」構成疑問。',
          type: 'phrase'
        },
        {
          japanese: 'あの方はどなたですか。',
          reading: 'あのかたはどなたですか。',
          romaji: 'Ano kata wa donata desu ka?',
          meaning: '那位是誰？',
          note: '使用「どなた」禮貌地詢問人物身分。這是疑問詞問句，不使用「はい／いいえ」回答；例如：あの方は先生です。（那位是老師。）',
          type: 'phrase'
        },
        {
          japanese: 'こちらは〜さんです。',
          reading: 'こちらは〜さんです。',
          romaji: 'Kochira wa ~san desu.',
          meaning: '這位是……。',
          note: '用來介紹他人時，在「こちらは」後接人名或稱呼。',
          examples: [
            { japanese: 'こちらはIMCのグプタさんです。', romaji: 'Kochira wa IMC no Guputa-san desu.', meaning: '這位是 IMC 的古普塔先生。' },
            { japanese: 'こちらはさくら大学のワットさんです。', romaji: 'Kochira wa Sakura daigaku no Watto-san desu.', meaning: '這位是櫻花大學的華特先生。' }
          ]
        }
      ],
      items: [
        { japanese: '初めまして。', reading: 'はじめまして。', romaji: 'hajimemashite.', meaning: '初次見面。', example: { japanese: '初めまして。ミラーです。', romaji: 'Hajimemashite. Miraa desu.', meaning: '初次見面，我是米勒。' } },
        { japanese: '〜から来ました。', reading: '〜からきました。', romaji: '~ kara kimashita.', meaning: '從……來的。', example: { japanese: 'アメリカから来ました。', romaji: 'Amerika kara kimashita.', meaning: '我從美國來。' } },
        { japanese: 'どうぞよろしくお願いします。', reading: 'どうぞよろしくおねがいします。', romaji: 'douzo yoroshiku onegaishimasu.', meaning: '請多關照、請多指教。', example: { japanese: 'ワンです。どうぞよろしくお願いします。', romaji: 'Wan desu. Douzo yoroshiku onegaishimasu.', meaning: '我姓王，請多指教。' } },
        { japanese: '失礼ですが', reading: 'しつれいですが', romaji: 'shitsurei desu ga', meaning: '抱歉，請問……', example: { japanese: '失礼ですが、お名前は？', romaji: 'Shitsurei desu ga, onamae wa?', meaning: '不好意思，請問您貴姓？' } },
        { japanese: 'お名前は？', reading: 'おなまえは？', romaji: 'onamae wa?', meaning: '您貴姓？您叫什麼名字？', example: { japanese: '「お名前は？」「サントスです。」', romaji: '"Onamae wa?" "Santosu desu."', meaning: '「您叫什麼名字？」「我是桑托斯。」' } },
        { japanese: 'こちらは〜さんです。', reading: 'こちらは〜さんです。', romaji: 'kochira wa ~san desu.', meaning: '這位是……。', example: { japanese: 'こちらはミラーさんです。', romaji: 'Kochira wa Miraa-san desu.', meaning: '這位是米勒先生。' } }
      ]
    },
    {
      id: 'questions-and-particles',
      title: '疑問句與助詞',
      description: '整理「は、も、の」的助詞用法，以及名詞述語句的肯定、否定與疑問形式。',
      note: '名詞述語句以「です」結句；否定用「ではありません／じゃありません」，疑問句句尾加「か」。',
      patterns: [
        {
          japanese: '名詞₁ は 名詞₂ です。',
          reading: 'めいし いち は めいし に です。',
          romaji: 'Meishi 1 wa meishi 2 desu.',
          meaning: '……是……。',
          note: '「は」提示前面的名詞為全句主題。「です」接在名詞述語句句尾，表示禮貌語氣。',
          examples: [
            { japanese: 'ミラーさんは会社員です。', romaji: 'Miraa-san wa kaishain desu.', meaning: '米勒先生是公司職員。' },
            { japanese: 'あの方は松本さんです。', romaji: 'Ano kata wa Matsumoto-san desu.', meaning: '那位是松本先生。' }
          ]
        },
        {
          japanese: '名詞₁ は 名詞₂ ではありません。',
          reading: 'めいし いち は めいし に ではありません。',
          romaji: 'Meishi 1 wa meishi 2 dewa arimasen.',
          meaning: '……不是……。',
          note: '「ではありません」是「です」的否定形式，口語可說「じゃありません」。',
          examples: [
            { japanese: '私は韓国人ではありません。', romaji: 'Watashi wa Kankokujin dewa arimasen.', meaning: '我不是韓國人。' },
            { japanese: 'イーさんは医者ではありません。', romaji: 'Ii-san wa isha dewa arimasen.', meaning: '李小姐不是醫生。' }
          ]
        },
        {
          japanese: '名詞₁ は 名詞₂ ですか。',
          reading: 'めいし いち は めいし に ですか。',
          romaji: 'Meishi 1 wa meishi 2 desu ka?',
          meaning: '……是……嗎？',
          note: '句尾加「か」構成是非疑問句，句尾使用句號「。」而非問號。',
          examples: [
            { japanese: '陳さんは学生ですか。', romaji: 'Chin-san wa gakusei desu ka.', meaning: '陳先生／小姐是學生嗎？' },
            { japanese: 'あなたは銀行員ですか。', romaji: 'Anata wa ginkouin desu ka.', meaning: '你是銀行職員嗎？' }
          ]
        },
        {
          japanese: 'はい、名詞₁ は 名詞₂ です。／いいえ、名詞₁ は 名詞₂ ではありません。',
          reading: 'はい、めいし いち は めいし に です。／いいえ、めいし いち は めいし に ではありません。',
          romaji: 'Hai, meishi 1 wa meishi 2 desu. / Iie, meishi 1 wa meishi 2 dewa arimasen.',
          meaning: '是的，……是……。／不，……不是……。',
          note: '是非疑問句可以用「はい／いいえ」回答，並以完整肯定句或否定句說明。否定回答使用「は」，不用「も」。',
          examples: [
            { japanese: '「あなたは会社員ですか。」「はい、私は会社員です。」', romaji: '"Anata wa kaishain desu ka." "Hai, watashi wa kaishain desu."', meaning: '「你是公司職員嗎？」「是的，我是公司職員。」' },
            { japanese: '「カリナさんは先生ですか。」「いいえ、先生ではありません。学生です。」', romaji: '"Karina-san wa sensei desu ka." "Iie, sensei dewa arimasen. Gakusei desu."', meaning: '「卡莉娜小姐是老師嗎？」「不，不是老師，是學生。」' }
          ]
        },
        {
          japanese: '名詞₁ も 名詞₂ です。',
          reading: 'めいし いち も めいし に です。',
          romaji: 'Meishi 1 mo meishi 2 desu.',
          meaning: '……也是……。',
          note: '「も」表示「也」，取代原本提示主題的「は」。否定時不用「も」，改用「は」。',
          examples: [
            { japanese: '私も学生です。', romaji: 'Watashi mo gakusei desu.', meaning: '我也是學生。' },
            { japanese: 'テレーザさんもブラジル人です。', romaji: 'Tereeza-san mo Burajirujin desu.', meaning: '特蕾莎也是巴西人。' }
          ]
        },
        {
          japanese: '名詞₁ の 名詞₂',
          reading: 'めいし いち の めいし に',
          romaji: 'Meishi 1 no meishi 2',
          meaning: '……的……。',
          note: '「の」接在名詞後連接名詞，可表示所屬（大学の学生）、所有（私のカメラ）或性質（日本語の先生）。',
          examples: [
            { japanese: 'サントスさんはブラジルエアーの社員です。', romaji: 'Santosu-san wa Burajiru Eaa no shain desu.', meaning: '桑托斯先生是巴西航空的員工。' },
            { japanese: 'イーさんはAKCの研究者です。', romaji: 'Ii-san wa AKC no kenkyuusha desu.', meaning: '李小姐是 AKC 的研究人員。' }
          ]
        }
      ],
      items: [
        { japanese: 'そうです', reading: 'そうです', romaji: 'sou desu', meaning: '是這樣、是的', example: { japanese: '「ミラーさんですか。」「はい、そうです。」', romaji: '"Miraa-san desu ka." "Hai, sou desu."', meaning: '「您是米勒先生嗎？」「是的，我是。」' } },
        { japanese: 'そうじゃありません', reading: 'そうじゃありません', romaji: 'sou ja arimasen', meaning: '不是這樣', example: { japanese: '「サントスさんは学生ですか。」「いいえ、そうじゃありません。」', romaji: '"Santosu-san wa gakusei desu ka." "Iie, sou ja arimasen."', meaning: '「桑托斯先生是學生嗎？」「不，不是。」' } },
        { japanese: 'も', reading: 'も', romaji: 'mo', meaning: '也', example: { japanese: 'ミラーさんも会社員です。', romaji: 'Miraa-san mo kaishain desu.', meaning: '米勒先生也是公司職員。' } },
        { japanese: 'の', reading: 'の', romaji: 'no', meaning: '連接名詞，表示「的」等關係', example: { japanese: 'イーさんは大学の研究者です。', romaji: 'Ii-san wa daigaku no kenkyuusha desu.', meaning: '李小姐是大學的研究人員。' } }
      ]
    }
  ],
  sentencePatterns: [
    { ja: '{p}さんは{job}です。', zh: '{p}是{job}。', slots: { p: 'name', job: 'occupation' } },
    { ja: '{p}さんは{job}ではありません。', zh: '{p}不是{job}。', slots: { p: 'name', job: 'occupation' } },
    { ja: '{p}さんは{job}ですか。', zh: '{p}是{job}嗎？', slots: { p: 'name', job: 'occupation' } },
    { ja: '{p}さんも{job}です。', zh: '{p}也是{job}。', slots: { p: 'name', job: 'occupation' } },
    { ja: '{p}さんは{country}[人|じん]です。', zh: '{p}是{country}人。', slots: { p: 'name', country: 'country' } },
    { ja: '[私|わたし]は{country}[人|じん]ではありません。', zh: '我不是{country}人。', slots: { country: 'country' } },
    { ja: '{p}さんは{org}の[学生|がくせい]です。', zh: '{p}是{org}的學生。', slots: { p: 'name', org: 'organization' } },
    { ja: '{p}さんは{age}です。', zh: '{p}{age}。', slots: { p: 'name', age: 'age' } },
    { ja: '{p}さんは{city}から[来|き]ました。', zh: '{p}是從{city}來的。', slots: { p: 'name', city: 'city' } },
    { ja: 'あの[人|ひと]は{p}さんです。', zh: '那個人是{p}。', slots: { p: 'name' } },
    { ja: '[初|はじ]めまして。([私|わたし]は){p}です。どうぞよろしくお[願|ねが]いします。', zh: '初次見面，我是{p}。請多指教。', slots: { p: 'name' } },
    { ja: '[初|はじ]めまして。([私|わたし]は){p}です。{country}から[来|き]ました。', zh: '初次見面，我是{p}，從{country}來的。', slots: { p: 'name', country: 'country' } },
    { ja: '[失礼|しつれい]ですが、お[名前|なまえ]は？', zh: '不好意思，請問您貴姓？', slots: {} },
    { ja: '[失礼|しつれい]ですが、おいくつですか。', zh: '不好意思，請問您幾歲？', slots: {} },
    { ja: 'こちらは{p}さんです。', zh: '這位是{p}。', slots: { p: 'name' } },
    { ja: 'こちらは{org}の{p}さんです。', zh: '這位是{org}的{p}。', slots: { org: 'organization', p: 'name' } },
    { ja: '「あの[方|かた]はどなたですか。」「{p}さんです。」', zh: '「那位是哪位？」「是{p}。」', slots: { p: 'name' } },
    { ja: '{p}さんは[何歳|なんさい]ですか。', zh: '{p}幾歲？', slots: { p: 'name' } },
    { ja: '{p}さんはおいくつですか。', zh: '請問{p}幾歲？', slots: { p: 'name' } },
    { ja: '{p}さんは{country}の{job}です。', zh: '{p}是{country}的{job}。', slots: { p: 'name', country: 'country', job: 'occupation' } },
    { ja: '「{p}さんは{job}ですか。」「はい、そうです。」', zh: '「{p}是{job}嗎？」「是的，沒錯。」', slots: { p: 'name', job: 'occupation' } },
    { ja: '「{p}さんは{job}ですか。」「いいえ、そうじゃありません。」', zh: '「{p}是{job}嗎？」「不，不是。」', slots: { p: 'name', job: 'occupation' } },
    { ja: '「{p}さんは{job}ですか。」「いいえ、{job2}です。」', zh: '「{p}是{job}嗎？」「不，是{job2}。」', slots: { p: 'name', job: 'occupation', job2: 'occupation' } }
  ]
};
