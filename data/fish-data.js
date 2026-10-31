/*
  釣魚資料
  ------------------------------------------------------------
  稀有度（rarities）：
    weight      出現權重；只在「有魚的稀有度」之間比較，沒有魚的稀有度不會被抽到
    reactionMs  驚嘆號出現後，可以收竿釣到魚的時間（毫秒），越稀有越短

  新增魚：在下方 fish 陣列加一筆。
  {
    id: 'unique-id',            // 不可重複，改了 id 等於新魚（已釣到的紀錄會對不上）
    name: '中文名稱',
    japanese: '日文名稱',
    reading: 'にほんごのよみかた',  // 標音與發音用；漢字的讀音會自動標在漢字上方
    rarity: 'common',           // 對應 rarities 的 id（垃圾也寫在 fish 裡，rarity 填 'junk'）
    times: ['night'],           // 選填，只在這些時段出沒：dawn 清晨、day 白天、dusk 傍晚、night 夜晚；不填就是全天
    lunarDays: [13, 17],        // 選填，只在農曆這幾日之間出沒（含頭尾）；不填就是每天
                                //   可以跨月，例如 [29, 2] 是廿九、三十、初一、初二
    weathers: ['rain'],         // 選填，只在這些天氣出沒：clear 晴、cloudy 多雲、overcast 陰、fog 霧、drizzle 毛毛雨、
                                //   rain 雨、heavyRain 大雨、thunder 雷雨、snow 雪；不填就是任何天氣
                                //   出沒條件只在魚的視窗顯示，圖鑑格子不顯示（使用者決定：釣到前不透露）
    aura: 'rainbow',            // 選填，魚身周圍的光暈動態：rainbow 虹彩、abyss 深紫幽藍（樣式在 styles.css 的 .fish-aura--名稱）
    description: '圖鑑說明文字',
    sprite: {
      palette: { k: '#000000' }, // 字元對應的顏色
      pixels: ['..kk..']         // 每個字元一格像素，「.」是透明；每一列長度要相同，魚頭朝右
    }
  }
*/
window.fishData = {
  rarities: [
    { id: 'common', name: '普通', weight: 60, reactionMs: 3000 },
    { id: 'rare', name: '稀有', weight: 28, reactionMs: 1800 },
    { id: 'superRare', name: '超稀有', weight: 10, reactionMs: 1000 },
    { id: 'legendary', name: '傳說', weight: 2, reactionMs: 800 },
    // 垃圾不算魚：不計入「釣到的魚數」等成就，但會收進圖鑑。
    { id: 'junk', name: '垃圾', weight: 20, reactionMs: 3500 }
  ],
  fish: [
    {
      id: 'goldfish',
      name: '金魚',
      japanese: '金魚',
      reading: 'きんぎょ',
      rarity: 'common',
      description: '日本夏日祭典的常客，攤位上的「金魚すくい」撈的就是牠。據說記憶只有三秒，所以每次被釣上來都覺得是第一次。',
      sprite: {
        palette: { k: '#5a1a12', o: '#ec4f2c', d: '#c23a20', l: '#ff8a5c', t: '#ff9f72', u: '#ffc3a0', w: '#ffffff' },
        pixels: [
          'ktk.....................',
          'ktuk...........kk.......',
          'kuttk.........ktuk......',
          'kttutk.......ktuttk.....',
          'ktuttukk....kklllllkk...',
          'kuttuttuk..kollllllllk..',
          'kttuttuttkkoolllllllllk.',
          '.kkttuttutoooooooookwook',
          '...kkttuttuooooooooooook',
          '.kkkktuttutoooooooooookk',
          'ktuttuttukoooooooooooook',
          'kuttuttuk.kdddddddddddk.',
          'kttuttutk..kdddddddddk..',
          'ktuttutk....kkdddddkk...',
          'kuttutk.......ktutk.....',
          'kttukk.........ktk......',
          'ktkk............k.......',
          '.k......................'
        ]
      }
    },
    {
      id: 'carp',
      name: '鯉魚',
      japanese: '鯉',
      reading: 'こい',
      rarity: 'common',
      description: '日文的「鯉（こい）」和「恋（こい）」同音，釣到牠的人，說不定戀愛運也會跟著上鉤。五月飄在空中的鯉魚旗也是牠。',
      sprite: {
        palette: { k: '#3b3030', w: '#f6f1ea', g: '#d9d0c4', r: '#e0442e' },
        pixels: [
          '.................kk.............',
          '.k..............krrkk...........',
          'kgk...........kkrrrrrkk.........',
          'kggkk.....kkkkrrwwwwrrrkkkk.....',
          'kggggkk..krrrrrrrwwrrrrrrrrk....',
          'kgggggwkkrrrrrrrrrwrrrrrrrrrk...',
          '.kkgggwwwwrrrrrrrwwwrrrrrrrwwk..',
          '..kgggwwwwwrrrrrwwwwwrrrwkwwwwk.',
          '.kkgggwwwwwwwwwwwwwwwwwwwwwwwk..',
          'kgggggwkkwwwwwwwwwwwwwwwwwwwk.k.',
          'kggggkk..kgggggggggggggggggk...k',
          'kggkk.....kkkkgggggggggkkkk....k',
          'kgk...........kkggkkkkk.........',
          '.k..............kk..............'
        ]
      }
    },
    {
      id: 'crucian',
      name: '鯽魚',
      japanese: '鮒',
      reading: 'ふな',
      rarity: 'common',
      description: '日本釣魚人常說「釣りは鮒に始まり鮒に終わる」：釣魚從鯽魚開始，也以鯽魚結束。看起來樸素，卻是釣魚人的起點與終點。',
      sprite: {
        palette: { k: '#3e3418', o: '#c4a24e', d: '#8f7632', l: '#e6d08a', s: '#d8b865', w: '#fffbe8' },
        pixels: [
          '............kkk..........',
          '...........kdddkkk.......',
          '.k........kdddddddkkk....',
          'kdk......kdddddddddddk...',
          'kddkk...kdddddddddddddk..',
          'kddddk.kooosooosooosoook.',
          'kdddddkooosooosooosokwook',
          '.kkddddoosooosooosooooook',
          '..kdddddsooosooosoooooook',
          '.kkddddsooosooosooosoookk',
          'kdddddkooosooosooosoooook',
          'kddddk.klllllllllllllllk.',
          'kddkk...klllllllllllllk..',
          'kdk......klllllllllllk...',
          '.k........kkkdddllkkk....',
          '.............kdkkk.......',
          '..............k..........'
        ]
      }
    },
    {
      id: 'catfish',
      name: '鯰魚',
      japanese: '鯰',
      reading: 'なまず',
      rarity: 'common',
      description: '日本民間傳說，地震是地底下的大鯰魚在亂動造成的。釣到牠時請溫柔一點，不要吵醒牠的親戚。',
      sprite: {
        palette: { k: '#24221d', o: '#6b6656', d: '#4e4a3e', l: '#b9b39c', w: '#e9e4cf' },
        pixels: [
          '..................k.................',
          '.................kdk................',
          '................kdddk.kkkkkkkk......',
          '...kkk.........kkkkkkkddddddddk.....',
          '..kdddkkkkkkkkkddddddddddddddddk..kk',
          '.kooookoooooooooooooooooooookwookk..',
          '.kooooooooooooooooooooooooooooook...',
          'koooooooooooooooooooooooooooooook...',
          '.kooooooooooooooooooooooooooooookk..',
          '.kllllklllllllllllllllllllllllkkk.k.',
          '..klllkkkkkkkkkllllllllllllllllkk..k',
          '...kkk.........kkkkkkkllllllllk.k..k',
          '......................kkkkkkkk...k.k',
          '.................................k..'
        ]
      }
    },
    {
      id: 'loach',
      name: '泥鰍',
      japanese: '泥鰌',
      reading: 'どじょう',
      rarity: 'common',
      description: '日本有一種逗趣的民謠舞蹈叫「どじょうすくい」，跳的就是撈泥鰍的樣子。滑溜到你收竿時都懷疑牠會不會從手裡溜走。',
      sprite: {
        palette: { k: '#33261a', o: '#a78552', t: '#c4a676', l: '#d9c49a', s: '#5e4428' },
        pixels: [
          '..kk.....kkkkkkkkkkkkkkkkkkk.......',
          '.kttkkkkkoosoooosoooosoooosokkkk...',
          'kttttoosoooosoooosoooosoooosokookk.',
          'kttttooosoooosoooosoooosoooosoooosk',
          'kttttlllllllllllllllllllllllllllkk.',
          '.kttkkkkklllllllllllllllllllkkkkk.k',
          '..kk.....kkkkkkkkkkkkkkkkkkk....k..'
        ]
      }
    },
    {
      id: 'chub',
      name: '鰷魚',
      japanese: '鮠',
      reading: 'はや',
      rarity: 'common',
      description: '溪流裡成群游動的小魚，據說名字和「速い（はやい）」有關，游得也真的很快。身上的粉紅色條紋是牠的戀愛季節限定穿搭。',
      sprite: {
        palette: { k: '#2c3a44', w: '#dfe8ee', g: '#5c9c98', p: '#ec8a96', s: '#b9c7d2' },
        pixels: [
          '.k.............kk............',
          'kwkk..........kggk...........',
          'kwwwk......kkkggggkkkkkk.....',
          'kwwwwkk..kkgggggggggggggkk...',
          'kwwwwwwkkgggggggggggggggggk..',
          '.kkwwwwwwwwwpwwpwwpwwpwkwwwk.',
          '..kwwwwwwwwwpwwpwwpwwpwwwwwwk',
          '.kkwwwwwwwwwpwwpwwpwwpwwwwkk.',
          'kwwwwwwkkwwwwwwwwwwwwwwwwwk..',
          'ksssskk..kkssssssssssssskk...',
          'ksssk......kkkkkkkpppkkk.....',
          'kskk..............kpk........',
          '.k.................k.........'
        ]
      }
    },
    {
      id: 'mackerel',
      name: '鯖魚',
      japanese: '鯖',
      reading: 'さば',
      rarity: 'common',
      description: '日文「サバを読む」（數鯖魚）是「灌水、謊報數字」的意思，據說因為以前魚市場數鯖魚總是數得很隨便。考卷分數請不要サバを読む。',
      sprite: {
        palette: { k: '#1d2f3c', b: '#3e8aa6', d: '#1f4d63', w: '#e3ecf2', s: '#c2d0da' },
        pixels: [
          '.k.............kk................',
          'kbk...........kbbk...............',
          'kbbk........kkbkdbkkkkkkkkk......',
          'kbbbk....kkkbbdbbbdbbbdbbbdkkk...',
          'kbbbbk.kkbbbdbbbdbbbdbbbdbbbbbk..',
          '.kkkbbkbbbdbbbdbbbdbbbdbbbkbbbbk.',
          '...kbbbbbwwwwwwwwwwwwwwwwwwwwwwwk',
          '.kkkbbkbwwwwwwwwwwwwwwwwwwwwwwkk.',
          'kbbbbk.kkwwwwwwwwwwwwwwwwwwwwwk..',
          'kbbbk....kkkssssssssssssssskkk...',
          'kbbk......b.bkkkkkkkkkkkkkk......',
          'kbk..............................',
          '.k...............................'
        ]
      }
    },
    {
      id: 'puffer',
      name: '河豚',
      japanese: '河豚',
      reading: 'ふぐ',
      rarity: 'common',
      description: '一緊張就把自己吹成一顆球，現在正氣鼓鼓地瞪著你。牠有劇毒，在日本料理河豚需要專門的執照，所以我們只拍照不吃。',
      sprite: {
        palette: { k: '#3a2f1c', o: '#e3b94c', d: '#9a7428', w: '#fbf3dc', f: '#c99a35', e: '#ffffff' },
        pixels: [
          '..............k...........',
          '..............k...........',
          '........k..kkkkkkk..k.....',
          '.........kkooooodokk......',
          '........kooodoooooodk.....',
          '.......kdoooooodoooook....',
          '....kkkoooodoooooodoookkk.',
          '.k....kdoooooodoooekodk...',
          'kokk.koooodoooooodkkoook..',
          'koookkooooooodoooooodook..',
          'kooookooodoooooodooooook..',
          'kooooooooooodoooooodoookkk',
          'kooookwwwwwwwwwwwwwfwfwk..',
          'koookkwwwwwwwwwwwwwwfwwk..',
          'kokk.kwwwwwwwwwwwwwwwwwk..',
          '.k....kwwwwwwwwwwwwwwwk...',
          '....kkkwwwwwwwwwwwwwwwkkk.',
          '.......kwwwwwwwwwwwwwk....',
          '........kwwwwfwfwwwwk.....',
          '.........kkwwwfwwwkk......',
          '........k..kkkkkkk..k.....',
          '..............k...........'
        ]
      }
    },
    {
      id: 'tilapia',
      name: '吳郭魚',
      japanese: 'ティラピア',
      reading: 'ティラピア',
      rarity: 'common',
      description: '台灣最常見的魚之一，名字來自當年引進牠的吳振輝、郭啟彰兩位先生。日文直接叫「ティラピア」，在日本有時會換個好聽的名字「泉鯛（いずみだい）」來賣。',
      sprite: {
        palette: { k: '#2a2e26', o: '#7f8c6c', d: '#4f5a44', l: '#c8cdb4', f: '#5c6650', r: '#c25a4a', w: '#f2f0e0' },
        pixels: [
          '..........k.k.k.k.k.k......',
          '.........kfkfkfkfkfkfk.....',
          '........kffffffffffffk.....',
          '.k.......kkkkkoooookkk.....',
          'krkk......koodoodoodook....',
          'krrok....kdoodoodoodoook...',
          'krrookk.kodoodoodoodoowok..',
          'krrooookoodoodoodoodokkook.',
          'krrooooooodoodoodoodoooook.',
          'krrooooooodoodoodoodooooook',
          'krrooooooodoodoodoodooookk.',
          'krrooookoodoodoodoodoooook.',
          'krrookk.kodoodoodoodooook..',
          'krrlk....kdlldlldlldlllk...',
          'krkk......klllllllllllk....',
          '.k.........kkklllllkkk.....',
          '.............kffkkk........',
          '..............kfk..........'
        ]
      }
    },
    {
      id: 'seabass',
      name: '鱸魚',
      japanese: '鱸',
      reading: 'すずき',
      rarity: 'common',
      description: '日本的「出世魚」，長大的過程會換名字：セイゴ → フッコ → スズキ，像升官一樣。「スズキ」也是日本很常見的姓氏，釣到牠就像在湖裡遇到鈴木先生。',
      sprite: {
        palette: { k: '#22303a', w: '#e6ecef', b: '#5d7280', g: '#9aa9b3', s: '#c9d3d9' },
        pixels: [
          '.k............kkk....k...........',
          'kbk..........kbbbk..kbk..........',
          'kbbk........kbbbbbkkbbbk.........',
          'kbbbkk.....kkkkbbbbbbbbbkkkk.....',
          'kbbbbbk..kkbbbbbbbbbbbbbbbbbkk...',
          'kbbbbbbkkbbbbbbbbbbbbbbbbbkwbbk..',
          '.kkwwwwwwwwwwwwwwwwwwwwwwwwwwwwk.',
          '..kwwwwwwwggggggggggggggggwwwwkwk',
          '.kkwwwwwwwwwwwwwwwwwwwwwwwwkkkwk.',
          'kwwwwwwkkwwwwwwwwwwwwwwwwwwwwwk..',
          'ksssssk..kkssssssssssssssssskk...',
          'kssskk.....kkkkssssssssskkkk.....',
          'kssk...........kkkkkkkkk.........',
          'ksk..............................',
          '.k...............................'
        ]
      }
    },
    {
      id: 'eel',
      name: '鰻魚',
      japanese: '鰻',
      reading: 'うなぎ',
      rarity: 'common',
      description: '日本人在夏天的「土用の丑の日」吃鰻魚補體力。日文「うなぎ上り」是「直線上升」的意思，可惜你的成績沒有跟著牠一起上升。',
      sprite: {
        palette: { k: '#1c2418', o: '#46563a', y: '#d8c46a', w: '#f4f0d8' },
        pixels: [
          '...............kk.....................k.',
          '.............kkookkk...............kkkok',
          '...........kkoooooook.............kowook',
          '..........kooooyyooookk.........kkooooyk',
          '.........koooyykkyyyoook.......koooyyyk.',
          '.kkk..kkkooyykk..kkkyoookkk..kkoooykkk..',
          'koookkooooykk.......kyyooookkoooyyk.....',
          '.koooooooyk..........kkyoooooooykk......',
          '.kyyooyyyk.............kyyyooyyk........',
          '..kkyykkk...............kkkyykk.........',
          '....kk.....................kk...........'
        ]
      }
    },
    {
      id: 'salmon',
      name: '鮭魚',
      japanese: '鮭',
      reading: 'さけ',
      rarity: 'common',
      description: '日文可以念「さけ」也可以念「しゃけ」，便利商店飯糰上常寫「しゃけ」。牠千里迢迢逆流而上，結果游進了這座湖，好像走錯地方了。',
      sprite: {
        palette: { k: '#2a2324', w: '#f1e4e2', b: '#6f8a9a', r: '#e07a72', s: '#d8c8c6' },
        pixels: [
          '.k..............kk...............',
          'kbk............kbbk..............',
          'kkbk.........kkbbkbkkkkkkk.......',
          'kbbbkk....kkkbbbbbbbkbbbbbkkk....',
          'kbbbbbk..kbbbbbkbbbbbbbkbbbbbk...',
          'kbkbbbbkkwkrrrrrrrkrrrrrrrkkwwk..',
          '.kkbbkbbwwrrrkrrrrrrrkrrrrrrwwwk.',
          '..kbbbbbbwrrrrrrrrrrrrrrrrrrwwwwk',
          '.kkbbbbbwwrrrrrrrrrrrrrrrrrrwwwk.',
          'kbbbbbbkkwwwwwwwwwwwwwwwwwwwwwkk.',
          'kbbbbbk..kssssssssssssssssssskkk.',
          'kbbbkk....kkkssssssssssssskkk....',
          'kbbk.........kkkkkkkkkkkkk.......',
          'kbk..............................',
          '.k...............................'
        ]
      }
    },
    {
      id: 'moyu',
      name: '摸魚',
      japanese: 'サボり魚',
      reading: 'サボりうお',
      rarity: 'rare',
      description: '我在水裡也能睡覺，你在陸地還是要上學 >:)',
      sprite: {
        palette: { k: '#4a2618', o: '#f39443', d: '#d9692e', l: '#ffbf73', c: '#ffe2b8', p: '#f59a8a', w: '#fff6e8', z: '#3d4a8a' },
        pixels: [
          '.............kkk..........zzzz',
          '............klllk............z',
          '...........klllllk..........z.',
          '............kkkkkkkkk......z..',
          '.k........kklwwlllllokk...zzzz',
          'kdkk....kklllllllllloookk.....',
          'kdddk..koooooooooooooooook....',
          'kddddk.koooooooooooooooook....',
          'kdddddkdooooooooooooooooook...',
          '.kkdddddoooooooooookookoook...',
          '..kdddddooooooooooookkoooook..',
          '.kkdddddooooooooooooccppccok..',
          'kdddddkddooooooooocccccccck...',
          'kddddkkddoooooooocccccccckk...',
          'kdddk..kdoooooooocccccccck....',
          'kdkk...kdddddddddcccccccck....',
          '.k......kkllldddddccccckk.....',
          '..........klllkkkkkkkkk.......',
          '...........kkk................'
        ]
      }
    },
    {
      id: 'midterm',
      name: '期中考魚',
      japanese: '中間テスト魚',
      reading: 'ちゅうかんテストうお',
      rarity: 'rare',
      description: '每到學期中就會浮出水面，全身寫滿考題。右上角的紅字是 58 分，差兩分及格，跟你的人生一樣。',
      sprite: {
        palette: { k: '#4b4f5c', w: '#f7f4ea', g: '#dcd6c4', b: '#9dbbe3', r: '#e23b3b' },
        pixels: [
          '...............kkk.........',
          '.k.........kkkkwwwkkkk.....',
          'kgk......kkwwwwwwrrrwrrr...',
          'kggk....kwwwwwwwwrwwwrwrk..',
          'kgggkk.kwwwwwwwwwrrrwrrrwk.',
          'kggggwkwwbbbbbbbbbbrbrwrwwk',
          'kggggwwwwwwwwwwwwrrrwrrrwwk',
          'kggggwwwwwwwwwwwwwwwwwwwwwk',
          'kwwwwwwwwbbbbrbbbbbbbbwwwwk',
          'kwwwwwwwwwrwrwwwwwwwwwwkwwk',
          'kwwwwwkwwwwrwwwwwwwwwwwwwwk',
          'kwwwkk.kwbbbbbbbbbbbbbwwkk.',
          'kwwk....kwwwwwwwwwwwwwwwk..',
          'kwk......kkwwwwwwwwwwwkk...',
          '.k.........kkkkwwwkkkk.....',
          '...............kkk.........'
        ]
      }
    },
    {
      id: 'parttime',
      name: '打工魚',
      japanese: 'バイト魚',
      reading: 'バイトうお',
      rarity: 'rare',
      description: '日文的打工叫「バイト」，來自德文 Arbeit。牠同時兼三份差，臉上掛著營業用的微笑，被釣起來的第一句話是：「這段時間有算時薪嗎？」',
      sprite: {
        palette: { k: '#3a2416', o: '#f2a14a', l: '#ffd9a8', w: '#ffffff', b: '#5a7bc0', r: '#d9473d', R: '#a8322b' },
        pixels: [
          '..................rrrr......',
          '.kk..........kkkkrrrrrr.....',
          'kook.......kkooooRRRRRRrrr..',
          'koook....kkoooooooooooookk..',
          'kooook..koooooooooooookwook.',
          'koooookkoooooooooooooooooook',
          'kooooooooooooooooooooooooook',
          '.kkooooooooowwwwwoooooookokk',
          '.kkooooooooowbbbwooooooookok',
          'kooooooooooowwwwwooooooooook',
          'koooookkoooooooooooooooooook',
          'kllllk..klllllllllllllllllk.',
          'klllk....kklllllllllllllkk..',
          'kllk.......kklllllllllkk....',
          '.kk..........kkkkkkkkk......'
        ]
      }
    },
    {
      id: 'procrastinate',
      name: '拖延症魚',
      japanese: '先延ばし魚',
      reading: 'さきのばしうお',
      rarity: 'rare',
      description: '日文的拖延叫「先延ばし」。牠說等一下再把後半身畫完，結果一直拖到現在。你能釣到牠，純粹是因為牠拖到來不及逃跑。',
      sprite: {
        palette: { k: '#2d2a3e', o: '#a98ad8', l: '#e2d6f6', w: '#ffffff', p: '#8d8d99' },
        pixels: [
          '..p...........ppkkkkkk......',
          '...p.......p...oooooookk....',
          'p...p.....p....pooooooookk..',
          '.....p.........oooooooooook.',
          'p.....p........poooooookwook',
          '...............ooooooooooook',
          '..p............poooooooooook',
          '.p.............ooooooooooook',
          'p..............poooooooookkk',
          '.......p.......ooooooooooook',
          'p.......p......pllllllllllk.',
          '.........p.....lllllllllkk..',
          'p...........p..pllllllkk....',
          '.p...........p.kkkkkkk......'
        ]
      }
    },
    {
      id: 'shachiku',
      name: '社畜魚',
      japanese: '社畜魚',
      reading: 'しゃちくうお',
      rarity: 'rare',
      description: '「社畜（しゃちく）」這個詞其實來自日文，是「會社（公司）」加「家畜」。牠打著領帶、眼神已死，被釣起來時鬆了一口氣：「終於可以下班了。」',
      sprite: {
        palette: { k: '#262d36', o: '#8a97a8', l: '#cdd5df', w: '#ffffff', r: '#c8323a', b: '#5d6478', c: '#a8dcff' },
        pixels: [
          '.kk..........kkkkkkkkk.......',
          'kook.......kkooooowrrwkk...c.',
          'koook....kkooooooowrrwookk.cc',
          'kooook..kooooooooowrrwooook..',
          'koooookkooooooooooorrookkook.',
          'koooooooooooooooooorroobbook.',
          '.kkooooooooooooooooorooooook.',
          '.kkooooooooooooooooooooooook.',
          'kooooooooooooooooooooooookkk.',
          'koooookkoooooooooooooooooook.',
          'kllllk..klllllllllllllllllk..',
          'klllk....kklllllllllllllkk...',
          'kllk.......kklllllllllkk.....',
          '.kk..........kkkkkkkkk.......'
        ]
      }
    },
    {
      id: 'final',
      name: '期末考魚',
      japanese: '期末テスト魚',
      reading: 'きまつテストうお',
      rarity: 'rare',
      description: '期中考魚的學長，學期末才會浮出水面，壓力大到冒冷汗，身上還有熬夜灑到的咖啡漬。右上角寫著 62 分：剛好把期中考魚的 58 分拉到平均 60，兩隻是一起低空飛過的好夥伴。',
      sprite: {
        palette: { k: '#3f4350', w: '#f2ead6', g: '#d6ccb2', b: '#8ea8d2', c: '#c9a878', r: '#e23b3b', s: '#9fd6ff' },
        pixels: [
          '...............kkk..........',
          '.k.........kkkkwwwkkkk......',
          'kgk......kkwwwwwwrrrwrrr....',
          'kggk....kwwwwwwwwrwwwwwrk...',
          'kgggkk.kwwwwwwwwwrrrwrrrwk..',
          'kggggwkwwbbbbbbbbrbrbrwwwwk.',
          'kggggwwwwwwwwwwwwrrrwrrrwws.',
          'kggggwwwwwwwwwwwwwwwwwwwwwss',
          'kwwwwwwwwbbbbrbbbbbbbbkwwwk.',
          'kwwwwwwwwwrwrwwwwwwwwwwkwwk.',
          'kwwwwwkwwwwrwwwwwwwwwwwkwwk.',
          'kwwwkk.kwbbbcbbbbbbbbbwwwk..',
          'kwwk....kwwcccwwwwwwwwwwkk..',
          'kwk......kkwcwwwwwwwwwkk....',
          '.k.........kkkkwwwkkkk......',
          '...............kkk..........'
        ]
      }
    },
    {
      id: 'salted',
      name: '鹹魚',
      japanese: '干物',
      reading: 'ひもの',
      rarity: 'rare',
      description: '中文說「鹹魚翻身」，牠已經努力了一整個學期，現在還是肚子朝上。日文的「干物（ひもの）」是曬乾的魚，也被拿來形容假日只想在家躺平的人。牠覺得躺平也是一種翻身。',
      sprite: {
        palette: { k: '#3a2c1c', o: '#b89a6c', l: '#e2cfa6', d: '#8a6e48', w: '#ffffff' },
        pixels: [
          '.kk..............................',
          'kddk.........kkkkkkkkkkkkk.......',
          'kddwkk...kkkklllwlllllllllkkkk...',
          'kdddddkkklllllllllllwlllllllllkk.',
          '.kkddddoooowoooooooooooowooooookk',
          '..kdddddooooooowooooooooookokoook',
          '.kkdddwoooooooooooowoooooookooook',
          'kdddddkkkdwddddddddddddwddkdkdkk.',
          'kwddkk...kkkkdwdddddddddddkkkk...',
          'kddk.........kkkddddkkkkkk.......',
          '.kk.............kdkk.............',
          '.................k...............'
        ]
      }
    },
    {
      id: 'sunglasses',
      name: '墨鏡魚',
      japanese: 'サングラス魚',
      reading: 'サングラスうお',
      rarity: 'rare',
      description: '一隻對自己魅力極度有自信的魚。無論身處何種環境，總是戴著墨鏡，似乎認為只要夠帥，就能解決所有問題。據說牠甚至不知道自己為什麼要戴墨鏡。',
      sprite: {
        palette: { k: '#1f2533', o: '#4fb3d9', l: '#8fd8f0', d: '#2f86b0', g: '#111318', s: '#c9d6e3', r: '#e0605a' },
        pixels: [
          '.................kkkk...........',
          '..............kkkooook..........',
          '.kkkkkkkk....kooooooookk........',
          'kooooooook.kkkllllllllllkkk.....',
          '.kkooooookkllllllllllllllllk....',
          '...koooookooooooooosgggosgggkk..',
          '....koooogggggggggggsggggsggook.',
          '.....koooooooooooooggggoggggook.',
          '......koooooooooooooggoooggoook.',
          '......kdooooooooooooooooooooook.',
          '.....kddooooooooooooooooooooork.',
          '....kddddddddddddddddddddddrrdk.',
          '...kdddddkddddddddddddddddddkk..',
          '.kkddddddkkddddddddddddddddk....',
          'kddddddddk.kkkddddddddddkkk.....',
          '.kkkkkkkk.....kkkkkkkkkk........'
        ]
      }
    },
    {
      id: 'crystal',
      name: '水晶魚',
      japanese: '水晶魚',
      reading: 'すいしょううお',
      rarity: 'rare',
      description: '傳說中由湖水與月光凝結而成的神祕魚種。牠的身體如同水晶般透明，能將周圍的光線折射成美麗的色彩。是魚還是裝飾品至今仍是個謎。',
      sprite: {
        palette: { k: '#4f78a6', b: 'rgba(196, 232, 255, 0.6)', c: '#eefaff', e: '#9fcdf0', p: '#ffb8ec', y: '#fff3a0', g: '#a8ffd8', w: '#ffffff', i: '#2a4a78' },
        pixels: [
          '...................k............',
          '..kkkkkkkk........kek...........',
          '.kebbcbbbbk.....kkbcekk.........',
          '..kecbbbbbk....kbbcbbebk........',
          '...kebbbbbk..kkybcbbbbebkk......',
          '....kebbbck.kbebcbbbbbbcbbk.....',
          '.....kebcbkkbbbcbbbbbbcbewbkk...',
          '......kcbbbbbbcbebbbbcbbbwibck..',
          '.......kebbbbcbbbebbcbbbbiicbbk.',
          '......kbbebycbbbbbecbbbbbbcebk..',
          '.....kbbbbkkbbbbbbcebbbbbcbkk...',
          '....kbbbbbk.kbbbbcbbebgpcbk.....',
          '...kbgbbbck..kkbcbbbbebckk......',
          '..kbebbbcbk....kbbgbbbck........',
          '.kbbbebcbbk.....kkbbbkk.........',
          '..kkkkkkkk........kbk...........',
          '...................k............'
        ]
      }
    },
    {
      id: 'ai',
      name: 'AI 魚',
      japanese: 'AI魚',
      reading: 'エーアイうお',
      rarity: 'superRare',
      description: '什麼問題都答得出來，只是偶爾一本正經地胡說八道。被釣上來時說：「好的！以下是我被你釣到的三個原因。」',
      sprite: {
        palette: { k: '#1c2a4a', o: '#3f7fd9', d: '#2b5fae', l: '#78b6ff', c: '#9ff3ff', y: '#ffe95c' },
        pixels: [
          '.............kkk.............',
          '............kccckk.........y.',
          '.k.........kkccccckkkk....y.y',
          'klk......kklllllllllllkk...y.',
          'kllkk...klllllllllllllllk....',
          'kllllk.klllylllllllllllllk...',
          'koooookoooccoooocyooooooook..',
          '.kkooooooooooooccoooooyyoook.',
          '..kooooooccccoooooooooyyoook.',
          '..kooooooooocooooooooooooook.',
          '.kkooooooooocccyoooooooookkk.',
          'koooookoooocooooooooooooook..',
          'kddddk.kdddcyddddddddddddk...',
          'kddkk...kdddddddddddddddk....',
          'kdk......kkdddddddddddkk.....',
          '.k.........kkkkkkkkkkk.......'
        ]
      }
    },
    {
      id: 'early8',
      name: '早八魚',
      japanese: '一限魚',
      reading: 'いちげんうお',
      rarity: 'superRare',
      times: ['dawn'],
      description: '只在清晨出沒，眼睛永遠睜不開。日本大學的第一節課叫「一限（いちげん）」。據說釣到牠的人，明天早八會準時出席，但不保證醒著。',
      sprite: {
        palette: { k: '#273449', o: '#9cc3e6', d: '#7aa6d0', l: '#dcecf8', w: '#ffffff', b: '#6a6f96', c: '#bfe8ff' },
        pixels: [
          '..............k...k.........',
          '...............k.k..k.......',
          '................k..k........',
          '.kk..........kkkkkkkkk......',
          'kddk.......kkdddddddddkk....',
          'kdddk....kkdddddddddddddkk..',
          'kooook..koooooooooooooooook.',
          'koooookkoooooooooooookkkoook',
          'koooooooooooooooooooowkwoook',
          '.kkoooooooooooooooooobbboook',
          '.kkooooooooooooooooooooooook',
          'kooooooooooooooooooooooookkk',
          'koooookkoooooooooooooooooock',
          'kllllk..klllllllllllllllllc.',
          'klllk....kklllllllllllllkk..',
          'kllk.......kklllllllllkk....',
          '.kk..........kkkkkkkkk......'
        ]
      }
    },
    {
      id: 'ghost',
      name: '幽靈魚',
      japanese: '幽霊魚',
      reading: 'ゆうれいうお',
      rarity: 'superRare',
      times: ['night'],
      description: '只在夜晚出沒。日本的幽靈頭上會綁一塊白色三角巾，牠也很講究地綁了一條。仔細看，牠的尾巴已經化成一縷煙了……那你剛剛釣起來的到底是什麼？',
      sprite: {
        palette: { k: 'rgba(90, 110, 150, 0.9)', q: 'rgba(120, 140, 180, 0.5)', o: 'rgba(232, 240, 255, 0.85)', l: 'rgba(200, 215, 245, 0.85)', f: 'rgba(225, 235, 255, 0.45)', w: '#ffffff', e: '#3a4766' },
        pixels: [
          '......................k........',
          '.....................kwk.......',
          '....................kwwwk......',
          '...................kwwwwwk.....',
          '................kkkkokkkk......',
          '......qkk.....kkoooooooookk....',
          '.....qoook...koooooooooooook...',
          '....qfooookkkoooooooooooeeook..',
          '....qfooooooooooooooooooeeoook.',
          '....qfoooooooooooooooooooooook.',
          '.q.qffooooooooooooooooooooooook',
          'qfqfffqkoooooooooooooooooooeok.',
          '.qfffq.kooooooooooooooooooeeok.',
          '..qfq...klllllllllllllllllllk..',
          '...q.....klllklllllllllllllk...',
          '..........kllkkklllllllllkk....',
          '..........kllk..kkkklkkkk......',
          '...........kk.......k..........'
        ]
      }
    },
    {
      id: 'glow',
      name: '螢光魚',
      japanese: '蛍光魚',
      reading: 'けいこううお',
      rarity: 'superRare',
      times: ['night'],
      description: '只在夜晚出沒，身上的斑點和頭上的小燈會發出螢光。日文的「蛍（ほたる）」是螢火蟲，夏夜去看螢火蟲叫「蛍狩り」。牠大概是一隻游錯地方的螢火蟲。',
      sprite: {
        palette: { k: '#0b1424', o: '#1d2f52', d: '#14223d', g: '#7dffb2', y: '#f6ff8a', h: 'rgba(246, 255, 138, 0.45)', w: '#ffffff' },
        pixels: [
          '........................hyy.',
          '.......................kkyyh',
          '......................k..hh.',
          '.....................k......',
          '.kk..........kkkkkkkkk......',
          'kook.......kkoogooooookk....',
          'kogok....kkooooooogoooookk..',
          'kgoook..kooogoooooooogooook.',
          'kooogokkooooooogooooooogwook',
          'koogooogoooooooooogooooooook',
          '.kkooogooooogoooooooogoooook',
          '.kkoogooooooooogoooooooogook',
          'kooogooooooooooooogooooooggk',
          'koogookkoooogoooooooogoooook',
          'kddddk..kdddddddddddddddddk.',
          'kdddk....kkdddddddddddddkk..',
          'kddk.......kkdddddddddkk....',
          '.kk..........kkkkkkkkk......'
        ]
      }
    },
    {
      id: 'sunset',
      name: '夕陽魚',
      japanese: '夕日魚',
      reading: 'ゆうひうお',
      rarity: 'superRare',
      times: ['dusk'],
      description: '只在傍晚出沒，身上的顏色和天空一模一樣。日文「夕日（ゆうひ）」就是夕陽。看著牠，會突然很想在河堤上奔跑，對著遠方大喊「青春！」',
      sprite: {
        palette: { k: '#3a1a2e', a: '#5b3b8a', b: '#b04a86', c: '#f07a52', d: '#ffb35a', e: '#ffd99a', s: '#fff1a8', h: '#ffe2c2', w: '#ffffff' },
        pixels: [
          '...............kk...........',
          '..............kaak..........',
          '.............kaaaak.........',
          '.kk..........kkkkkkkkk......',
          'kaak.......kkaaaaaaaaakk....',
          'kaaak....kkaaaaaaaaaaaaakk..',
          'kbbbbk..kbbbbbbbbbbbbbbbbbk.',
          'kbbbbbkkbbbbbbsssbbbbbbkwbbk',
          'kccccccccccccsssssccccccccck',
          '.kkcccccccccssssssscccccccck',
          '.kkcccccccccssssssscccccccck',
          'kddddddddhhhhhhhhhhhhhhddkkk',
          'kdddddkkdddddddddddddddddddk',
          'keeeek..keeeeeeeeeeeeeeeeek.',
          'keeek....kkeeeeeeeeeeeeekk..',
          'keek.......kkeeeeeeeeekk....',
          '.kk..........kkkkkkkkk......'
        ]
      }
    },
    {
      id: 'stardust',
      name: '星塵魚',
      japanese: '星屑魚',
      reading: 'ほしくずうお',
      rarity: 'superRare',
      description: '一種身上帶有奇異光點的神祕魚類。牠的身體呈現深邃的藍色，彷彿將整片星空都收納其中。即使在陽光下，那些星星依然閃爍著微弱的光芒。有人相信，牠其實來自遙遠的宇宙。',
      sprite: {
        palette: { k: '#0a1030', l: '#2a3c8a', o: '#1b2766', d: '#121a4a', w: '#ffffff', y: '#ffe98a', c: '#bfe6ff', i: '#05081c' },
        pixels: [
          '.................kkk............',
          '...............kkoook...........',
          '.kkkkkkkk.....kooooookkk........',
          'kooooooook..kkklllllllllkkk.....',
          '.kooowoookkklllllwlllllllllkk...',
          '..kooooookllwllllllllllllwlllk..',
          '...kooooollllllllllllyllllllllk.',
          '....kooooooooooyooooooooooowiok.',
          '.....koooowooooooooooooocooiiook',
          '......koooooooooowoooowcccoooook',
          '.....kddoooooowooooooooocoyooook',
          '....kddddooooooooooyooooooooook.',
          '...kddddddddddddddddwdddddddddk.',
          '..kdwddddkddyddddddddddddddddk..',
          '.kdddddddkkkdddddddddddwdddkk...',
          'kddddddddk..kkkdddddddddkkk.....',
          '.kkkkkkkk......kkkkkkkkk........'
        ]
      }
    },
    {
      id: 'fullmoon',
      name: '滿月魚',
      japanese: '満月魚',
      reading: 'まんげつうお',
      rarity: 'superRare',
      lunarDays: [13, 17],
      description: '傳說中，牠是由月光凝聚而成的魚。每當月亮逐漸圓滿，牠便會悄悄游到湖面附近。牠的身體散發著柔和的銀白色光芒，彷彿將月亮的倒影帶進了湖水之中。',
      sprite: {
        palette: { k: '#8a93a8', l: '#ffffff', o: '#eef1f7', d: '#cfd5e2', m: '#d3d9e5', w: '#ffffff', i: '#3a4258', h: 'rgba(255, 250, 220, 0.45)' },
        pixels: [
          '................hhhhhhh.........',
          '..kkkkkkkkkh..hhkkkkkkkhh.......',
          '.koooooooookhhkklllllllkkhh.....',
          '..kooooooookkklllllllllllkkh....',
          '...koooooookllllllllllmllllkh...',
          '....koooooolllllllllllllllllkh..',
          '.....kooooooooommoooooooooookh..',
          '......koooooooomoooooooowioookh.',
          '.......kooooooooooooooooiioookh.',
          '........kooooooooomooooooooookh.',
          '.......kddoooooooooooooooooookh.',
          '......kdddooomoooooooooooooookh.',
          '.....kdddddooooooooommooooookh..',
          '....kdddddddddddddddddddddddkh..',
          '...kdddddddkdddddddddddddddkh...',
          '..kddddddddkkkdddddddddddkkh....',
          '.kdddddddddkhhkkdddddddkkhh.....',
          '..kkkkkkkkkh..hhkkkkkkkhh.......'
        ]
      }
    },
    {
      id: 'raindrop',
      name: '雨滴魚',
      japanese: '雨粒魚',
      reading: 'あまつぶうお',
      rarity: 'superRare',
      weathers: ['drizzle', 'rain', 'heavyRain', 'thunder'],
      description: '一種只會在降雨期間出現的特殊魚類。牠的背上總是附著著幾顆晶瑩剔透的水珠，即使游動也不會掉落。沒有人知道那些水珠究竟是雨水，還是牠身體的一部分。',
      sprite: {
        palette: { k: '#2c3e55', l: '#9fb7cc', o: '#6f8ca8', d: '#4f6a86', b: 'rgba(170, 220, 255, 0.75)', w: '#ffffff', i: '#1c2838' },
        pixels: [
          '...................k............',
          '..................kbk...........',
          '............k....kbwbk..........',
          '...........kbk...kbbbk...k......',
          '..........kbwbkkkkkkkk..kbk.....',
          '..kkkkkkk.kbbbkoooooookkbwbk....',
          '.koooooook.kklllllllllllbbbk....',
          '..kooooookklllllllllllllllllkk..',
          '...kooooolllllllllllllllllllllk.',
          '....koooooooooooooooooooooooook.',
          '.....kooooooooooooooooooooowiook',
          '......kooooooooooooooooooooiiook',
          '.....kddoooooooooooooooooooooook',
          '....kddddoooooooooooooooooooook.',
          '...kddddddddddddddddddddddddddk.',
          '..kddddddkkdddddddddddddddddkk..',
          '.kdddddddk.kkdddddddddddddkk....',
          '..kkkkkkk....kkkkdddddkkkk......',
          '.................kkkkk..........'
        ]
      }
    },
    {
      id: 'rainbow',
      name: '虹光魚',
      japanese: '虹色魚',
      reading: 'にじいろうお',
      rarity: 'legendary',
      aura: 'rainbow',
      description: '身體如同珍珠般潔白，在光線照射下會折射出世間各種色彩。即使身處昏暗的湖底，牠依然散發著難以言喻的光芒。傳說中釣到它的人會中頭獎。',
      sprite: {
        palette: { k: '#b3a3cc', l: '#ffffff', o: '#f7f3fa', d: '#e7e0f0', f: '#f1ecf8', p: '#ffd3ea', y: '#fff1c2', b: '#d2eaff', g: '#d3fbe4', w: '#ffffff', i: '#5b4a78' },
        pixels: [
          '.................kkkk.............',
          '..............kkkyffbkk...........',
          '............kkffyffbffgk..........',
          '...kkkkkkkkkpffyffbffgkkkkk.......',
          '..kopoooooykkkkkblllllgllllkkk....',
          '...kkooopookklylllllglllllplllk...',
          '.....kpbbbbkylllllblllllgllllllk..',
          '......kooopoooooyooooogooooopoook.',
          '.......kpoooooyooooobooooogowioook',
          '........kggopoooooyooooogoooiioook',
          '........kdpoooooyooooobooooogooook',
          '.......kgdoooopoooooyooooogooooook',
          '......kppppopoooooyoooooboooooook.',
          '.....kddddgkddddpdddddydddddgddk..',
          '...kkdddbddkkdpdddddydddddbdddk...',
          '..kyyybyyyyk.kkkddpdddddyddkkk....',
          '...kkkkkkkk....kfyffbkkkkkk.......',
          '................kffbk.............',
          '.................kkk..............'
        ]
      }
    },
    {
      id: 'abyss',
      name: '深淵魚',
      japanese: '深淵魚',
      reading: 'しんえんうお',
      rarity: 'legendary',
      times: ['night'],
      lunarDays: [29, 2],
      aura: 'abyss',
      description: '據說，牠只會在月亮隱去、夜色最深沉的時刻現身，身體幾乎與黑暗融為一體，只有那雙幽藍色的眼睛，彷彿正注視著湖底深處的某個秘密。所以你死守了幾天幾夜才釣到牠？',
      sprite: {
        palette: { k: '#05030c', l: '#221c3c', o: '#16122a', d: '#0d0a1c', f: '#2a1f4a', e: '#4fd2ff', E: '#d2f6ff', m: '#000000', t: '#c9c4d8' },
        pixels: [
          '.............kk..kk..kk..kk.......',
          '............kffkkffkkffkkffk......',
          '...........kfffkfffkfffkfffk......',
          '...kkkkkkkkffffffffflffffffk......',
          '..koooooookkkklllllllllllllkk.....',
          '...kooooookklllllllllllllllllkk...',
          '....kooooollllllllllllllllEelllk..',
          '.....kooooooooooooooooooooeeooook.',
          '......koooooooooooooooooooooooook.',
          '.......koolololololololololooooook',
          '......kddoooooooooooooooooooototk.',
          '.....kdddooooooooooooooooooommmmk.',
          '....kdddddddddddddddddddddddddtk..',
          '...kddddddkkdddddddddddddddddkk...',
          '..kdddddddk.kkdddddddddddddkk.....',
          '...kkkkkkk..kfffkkkfdfkkkkk.......',
          '............kffk..kffk............',
          '.............kk....kk.............'
        ]
      }
    },
    {
      id: 'shoe',
      name: '破皮鞋',
      japanese: 'ボロ靴',
      reading: 'ボロぐつ',
      rarity: 'junk',
      description: '只有一隻。另一隻大概正在某個地方被另一位釣客釣起來，你們素未謀面，卻被同一雙鞋連結在一起。',
      sprite: {
        palette: { k: '#2e2118', o: '#7a5236', d: '#5a3b26', l: '#9b6c48', s: '#3f3a36', w: '#e8dfc8' },
        pixels: [
          '.kkkkkkkk...............',
          'kddddddddk..............',
          'kdddddddwk..w...........',
          'kddoooooow.w............',
          'kddooooookw.............',
          'kddoooooowkwkkkkkkkkkk..',
          'kddooooooowoooolllllook.',
          'kddoooooooooooolllllook.',
          'kddookkooooooooooooooook',
          'kddoookooooooooooooooook',
          'kddooooooooooooookkkkok.',
          'ksssssssssssssssssssssk.',
          'ksssssssssssskkkkkkkkk..',
          '.kkkkkkkkkkkkkssskkkk...',
          '..............kkkssssk..'
        ]
      }
    },
    {
      id: 'banana',
      name: '香蕉皮',
      japanese: 'バナナの皮',
      reading: 'バナナのかわ',
      rarity: 'junk',
      description: '收竿的瞬間你差點滑倒。到底是誰在湖裡吃香蕉？又是怎麼吃到只剩皮還沉下去的？',
      sprite: {
        palette: { k: '#4a3a12', y: '#f2cf3a', b: '#8a6420', p: '#b88a2a', c: '#fbf0b8' },
        pixels: [
          '........kbbk.........',
          '........kbbkk........',
          '.......kyyypyk.......',
          '.......kyyyyyk.......',
          '......kyyyyypyk......',
          '......kpycccyyk......',
          '......kyycccypk......',
          '.....kyypcccyyyk.....',
          '.....kyyycccyypyk....',
          '....kyyykpykkyyyk....',
          '...kpyyk.kyykkypyk...',
          '..kyyyk.kypk..kyyyk..',
          '..kyypk.kyyk...kpyyk.',
          '.kyyyk...kypk..kyyyk.',
          'kbbbk...kbbk....kbbbk',
          'kbbbk...kbbk.....kbbb',
          '.kkk.....kbbk.....kkk',
          '..........kk.........'
        ]
      }
    },
    {
      id: 'can',
      name: '空罐頭',
      japanese: '空き缶',
      reading: 'あきかん',
      rarity: 'junk',
      description: '裡面什麼都沒有，就跟期中考前一天的腦袋一樣。請帶回家做資源回收，不要再丟回去了。',
      sprite: {
        palette: { k: '#2f3338', s: '#b9c0c7', d: '#8a929a', l: '#e2e7eb', r: '#d6463a', R: '#a8342b', w: '#f4efe2' },
        pixels: [
          '.....kklllk...',
          '...kkllkkk....',
          '..kllkk.......',
          '.klkkkkkkkkkk.',
          'kllllllllldddk',
          'kllsssssssdddk',
          'kllsssssssdddk',
          'krrrrrrrrrRRRk',
          'krrrrrrrrrRRRk',
          'krrrrrrrrrRRRk',
          'krrwwwwwrwwRRk',
          'krrwwrrwwwwRRk',
          'krrrrrrrrrRRk.',
          'krrrrrrrrrRk..',
          'krrrrrrrrrRRk.',
          'krrrrrrrrrRRRk',
          'kllsssssssdddk',
          'kllsssssssdddk',
          'kllsssssssdddk',
          'kllsssssssdddk',
          '.kkkkkkkkkkkk.'
        ]
      }
    },
    {
      id: 'exam',
      name: '期中考卷',
      japanese: '中間テストの答案',
      reading: 'ちゅうかんテストのとうあん',
      rarity: 'junk',
      description: '名字被水暈開了，看不出是誰的，分數倒是清清楚楚：38 分。至少比期中考魚少了 20 分，所以它是垃圾，牠是魚。',
      sprite: {
        palette: { k: '#55585f', w: '#f6f2e6', g: '#d8d0b8', b: '#a3bde0', r: '#e23b3b' },
        pixels: [
          '.kkkkkkkkkkkkkkk....',
          'kwwwwwwwwwwwwwwgk...',
          'kwwrrrwrrrwwwwwggk..',
          'kwwwwrwrwrwwwwwwggk.',
          'kwwrrrwrrrwwwwwwwggk',
          'kwwwwrwrwrwwwwwwwwwk',
          'kwwrrrwrrrwwwwwwwwwk',
          'kwwwwwwwwwwwwwwwwwwk',
          'kwwwwwwwwwwwwwwwwwwk',
          'kwwbbbbbbbbbbbbbbwwk',
          'kwwwwwwwwwwwrwrwwwwk',
          'kwwwwwwwwwwwwrwwwwwk',
          'kwwbbbbbbbbbrbrbbwwk',
          'kwwwwwwwwwwwwwwgwwwk',
          'kwwwwwwwwwwwwgggggwk',
          'kwwbbbbbbbbbbbbbbgwk',
          'kwgggggwwwwwrgrgggwk',
          'kgggggggwwwwwrwgwwwk',
          'kggbbbbbbbbbrbrbbwwk',
          'kgggggggwwwwwwwwwwwk',
          'kwgggggwwwwwwwwwwwwk',
          'kwwbbbbkbbbbbbbbbwk.',
          '.kkwwwkwwwwwkwwwwk..',
          '...kkk.kkkkk.kkkk...'
        ]
      }
    },
    {
      id: 'umbrella',
      name: '破雨傘',
      japanese: '壊れた傘',
      reading: 'こわれたかさ',
      rarity: 'junk',
      description: '傘骨歪了三根、傘面缺了一角。下雨天撐它，會比不撐還濕。日本便利商店的透明傘，大概也都是這樣被遺忘在世界各個角落的。',
      sprite: {
        palette: { k: '#25303d', u: '#5a8fc8', d: '#3e6ea6', m: '#9aa3ad', h: '#6b4a32' },
        pixels: [
          '...........m...........',
          '.......kkkkdk.kk.......',
          '.....kkuuuudkkuukk.....',
          '....kduuuuudkkuuduk....',
          '...kuduuuuuduuuuduuk...',
          '..kuuduuuuuduuuuduuuk..',
          '.kuuuduuuuuduuuuduuuuk.',
          '.kuukduuuuuduuuudukkk..',
          '.kkk.kkuuuuduuuudukm...',
          'kuk...kuuuuduuuudum.m..',
          '.k.....kkkkhkkkkkkm..m.',
          '...........h..........m',
          '...........h...........',
          '...........h...........',
          '...........h...........',
          '............h..........',
          '............h..........',
          '............h..........',
          '.........h..h..........',
          '.........h..h..........',
          '..........hh...........'
        ]
      }
    },
    {
      id: 'brokenrod',
      name: '斷掉的魚竿',
      japanese: '折れた釣り竿',
      reading: 'おれたつりざお',
      rarity: 'junk',
      description: '上一位釣客的遺物。它到底經歷了什麼？是釣到了大魚，還是被大魚釣走了？請握緊你手上的這一支。',
      sprite: {
        palette: { k: '#2a2420', r: '#8a5a34', h: '#3a3a3a', m: '#a8b0b8', s: '#d8b27a', l: '#e8eef4' },
        pixels: [
          '...................kk.............',
          '.................kkrrkk...........',
          '................kskrrrrkkk........',
          '..............kkskskkrrrrrkkk.....',
          '...........kkkrrk.k..kkrrrrrrkk...',
          '.........kkrrrrrk......kkkrrrrrkk.',
          '......kkkrrrrrkk..........kkkrrrrk',
          '...kkkrrrrrkkkl..l...........kkrrk',
          '.kkrhhrrrkk....ll.l............kk.',
          'krhhrrmmmk.....l.l.l.l............',
          'krrhhmmmmmk.....l...l.l...........',
          '.kkkkkmmmk........................'
        ]
      }
    },
    {
      id: 'bottle',
      name: '破碎玻璃瓶',
      japanese: '割れた瓶',
      reading: 'われたびん',
      rarity: 'junk',
      weathers: ['drizzle', 'rain', 'heavyRain', 'thunder'],
      description: '只有下雨天才會被沖進湖裡。瓶子裡還塞著一張紙條，字早就被雨水泡糊了，只看得出最後一句「……請回信」。日文把漂流瓶裡的信叫「ボトルメール」。撿的時候小心別割到手。',
      sprite: {
        palette: { k: '#1f3a2a', g: '#5fae7a', l: '#a8e0b8', d: '#3d7d55', w: '#ffffff', p: '#efe4c4' },
        pixels: [
          '..k..k....................',
          '.kgkkgkkkkkkkkkk..........',
          'kgglgggglllllgggkk........',
          'kgwwlllgggggggggggkkkkk...',
          '.kgggggppppppggggggggggkk.',
          'kggggggpkkkkpgggggggggggpk',
          '.kdggggppppppggggggggggppk',
          'kgdddggggggggggggggggkkkk.',
          '.kdddddddddddddddkkk......',
          '..kkk.kkkkkkkkkkk.........'
        ]
      }
    },
    {
      id: 'newspaper',
      name: '濕掉的報紙',
      japanese: '濡れた新聞',
      reading: 'ぬれたしんぶん',
      rarity: 'junk',
      weathers: ['drizzle', 'rain', 'heavyRain', 'thunder'],
      description: '下雨天被風吹進湖裡的報紙，整份都泡爛了，只剩天氣預報那一欄還看得清楚：「明日は晴れ」（明天晴天）。順帶一提，日文的「新聞（しんぶん）」是報紙，不是新聞。',
      sprite: {
        palette: { k: '#4a4a4a', p: '#dcd6c4', d: '#b3ab95', t: '#6d6a62', b: 'rgba(120, 175, 225, 0.75)', w: '#ffffff' },
        pixels: [
          '.kkkkkkkkkkkkkkkkkkk..',
          '.kpppppppppppppppppk..',
          '.kptttttttttttpppppk..',
          '.kpppppppppppppdddpk..',
          '.kptttpptttpkkkkddpk..',
          '.kpppppppppkdddkdddk..',
          '.kptttpptttkdddkdpk...',
          'kddppppppppkkkkkddk...',
          'kdtttpptttppppdddk....',
          'kddpppppppppdddddk....',
          'kddtttppttdddddkk.....',
          '.kddddddddddkkk.......',
          '..kkkkkkkkkk.....b....',
          '................bwb...',
          '.................b....'
        ]
      }
    },
    {
      id: 'rustykey',
      name: '生鏽的鑰匙',
      japanese: '錆びた鍵',
      reading: 'さびたかぎ',
      rarity: 'junk',
      times: ['night'],
      description: '只在夜裡被釣上來，月光下閃著一點鏽色的光。它能打開哪一扇門？某人的家、某人的日記，還是你早就忘了密碼的置物櫃？日文的「鍵（かぎ）」也有「關鍵」的意思，例如「成功の鍵」。',
      sprite: {
        palette: { k: '#3a2a1c', o: '#a8743a', y: '#d8aa5c', r: '#7e4220' },
        pixels: [
          '..kkkk....................',
          '.kyyook...................',
          'kyokkook..................',
          'kyk..kokkkkkkkkkkkkkkkkk..',
          'kok..kooyyyyyyryyyyyyyyyk.',
          'kok..koooorooooooooooroook',
          'kook.kookkkkkkkkkkkokkokkk',
          '.kooooook.........kok.kok.',
          '..koroook..........k...k..',
          '...kkkkk..................'
        ]
      }
    }
  ]
};
