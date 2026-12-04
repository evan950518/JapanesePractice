const minnaLessonFiveTopic = {
  id: 'minna-lesson-5',
  title: '第 5 課',
  group: 'minna',
  marker: '5',
  summary: '去哪裡、怎麼去、和誰去、什麼時候',
  description: '移動動詞「行きます／来ます／帰ります」與助詞「へ、で、と、に」、交通工具、人際關係、週月年與日期、搭電車的說法。',
  lessons: [
    {
      id: 'movement',
      title: '移動動詞與目的地',
      description: '去、來、回，以及學校、超市與車站。',
      patterns: [
        {
          japanese: '場所 へ 行きます／来ます／帰ります。',
          reading: 'ばしょ へ いきます／きます／かえります。',
          romaji: 'Basho e ikimasu / kimasu / kaerimasu.',
          meaning: '去／來／回……。',
          note: '使用移動動詞時，「へ」接在地點後面表示移動的方向，讀作「え」。',
          examples: [
            { japanese: '東京へ行きます。', romaji: 'Toukyou e ikimasu.', meaning: '去東京。' },
            { japanese: 'この電車は新宿へ行きますか。', romaji: 'Kono densha wa Shinjuku e ikimasu ka.', meaning: '這班電車會到新宿嗎？' }
          ]
        },
        {
          japanese: '疑問詞 ＋ も ＋ 否定',
          reading: 'ぎもんし ＋ も ＋ ひてい',
          romaji: 'Gimonshi + mo + hitei',
          meaning: '全部否定（哪裡都不……、什麼都不……）',
          note: '疑問詞後面加「も」再接否定，表示全部否定。「どこへも」的「へ」可以省略，但「も」不能省略。',
          examples: [
            { japanese: '「日曜日、どこへ行きましたか。」「どこへも行きませんでした。」', romaji: '"Nichiyoubi, doko e ikimashita ka." "Doko e mo ikimasen deshita."', meaning: '「星期天去了哪裡？」「哪裡都沒去。」' },
            { japanese: '「きのう何を勉強しましたか。」「何も勉強しませんでした。」', romaji: '"Kinou nani o benkyou shimashita ka." "Nani mo benkyou shimasen deshita."', meaning: '「昨天讀了什麼？」「什麼都沒讀。」' }
          ]
        }
      ],
      items: [
        { japanese: '行きます', reading: 'いきます', accent: 3, romaji: 'ikimasu', meaning: '去', example: { japanese: 'あした、デパートへ行きます。', romaji: 'Ashita, depaato e ikimasu.', meaning: '明天要去百貨公司。' } },
        { japanese: '来ます', reading: 'きます', accent: 2, romaji: 'kimasu', meaning: '來', example: { japanese: 'ミラーさんは去年日本へ来ました。', romaji: 'Miraa-san wa kyonen Nihon e kimashita.', meaning: '米勒先生去年來到日本。' } },
        { japanese: '帰ります', reading: 'かえります', accent: 4, romaji: 'kaerimasu', meaning: '回', example: { japanese: 'サントスさんは来月ブラジルへ帰ります。', romaji: 'Santosu-san wa raigetsu Burajiru e kaerimasu.', meaning: '桑托斯先生下個月要回巴西。' } },
        { japanese: '学校', category: 'place', reading: 'がっこう', accent: 0, romaji: 'gakkou', meaning: '學校', example: { japanese: '「何で学校へ来ますか。」「バスで来ます。」', romaji: '"Nan de gakkou e kimasu ka." "Basu de kimasu."', meaning: '「怎麼來學校？」「搭公車來。」' } },
        { japanese: 'スーパー', reading: 'スーパー', accent: 1, romaji: 'suupaa', meaning: '超市', example: { japanese: 'きのう、家族とスーパーへ行きました。', romaji: 'Kinou, kazoku to suupaa e ikimashita.', meaning: '昨天和家人去了超市。' } },
        { japanese: '駅', reading: 'えき', accent: 1, romaji: 'eki', meaning: '車站', example: { japanese: '友達と駅へ行きました。', romaji: 'Tomodachi to eki e ikimashita.', meaning: '和朋友去了車站。' } }
      ]
    },
    {
      id: 'transport',
      category: 'vehicle',
      title: '交通工具',
      description: '飛機、船、電車、地鐵、新幹線、公車、計程車、腳踏車、摩托車與走路。',
      patterns: [
        {
          japanese: '交通工具 で 行きます。',
          reading: 'こうつうきかん で いきます。',
          romaji: 'Koutsuu kikan de ikimasu.',
          meaning: '搭／騎……去。',
          note: '「で」表示手段、方法、工具。「歩いて」是動詞變化形，後面不加「で」。班次要用「の」連接。',
          examples: [
            { japanese: '「何で台中へ行きますか。」「自転車で行きます。」', romaji: '"Nan de Taichuu e ikimasu ka." "Jitensha de ikimasu."', meaning: '「怎麼去台中？」「騎腳踏車去。」' },
            { japanese: '六時の電車で行きます。', romaji: 'Rokuji no densha de ikimasu.', meaning: '搭 6 點的電車去。' }
          ]
        }
      ],
      items: [
        { japanese: '飛行機', category: ['vehicle', 'travelVehicle'], sentenceZhAction: '搭飛機', reading: 'ひこうき', accent: 2, romaji: 'hikouki', meaning: '飛機', example: { japanese: '飛行機で国へ帰ります。', romaji: 'Hikouki de kuni e kaerimasu.', meaning: '搭飛機回國。' } },
        { japanese: '船', category: ['vehicle', 'travelVehicle'], sentenceZhAction: '搭船', reading: 'ふね', accent: 1, romaji: 'fune', meaning: '船', example: { japanese: '船で台湾へ来ました。', romaji: 'Fune de Taiwan e kimashita.', meaning: '搭船來到台灣。' } },
        { japanese: '電車', category: ['vehicle', 'localVehicle', 'travelVehicle'], sentenceZhAction: '搭電車', reading: 'でんしゃ', accent: 0, romaji: 'densha', meaning: '電車', example: { japanese: '毎朝、電車で会社へ行きます。', romaji: 'Maiasa, densha de kaisha e ikimasu.', meaning: '每天早上搭電車去公司。' } },
        { japanese: '地下鉄', category: ['vehicle', 'localVehicle'], sentenceZhAction: '搭地鐵', reading: 'ちかてつ', accent: 0, romaji: 'chikatetsu', meaning: '地下鐵', example: { japanese: '地下鉄で美術館へ行きます。', romaji: 'Chikatetsu de bijutsukan e ikimasu.', meaning: '搭地鐵去美術館。' } },
        { japanese: '新幹線', category: ['vehicle', 'travelVehicle'], sentenceZhAction: '搭新幹線', reading: 'しんかんせん', accent: 3, romaji: 'shinkansen', meaning: '新幹線', example: { japanese: '新幹線で新大阪へ行きました。', romaji: 'Shinkansen de Shin-Oosaka e ikimashita.', meaning: '搭新幹線去了新大阪。' } },
        { japanese: 'バス', category: ['vehicle', 'localVehicle'], sentenceZh: '公車', sentenceZhAction: '搭公車', reading: 'バス', accent: 1, romaji: 'basu', meaning: '公車、巴士', example: { japanese: 'このバスは駅へ行きますか。', romaji: 'Kono basu wa eki e ikimasu ka.', meaning: '這班公車去車站嗎？' } },
        { japanese: 'タクシー', category: ['vehicle', 'localVehicle'], sentenceZhAction: '搭計程車', reading: 'タクシー', accent: 1, romaji: 'takushii', meaning: '計程車', example: { japanese: 'タクシーでうちへ帰りました。', romaji: 'Takushii de uchi e kaerimashita.', meaning: '搭計程車回家了。' } },
        { japanese: '自転車', category: ['vehicle', 'localVehicle'], sentenceZh: '腳踏車', sentenceZhAction: '騎腳踏車', reading: 'じてんしゃ', accent: 2, romaji: 'jitensha', meaning: '自行車、腳踏車', example: { japanese: 'わたしは自転車で大学へ来ます。', romaji: 'Watashi wa jitensha de daigaku e kimasu.', meaning: '我騎腳踏車來大學。' } },
        { japanese: 'バイク', category: ['vehicle', 'localVehicle'], sentenceZhAction: '騎摩托車', reading: 'バイク', accent: 1, romaji: 'baiku', meaning: '摩托車', example: { japanese: 'バイクで学校へ来ます。', romaji: 'Baiku de gakkou e kimasu.', meaning: '騎摩托車來學校。' } },
        { japanese: '歩いて', category: null, reading: 'あるいて', accent: 2, romaji: 'aruite', meaning: '步行', example: { japanese: '「何で寮へ帰りますか。」「歩いて帰ります。」', romaji: '"Nan de ryou e kaerimasu ka." "Aruite kaerimasu."', meaning: '「怎麼回宿舍？」「走路回去。」' } }
      ]
    },
    {
      id: 'trains',
      title: '搭電車',
      description: '月台、下一班，以及普通車、快車與特快車。',
      note: '「普通」每站都停，「急行」只停大站，「特急」停的站更少。月台說「〜番線」，問幾號月台用「何番線」。',
      patterns: [
        {
          japanese: '名詞 は 〜番線 です。',
          reading: 'めいし は 〜ばんせん です。',
          romaji: 'Meishi wa ~bansen desu.',
          meaning: '……在第……號月台。',
          note: '說明電車停在第幾號月台，問句用「何番線ですか」。',
          examples: [
            { japanese: '「急行は何番線ですか。」「五番線です。」', romaji: '"Kyuukou wa nanbansen desu ka." "Gobansen desu."', meaning: '「快車在第幾號月台？」「第 5 號月台。」' },
            { japanese: '新幹線は十四番線です。', romaji: 'Shinkansen wa juuyonbansen desu.', meaning: '新幹線在第 14 號月台。' }
          ]
        }
      ],
      items: [
        { japanese: '〜番線', reading: '〜ばんせん', romaji: '~bansen', meaning: '第……號月台', example: { japanese: '急行は五番線です。', romaji: 'Kyuukou wa gobansen desu.', meaning: '快車在 5 號月台。' } },
        { japanese: '次の', reading: 'つぎの', accent: 2, romaji: 'tsugi no', meaning: '下一個、下一班', example: { japanese: '「この電車は新大阪へ行きますか。」「いいえ、次の電車です。」', romaji: '"Kono densha wa Shin-Oosaka e ikimasu ka." "Iie, tsugi no densha desu."', meaning: '「這班電車到新大阪嗎？」「不，是下一班。」' } },
        { japanese: '普通', category: 'trainType', sentenceZh: '普通車', reading: 'ふつう', accent: 0, romaji: 'futsuu', meaning: '普通車', example: { japanese: '普通で大学へ来ました。', romaji: 'Futsuu de daigaku e kimashita.', meaning: '搭普通車來到大學。' } },
        { japanese: '急行', category: 'trainType', sentenceZh: '快車', reading: 'きゅうこう', accent: 0, romaji: 'kyuukou', meaning: '快車', example: { japanese: '急行は何番線ですか。', romaji: 'Kyuukou wa nanbansen desu ka.', meaning: '快車在幾號月台？' } },
        { japanese: '特急', category: 'trainType', sentenceZh: '特快車', reading: 'とっきゅう', accent: 0, romaji: 'tokkyuu', meaning: '特快車', example: { japanese: '特急でタイペイへ行きました。', romaji: 'Tokkyuu de Taipei e ikimashita.', meaning: '搭特快車去了台北。' } }
      ]
    },
    {
      id: 'people',
      category: 'companion',
      title: '人際關係',
      description: '人、朋友、他／她、家人、同事、同學、學長姊與學弟妹，以及「一個人」。',
      patterns: [
        {
          japanese: '人 と 動詞',
          reading: 'ひと と どうし',
          romaji: 'Hito to doushi',
          meaning: '和……一起做……',
          note: '「と」接在人後面，表示和誰一起做。自己一個人時說「一人で」。',
          examples: [
            { japanese: '「だれとアメリカへ行きますか。」「家族と行きます。」', romaji: '"Dare to Amerika e ikimasu ka." "Kazoku to ikimasu."', meaning: '「和誰去美國？」「和家人去。」' },
            { japanese: '私は一人で日本へ行きました。', romaji: 'Watashi wa hitori de Nihon e ikimashita.', meaning: '我一個人去了日本。' }
          ]
        }
      ],
      items: [
        { japanese: '人', category: null, reading: 'ひと', accent: 0, romaji: 'hito', meaning: '人', example: { japanese: '「あの人はだれですか。」「木村さんです。」', romaji: '"Ano hito wa dare desu ka." "Kimura-san desu."', meaning: '「那個人是誰？」「是木村小姐。」' } },
        { japanese: '友達', reading: 'ともだち', accent: 0, romaji: 'tomodachi', meaning: '朋友', example: { japanese: '友達と美術館へ行きました。', romaji: 'Tomodachi to bijutsukan e ikimashita.', meaning: '和朋友去了美術館。' } },
        { japanese: '彼', sentenceZh: '男朋友', reading: 'かれ', accent: 1, romaji: 'kare', meaning: '他、男朋友', example: { japanese: '彼はアメリカ人です。', romaji: 'Kare wa Amerikajin desu.', meaning: '他是美國人。' } },
        { japanese: '彼女', sentenceZh: '女朋友', reading: 'かのじょ', accent: 1, romaji: 'kanojo', meaning: '她、女朋友', example: { japanese: '彼女の誕生日は六月です。', romaji: 'Kanojo no tanjoubi wa rokugatsu desu.', meaning: '她的生日在 6 月。' } },
        { japanese: '家族', reading: 'かぞく', accent: 1, romaji: 'kazoku', meaning: '家人、家屬', example: { japanese: '冬休みに家族と日本へ行きます。', romaji: 'Fuyuyasumi ni kazoku to Nihon e ikimasu.', meaning: '寒假要和家人去日本。' } },
        { japanese: '一人で', category: null, reading: 'ひとりで', accent: 2, romaji: 'hitori de', meaning: '一個人、自己', example: { japanese: '一人でうちへ帰りました。', romaji: 'Hitori de uchi e kaerimashita.', meaning: '一個人回家了。' } },
        { japanese: '同僚', reading: 'どうりょう', accent: 0, romaji: 'douryou', meaning: '同事', example: { japanese: '同僚と会社へ行きます。', romaji: 'Douryou to kaisha e ikimasu.', meaning: '和同事去公司。' } },
        { japanese: 'クラスメート', reading: 'クラスメート', accent: 4, romaji: 'kurasumeeto', meaning: '同學', example: { japanese: 'クラスメートと図書館へ行きました。', romaji: 'Kurasumeeto to toshokan e ikimashita.', meaning: '和同學去了圖書館。' } },
        { japanese: '恋人', sentenceZh: '戀人', reading: 'こいびと', accent: 0, romaji: 'koibito', meaning: '情人、戀人', example: { japanese: '恋人と台南へ行きます。', romaji: 'Koibito to Tainan e ikimasu.', meaning: '和戀人去台南。' } },
        { japanese: '先輩', reading: 'せんぱい', accent: 0, romaji: 'senpai', meaning: '學長姊、前輩', example: { japanese: '先輩と大学へ来ました。', romaji: 'Senpai to daigaku e kimashita.', meaning: '和學長姊一起來了大學。' } },
        { japanese: '後輩', reading: 'こうはい', accent: 0, romaji: 'kouhai', meaning: '學弟妹、後輩', example: { japanese: 'あの人は私の後輩です。', romaji: 'Ano hito wa watashi no kouhai desu.', meaning: '那個人是我的學弟（學妹）。' } }
      ]
    },
    {
      id: 'weeks-months-years',
      title: '週、月、年',
      description: '上週、本週、下週，上個月、這個月、下個月，去年、今年、明年。',
      patterns: [
        {
          japanese: '時間 に 場所 へ 行きます。',
          reading: 'じかん に ばしょ へ いきます。',
          romaji: 'Jikan ni basho e ikimasu.',
          meaning: '在……（時間）去……。',
          note: '「に」接在絕對時間（幾點、幾月幾日）後面；相對時間（来週、去年、きのう等）和時段不加「に」。星期幾可加可不加；相對時間加上數字時要加「に」。',
          examples: [
            { japanese: '九月十五日に学校へ行きました。', romaji: 'Kugatsu juugonichi ni gakkou e ikimashita.', meaning: '9 月 15 日去了學校。' },
            { japanese: '来週、うちへ帰ります。', romaji: 'Raishuu, uchi e kaerimasu.', meaning: '下星期回家。' },
            { japanese: '来月の二十日に国へ帰ります。', romaji: 'Raigetsu no hatsuka ni kuni e kaerimasu.', meaning: '下個月 20 號回國。' }
          ]
        }
      ],
      items: [
        { japanese: '先週', category: 'pastPeriod', reading: 'せんしゅう', accent: 0, romaji: 'senshuu', meaning: '上週、上星期', example: { japanese: '先週、図書館へ行きました。', romaji: 'Senshuu, toshokan e ikimashita.', meaning: '上星期去了圖書館。' } },
        { japanese: '今週', reading: 'こんしゅう', accent: 0, romaji: 'konshuu', meaning: '本週、這星期', example: { japanese: '今週は試験です。', romaji: 'Konshuu wa shiken desu.', meaning: '這星期要考試。' } },
        { japanese: '来週', category: 'futurePeriod', reading: 'らいしゅう', accent: 0, romaji: 'raishuu', meaning: '下週、下星期', example: { japanese: '来週、国へ帰ります。', romaji: 'Raishuu, kuni e kaerimasu.', meaning: '下星期要回國。' } },
        { japanese: '先月', category: 'pastPeriod', reading: 'せんげつ', accent: 1, romaji: 'sengetsu', meaning: '上個月', example: { japanese: '先月、日本へ来ました。', romaji: 'Sengetsu, Nihon e kimashita.', meaning: '上個月來到日本。' } },
        { japanese: '今月', reading: 'こんげつ', accent: 0, romaji: 'kongetsu', meaning: '這個月', example: { japanese: '今月の二十日は休みです。', romaji: 'Kongetsu no hatsuka wa yasumi desu.', meaning: '這個月 20 號放假。' } },
        { japanese: '来月', category: 'futurePeriod', reading: 'らいげつ', accent: 1, romaji: 'raigetsu', meaning: '下個月', example: { japanese: '来月、ペキンへ行きます。', romaji: 'Raigetsu, Pekin e ikimasu.', meaning: '下個月要去北京。' } },
        { japanese: '去年', category: 'pastPeriod', reading: 'きょねん', accent: 1, romaji: 'kyonen', meaning: '去年', example: { japanese: '去年の八月に日本へ来ました。', romaji: 'Kyonen no hachigatsu ni Nihon e kimashita.', meaning: '去年 8 月來到日本。' } },
        { japanese: 'ことし', reading: 'ことし', accent: 0, romaji: 'kotoshi', meaning: '今年', example: { japanese: 'ことしの夏休みはどこも行きません。', romaji: 'Kotoshi no natsuyasumi wa doko mo ikimasen.', meaning: '今年暑假哪裡都不去。' } },
        { japanese: '来年', category: 'futurePeriod', reading: 'らいねん', accent: 0, romaji: 'rainen', meaning: '明年', example: { japanese: '来年、アメリカへ帰ります。', romaji: 'Rainen, Amerika e kaerimasu.', meaning: '明年要回美國。' } }
      ]
    },
    {
      id: 'years-months-birthdays',
      title: '年、月與生日',
      timeTool: 'calendar',
      description: '幾年、幾月、什麼時候與生日。',
      note: '月份唸法：4 月讀「しがつ」、7 月讀「しちがつ」、9 月讀「くがつ」。年份照數字唸，例如 2026 年讀「にせんにじゅうろくねん」。',
      patterns: [
        {
          japanese: 'いつ 〜ますか。',
          reading: 'いつ 〜ますか。',
          romaji: 'Itsu ~masu ka?',
          meaning: '什麼時候……？',
          note: '「いつ」後面不加「に」；「何月何日」則要加「に」。',
          examples: [
            { japanese: 'いつ学校へ来ますか。', romaji: 'Itsu gakkou e kimasu ka.', meaning: '什麼時候來學校？' },
            { japanese: '去年の何月何日に日本へ行きましたか。', romaji: 'Kyonen no nangatsu nannichi ni Nihon e ikimashita ka.', meaning: '去年幾月幾號去了日本？' }
          ]
        }
      ],
      items: [
        { japanese: '〜年', reading: '〜ねん', romaji: '~nen', meaning: '……年', example: { japanese: 'カリナさんは二千二十三年に日本へ来ました。', romaji: 'Karina-san wa nisen nijuusan nen ni Nihon e kimashita.', meaning: '卡麗娜小姐 2023 年來到日本。' } },
        { japanese: '何年', reading: 'なんねん', accent: 1, romaji: 'nannen', meaning: '幾年', example: { japanese: '「何年に大学へ来ましたか。」「二千二十四年です。」', romaji: '"Nannen ni daigaku e kimashita ka." "Nisen nijuuyo nen desu."', meaning: '「哪一年來大學的？」「2024 年。」' } },
        { japanese: '〜月', reading: '〜がつ', romaji: '~gatsu', meaning: '……月', example: { japanese: '試験は七月です。', romaji: 'Shiken wa shichigatsu desu.', meaning: '考試在 7 月。' } },
        { japanese: '何月', reading: 'なんがつ', accent: 1, romaji: 'nangatsu', meaning: '幾月', example: { japanese: '「夏休みは何月からですか。」「八月からです。」', romaji: '"Natsuyasumi wa nangatsu kara desu ka." "Hachigatsu kara desu."', meaning: '「暑假從幾月開始？」「從 8 月開始。」' } },
        { japanese: 'いつ', reading: 'いつ', accent: 1, romaji: 'itsu', meaning: '什麼時候', example: { japanese: '「いつ大阪へ行きますか。」「来週行きます。」', romaji: '"Itsu Oosaka e ikimasu ka." "Raishuu ikimasu."', meaning: '「什麼時候去大阪？」「下星期去。」' } },
        { japanese: '誕生日', reading: 'たんじょうび', accent: 3, romaji: 'tanjoubi', meaning: '生日', example: { japanese: '「誕生日はいつですか。」「六月十三日です。」', romaji: '"Tanjoubi wa itsu desu ka." "Rokugatsu juusannichi desu."', meaning: '「生日是什麼時候？」「6 月 13 號。」' } }
      ]
    },
    {
      id: 'dates',
      title: '日期',
      timeTool: 'calendar',
      description: '1 號到 10 號、14 號、20 號、24 號，以及幾號。',
      note: '1～10 號、14 號、20 號、24 號有特別的念法，其他照數字加「にち」，例如 15 日讀「じゅうごにち」。1 號以外的特別念法也可以表示天數，例如「ふつか」是 2 號或兩天。',
      patterns: [
        {
          japanese: '何月 何日 ですか。',
          reading: 'なんがつ なんにち ですか。',
          romaji: 'Nangatsu nannichi desu ka?',
          meaning: '幾月幾號？',
          note: '例如：誕生日は何月何日ですか。―6月13日です。日期後面加「に」表示動作的時間點：9月15日に学校へ行きました。',
          type: 'phrase'
        }
      ],
      items: [
        { japanese: '一日', reading: 'ついたち', accent: 4, romaji: 'tsuitachi', meaning: '1 號', example: { japanese: '一月一日は休みです。', romaji: 'Ichigatsu tsuitachi wa yasumi desu.', meaning: '1 月 1 號放假。' } },
        { japanese: '二日', reading: 'ふつか', accent: 0, romaji: 'futsuka', meaning: '2 號、兩天', example: { japanese: '二日に国へ帰ります。', romaji: 'Futsuka ni kuni e kaerimasu.', meaning: '2 號要回國。' } },
        { japanese: '三日', reading: 'みっか', accent: 0, romaji: 'mikka', meaning: '3 號、三天', example: { japanese: '試験は三日です。', romaji: 'Shiken wa mikka desu.', meaning: '考試在 3 號。' } },
        { japanese: '四日', reading: 'よっか', accent: 0, romaji: 'yokka', meaning: '4 號、四天', example: { japanese: '四日から休みです。', romaji: 'Yokka kara yasumi desu.', meaning: '4 號開始放假。' } },
        { japanese: '五日', reading: 'いつか', accent: 0, romaji: 'itsuka', meaning: '5 號、五天', example: { japanese: '五日にロンドンへ行きます。', romaji: 'Itsuka ni Rondon e ikimasu.', meaning: '5 號要去倫敦。' } },
        { japanese: '六日', reading: 'むいか', accent: 0, romaji: 'muika', meaning: '6 號、六天', example: { japanese: '来月の六日に国へ帰ります。', romaji: 'Raigetsu no muika ni kuni e kaerimasu.', meaning: '下個月 6 號要回國。' } },
        { japanese: '七日', reading: 'なのか', accent: 0, romaji: 'nanoka', meaning: '7 號、七天', example: { japanese: '七月七日に台南へ行きました。', romaji: 'Shichigatsu nanoka ni Tainan e ikimashita.', meaning: '7 月 7 號去了台南。' } },
        { japanese: '八日', reading: 'ようか', accent: 0, romaji: 'youka', meaning: '8 號、八天', example: { japanese: '会議は八日です。', romaji: 'Kaigi wa youka desu.', meaning: '會議在 8 號。' } },
        { japanese: '九日', reading: 'ここのか', accent: 4, romaji: 'kokonoka', meaning: '9 號、九天', example: { japanese: '九日は日曜日です。', romaji: 'Kokonoka wa nichiyoubi desu.', meaning: '9 號是星期天。' } },
        { japanese: '十日', reading: 'とおか', accent: 0, romaji: 'tooka', meaning: '10 號、十天', example: { japanese: '十日に新幹線で行きます。', romaji: 'Tooka ni shinkansen de ikimasu.', meaning: '10 號要搭新幹線去。' } },
        { japanese: '十四日', reading: 'じゅうよっか', accent: 1, romaji: 'juuyokka', meaning: '14 號、十四天', example: { japanese: '二月十四日は何曜日ですか。', romaji: 'Nigatsu juuyokka wa nan\'youbi desu ka.', meaning: '2 月 14 號是星期幾？' } },
        { japanese: '二十日', reading: 'はつか', accent: 0, romaji: 'hatsuka', meaning: '20 號、二十天', example: { japanese: '二十日から夏休みです。', romaji: 'Hatsuka kara natsuyasumi desu.', meaning: '20 號開始放暑假。' } },
        { japanese: '二十四日', reading: 'にじゅうよっか', accent: 1, romaji: 'nijuuyokka', meaning: '24 號、二十四天', example: { japanese: '十二月二十四日は会社へ行きません。', romaji: 'Juunigatsu nijuuyokka wa kaisha e ikimasen.', meaning: '12 月 24 號不去公司。' } },
        { japanese: '〜日', reading: '〜にち', romaji: '~nichi', meaning: '……號、……天', example: { japanese: '十五日に美術館へ行きます。', romaji: 'Juugonichi ni bijutsukan e ikimasu.', meaning: '15 號要去美術館。' } },
        { japanese: '何日', reading: 'なんにち', accent: 1, romaji: 'nannichi', meaning: '幾號、幾天', example: { japanese: '「きょうは何日ですか。」「十八日です。」', romaji: '"Kyou wa nannichi desu ka." "Juuhachinichi desu."', meaning: '「今天幾號？」「18 號。」' } }
      ]
    },
    {
      id: 'holidays',
      category: 'holiday',
      title: '假期與節日',
      description: '春假、暑假、寒假、連假與母親節。',
      items: [
        { japanese: '春休み', reading: 'はるやすみ', accent: 3, romaji: 'haruyasumi', meaning: '春假', example: { japanese: '春休みにどこへ行きますか。', romaji: 'Haruyasumi ni doko e ikimasu ka.', meaning: '春假要去哪裡？' } },
        { japanese: '夏休み', reading: 'なつやすみ', accent: 3, romaji: 'natsuyasumi', meaning: '暑假', example: { japanese: '夏休みに国へ帰ります。', romaji: 'Natsuyasumi ni kuni e kaerimasu.', meaning: '暑假要回國。' } },
        { japanese: '冬休み', reading: 'ふゆやすみ', accent: 3, romaji: 'fuyuyasumi', meaning: '寒假', example: { japanese: 'ことしの冬休みにどこへ行きましたか。', romaji: 'Kotoshi no fuyuyasumi ni doko e ikimashita ka.', meaning: '今年寒假去了哪裡？' } },
        { japanese: '連休', reading: 'れんきゅう', accent: 0, romaji: 'renkyuu', meaning: '連假', example: { japanese: '連休はどこも行きませんでした。', romaji: 'Renkyuu wa doko mo ikimasen deshita.', meaning: '連假哪裡都沒去。' } },
        { japanese: '母の日', reading: 'ははのひ', romaji: 'haha no hi', meaning: '母親節', example: { japanese: '母の日にうちへ帰ります。', romaji: 'Haha no hi ni uchi e kaerimasu.', meaning: '母親節要回家。' } }
      ]
    },
    {
      id: 'clubs-and-conversation',
      title: '社團與會話用語',
      description: '社團、「等一下」、道謝與回應。',
      items: [
        { japanese: 'サークル', category: 'event', reading: 'サークル', accent: 0, romaji: 'saakuru', meaning: '社團（大學的同好會）', example: { japanese: 'サークルは何時からですか。', romaji: 'Saakuru wa nanji kara desu ka.', meaning: '社團活動幾點開始？' } },
        { japanese: 'クラブ', category: 'event', reading: 'クラブ', accent: 1, romaji: 'kurabu', meaning: '社團、俱樂部', example: { japanese: 'これはテニスのクラブです。', romaji: 'Kore wa tenisu no kurabu desu.', meaning: '這是網球社。' } },
        { japanese: 'あとで', reading: 'あとで', accent: 1, romaji: 'ato de', meaning: '等一下、之後', example: { japanese: 'あとで銀行へ行きます。', romaji: 'Ato de ginkou e ikimasu.', meaning: '等一下要去銀行。' } },
        { japanese: 'どうもありがとうございました。', reading: 'どうもありがとうございました。', romaji: 'doumo arigatou gozaimashita.', meaning: '非常感謝。', example: { japanese: '「三番線です。」「どうもありがとうございました。」', romaji: '"Sanbansen desu." "Doumo arigatou gozaimashita."', meaning: '「在 3 號月台。」「非常感謝。」' } },
        { japanese: 'どういたしまして。', reading: 'どういたしまして。', romaji: 'dou itashimashite.', meaning: '不客氣。', example: { japanese: '「ありがとうございました。」「どういたしまして。」', romaji: '"Arigatou gozaimashita." "Dou itashimashite."', meaning: '「謝謝。」「不客氣。」' } }
      ]
    }
  ],
  sentencePatterns: [
    { ja: '{p}さんは{dest}へ[行|い]きます。', zh: '{p}要去{dest}。', slots: { p: 'name', dest: ['place', 'city', 'country'] } },
    { ja: '{p}さんは{v}で{place}へ[行|い]きます。', zh: '{p}{v:action}去{place}。', slots: { p: 'name', v: 'localVehicle', place: 'place' } },
    { ja: '{p}さんは{v}で{city}へ[行|い]きました。', zh: '{p}{v:action}去了{city}。', slots: { p: 'name', v: 'travelVehicle', city: 'city' } },
    { ja: '「[何|なん]で{place}へ[来|き]ましたか。」「{v}で[来|き]ました。」', zh: '「怎麼來{place}的？」「{v:action}來的。」', slots: { place: 'place', v: 'localVehicle' } },
    { ja: '「[何|なん]でうちへ[帰|かえ]りますか。」「{v}で[帰|かえ]ります。」', zh: '「怎麼回家？」「{v:action}回去。」', slots: { v: 'localVehicle' } },
    { ja: '{p}さんは[歩|ある]いて{place}へ[行|い]きました。', zh: '{p}走路去了{place}。', slots: { p: 'name', place: 'place' } },
    { ja: '{p}さんは{c}と{dest}へ[行|い]きました。', zh: '{p}和{c}去了{dest}。', slots: { p: 'name', c: 'companion', dest: ['place', 'city', 'country'] } },
    { ja: '{p}さんは{c}と{v}で{place}へ[行|い]きます。', zh: '{p}要和{c}{v:action}去{place}。', slots: { p: 'name', c: 'companion', v: 'localVehicle', place: 'place' } },
    { ja: '「だれと{dest}へ[行|い]きましたか。」「{c}と[行|い]きました。」', zh: '「和誰去了{dest}？」「和{c}去的。」', slots: { dest: ['place', 'city', 'country'], c: 'companion' } },
    { ja: '{p}さんは[一人|ひとり]で{dest}へ[行|い]きました。', zh: '{p}一個人去了{dest}。', slots: { p: 'name', dest: ['city', 'country'] } },
    { ja: '{h}に{dest}へ[行|い]きます。', zh: '{h}要去{dest}。', slots: { h: 'holiday', dest: ['city', 'country'] } },
    { ja: '{p}さんは{h}に[国|くに]へ[帰|かえ]ります。', zh: '{p}{h}要回國。', slots: { p: 'name', h: 'holiday' } },
    { ja: '{h}はどこも[行|い]きませんでした。', zh: '{h}哪裡都沒去。', slots: { h: 'holiday' } },
    { ja: '{h}は[何|なに]もしませんでした。', zh: '{h}什麼都沒做。', slots: { h: 'holiday' } },
    { ja: '{d}、{dest}へ[行|い]きました。', zh: '{d}去了{dest}。', slots: { d: ['pastPeriod', 'pastDay'], dest: ['place', 'city', 'country'] } },
    { ja: '{d}、{dest}へ[行|い]きます。', zh: '{d}要去{dest}。', slots: { d: ['futurePeriod', 'futureDay'], dest: ['place', 'city', 'country'] } },
    { ja: '{p}さんは{d}[日本|にほん]へ[来|き]ました。', zh: '{p}{d}來到日本。', slots: { p: 'name', d: 'pastPeriod' } },
    { ja: '{p}さんは{d}[国|くに]へ[帰|かえ]ります。', zh: '{p}{d}要回國。', slots: { p: 'name', d: 'futurePeriod' } },
    { ja: 'いつ{dest}へ[行|い]きますか。', zh: '什麼時候要去{dest}？', slots: { dest: ['place', 'city', 'country'] } },
    { ja: '{p}さんはいつ[国|くに]へ[帰|かえ]りますか。', zh: '{p}什麼時候回國？', slots: { p: 'name' } },
    { ja: '{date}に{dest}へ[行|い]きます。', zh: '{date}要去{dest}。', slots: { date: 'date', dest: ['city', 'country'] } },
    { ja: '「[誕生日|たんじょうび]はいつですか。」「{date}です。」', zh: '「生日是什麼時候？」「{date}。」', slots: { date: 'date' } },
    { ja: '「{p}さんの[誕生日|たんじょうび]は[何月|なんがつ][何日|なんにち]ですか。」「{date}です。」', zh: '「{p}的生日是幾月幾號？」「{date}。」', slots: { p: 'name', date: 'date' } },
    { ja: '{event}は{date}です。', zh: '{event}在{date}。', slots: { event: 'event', date: 'date' } },
    { ja: '[今週|こんしゅう]の{w}は{event}です。', zh: '這星期{w}有{event}。', slots: { w: 'weekday', event: 'event' } },
    { ja: '{p}さんは{t}にうちへ[帰|かえ]りました。', zh: '{p}{t}回家了。', slots: { p: 'name', t: 'timeNight' } },
    { ja: 'あとで{place}へ[行|い]きます。', zh: '等一下要去{place}。', slots: { place: ['place', 'room'] } },
    { ja: '「この[電車|でんしゃ]は{city}へ[行|い]きますか。」「いいえ、[行|い]きません。[次|つぎ]の{tt}です。」', zh: '「這班電車到{city}嗎？」「不，不到。是下一班{tt}。」', slots: { city: 'city', tt: 'trainType' } },
    { ja: '{tt}は{pl}です。', zh: '{tt}在{pl}。', slots: { tt: 'trainType', pl: 'platform' } },
    { ja: '「{tt}は[何番線|なんばんせん]ですか。」「{pl}です。」「どうもありがとうございました。」', zh: '「{tt}在幾號月台？」「在{pl}。」「非常感謝。」', slots: { tt: 'trainType', pl: 'platform' } },
    { ja: '「ありがとうございました。」「どういたしまして。」', zh: '「謝謝。」「不客氣。」', slots: {} }
  ]
};
