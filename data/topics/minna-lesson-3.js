const minnaLessonThreeTopic = {
  id: 'minna-lesson-3',
  title: '第 3 課',
  group: 'minna',
  marker: '3',
  summary: 'ここ／そこ／あそこ、樓層與購物',
  description: '場所指示詞「ここ／そこ／あそこ／どこ」「こちら／そちら／あちら／どちら」、建築物裡的場所與樓層、購物用語，以及金額的唸法。',
  lessons: [
    {
      id: 'here-and-there',
      title: '場所指示詞',
      description: '指稱場所的「ここ／そこ／あそこ／どこ」，以及較禮貌的「こちら／そちら／あちら／どちら」。',
      note: 'ここ：離說話者近的場所；そこ：離聽者近的場所；あそこ：離雙方都遠的場所；どこ：哪裡。說話雙方站在一起、面向同一方向時，ここ是近處、そこ是稍遠處、あそこ是更遠處。「こちら」系列原本指方向，也當作「ここ」系列的禮貌說法。',
      patterns: [
        {
          japanese: 'ここ／そこ／あそこ は 場所 です。',
          reading: 'ここ／そこ／あそこ は ばしょ です。',
          romaji: 'Koko / soko / asoko wa basho desu.',
          meaning: '這裡／那裡是……。',
          note: '多用於介紹地點。',
          examples: [
            { japanese: '「ここはどこですか。」「新竹です。」', romaji: '"Koko wa doko desu ka." "Shinchiku desu."', meaning: '「這裡是哪裡？」「是新竹。」' },
            { japanese: 'あそこは教室です。', romaji: 'Asoko wa kyoushitsu desu.', meaning: '那裡是教室。' }
          ]
        },
        {
          japanese: '名詞 は どこですか。',
          reading: 'めいし は どこですか。',
          romaji: 'Meishi wa doko desu ka?',
          meaning: '……在哪裡？',
          note: '用於找地方、人或物。',
          examples: [
            { japanese: '「トイレはどこですか。」「そこです。」', romaji: '"Toire wa doko desu ka." "Soko desu."', meaning: '「廁所在哪裡？」「在那裡。」' },
            { japanese: '「ATMはどこですか。」「このビルの1階です。」', romaji: '"ATM wa doko desu ka." "Kono biru no ikkai desu."', meaning: '「ATM 在哪裡？」「在這棟大樓的 1 樓。」' }
          ]
        },
        {
          japanese: '名詞 は ここ／そこ／あそこ です。',
          reading: 'めいし は ここ／そこ／あそこ です。',
          romaji: 'Meishi wa koko / soko / asoko desu.',
          meaning: '……在這裡／那裡。',
          note: '把場所指示詞放在「は」後面，說明東西或人在哪裡。',
          examples: [
            { japanese: '電話はあそこです。', romaji: 'Denwa wa asoko desu.', meaning: '電話在那裡。' },
            { japanese: '受付はここです。', romaji: 'Uketsuke wa koko desu.', meaning: '櫃檯在這裡。' }
          ]
        },
        {
          japanese: '名詞 は こちら／そちら／あちら です。',
          reading: 'めいし は こちら／そちら／あちら です。',
          romaji: 'Meishi wa kochira / sochira / achira desu.',
          meaning: '……在這邊／那邊。（禮貌說法）',
          note: '店員或服務人員對客人說話時常用。問句用「どちらですか」。',
          examples: [
            { japanese: 'エレベーターはあちらです。', romaji: 'Erebeetaa wa achira desu.', meaning: '電梯在那邊。' },
            { japanese: '「会議室はどちらですか。」「こちらです。」', romaji: '"Kaigishitsu wa dochira desu ka." "Kochira desu."', meaning: '「會議室在哪邊？」「在這邊。」' }
          ]
        }
      ],
      items: [
        { japanese: 'ここ', reading: 'ここ', accent: 0, romaji: 'koko', meaning: '這裡（離說話者近的場所）', example: { japanese: '「ここは食堂ですか。」「はい、そうです。」', romaji: '"Koko wa shokudou desu ka." "Hai, sou desu."', meaning: '「這裡是餐廳嗎？」「是的。」' } },
        { japanese: 'そこ', reading: 'そこ', accent: 0, romaji: 'soko', meaning: '那裡（離聽者近的場所）', example: { japanese: 'そこは会議室です。', romaji: 'Soko wa kaigishitsu desu.', meaning: '那裡是會議室。' } },
        { japanese: 'あそこ', reading: 'あそこ', accent: 0, romaji: 'asoko', meaning: '那裡（離說話者、聽者都遠的場所）', example: { japanese: '「事務所はどこですか。」「あそこです。」', romaji: '"Jimusho wa doko desu ka." "Asoko desu."', meaning: '「辦事處在哪裡？」「在那裡。」' } },
        { japanese: 'どこ', reading: 'どこ', accent: 1, romaji: 'doko', meaning: '哪裡', example: { japanese: 'ミラーさんはどこですか。', romaji: 'Miraa-san wa doko desu ka.', meaning: '米勒先生在哪裡？' } },
        { japanese: 'こちら', reading: 'こちら', accent: 0, romaji: 'kochira', meaning: '這邊（「ここ」的禮貌說法）', example: { japanese: '受付はこちらです。', romaji: 'Uketsuke wa kochira desu.', meaning: '服務台在這邊。' } },
        { japanese: 'そちら', reading: 'そちら', accent: 0, romaji: 'sochira', meaning: '那邊（「そこ」的禮貌說法）', example: { japanese: 'ワイン売り場はそちらです。', romaji: 'Wain uriba wa sochira desu.', meaning: '葡萄酒賣場在那邊。' } },
        { japanese: 'あちら', reading: 'あちら', accent: 0, romaji: 'achira', meaning: '那邊（「あそこ」的禮貌說法）', example: { japanese: 'お手洗いはあちらです。', romaji: 'Otearai wa achira desu.', meaning: '洗手間在那邊。' } },
        { japanese: 'どちら', reading: 'どちら', accent: 1, romaji: 'dochira', meaning: '哪邊（「どこ」的禮貌說法）', example: { japanese: '「お国はどちらですか。」「アメリカです。」', romaji: '"Okuni wa dochira desu ka." "Amerika desu."', meaning: '「您是哪國人？」「美國。」' } }
      ]
    },
    {
      id: 'rooms',
      category: 'room',
      title: '建築物裡的場所',
      description: '教室、餐廳、辦事處、會議室、服務台、大廳、房間與廁所。',
      patterns: [
        {
          japanese: '人 は 場所 です。',
          reading: 'ひと は ばしょ です。',
          romaji: 'Hito wa basho desu.',
          meaning: '（某人）在……。',
          note: '「AはBです」也能表示人在哪裡。',
          examples: [
            { japanese: 'ワットさんは教室です。', romaji: 'Watto-san wa kyoushitsu desu.', meaning: '華特先生在教室。' },
            { japanese: '「ミラーさんはどこですか。」「会議室です。」', romaji: '"Miraa-san wa doko desu ka." "Kaigishitsu desu."', meaning: '「米勒先生在哪裡？」「在會議室。」' }
          ]
        }
      ],
      items: [
        { japanese: '教室', reading: 'きょうしつ', accent: 0, romaji: 'kyoushitsu', meaning: '教室', example: { japanese: 'ここは日本語の教室です。', romaji: 'Koko wa nihongo no kyoushitsu desu.', meaning: '這裡是日語教室。' } },
        { japanese: '食堂', reading: 'しょくどう', accent: 0, romaji: 'shokudou', meaning: '食堂、餐廳', example: { japanese: '大学の食堂はあそこです。', romaji: 'Daigaku no shokudou wa asoko desu.', meaning: '大學的餐廳在那裡。' } },
        { japanese: '事務所', reading: 'じむしょ', accent: 2, romaji: 'jimusho', meaning: '辦事處、事務所', example: { japanese: '山田さんは事務所です。', romaji: 'Yamada-san wa jimusho desu.', meaning: '山田先生在辦事處。' } },
        { japanese: '会議室', reading: 'かいぎしつ', accent: 3, romaji: 'kaigishitsu', meaning: '會議室', example: { japanese: '会議室はエレベーターの前です。', romaji: 'Kaigishitsu wa erebeetaa no mae desu.', meaning: '會議室在電梯前面。' } },
        { japanese: '受付', reading: 'うけつけ', accent: 0, romaji: 'uketsuke', meaning: '接待處、服務台', example: { japanese: '「すみません、受付はどこですか。」「あちらです。」', romaji: '"Sumimasen, uketsuke wa doko desu ka." "Achira desu."', meaning: '「不好意思，服務台在哪裡？」「在那邊。」' } },
        { japanese: 'ロビー', reading: 'ロビー', accent: 1, romaji: 'robii', meaning: '大廳、休息室', example: { japanese: 'サントスさんはロビーです。', romaji: 'Santosu-san wa robii desu.', meaning: '桑托斯先生在大廳。' } },
        { japanese: '部屋', reading: 'へや', accent: 2, romaji: 'heya', meaning: '房間', example: { japanese: 'わたしの部屋は三階です。', romaji: 'Watashi no heya wa sangai desu.', meaning: '我的房間在三樓。' } },
        { japanese: 'トイレ', reading: 'トイレ', accent: 1, romaji: 'toire', meaning: '廁所', example: { japanese: 'トイレは階段のそばです。', romaji: 'Toire wa kaidan no soba desu.', meaning: '廁所在樓梯旁邊。' } },
        { japanese: 'お手洗い', reading: 'おてあらい', accent: 3, romaji: 'otearai', meaning: '洗手間（「トイレ」的客氣說法）', example: { japanese: '「お手洗いはどちらですか。」「そちらです。」', romaji: '"Otearai wa dochira desu ka." "Sochira desu."', meaning: '「洗手間在哪邊？」「在那邊。」' } }
      ]
    },
    {
      id: 'floors-and-facilities',
      category: 'facility',
      title: '樓層與設施',
      description: '樓梯、電梯、電扶梯、自動販賣機與電話，以及樓層的說法。',
      note: '「〜階」大多讀「かい」，但 1 階讀「いっかい」、3 階讀「さんがい」、6 階讀「ろっかい」、8 階讀「はっかい」（也讀はちかい）、10 階讀「じゅっかい」（也讀じっかい），「何階」讀「なんがい」。地下樓層在前面加「地下」，例如：地下一階（ちかいっかい）。',
      patterns: [
        {
          japanese: '名詞 は 何階ですか。',
          reading: 'めいし は なんがいですか。',
          romaji: 'Meishi wa nangai desu ka?',
          meaning: '……在幾樓？',
          note: '詢問樓層，回答時說「〜階です」。',
          examples: [
            { japanese: '「会議室は何階ですか。」「5階です。」', romaji: '"Kaigishitsu wa nangai desu ka." "Gokai desu."', meaning: '「會議室在幾樓？」「在 5 樓。」' },
            { japanese: '「食堂は何階ですか。」「地下1階です。」', romaji: '"Shokudou wa nangai desu ka." "Chika ikkai desu."', meaning: '「餐廳在幾樓？」「在地下 1 樓。」' }
          ]
        }
      ],
      items: [
        { japanese: '階段', reading: 'かいだん', accent: 0, romaji: 'kaidan', meaning: '樓梯', example: { japanese: '階段はトイレの前です。', romaji: 'Kaidan wa toire no mae desu.', meaning: '樓梯在廁所前面。' } },
        { japanese: 'エレベーター', reading: 'エレベーター', accent: 3, romaji: 'erebeetaa', meaning: '電梯', example: { japanese: 'エレベーターはどこですか。', romaji: 'Erebeetaa wa doko desu ka.', meaning: '電梯在哪裡？' } },
        { japanese: 'エスカレーター', reading: 'エスカレーター', accent: 4, romaji: 'esukareetaa', meaning: '電扶梯', example: { japanese: 'エスカレーターはあそこです。', romaji: 'Esukareetaa wa asoko desu.', meaning: '電扶梯在那裡。' } },
        { japanese: '自動販売機', reading: 'じどうはんばいき', accent: 6, romaji: 'jidouhanbaiki', meaning: '自動販賣機', example: { japanese: '自動販売機は駅の中です。', romaji: 'Jidouhanbaiki wa eki no naka desu.', meaning: '自動販賣機在車站裡面。' } },
        { japanese: '電話', category: ['facility', 'thing'], reading: 'でんわ', accent: 0, romaji: 'denwa', meaning: '電話', example: { japanese: '電話はロビーです。', romaji: 'Denwa wa robii desu.', meaning: '電話在大廳。' } },
        { japanese: '地下', category: null, reading: 'ちか', accent: 1, romaji: 'chika', meaning: '地下', example: { japanese: '食堂は地下です。', romaji: 'Shokudou wa chika desu.', meaning: '餐廳在地下樓層。' } },
        { japanese: '〜階', category: null, reading: '〜かい／〜がい', romaji: '~kai / ~gai', meaning: '……樓', example: { japanese: 'ワンさんの事務所は五階です。', romaji: 'Wan-san no jimusho wa gokai desu.', meaning: '王先生的辦事處在五樓。' } },
        { japanese: '何階', category: null, reading: 'なんがい', accent: 0, romaji: 'nangai', meaning: '幾樓', example: { japanese: '「会議室は何階ですか。」「三階です。」', romaji: '"Kaigishitsu wa nangai desu ka." "Sangai desu."', meaning: '「會議室在幾樓？」「在三樓。」' } }
      ]
    },
    {
      id: 'town-places',
      category: 'place',
      title: '生活場所',
      description: '大樓、便利商店、超市、車站、宿舍、公司、家與賣場。',
      patterns: [
        {
          japanese: 'お国／会社／学校 は どこですか。',
          reading: 'おくに／かいしゃ／がっこう は どこですか。',
          romaji: 'Okuni / kaisha / gakkou wa doko desu ka?',
          meaning: '您是哪國人？／您在哪家公司？／您讀哪所學校？',
          note: '問「お国／会社／学校はどこですか」時，通常是在問對方是哪國人，或公司、學校是哪一家。說「どちら」更有禮貌。',
          type: 'phrase'
        }
      ],
      items: [
        { japanese: 'ビル', reading: 'ビル', accent: 1, romaji: 'biru', meaning: '大樓', example: { japanese: 'あのビルは銀行です。', romaji: 'Ano biru wa ginkou desu.', meaning: '那棟大樓是銀行。' } },
        { japanese: 'コンビニ', reading: 'コンビニ', accent: 0, romaji: 'konbini', meaning: '便利商店', example: { japanese: 'コンビニはあそこです。', romaji: 'Konbini wa asoko desu.', meaning: '便利商店在那裡。' } },
        { japanese: 'スーパー', reading: 'スーパー', accent: 1, romaji: 'suupaa', meaning: '超市', example: { japanese: 'スーパーは駅の前です。', romaji: 'Suupaa wa eki no mae desu.', meaning: '超市在車站前面。' } },
        { japanese: '駅', reading: 'えき', accent: 1, romaji: 'eki', meaning: '車站', example: { japanese: '駅はどこですか。', romaji: 'Eki wa doko desu ka.', meaning: '車站在哪裡？' } },
        { japanese: '寮', reading: 'りょう', accent: 1, romaji: 'ryou', meaning: '宿舍', example: { japanese: '寮は大学の中です。', romaji: 'Ryou wa daigaku no naka desu.', meaning: '宿舍在大學裡面。' } },
        { japanese: '会社', reading: 'かいしゃ', accent: 0, romaji: 'kaisha', meaning: '公司', example: { japanese: '「ミラーさんの会社はどちらですか。」「IMCです。」', romaji: '"Miraa-san no kaisha wa dochira desu ka." "IMC desu."', meaning: '「米勒先生在哪家公司？」「IMC。」' } },
        { japanese: 'うち', reading: 'うち', accent: 0, romaji: 'uchi', meaning: '家', example: { japanese: 'ここはわたしのうちです。', romaji: 'Koko wa watashi no uchi desu.', meaning: '這裡是我家。' } },
        { japanese: '売り場', category: null, reading: 'うりば', accent: 0, romaji: 'uriba', meaning: '賣場、專櫃', example: { japanese: '「靴売り場はどこですか。」「地下一階です。」', romaji: '"Kutsu uriba wa doko desu ka." "Chika ikkai desu."', meaning: '「鞋子賣場在哪裡？」「在地下一樓。」' } }
      ]
    },
    {
      id: 'goods',
      category: ['thing', 'smallThing', 'goods'],
      title: '商品',
      description: '鞋子、領帶、葡萄酒、車票與衣服。',
      patterns: [
        {
          japanese: 'どこの 名詞 ですか。',
          reading: 'どこの めいし ですか。',
          romaji: 'Doko no meishi desu ka?',
          meaning: '是哪裡（哪一家）的……？',
          note: '詢問產地或廠牌。',
          examples: [
            { japanese: '「これはどこの携帯電話ですか。」「それは台湾のです。」', romaji: '"Kore wa doko no keitai denwa desu ka." "Sore wa Taiwan no desu."', meaning: '「這是哪裡的手機？」「那是台灣的。」' },
            { japanese: '「これはどこのワインですか。」「イタリアのです。」', romaji: '"Kore wa doko no wain desu ka." "Itaria no desu."', meaning: '「這是哪裡的葡萄酒？」「是義大利的。」' }
          ]
        },
        {
          japanese: '名詞 売り場 は どこですか。',
          reading: 'めいし うりば は どこですか。',
          romaji: 'Meishi uriba wa doko desu ka?',
          meaning: '……賣場在哪裡？',
          note: '在百貨公司找賣場。',
          examples: [
            { japanese: '「ネクタイ売り場は何階ですか。」「2階です。」', romaji: '"Nekutai uriba wa nangai desu ka." "Nikai desu."', meaning: '「領帶賣場在幾樓？」「在 2 樓。」' },
            { japanese: 'すみません、靴売り場はどこですか。', romaji: 'Sumimasen, kutsu uriba wa doko desu ka.', meaning: '不好意思，鞋子賣場在哪裡？' }
          ]
        }
      ],
      items: [
        { japanese: '靴', reading: 'くつ', accent: 2, romaji: 'kutsu', meaning: '鞋子', example: { japanese: 'これはイタリアの靴です。', romaji: 'Kore wa Itaria no kutsu desu.', meaning: '這是義大利的鞋子。' } },
        { japanese: 'ネクタイ', reading: 'ネクタイ', accent: 1, romaji: 'nekutai', meaning: '領帶', example: { japanese: 'そのネクタイを見せてください。', romaji: 'Sono nekutai o misete kudasai.', meaning: '請讓我看一下那條領帶。' } },
        { japanese: 'ワイン', reading: 'ワイン', accent: 1, romaji: 'wain', meaning: '葡萄酒', example: { japanese: '「これはどこのワインですか。」「フランスのです。」', romaji: '"Kore wa doko no wain desu ka." "Furansu no desu."', meaning: '「這是哪裡的葡萄酒？」「法國的。」' } },
        { japanese: '切符', reading: 'きっぷ', accent: 0, romaji: 'kippu', meaning: '車票', example: { japanese: 'この切符はいくらですか。', romaji: 'Kono kippu wa ikura desu ka.', meaning: '這張車票多少錢？' } },
        { japanese: '服', reading: 'ふく', accent: 2, romaji: 'fuku', meaning: '衣服', example: { japanese: 'これはどこの服ですか。', romaji: 'Kore wa doko no fuku desu ka.', meaning: '這是哪裡的衣服？' } }
      ]
    },
    {
      id: 'prices',
      title: '金額',
      description: '多少錢、日圓，以及百、千、萬。',
      patterns: [
        {
          japanese: '名詞 は いくらですか。',
          reading: 'めいし は いくらですか。',
          romaji: 'Meishi wa ikura desu ka?',
          meaning: '……多少錢？',
          note: '金額唸法：百在 300 與「何百」讀「びゃく」，600、800 讀「ぴゃく」並有促音，其他讀「ひゃく」。100、1,000 前面沒有其他位數時不唸「いち」，例如 1,105 円讀「せんひゃくごえん」，11,105 円讀「いちまんいっせんひゃくごえん」。400 讀「よんひゃく」，700、7,000 讀「なな」，不用「しち」。其他請參考課本附錄。',
          examples: [
            { japanese: '「このネクタイはいくらですか。」「1,500円です。」', romaji: '"Kono nekutai wa ikura desu ka." "Sen gohyaku en desu."', meaning: '「這條領帶多少錢？」「1,500 日圓。」' },
            { japanese: '「その靴はいくらですか。」「8,600円です。」', romaji: '"Sono kutsu wa ikura desu ka." "Hassen roppyaku en desu."', meaning: '「那雙鞋多少錢？」「8,600 日圓。」' }
          ]
        }
      ],
      items: [
        { japanese: 'いくら', reading: 'いくら', accent: 1, romaji: 'ikura', meaning: '多少錢', example: { japanese: '「このかばんはいくらですか。」「三千円です。」', romaji: '"Kono kaban wa ikura desu ka." "Sanzenen desu."', meaning: '「這個包包多少錢？」「3,000 日圓。」' } },
        { japanese: '〜円', reading: '〜えん', romaji: '~en', meaning: '……日圓', example: { japanese: 'このワインは二千円です。', romaji: 'Kono wain wa nisenen desu.', meaning: '這瓶葡萄酒 2,000 日圓。' } },
        { japanese: '百', reading: 'ひゃく', accent: 2, romaji: 'hyaku', meaning: '百', example: { japanese: 'このボールペンは百円です。', romaji: 'Kono boorupen wa hyakuen desu.', meaning: '這枝原子筆 100 日圓。' } },
        { japanese: '千', reading: 'せん', accent: 1, romaji: 'sen', meaning: '千', example: { japanese: 'この傘は千円です。', romaji: 'Kono kasa wa senen desu.', meaning: '這把傘 1,000 日圓。' } },
        { japanese: '万', reading: 'まん', accent: 1, romaji: 'man', meaning: '萬', example: { japanese: 'この時計は一万円です。', romaji: 'Kono tokei wa ichimanen desu.', meaning: '這個錶 10,000 日圓。' } }
      ]
    },
    {
      id: 'positions',
      category: 'position',
      title: '位置',
      description: '前面、裡面、附近與旁邊。',
      patterns: [
        {
          japanese: '名詞 の 前／中／近く です。',
          reading: 'めいし の まえ／なか／ちかく です。',
          romaji: 'Meishi no mae / naka / chikaku desu.',
          meaning: '在……的前面／裡面／附近。',
          note: '用「の」連接地點和位置詞。',
          examples: [
            { japanese: 'コピー機は事務所の中です。', romaji: 'Kopiiki wa jimusho no naka desu.', meaning: '影印機在辦事處裡面。' },
            { japanese: 'トイレは食堂の近くです。', romaji: 'Toire wa shokudou no chikaku desu.', meaning: '廁所在餐廳附近。' }
          ]
        }
      ],
      items: [
        { japanese: '前', reading: 'まえ', accent: 1, romaji: 'mae', meaning: '前面', example: { japanese: '寮の前はコンビニです。', romaji: 'Ryou no mae wa konbini desu.', meaning: '宿舍前面是便利商店。' } },
        { japanese: '中', reading: 'なか', accent: 1, romaji: 'naka', meaning: '裡面', example: { japanese: 'かばんの中は何ですか。', romaji: 'Kaban no naka wa nan desu ka.', meaning: '包包裡面是什麼？' } },
        { japanese: '近く', reading: 'ちかく', accent: 2, romaji: 'chikaku', meaning: '附近', example: { japanese: 'わたしの寮は駅の近くです。', romaji: 'Watashi no ryou wa eki no chikaku desu.', meaning: '我的宿舍在車站附近。' } },
        { japanese: '側', reading: 'そば', accent: 1, romaji: 'soba', meaning: '旁邊', example: { japanese: 'コンビニは大学のそばです。', romaji: 'Konbini wa daigaku no soba desu.', meaning: '便利商店在大學旁邊。' } }
      ]
    },
    {
      id: 'countries-and-cities',
      title: '國家與城市',
      description: '義大利、瑞士、法國，以及雅加達、曼谷、柏林、新大阪。',
      items: [
        { japanese: 'お国', reading: 'おくに', accent: 0, romaji: 'okuni', meaning: '國家、故鄉', example: { japanese: '「カリナさん、お国はどこですか。」「インドネシアです。」', romaji: '"Karina-san, okuni wa doko desu ka." "Indoneshia desu."', meaning: '「卡麗娜小姐，您是哪國人？」「印尼。」' } },
        { japanese: 'イタリア', category: 'country', reading: 'イタリア', accent: 0, romaji: 'itaria', meaning: '義大利', example: { japanese: 'このかばんはイタリアのです。', romaji: 'Kono kaban wa Itaria no desu.', meaning: '這個包包是義大利的。' } },
        { japanese: 'スイス', category: 'country', reading: 'スイス', accent: 1, romaji: 'suisu', meaning: '瑞士', example: { japanese: 'これはスイスの時計です。', romaji: 'Kore wa Suisu no tokei desu.', meaning: '這是瑞士的錶。' } },
        { japanese: 'フランス', reading: 'フランス', accent: 0, romaji: 'furansu', meaning: '法國', example: { japanese: 'フランスのワインをください。', romaji: 'Furansu no wain o kudasai.', meaning: '請給我法國的葡萄酒。' } },
        { japanese: 'ジャカルタ', category: ['city', 'worldCity'], reading: 'ジャカルタ', romaji: 'jakaruta', meaning: '雅加達', example: { japanese: 'カリナさんのうちはジャカルタです。', romaji: 'Karina-san no uchi wa Jakaruta desu.', meaning: '卡麗娜小姐的家在雅加達。' } },
        { japanese: 'バンコク', category: ['city', 'worldCity'], reading: 'バンコク', romaji: 'bankoku', meaning: '曼谷', example: { japanese: 'タワポンさんはバンコクの人です。', romaji: 'Tawapon-san wa Bankoku no hito desu.', meaning: '塔瓦朋先生是曼谷人。' } },
        { japanese: 'ベルリン', category: ['city', 'worldCity'], reading: 'ベルリン', accent: 0, romaji: 'berurin', meaning: '柏林', example: { japanese: '「ここはどこですか。」「ベルリンです。」', romaji: '"Koko wa doko desu ka." "Berurin desu."', meaning: '「這裡是哪裡？」「柏林。」' } },
        { japanese: '新大阪', reading: 'しんおおさか', accent: 3, romaji: 'shin oosaka', meaning: '新大阪（大阪的車站名）', example: { japanese: 'ここは新大阪駅です。', romaji: 'Koko wa Shin-Oosaka eki desu.', meaning: '這裡是新大阪站。' } }
      ]
    },
    {
      id: 'shopping-conversation',
      title: '會話用語',
      description: '在商店購物、問路與道謝的說法。',
      patterns: [
        {
          japanese: '名詞 を 見せてください。',
          reading: 'めいし を みせてください。',
          romaji: 'Meishi o misete kudasai.',
          meaning: '請讓我看一下……。',
          note: '在商店請店員拿商品來看。',
          examples: [
            { japanese: 'すみません、あの靴を見せてください。', romaji: 'Sumimasen, ano kutsu o misete kudasai.', meaning: '不好意思，請讓我看一下那雙鞋。' },
            { japanese: 'その時計を見せてください。', romaji: 'Sono tokei o misete kudasai.', meaning: '請讓我看一下那支錶。' }
          ]
        },
        {
          japanese: '名詞 を ください。',
          reading: 'めいし を ください。',
          romaji: 'Meishi o kudasai.',
          meaning: '請給我……。',
          note: '購買或點餐時使用。',
          examples: [
            { japanese: 'じゃ、これをください。', romaji: 'Ja, kore o kudasai.', meaning: '那麼，請給我這個。' },
            { japanese: 'そのネクタイをください。', romaji: 'Sono nekutai o kudasai.', meaning: '請給我那條領帶。' }
          ]
        }
      ],
      items: [
        { japanese: 'いらっしゃいませ。', reading: 'いらっしゃいませ。', romaji: 'irasshaimase.', meaning: '歡迎光臨。（招呼來店的客人）', example: { japanese: '「いらっしゃいませ。」「すみません、この服はいくらですか。」', romaji: '"Irasshaimase." "Sumimasen, kono fuku wa ikura desu ka."', meaning: '「歡迎光臨。」「不好意思，這件衣服多少錢？」' } },
        { japanese: '〜を見せてください。', reading: '〜をみせてください。', romaji: '~ o misete kudasai.', meaning: '請讓我看一下（～）。', example: { japanese: 'すみません、あの時計を見せてください。', romaji: 'Sumimasen, ano tokei o misete kudasai.', meaning: '不好意思，請讓我看一下那個錶。' } },
        { japanese: 'じゃ', reading: 'じゃ', romaji: 'ja', meaning: '那麼', example: { japanese: '「この靴は一万円です。」「じゃ、これをください。」', romaji: '"Kono kutsu wa ichimanen desu." "Ja, kore o kudasai."', meaning: '「這雙鞋 10,000 日圓。」「那麼，請給我這雙。」' } },
        { japanese: '〜をください。', reading: '〜をください。', romaji: '~ o kudasai.', meaning: '請給我（～）。', example: { japanese: 'コーヒーをください。', romaji: 'Koohii o kudasai.', meaning: '請給我咖啡。' } },
        { japanese: 'すみません。', reading: 'すみません。', romaji: 'sumimasen.', meaning: '對不起、抱歉。', example: { japanese: 'すみません、自動販売機はどこですか。', romaji: 'Sumimasen, jidouhanbaiki wa doko desu ka.', meaning: '不好意思，自動販賣機在哪裡？' } },
        { japanese: 'どうも。', reading: 'どうも。', romaji: 'doumo.', meaning: '謝謝。', example: { japanese: '「エレベーターはあちらです。」「どうも。」', romaji: '"Erebeetaa wa achira desu." "Doumo."', meaning: '「電梯在那邊。」「謝謝。」' } }
      ]
    }
  ],
  // 考卷第二大題每次必有一題含五位數金額（使用者決定，2026-11-16）。
  examRequiredSentences: [{ slot: 'price', category: 'fiveDigitPrice' }],
  sentencePatterns: [
    { ja: '{place}はどこですか。', zh: '{place}在哪裡？', slots: { place: ['place', 'room', 'facility'] } },
    { ja: '{place}はあそこです。', zh: '{place}在那裡。', slots: { place: ['place', 'room', 'facility'] } },
    { ja: 'ここは{place}です。', zh: '這裡是{place}。', slots: { place: ['place', 'room'] } },
    { ja: 'そこは{place}ですか。', zh: '那裡是{place}嗎？', slots: { place: ['place', 'room'] } },
    { ja: '「ここはどこですか。」「{city}です。」', zh: '「這裡是哪裡？」「是{city}。」', slots: { city: 'city' } },
    { ja: '{place}は{place2}の{position}です。', zh: '{place}在{place2}的{position}。', slots: { place: 'place', place2: 'place', position: 'position' } },
    { ja: '「{place}はどこですか。」「{place2}の{position}です。」', zh: '「{place}在哪裡？」「在{place2}的{position}。」', slots: { place: ['room', 'facility'], place2: ['room', 'facility'], position: 'position' } },
    { ja: '「{place}はどちらですか。」「こちらです。」', zh: '「{place}在哪邊？」「在這邊。」', slots: { place: ['room', 'facility'] } },
    { ja: '{p}さんは{room}です。', zh: '{p}在{room}。', slots: { p: 'name', room: 'room' } },
    { ja: '「{p}さんはどこですか。」「{room}です。」', zh: '「{p}在哪裡？」「在{room}。」', slots: { p: 'name', room: 'room' } },
    { ja: '「{place}は[何階|なんがい]ですか。」「{floor}です。」', zh: '「{place}在幾樓？」「在{floor}。」', slots: { place: ['room', 'facility'], floor: 'floor' } },
    { ja: '{p}さんの[部屋|へや]は{floor}です。', zh: '{p}的房間在{floor}。', slots: { p: 'name', floor: 'floor' } },
    { ja: '{goods}(の)[売|う]り[場|ば]は{floor}です。', zh: '{goods}賣場在{floor}。', slots: { goods: 'goods', floor: 'floor' } },
    { ja: '「すみません、{goods}(の)[売|う]り[場|ば]はどこですか。」「{floor}です。」「どうも。」', zh: '「不好意思，{goods}賣場在哪裡？」「在{floor}。」「謝謝。」', slots: { goods: 'goods', floor: 'floor' } },
    { ja: '{p}さんの[会社|かいしゃ]はどこですか。', zh: '{p}的公司在哪裡？', slots: { p: 'name' } },
    { ja: '{p}さんのうちは{city}です。', zh: '{p}的家在{city}。', slots: { p: 'name', city: 'city' } },
    { ja: '「お[国|くに]はどこですか。」「{country}です。」', zh: '「您是哪國人？」「我是{country}人。」', slots: { country: 'country' } },
    { ja: '「{p}さん、お[国|くに]はどちらですか。」「{country}です。」', zh: '「{p}，請問您是哪國人？」「我是{country}人。」', slots: { p: 'name', country: 'country' } },
    { ja: 'この{thing}はいくらですか。', zh: '這個{thing}多少錢？', slots: { thing: 'thing' } },
    { ja: 'この{thing}は{price}です。', zh: '這個{thing}是{price}。', slots: { thing: 'smallThing', price: 'price' } },
    { ja: 'これはどこの{thing}ですか。', zh: '這是哪裡的{thing}？', slots: { thing: 'thing' } },
    { ja: '「これはどこの{goods}ですか。」「{country}の({goods})です。」', zh: '「這是哪裡的{goods}？」「是{country}的{goods}。」', slots: { goods: 'goods', country: 'country' } },
    { ja: '「いらっしゃいませ。」「すみません、その{goods}を[見|み]せてください。」', zh: '「歡迎光臨。」「不好意思，請讓我看一下那個{goods}。」', slots: { goods: 'goods' } },
    { ja: '「この{goods}は{price}です。」「じゃ、これをください。」', zh: '「這個{goods}是{price}。」「那麼，請給我這個。」', slots: { goods: 'goods', price: 'price' } },
    { ja: '{country}のワインをください。', zh: '請給我{country}的葡萄酒。', slots: { country: 'country' } },
    { ja: 'じゃ、{thing}をください。', zh: '那麼，請給我{thing}。', slots: { thing: 'smallThing' } },
    { ja: '「すみません、{place}はどこですか。」「あちらです。」「どうも。」', zh: '「不好意思，{place}在哪裡？」「在那邊。」「謝謝。」', slots: { place: ['room', 'facility'] } }
  ]
};
