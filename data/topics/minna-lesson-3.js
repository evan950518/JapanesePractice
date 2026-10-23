const minnaLessonThreeTopic = {
  id: 'minna-lesson-3',
  title: '第 3 課',
  description: '補充生字：生活場所、物品與位置。文法：場所指示詞「ここ／そこ／あそこ／どこ」與金額的唸法。',
  lessons: [
    {
      id: 'places-and-things',
      title: '生活場所與物品',
      description: '大樓、便利商店、超市、車站、宿舍，以及車票與衣服。',
      note: 'ここ（こちら）：自己附近；そこ（そちら）：對方附近；あそこ（あちら）：離雙方都遠的地方；どこ（どちら）：哪裡。說話雙方視線一致時，ここ是近處、そこ是中間、あそこ是遠處。「こちら」系列是較禮貌的說法。',
      patterns: [
        {
          japanese: 'ここは 場所 です。',
          reading: 'ここは ばしょ です。',
          romaji: 'Koko wa basho desu.',
          meaning: '這裡是……。',
          note: '多用於介紹地點。例如：ここはどこですか。―新竹です。あそこは教室です。'
        },
        {
          japanese: '名詞 は どこですか。',
          reading: 'めいし は どこですか。',
          romaji: 'Meishi wa doko desu ka?',
          meaning: '……在哪裡？',
          note: '用於找地方、人或物。例如：トイレはどこですか。―トイレはそこです。ATMはどこですか。―このビルの1階です。'
        },
        {
          japanese: 'お国は どこですか。',
          reading: 'おくには どこですか。',
          romaji: 'Okuni wa doko desu ka?',
          meaning: '您是哪國人？',
          note: '問「お国／会社／学校はどこですか」時，通常是在問對方是哪國人，或公司、學校是哪一家。'
        },
        {
          japanese: 'どこの 名詞 ですか。',
          reading: 'どこの めいし ですか。',
          romaji: 'Doko no meishi desu ka?',
          meaning: '是哪裡（哪一家）的……？',
          note: '詢問產地或廠牌。例如：これはどこの携帯電話ですか。―それは台湾のです。'
        },
        {
          japanese: '名詞 は いくらですか。',
          reading: 'めいし は いくらですか。',
          romaji: 'Meishi wa ikura desu ka?',
          meaning: '……多少錢？',
          note: '金額唸法：百在 300 與「何百」讀「びゃく」，600、800 讀「ぴゃく」並有促音，其他讀「ひゃく」。100、1,000 前面沒有其他位數時不唸「いち」，例如 1,105 円讀「せんひゃくごえん」，11,105 円讀「いちまんいっせんひゃくごえん」。400 讀「よんひゃく」，700、7,000 讀「なな」，不用「しち」。其他請參考課本附錄。'
        }
      ],
      items: [
        { japanese: 'ビル', category: 'place', reading: 'ビル', romaji: 'biru', meaning: '大樓', example: { japanese: 'あのビルは銀行です。', romaji: 'Ano biru wa ginkou desu.', meaning: '那棟大樓是銀行。' } },
        { japanese: 'コンビニ', category: 'place', reading: 'コンビニ', romaji: 'konbini', meaning: '便利商店', example: { japanese: 'コンビニはあそこです。', romaji: 'Konbini wa asoko desu.', meaning: '便利商店在那裡。' } },
        { japanese: 'スーパー', category: 'place', reading: 'スーパー', romaji: 'suupaa', meaning: '超市', example: { japanese: 'スーパーは駅の前です。', romaji: 'Suupaa wa eki no mae desu.', meaning: '超市在車站前面。' } },
        { japanese: '駅', category: 'place', reading: 'えき', romaji: 'eki', meaning: '車站', example: { japanese: '駅はどこですか。', romaji: 'Eki wa doko desu ka.', meaning: '車站在哪裡？' } },
        { japanese: '寮', category: 'place', reading: 'りょう', romaji: 'ryou', meaning: '宿舍', example: { japanese: '寮は大学の中です。', romaji: 'Ryou wa daigaku no naka desu.', meaning: '宿舍在大學裡面。' } },
        { japanese: '切符', category: ['thing', 'smallThing'], reading: 'きっぷ', romaji: 'kippu', meaning: '車票', example: { japanese: 'この切符はいくらですか。', romaji: 'Kono kippu wa ikura desu ka.', meaning: '這張車票多少錢？' } },
        { japanese: '服', category: ['thing', 'smallThing'], reading: 'ふく', romaji: 'fuku', meaning: '衣服', example: { japanese: 'これはどこの服ですか。', romaji: 'Kore wa doko no fuku desu ka.', meaning: '這是哪裡的衣服？' } }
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
          note: '用「の」連接地點和位置詞。例如：コピー機は事務所の中です。'
        }
      ],
      items: [
        { japanese: '前', reading: 'まえ', romaji: 'mae', meaning: '前面', example: { japanese: '寮の前はコンビニです。', romaji: 'Ryou no mae wa konbini desu.', meaning: '宿舍前面是便利商店。' } },
        { japanese: '中', reading: 'なか', romaji: 'naka', meaning: '裡面', example: { japanese: 'かばんの中は何ですか。', romaji: 'Kaban no naka wa nan desu ka.', meaning: '包包裡面是什麼？' } },
        { japanese: '近く', reading: 'ちかく', romaji: 'chikaku', meaning: '附近', example: { japanese: 'わたしの寮は駅の近くです。', romaji: 'Watashi no ryou wa eki no chikaku desu.', meaning: '我的宿舍在車站附近。' } },
        { japanese: '側', reading: 'そば', romaji: 'soba', meaning: '旁邊', example: { japanese: 'コンビニは大学のそばです。', romaji: 'Konbini wa daigaku no soba desu.', meaning: '便利商店在大學旁邊。' } }
      ]
    }
  ],
  sentencePatterns: [
    { ja: '{place}はどこですか。', zh: '{place}在哪裡？', slots: { place: 'place' } },
    { ja: '{place}はあそこです。', zh: '{place}在那裡。', slots: { place: 'place' } },
    { ja: 'ここは{place}です。', zh: '這裡是{place}。', slots: { place: 'place' } },
    { ja: '{place}は{place2}の{position}です。', zh: '{place}在{place2}的{position}。', slots: { place: 'place', place2: 'place', position: 'position' } },
    { ja: 'この{thing}はいくらですか。', zh: '這個{thing}多少錢？', slots: { thing: 'thing' } },
    { ja: 'この{thing}は{price}です。', zh: '這個{thing}是{price}。', slots: { thing: 'smallThing', price: 'price' } },
    { ja: 'これはどこの{thing}ですか。', zh: '這是哪裡的{thing}？', slots: { thing: 'thing' } },
    { ja: '{p}さんの[会社|かいしゃ]はどこですか。', zh: '{p}的公司在哪裡？', slots: { p: 'name' } },
    { ja: '「お[国|くに]はどこですか。」「{country}です。」', zh: '「您是哪國人？」「我是{country}人。」', slots: { country: 'country' } },
    { ja: 'そこは{place}ですか。', zh: '那裡是{place}嗎？', slots: { place: 'place' } },
    { ja: '「{place}はどこですか。」「{place2}の{position}です。」', zh: '「{place}在哪裡？」「在{place2}的{position}。」', slots: { place: 'place', place2: 'place', position: 'position' } }
  ]
};
