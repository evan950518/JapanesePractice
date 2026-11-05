const minnaLessonFiveTopic = {
  id: 'minna-lesson-5',
  title: '第 5 課',
  group: 'minna',
  marker: '5',
  summary: '去哪裡、怎麼去、和誰去',
  description: '補充生字：人際關係、假期與節日、社團與交通。文法：移動動詞與助詞「へ、で、と、に」。',
  lessons: [
    {
      id: 'people',
      category: 'companion',
      title: '人際關係',
      description: '同事、同學、戀人、學長姊與學弟妹。',
      patterns: [
        {
          japanese: '人 と 動詞',
          reading: 'ひと と どうし',
          romaji: 'Hito to doushi',
          meaning: '和……一起做……',
          note: '「と」接在人後面，表示和誰一起做。例如：だれとアメリカへ行きますか。―家族と行きます。自己一個人時說「一人で」，例如：私は一人で日本へ行きました。'
        }
      ],
      items: [
        { japanese: '同僚', reading: 'どうりょう', romaji: 'douryou', meaning: '同事', example: { japanese: '同僚と会社へ行きます。', romaji: 'Douryou to kaisha e ikimasu.', meaning: '和同事去公司。' } },
        { japanese: 'クラスメート', reading: 'クラスメート', romaji: 'kurasumeeto', meaning: '同學', example: { japanese: 'クラスメートと図書館へ行きました。', romaji: 'Kurasumeeto to toshokan e ikimashita.', meaning: '和同學去了圖書館。' } },
        { japanese: '恋人', sentenceZh: '戀人', reading: 'こいびと', romaji: 'koibito', meaning: '情人、戀人', example: { japanese: '恋人と台南へ行きます。', romaji: 'Koibito to Tainan e ikimasu.', meaning: '和戀人去台南。' } },
        { japanese: '先輩', reading: 'せんぱい', romaji: 'senpai', meaning: '學長姊、前輩', example: { japanese: '先輩と大学へ来ました。', romaji: 'Senpai to daigaku e kimashita.', meaning: '和學長姊一起來了大學。' } },
        { japanese: '後輩', reading: 'こうはい', romaji: 'kouhai', meaning: '學弟妹、後輩', example: { japanese: 'あの人は私の後輩です。', romaji: 'Ano hito wa watashi no kouhai desu.', meaning: '那個人是我的學弟（學妹）。' } }
      ]
    },
    {
      id: 'holidays',
      category: 'holiday',
      title: '假期與節日',
      description: '春假、暑假、寒假、連假與母親節。',
      patterns: [
        {
          japanese: '時間 に 場所 へ 行きます。',
          reading: 'じかん に ばしょ へ いきます。',
          romaji: 'Jikan ni basho e ikimasu.',
          meaning: '在……（時間）去……。',
          note: '「に」接在絕對時間（幾點、幾月幾日）後面，例如：9月15日に学校へ行きました。相對時間（来週、去年、昨日等）和時段不加「に」，例如：来週、うちへ帰ります。星期幾可加可不加；相對時間加上數字時要加「に」，例如：来月の6日に国へ帰ります。'
        },
        {
          japanese: 'いつ 〜ますか。',
          reading: 'いつ 〜ますか。',
          romaji: 'Itsu ~masu ka?',
          meaning: '什麼時候……？',
          note: '「いつ」後面不加「に」；「何月何日」則要加「に」。例如：いつ学校へ来ますか。去年の何月何日に日本へ行きましたか。'
        }
      ],
      items: [
        { japanese: '春休み', reading: 'はるやすみ', romaji: 'haruyasumi', meaning: '春假', example: { japanese: '春休みにどこへ行きますか。', romaji: 'Haruyasumi ni doko e ikimasu ka.', meaning: '春假要去哪裡？' } },
        { japanese: '夏休み', reading: 'なつやすみ', romaji: 'natsuyasumi', meaning: '暑假', example: { japanese: '夏休みに国へ帰ります。', romaji: 'Natsuyasumi ni kuni e kaerimasu.', meaning: '暑假要回國。' } },
        { japanese: '冬休み', reading: 'ふゆやすみ', romaji: 'fuyuyasumi', meaning: '寒假', example: { japanese: '今年の冬休みにどこへ行きましたか。', romaji: 'Kotoshi no fuyuyasumi ni doko e ikimashita ka.', meaning: '今年寒假去了哪裡？' } },
        { japanese: '連休', reading: 'れんきゅう', romaji: 'renkyuu', meaning: '連假', example: { japanese: '連休はどこも行きませんでした。', romaji: 'Renkyuu wa doko mo ikimasen deshita.', meaning: '連假哪裡都沒去。' } },
        { japanese: '母の日', reading: 'ははのひ', romaji: 'haha no hi', meaning: '母親節', example: { japanese: '母の日にうちへ帰ります。', romaji: 'Haha no hi ni uchi e kaerimasu.', meaning: '母親節要回家。' } }
      ]
    },
    {
      id: 'clubs-and-transport',
      title: '社團、交通與其他',
      description: '社團、摩托車，以及「等一下」。',
      patterns: [
        {
          japanese: '場所 へ 行きます／来ます／帰ります。',
          reading: 'ばしょ へ いきます／きます／かえります。',
          romaji: 'Basho e ikimasu / kimasu / kaerimasu.',
          meaning: '去／來／回……。',
          note: '使用移動動詞時，「へ」接在地點後面表示移動的方向，讀作「え」。例如：東京へ行きます。この電車は新宿へ行きますか。'
        },
        {
          japanese: '交通工具 で 行きます。',
          reading: 'こうつうきかん で いきます。',
          romaji: 'Koutsuu kikan de ikimasu.',
          meaning: '搭／騎……去。',
          note: '「で」表示手段、方法、工具。例如：なんで台中へ行きますか。―自転車で行きます。「歩いて」是動詞變化形，後面不加「で」。班次或日期要用「の」連接，例如：6時の電車で行きます。'
        },
        {
          japanese: '疑問詞 ＋ も ＋ 否定',
          reading: 'ぎもんし ＋ も ＋ ひてい',
          romaji: 'Gimonshi + mo + hitei',
          meaning: '全部否定（哪裡都不……、什麼都不……）',
          note: '例如：今日は疲れました。どこ［へ］も行きません。何も食べませんでした。「へ」可以省略，但「も」不能省略。'
        }
      ],
      items: [
        { japanese: 'サークル', category: 'event', reading: 'サークル', romaji: 'saakuru', meaning: '社團（大學的同好會）', example: { japanese: 'サークルは何時からですか。', romaji: 'Saakuru wa nanji kara desu ka.', meaning: '社團活動幾點開始？' } },
        { japanese: 'クラブ', category: 'event', reading: 'クラブ', romaji: 'kurabu', meaning: '社團、俱樂部', example: { japanese: 'これはテニスのクラブです。', romaji: 'Kore wa tenisu no kurabu desu.', meaning: '這是網球社。' } },
        { japanese: 'バイク', category: 'vehicle', sentenceZhAction: '騎摩托車', reading: 'バイク', romaji: 'baiku', meaning: '摩托車', example: { japanese: 'バイクで学校へ来ます。', romaji: 'Baiku de gakkou e kimasu.', meaning: '騎摩托車來學校。' } },
        { japanese: 'あとで', reading: 'あとで', romaji: 'ato de', meaning: '等一下、之後', example: { japanese: 'あとで銀行へ行きます。', romaji: 'Ato de ginkou e ikimasu.', meaning: '等一下要去銀行。' } }
      ]
    }
  ],
  sentencePatterns: [
    { ja: '{p}さんは{dest}へ[行|い]きます。', zh: '{p}要去{dest}。', slots: { p: 'name', dest: ['place', 'city', 'country'] } },
    { ja: '{p}さんは{v}で{dest}へ[行|い]きます。', zh: '{p}{v:action}去{dest}。', slots: { p: 'name', v: 'vehicle', dest: ['place', 'city'] } },
    { ja: '{p}さんは{c}と{dest}へ[行|い]きました。', zh: '{p}和{c}去了{dest}。', slots: { p: 'name', c: 'companion', dest: ['place', 'city', 'country'] } },
    { ja: '{h}に{dest}へ[行|い]きます。', zh: '{h}要去{dest}。', slots: { h: 'holiday', dest: ['city', 'country'] } },
    { ja: '{p}さんは{h}に[国|くに]へ[帰|かえ]ります。', zh: '{p}{h}要回國。', slots: { p: 'name', h: 'holiday' } },
    { ja: '{h}はどこも[行|い]きませんでした。', zh: '{h}哪裡都沒去。', slots: { h: 'holiday' } },
    { ja: '{p}さんは[一人|ひとり]で{dest}へ[行|い]きました。', zh: '{p}一個人去了{dest}。', slots: { p: 'name', dest: ['city', 'country'] } },
    { ja: 'だれと{dest}へ[行|い]きますか。', zh: '要和誰去{dest}？', slots: { dest: ['place', 'city', 'country'] } },
    { ja: '{c}と{event}へ[行|い]きます。', zh: '和{c}去{event}。', slots: { c: 'companion', event: 'event' } },
    { ja: 'いつ{dest}へ[行|い]きますか。', zh: '什麼時候要去{dest}？', slots: { dest: ['place', 'city', 'country'] } },
    { ja: '{p}さんはいつ[国|くに]へ[帰|かえ]りますか。', zh: '{p}什麼時候回國？', slots: { p: 'name' } },
    { ja: '{p}さんは[歩|ある]いて{place}へ[行|い]きました。', zh: '{p}走路去了{place}。', slots: { p: 'name', place: 'place' } },
    { ja: 'あとで{place}へ[行|い]きます。', zh: '等一下要去{place}。', slots: { place: ['place', 'room'] } },
    { ja: '{p}さんは{t}にうちへ[帰|かえ]りました。', zh: '{p}{t}回家了。', slots: { p: 'name', t: 'timeNight' } },
    { ja: '{h}は[何|なに]もしませんでした。', zh: '{h}什麼都沒做。', slots: { h: 'holiday' } }
  ]
};
