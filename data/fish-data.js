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
    rarity: 'common',           // 對應 rarities 的 id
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
    { id: 'legendary', name: '傳說', weight: 2, reactionMs: 600 }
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
      description: '每到學期中就會浮出水面，全身寫滿考題。右上角的紅字是 58 分，差兩分及格，就像人生。',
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
    }
  ]
};
