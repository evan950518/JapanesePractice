// 聊天角色。新增角色時在 characters 加一筆，劇本另開檔案（例如 data/chat/sunglasses-fish.js）並在 index.html 載入。
// 欄位：
//   id          角色代號（劇本的 characterId 用它對應）
//   name        中文名稱；japanese 是角色自稱的日文名
//   avatar      頭像圖檔（正方形 PNG／SVG，顯示時裁成圓形；縮到約 256px 即可，畫面最大只顯示 72px）
//               還沒有圖檔時的暫代頭像（有 avatar 就用 avatar）：
//                 avatarFish: '魚的 id'          用釣魚圖鑑的像素圖
//                 avatarEmoji + avatarColor    emoji 放在單色圓底上
//   tagline     聯絡人清單上的一句介紹
//   unlock      解鎖條件；省略表示一開始就能聊天。目前支援：
//                 { fish: '魚的 id' }   在釣魚釣到過這種魚（id 見 data/fish-data.js）
//                 { casts: 次數 }        釣魚累計拋竿次數
//                 { bottles: 個數 }      累計撿到的漂流瓶
//                 { fullMoon: true }     今天是農曆 13～17 日（同滿月魚的出沒日）
//               聊過一次之後就一直算解鎖（例如滿月過了也還能看紀錄、收後續劇情）。
//   lockedHint  還沒解鎖時顯示的提示
// 每天最多一位角色傳來一段對話，從「已解鎖、且還有沒聊過的劇本」的角色中隨機挑選（js/chat.js）。

window.chatData = {
  characters: [
    {
      id: 'sunglasses_fish',
      name: '墨鏡魚',
      japanese: 'サングラスフィッシュ',
      avatar: 'assets/avatars/sunglasses-fish.png',
      tagline: '自稱湖裡最帥的魚',
      unlock: { fish: 'sunglasses' },
      lockedHint: '湖裡好像有一隻戴墨鏡的魚……先把牠釣上來看看？'
    },
    {
      id: 'ai_fish',
      name: 'AI 魚',
      japanese: 'AIフィッシュ',
      avatar: 'assets/avatars/ai-fish.png',
      tagline: '這座湖的 AI，正在登記資料',
      unlock: { fish: 'ai' },
      lockedHint: '湖底好像有什麼在發出規律的訊號……也許要先釣到那隻超稀有的 AI 魚。'
    },
    {
      id: 'lazy_fish',
      name: '鹹魚',
      japanese: 'シオ',
      avatar: 'assets/avatars/lazy-fish.png',
      tagline: '想開勿擾模式，結果按成群發',
      unlock: { fish: 'salted' },
      lockedHint: '有一條肚子朝上的魚，好像連傳訊息都懶……先把牠釣上來吧。'
    },
    {
      id: 'lakeside_fisher',
      name: '湖邊釣客',
      japanese: '釣り人',
      avatar: 'assets/avatars/lakeside-fisher.png',
      tagline: '常在湖邊釣魚的陌生人',
      unlock: { casts: 10 },
      lockedHint: '多在湖邊拋幾次竿，也許會遇到另一位常客。'
    },
    {
      id: 'lake_spirit',
      name: '湖之精靈',
      japanese: '湖の精霊',
      avatar: 'assets/avatars/lake-spirit.png',
      tagline: '好久沒和人類說話了',
      unlock: { fullMoon: true },
      lockedHint: '聽說滿月前後，湖面會傳來很輕的聲音……'
    },
    {
      id: 'bottle_ghost',
      name: '漂流瓶幽靈',
      japanese: '瓶の幽霊',
      avatar: 'assets/avatars/bottle-ghost.png',
      tagline: '忘了信要寄給誰',
      unlock: { bottles: 1 },
      lockedHint: '湖面上偶爾會漂來瓶子，撿一個起來看看？'
    }
  ],
  scripts: [],
  gifts: []
};

// 劇本檔用這個函式登記自己。
// 劇本 id 與節點 id 上線後不要改名或刪除：使用者的聊天進度用它們記錄，改了之後那段對話會接不下去
// （網站會略過接不下去的對話，不會卡住每天的新對話，但那段的進度就斷了）。要改內容就改節點裡的文字。
function registerChatScript(script) {
  window.chatData.scripts.push(script);
}

// 角色送的贈禮（劇本節點的 cards 裡寫 { type: 'gift', gift: 'id' }），收下後放進漂流瓶收藏的「特殊收藏」。
// 欄位：id、characterId、title（日文，可標音）／zh、from／fromZh（贈送者）、image、alt、letter: { ja, zh }（用 \n 分行）
//   category：'bottle'（特殊漂流瓶，可加 number 編號）／'memento'（紀念品）／'relic'（世界遺物）；ratio：圖片比例（例如 '1 / 1'）
//   沒有 letter 的贈禮（簽名卡、車票）寫 description: { ja, zh }，收藏裡顯示圖片＋說明；有 letter 時 description 的中文附在信後
function registerChatGift(gift) {
  window.chatData.gifts.push(gift);
}
