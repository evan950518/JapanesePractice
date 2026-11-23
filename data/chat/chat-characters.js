// 聊天角色。新增角色時在 characters 加一筆，劇本另開檔案（例如 data/chat/sunglasses-fish.js）並在 index.html 載入。
// 欄位：
//   id          角色代號（劇本的 characterId 用它對應）
//   name        中文名稱；japanese 是角色自稱的日文名
//   avatar      頭像圖檔（正方形 PNG／SVG，顯示時裁成圓形；縮到約 256px 即可，畫面最大只顯示 72px）
//   tagline     聯絡人清單上的一句介紹
//   unlock      解鎖條件；省略表示一開始就能聊天。目前支援：
//                 { fish: '魚的 id' }   在釣魚釣到過這種魚（id 見 data/fish-data.js）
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
    }
  ],
  scripts: []
};

// 劇本檔用這個函式登記自己。
function registerChatScript(script) {
  window.chatData.scripts.push(script);
}
