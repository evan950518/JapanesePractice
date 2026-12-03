// 色調：設定「外觀」可選的配色。顏色寫在 palettes.css（default 寫在 styles.css 開頭），每種都有淺色與深色兩版。
// id 會存進設定，上線後不要改。之後要做條件解鎖的色調時，在這裡加 unlock 欄位。
const PALETTES = [
  { id: 'default', name: '標準', reading: 'ひょうじゅん', meaning: '預設' },
  { id: 'sakura', name: '桜', reading: 'さくら', meaning: '櫻花' },
  { id: 'matcha', name: '抹茶', reading: 'まっちゃ', meaning: '抹茶' },
  { id: 'fuji', name: '藤', reading: 'ふじ', meaning: '紫藤' },
  { id: 'kohaku', name: '琥珀', reading: 'こはく', meaning: '琥珀' },
  { id: 'umi', name: '海', reading: 'うみ', meaning: '海洋' },
  { id: 'sumi', name: '墨', reading: 'すみ', meaning: '墨色' }
];
