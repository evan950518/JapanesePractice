/*
  漂流瓶信件
  ------------------------------------------------------------
  類型（types）：圖鑑依這個順序分區，沒有信的類型不顯示。

  新增信件：在下方 letters 陣列加一筆，每次撿到都從全部信件平均隨機抽一封（使用者決定：不優先沒收過的）。
  {
    id: 'unique-id',      // 不可重複，改了 id 等於新信（已收集的紀錄會對不上）
    type: 'hint',         // 對應 types 的 id
    title: '標題',
    body: '內文',
    fish: 'abyss'         // 選填，出沒提示或魚種背景在講哪一隻魚（對應 fish-data.js 的 id），只供整理用，畫面上不顯示
  }
*/
window.bottleLetterData = {
  types: [
    { id: 'hint', name: '出沒提示' },
    { id: 'lore', name: '魚種背景' },
    { id: 'mystery', name: '神祕來信' },
    { id: 'nonsense', name: '垃圾話' }
  ],
  letters: [
    {
      id: 'rain-visitor',
      type: 'hint',
      fish: 'raindrop',
      title: '雨中的訪客',
      body: '下雨的時候，湖面總會出現一些奇怪的水波。我曾經看見一條魚，背上掛著晶瑩的水珠。奇怪的是，雨停之後，牠也跟著消失了？？？'
    },
    {
      id: 'moonless-night',
      type: 'hint',
      fish: 'abyss',
      title: '沒有月亮的夜晚',
      body: '我曾在凌晨時分跟 Brian 散步來到湖邊。那晚沒有月亮，湖水黑得像一面鏡子。就在我準備離開時，水底有一雙藍色的眼睛睜開了。'
    },
    {
      id: 'full-moon-promise',
      type: 'hint',
      fish: 'fullmoon',
      title: '月圓之約',
      body: '有人說，月亮越接近圓滿，湖底就越熱鬧。我以前不相信，直到某個月圓之夜，看見銀白色的影子從水面掠過，差點以為是月亮掉下來。'
    },
    {
      id: 'lost-stars',
      type: 'hint',
      fish: 'stardust',
      title: '遺落的星空',
      body: '如果星星真的會掉進湖裡，那麼牠們是不是也會游泳？我曾經看見一片閃爍的藍色光點，但當我靠近時，它們就消失了。'
    },
    {
      id: 'dawn-visitor',
      type: 'hint',
      fish: 'early8',
      title: '清晨的第一位訪客',
      body: '我每天都在天還沒亮的時候來到湖邊。大部分的魚似乎都還在睡覺，只有一條魚總是準時出現。牠看起來比我還有精神，真令人不爽==。'
    },
    {
      id: 'stranger-reflection',
      type: 'hint',
      fish: 'ghost',
      title: '倒影中的陌生人',
      body: '昨晚我在湖邊看見自己的倒影，但總覺得有些不對勁。我明明沒有動，水中的影子卻慢慢游開了。等我再次低頭時，湖面已經恢復平靜。'
    },
    {
      id: 'before-sunset',
      type: 'hint',
      fish: 'sunset',
      title: '日落以前',
      body: '有人告訴我，這座湖在黃昏時會變得不太一樣。尤其是太陽快要落下的時候，水面偶爾會閃過一道橘紅色的影子。我想，我明天還會再來看看。'
    },
    {
      id: 'rainbow-shard',
      type: 'hint',
      fish: 'rainbow',
      title: '彩虹的碎片',
      body: '雨過天晴後，我在湖邊發現了一道奇怪的光。它不像彩虹那樣掛在天空，而是藏在水面之下。當我伸手觸碰時，那道光便消失了。一開始還以為有人在裡面灑顏料...。'
    },
    {
      id: 'red-raincoat',
      type: 'mystery',
      title: '湖邊的紅色雨衣',
      body: '如果你在湖邊看見一個穿著紅色雨衣的人，請不要和他說話。我已經提醒過很多人了，但他們似乎都沒有聽進去。奇怪的是，明明今天沒有下雨。嘿嘿嘿...'
    },
    {
      id: 'last-promise',
      type: 'mystery',
      title: '最後一次約定',
      body: '我曾經和一個朋友約好，要在這裡釣到世界上最大的魚。後來我們各自忙了起來，再也沒有一起來過。不知道他現在還記不記得這件事。他叫做 Brain，不是你知道的 Brian。'
    },
    {
      id: 'two-moons',
      type: 'mystery',
      title: '兩個月亮',
      body: '你好，收到這封信的人。我不確定你所在的湖泊是不是和我這裡相同，但如果你也看得見天空中的兩個月亮，請告訴我。這裡已經好久沒有白天了。'
    },
    {
      id: 'watching-me',
      type: 'mystery',
      title: '牠在看我',
      body: '今天湖裡的魚好像都在看著我。我換了位置，牠們也跟著游了過來。我決定明天不來了……可是剛剛回頭時，我好像看見其中一條魚露出門牙在笑。'
    },
    {
      id: 'borrowed-memory',
      type: 'mystery',
      title: '不屬於我的記憶',
      body: '我最近常常夢見一個陌生的湖泊。夢裡的我知道每一條魚的名字，也知道哪裡能釣到牠們。最奇怪的是，昨天我在現實中找到了那個地方。'
    },
    {
      id: 'letter-from-tomorrow',
      type: 'mystery',
      title: '來自明天的信',
      body: '如果你是在今天收到這封信，那麼請記住：明天不要來釣魚。我知道這聽起來很荒唐，但我已經沒有時間再解釋了。等等，信封上的日期……為什麼是明天？喔幹過十二點了喔？'
    },
    {
      id: 'anyone-down-there',
      type: 'mystery',
      title: '湖底有人嗎？',
      body: '我今天往湖裡丟了一顆石頭。過了很久，底下傳來了敲擊聲。三下。停頓。再三下。我不知道那是什麼，也不打算再確認了......欸等等...啊啊啊啊啊啊啊啊啊！！！'
    },
    {
      id: 'homework-help',
      type: 'nonsense',
      title: '拜託幫我寫作業',
      body: '看到這封信的人你好，我的作業還有三份沒寫，報告還有兩份沒做，明天還有考試...。如果你能看到這封信，代表你比我閒 >:( 拜託救救我QQ'
    },
    {
      id: 'where-are-fish',
      type: 'nonsense',
      title: '魚到底在哪裡？',
      body: '我已經在這裡釣了三個小時，連一條魚都沒有。後來我才發現，我根本沒有帶魚竿。請問有人知道我現在在做什麼嗎？'
    },
    {
      id: 'important-notice',
      type: 'nonsense',
      title: '重要通知',
      body: '緊急通知：香蕉不是魚。重複一次，香蕉不是魚。請各位釣客不要再嘗試把香蕉掛在魚鉤上。這不是建議，是警告。'
    },
    {
      id: 'great-dream',
      type: 'nonsense',
      title: '一個偉大的夢想',
      body: '我的夢想是成為世界上第一個靠釣魚致富的人。目前我的財產包括一根魚竿、一個空罐頭，以及昨天撿到的半根香蕉。距離成功還差一點。'
    },
    {
      id: 'empty-letter',
      type: 'nonsense',
      title: '這封信沒有內容',
      body: '你好，恭喜你成功打開這封漂流瓶。你獲得了：一封信。沒錯，就是一封信。沒有獎金、沒有提示、沒有隱藏彩蛋，你的運氣就是那麼可撥，跟你的人生一樣。'
    },
    {
      id: 'hehe',
      type: 'nonsense',
      title: 'ㄏㄏ',
      body: 'ㄏㄏㄏㄏㄏㄏㄏㄏㄏㄏㄏㄏㄏㄏㄏㄏㄏㄏ...'
    }
  ]
};
