/*
  成就資料
  ------------------------------------------------------------
  新增成就：在下方 achievements 陣列加一筆。
  {
    id: 'unique-id',          // 不可重複，改了 id 等於新成就（已解鎖的紀錄會對不上）
    name: '成就名稱',
    description: '達成條件的說明',
    category: 'kana',          // 對應下方 categories 的 id
    icon: 'book',              // 選填，不填就用分類的圖示；可用的圖示名稱見 js/achievements.js 的 achievementIcons
    hidden: true,              // 選填，隱藏成就：解鎖前只顯示「？？？」與提示，並使用特別背卡
    hint: '提示文字',          // 選填，隱藏成就未解鎖時顯示的提示
    condition: { value: 'kanaCorrect', target: 50 }   // 數值達到 target 就解鎖（會顯示進度條）
    // 或 condition: { flag: 'nightOwl' }              // 特定事件發生過就解鎖
  }

  可用的 value（數值）：
    練習分頁：kanaSessions 完成回合數、kanaAnswered 作答題數、kanaCorrect 答對題數、
              voicedAnswered 含濁音／半濁音的題數、yoonAnswered 含拗音的題數
    全部練習：totalAnswered 作答題數、totalCorrect 答對題數、totalWrong 答錯題數、
              longestStreak 最長連續答對、perfectSessions 全對回合數（至少 5 題）、
              activeDays 有練習的天數、longestDayStreak 最長連續練習天數
    網站：    visitDays 開過網站的天數、longestVisitStreak 最長連續開網站天數、statsViews 查看統計頁次數、
              achievementsUnlocked 已解鎖的成就數
    例句：    sentenceReveals 點開隨機例句翻譯的次數、sentenceRefreshes 按「換一句」的次數
    主題：    topicSessions 完成主題練習回合數、topicsStarted 練過的主題數、
              allTopicsStarted 每個主題都練過（1）、masteredTopics 熟悉度達 80% 且至少 20 題的主題數、allTopicsMastered 每個主題都達到前者（1）
    時間頁：  timeToolsPracticed 時鐘／星期與日子／月曆練過幾個分頁（0～3）、birthdaySet 在月曆設定了我的生日（1）、
              birthdayToday 今天是設定的生日，而且生日不是今天才設定的（1）
    聊天：    chatConversationsDone 聊完的對話數（重看同一話不重複算）、chatCharactersKnown 認識的角色數
    抽籤：    fortuneDraws 抽籤次數、maxFortuneDrawsInDay 單日最多抽籤次數、
              collectionUnlocked 圖鑑解鎖則數、collectionPercent 圖鑑解鎖百分比、
              completedCollectionSections 圖鑑全解鎖的分類數、maxDrawsWithoutEgg 最長連續沒觸發彩蛋的抽籤次數、
              louisaDraws 抽中路易莎運的次數、brianEntriesComplete 圖鑑中提到 Brian 的詞條全部解鎖（1）
    其他：    announcementsInserted 插播次數、audioPlays 播放發音次數、allPalettesUsed 每種色調都用過（1）、dailyWordDays 打開今日詞卡的天數
    考卷：    examsTaken 考試次數、examBestScore 最高分、examTopicsTaken 考過的主題數、examAllTopics 每個主題都考過（1）、
              examSpeedrun 2 分鐘內交卷且 90 分以上（1）、examMarathon 作答 30 分鐘以上才交卷（1）、
              examBareRun 有作答但不到 20 分（1）、examJustPass 剛好 60 分（1）、examComeback 同一主題比上次進步 30 分以上（1）、
              examTranslatePerfect 句子部分滿分（1）、examListeningPerfect 聽力部分滿分（1）、
              examOverrides 按「我覺得這題對」的次數、examBlank 交白卷（1）、maxExamsInDay 單日最多考試次數
    大考：    majorExamsTaken 大考次數、majorExamBestScore 大考最高分、majorExamKanaPerfect 假名兩部分（一、二）同一次都滿分（1）、
              majorExamDialogPerfect 填空與翻譯滿分（1）、majorExamMultiDay 開始作答和交卷不在同一天（1）、
              majorExamKinds 考過幾份不同的大考、majorExamTranslatePerfect 10 題以上的句子中翻日全部滿分（1）、
              majorExamNothingPerfect 答案是 X 的空格至少 2 格且全對（1）
    使用時間：usageHours 累積使用小時數、maxDailyUsageMinutes 單日最長使用分鐘數、
              maxDailyIdleMinutes 單日最長閒置分鐘數、idleDominantDays 閒置至少 10 分鐘且多於使用時間的天數
    釣魚：    fishCaught 釣到的魚數、fishSpecies 釣到的魚種數、fishDexPercent 魚類圖鑑收集百分比、
              rareFishCaught 釣到稀有以上的魚數、superRareFishCaught 釣到超稀有以上的魚數、
              fishMisses 空竿（沒上鉤就收竿）次數、moyuCaught 釣到摸魚的次數、early8Caught 釣到早八魚的次數、junkCaught 釣到垃圾的次數
              （fishCaught 不含垃圾；fishSpecies、fishDexPercent 含垃圾）
              bottlesFound 撿到的漂流瓶數（含重複的信）、bottleLetters 收集到的信件種類數、bottleLetterPercent 漂流瓶收藏百分比
              frogsScared 讓青蛙跳進水裡的次數、ducksScared 嚇跑鴨子的次數、pondCrittersScared 兩者合計

  可用的 flag（事件）：
    nightOwl 在 23:00～04:00 完成一回練習、earlyBird 在 05:00～07:00 完成一回練習、
    rapidWrong 一回練習中連續答錯 5 題且每題都在 1 秒內作答、allWrong 一回練習全部答錯（至少 5 題）、
    sameFortuneCombo 連續兩次抽到相同的三個類別、mysteryDrawn 抽中？？運、toiletDrawn 抽中廁所運、
    invincibleDrawn 抽中無敵運、chosenOne 三項運勢都是 5 星、hellStart 三項運勢都是 1 星、
    lightSwitch 10 秒內切換深色模式 10 次、brianFan 插播含有「Brian」的訊息、
    echo 同一段發音連續播放 10 次、longSession 單次練習超過 30 分鐘、justLooking 進入練習分頁沒作答就離開、
    krabbyPatty 在凌晨 3 點完成一回練習、indecisive 30 秒內按「換一句」20 次、
    threeMeals 同一天的早上（5～12 點）、下午（12～18 點）、晚上（18～24 點）都完成過練習，凌晨不算、quickReel 驚嘆號出現 0.3 秒內收竿並釣到魚、
    clockPerfect／daysPerfect／calendarPerfect 時間頁該分頁的練習一回全對、lateReply 聊天時角色的訊息隔天以後才回覆
  新的 value 或 flag 需要在 js/achievements.js 補上計算方式（搜尋 computeAchievementValues、setAchievementFlag）。
*/
window.achievementData = {
  categories: [
    { id: 'kana', name: '假名練習', icon: 'pen' },
    { id: 'study', name: '學習累積', icon: 'book' },
    { id: 'accuracy', name: '正確率', icon: 'target' },
    { id: 'persistence', name: '毅力', icon: 'calendar' },
    { id: 'usage', name: '使用時間', icon: 'clock' },
    { id: 'topic', name: '主題', icon: 'compass' },
    { id: 'exam', name: '考卷', icon: 'exam' },
    { id: 'fortune', name: '運勢', icon: 'dice' },
    { id: 'collection', name: '抽籤圖鑑', icon: 'collection' },
    { id: 'fishing', name: '釣魚', icon: 'fish' },
    { id: 'chat', name: '聊天', icon: 'message' },
    { id: 'sentence', name: '隨機例句', icon: 'message' },
    { id: 'fun', name: '特別', icon: 'trophy' },
    { id: 'secret', name: '隱藏成就', icon: 'lock' }
  ],
  achievements: [
    { id: 'kana-first', name: '五十音初學者', description: '完成第一次五十音練習', category: 'kana', condition: { value: 'kanaSessions', target: 1 } },
    { id: 'kana-correct-50', name: '假名入門', description: '在練習分頁累積答對 50 題', category: 'kana', condition: { value: 'kanaCorrect', target: 50 } },
    { id: 'kana-correct-300', name: '假名熟手', description: '在練習分頁累積答對 300 題', category: 'kana', condition: { value: 'kanaCorrect', target: 300 } },
    { id: 'kana-voiced-100', name: '濁音專家', description: '練習 100 題含濁音或半濁音的題目', category: 'kana', condition: { value: 'voicedAnswered', target: 100 } },
    { id: 'kana-yoon-100', name: '拗音達人', description: '練習 100 題含拗音的題目', category: 'kana', condition: { value: 'yoonAnswered', target: 100 } },

    { id: 'total-100', name: '小試身手', description: '累積作答 100 題', category: 'study', condition: { value: 'totalAnswered', target: 100 } },
    { id: 'total-1000', name: '千題修行', description: '累積作答 1,000 題', category: 'study', icon: 'mountain', condition: { value: 'totalAnswered', target: 1000 } },
    { id: 'total-5000', name: '練習狂人', description: '累積作答 5,000 題', category: 'study', icon: 'flame', condition: { value: 'totalAnswered', target: 5000 } },
    { id: 'correct-1000', name: '千錘百鍊', description: '累積答對 1,000 題', category: 'study', icon: 'mountain', condition: { value: 'totalCorrect', target: 1000 } },

    { id: 'perfect-1', name: '完美主義者', description: '單次練習達成 100% 正確率（至少 5 題）', category: 'accuracy', condition: { value: 'perfectSessions', target: 1 } },
    { id: 'perfect-10', name: '十全十美', description: '累積 10 次單次練習全對', category: 'accuracy', condition: { value: 'perfectSessions', target: 10 } },
    { id: 'streak-30', name: '漸入無誤之境', description: '連續答對 30 題', category: 'accuracy', condition: { value: 'longestStreak', target: 30 } },
    { id: 'streak-100', name: '心無旁騖', description: '連續答對 100 題', category: 'accuracy', condition: { value: 'longestStreak', target: 100 } },

    { id: 'days-7', name: '持之以恆', description: '累積 7 天有練習', category: 'persistence', condition: { value: 'activeDays', target: 7 } },
    { id: 'day-streak-3', name: '三日不輟', description: '連續 3 天都有練習', category: 'persistence', condition: { value: 'longestDayStreak', target: 3 } },
    { id: 'day-streak-7', name: '一週不間斷', description: '連續 7 天都有練習', category: 'persistence', icon: 'flame', condition: { value: 'longestDayStreak', target: 7 } },

    { id: 'topic-first', name: '主題探索者', description: '完成第一次主題練習', category: 'topic', condition: { value: 'topicSessions', target: 1 } },
    { id: 'topic-all', name: '全課巡禮', description: '每個主題都至少練習過一次', category: 'topic', condition: { value: 'allTopicsStarted', target: 1 } },
    { id: 'topic-master', name: '熟能生巧', description: '任一主題總熟悉度達 80%（至少作答 20 題）', category: 'topic', icon: 'target', condition: { value: 'masteredTopics', target: 1 } },

    { id: 'fortune-first', name: '初次問命', description: '第一次抽取今日運勢', category: 'fortune', condition: { value: 'fortuneDraws', target: 1 } },
    { id: 'fortune-50', name: '籤筒常客', description: '累積抽籤 50 次', category: 'fortune', condition: { value: 'fortuneDraws', target: 50 } },
    { id: 'fortune-day-5', name: '再抽一次就好', description: '同一天抽籤 5 次', category: 'fortune', icon: 'repeat', condition: { value: 'maxFortuneDrawsInDay', target: 5 } },
    { id: 'fortune-mystery', name: '？？？', description: '抽中？？運', category: 'fortune', icon: 'question', condition: { flag: 'mysteryDrawn' } },
    { id: 'fortune-toilet', name: '廁所的呼喚', description: '抽中廁所運', category: 'fortune', icon: 'droplet', condition: { flag: 'toiletDrawn' } },
    { id: 'fortune-combo', name: '命運的輪迴', description: '連續兩次抽到完全相同的類別組合', category: 'fortune', icon: 'cycle', condition: { flag: 'sameFortuneCombo' } },

    { id: 'collection-category', name: '不留遺憾', description: '解鎖抽籤圖鑑某一個分類的全部項目', category: 'collection', condition: { value: 'completedCollectionSections', target: 1 } },
    { id: 'collection-50', name: '收藏家', description: '抽籤圖鑑累積解鎖 50 則', category: 'collection', condition: { value: 'collectionUnlocked', target: 50 } },
    { id: 'collection-half', name: '圖鑑過半', description: '抽籤圖鑑解鎖一半以上', category: 'collection', condition: { value: 'collectionPercent', target: 50 } },

    { id: 'wrong-100', name: '錯題收藏家', description: '累積答錯 100 題', category: 'fun', icon: 'archive', condition: { value: 'totalWrong', target: 100 } },
    { id: 'announcer-10', name: '大喇叭台長', description: '在大喇叭系統插播 10 則訊息', category: 'fun', icon: 'megaphone', condition: { value: 'announcementsInserted', target: 10 } },
    { id: 'night-owl', name: '深夜學者', description: '在晚上 11 點到凌晨 4 點之間完成一次練習', category: 'fun', icon: 'moon', condition: { flag: 'nightOwl' } },
    { id: 'early-bird', name: '早起的鳥兒', description: '在早上 5 點到 7 點之間完成一次練習', category: 'fun', icon: 'sun', condition: { flag: 'earlyBird' } },
    { id: 'rapid-wrong', name: '手速比腦速快', description: '在一次練習中連續答錯 5 題，且每題作答時間都少於 1 秒', category: 'fun', icon: 'bolt', condition: { flag: 'rapidWrong' } },
    { id: 'audio-100', name: '耳朵借我', description: '累積播放發音 100 次', category: 'fun', icon: 'headphones', condition: { value: 'audioPlays', target: 100 } },

    { id: 'secret-light-switch', name: '電燈開關測試員', description: '10 秒內切換深色模式 10 次', category: 'secret', icon: 'bulb', hidden: true, hint: '開開關關，關關開開。', condition: { flag: 'lightSwitch' } },
    { id: 'secret-brian-blessing', name: 'Brian 的眷顧', description: '抽中無敵運', category: 'secret', icon: 'crown', hidden: true, hint: '傳說中，有人的運勢分數超過了滿分。', condition: { flag: 'invincibleDrawn' } },
    { id: 'secret-chosen-one', name: '天選之人', description: '三項運勢都抽到 5 星', category: 'secret', icon: 'star', hidden: true, hint: '星星多到數不完的那一天。', condition: { flag: 'chosenOne' } },
    { id: 'secret-hell-start', name: '地獄開局', description: '三項運勢都抽到 1 星', category: 'secret', icon: 'rain', hidden: true, hint: '星星少到數得完的那一天。', condition: { flag: 'hellStart' } },
    { id: 'secret-all-wrong', name: '反向滿分', description: '單次練習全部答錯（至少 5 題）', category: 'secret', icon: 'cross', hidden: true, hint: '答錯也是一種天賦。', condition: { flag: 'allWrong' } },
    { id: 'secret-brian-fan', name: 'Brian 頭號粉絲', description: '插播一則提到 Brian 的訊息', category: 'secret', icon: 'heart', hidden: true, hint: '大喇叭能傳達你的心意。', condition: { flag: 'brianFan' } },
    { id: 'secret-echo', name: '跟讀狂', description: '同一段發音連續播放 10 次', category: 'secret', icon: 'ear', hidden: true, hint: '很重要的事情，要聽十遍。', condition: { flag: 'echo' } },
    { id: 'total-10000', name: '萬題之路', description: '累積作答 10,000 題', category: 'study', icon: 'mountain', condition: { value: 'totalAnswered', target: 10000 } },
    { id: 'days-100', name: '百日修行', description: '累積 100 天有練習', category: 'persistence', icon: 'flame', condition: { value: 'activeDays', target: 100 } },
    { id: 'visit-streak-30', name: '全勤獎', description: '連續 30 天打開網站', category: 'persistence', icon: 'badge', condition: { value: 'longestVisitStreak', target: 30 } },
    { id: 'visit-days-100', name: '常駐居民', description: '累積 100 天打開網站', category: 'persistence', icon: 'home', condition: { value: 'visitDays', target: 100 } },
    { id: 'collection-complete', name: '圖鑑大全', description: '抽籤圖鑑全部解鎖', category: 'collection', icon: 'crown', condition: { value: 'collectionPercent', target: 100 } },
    { id: 'fortune-unlucky-20', name: '非酋認證', description: '連續 20 次抽籤都沒有觸發任何彩蛋', category: 'fortune', icon: 'rain', condition: { value: 'maxDrawsWithoutEgg', target: 20 } },
    { id: 'sentence-first', name: '例句初探', description: '第一次點開隨機例句的翻譯', category: 'sentence', condition: { value: 'sentenceReveals', target: 1 } },
    { id: 'sentence-100', name: '例句愛好者', description: '點開隨機例句的翻譯 100 次', category: 'sentence', condition: { value: 'sentenceReveals', target: 100 } },
    { id: 'sentence-500', name: '句海遨遊', description: '點開隨機例句的翻譯 500 次', category: 'sentence', icon: 'wave', condition: { value: 'sentenceReveals', target: 500 } },
    { id: 'sentence-refresh-200', name: '換句話說', description: '按「換一句」200 次', category: 'sentence', icon: 'repeat', condition: { value: 'sentenceRefreshes', target: 200 } },
    { id: 'achievements-30', name: '成就獵人', description: '解鎖 30 個成就', category: 'fun', icon: 'trophy', condition: { value: 'achievementsUnlocked', target: 30 } },
    { id: 'stats-views-10', name: '人類觀察實驗', description: '查看統計頁 10 次', category: 'fun', icon: 'chart', condition: { value: 'statsViews', target: 10 } },
    { id: 'just-looking', name: '我就看看', description: '進入練習頁面後，沒有作答便離開', category: 'fun', icon: 'eye', condition: { flag: 'justLooking' } },
    { id: 'long-session', name: '再一下就好', description: '單次練習花費超過 30 分鐘', category: 'fun', icon: 'hourglass', condition: { flag: 'longSession' } },
    { id: 'wrong-404', name: '禁忌的數字', description: '累積答錯 404 次', category: 'fun', icon: 'alert', condition: { value: 'totalWrong', target: 404 } },
    { id: 'krabby-patty', name: '誰會在凌晨 3 點吃美味蟹堡', description: '在凌晨 3 點完成一次練習', category: 'fun', icon: 'burger', condition: { flag: 'krabbyPatty' } },

    { id: 'secret-louisa', name: '路易莎最高學府', description: '累積抽中路易莎運 10 次', category: 'secret', icon: 'coffee', hidden: true, hint: '咖啡因是你的第二外語。', condition: { value: 'louisaDraws', target: 10 } },
    { id: 'secret-brian-scholar', name: 'Brian 研究專家', description: '解鎖抽籤圖鑑中所有提到 Brian 的詞條', category: 'secret', icon: 'search', hidden: true, hint: '你好像比他本人還了解他。', condition: { value: 'brianEntriesComplete', target: 1 } },
    { id: 'secret-indecisive', name: '選擇困難症', description: '30 秒內按「換一句」20 次', category: 'secret', icon: 'shuffle', hidden: true, hint: '下一句，一定會更好。', condition: { flag: 'indecisive' } },
    { id: 'secret-three-meals', name: '一日三餐', description: '同一天的早上、下午、晚上都完成過練習', category: 'secret', icon: 'bowl', hidden: true, hint: '早餐、午餐、晚餐，學日文也一餐都不能少。', condition: { flag: 'threeMeals' } },

    { id: 'usage-hours-10', name: '十小時的緣分', description: '累積使用網站 10 小時', category: 'usage', condition: { value: 'usageHours', target: 10 } },
    { id: 'usage-hours-100', name: '百小時的羈絆', description: '累積使用網站 100 小時', category: 'usage', icon: 'hourglass', condition: { value: 'usageHours', target: 100 } },
    { id: 'usage-day-120', name: '今天就住這了', description: '單日使用網站 2 小時', category: 'usage', icon: 'home', condition: { value: 'maxDailyUsageMinutes', target: 120 } },
    { id: 'usage-idle-30', name: '眼神跟著跑馬燈滑過', description: '單日閒置累積 30 分鐘', category: 'usage', icon: 'eye', condition: { value: 'maxDailyIdleMinutes', target: 30 } },
    { id: 'secret-idle-dominant', name: '人在心不在', description: '某一天的閒置時間比實際使用還長（閒置至少 10 分鐘）', category: 'secret', icon: 'cloud', hidden: true, hint: '畫面一直亮著，你卻不在那裡。', condition: { value: 'idleDominantDays', target: 1 } },

    { id: 'exam-first', name: '初次應考', description: '完成第一張考卷', category: 'exam', condition: { value: 'examsTaken', target: 1 } },
    { id: 'exam-pass', name: '及格萬歲', description: '考卷拿到 60 分以上', category: 'exam', condition: { value: 'examBestScore', target: 60 } },
    { id: 'exam-90', name: '前段班', description: '考卷拿到 90 分以上', category: 'exam', icon: 'star', condition: { value: 'examBestScore', target: 90 } },
    { id: 'exam-100', name: '滿分答卷', description: '考卷拿到 100 分', category: 'exam', icon: 'crown', condition: { value: 'examBestScore', target: 100 } },
    { id: 'exam-all-topics', name: '全科應試', description: '每個主題都考過一次', category: 'exam', icon: 'compass', condition: { value: 'examAllTopics', target: 1 } },
    { id: 'exam-20', name: '考試機器', description: '累積考 20 張考卷', category: 'exam', icon: 'repeat', condition: { value: 'examsTaken', target: 20 } },
    { id: 'exam-speedrun', name: '閃電交卷', description: '2 分鐘內交卷，而且拿到 90 分以上', category: 'exam', icon: 'bolt', condition: { value: 'examSpeedrun', target: 1 } },
    { id: 'exam-marathon', name: '慢工出細活', description: '作答超過 30 分鐘才交卷', category: 'exam', icon: 'hourglass', condition: { value: 'examMarathon', target: 1 } },
    { id: 'exam-bare-run', name: '裸考戰神', description: '有作答，但考卷不到 20 分', category: 'exam', icon: 'sword', condition: { value: 'examBareRun', target: 1 } },
    { id: 'exam-just-pass', name: '低空飛過', description: '考卷剛好拿到 60 分', category: 'exam', icon: 'plane', condition: { value: 'examJustPass', target: 1 } },
    { id: 'exam-comeback', name: '逆轉勝', description: '同一個主題比上一次進步 30 分以上', category: 'exam', icon: 'mountain', condition: { value: 'examComeback', target: 1 } },
    { id: 'exam-translate-perfect', name: '一字不差', description: '句子中翻日部分拿到滿分', category: 'exam', icon: 'message', condition: { value: 'examTranslatePerfect', target: 1 } },
    { id: 'exam-listening-perfect', name: '順風耳', description: '聽力部分拿到滿分', category: 'exam', icon: 'headphones', condition: { value: 'examListeningPerfect', target: 1 } },
    { id: 'exam-overrides', name: '自己的考卷自己改', description: '累積按「我覺得這題對」10 次', category: 'exam', icon: 'pen', condition: { value: 'examOverrides', target: 10 } },
    { id: 'major-exam-first', name: '大考初登場', description: '完成第一份大考', category: 'exam', icon: 'badge', condition: { value: 'majorExamsTaken', target: 1 } },
    { id: 'major-exam-pass', name: '大考過關', description: '大考拿到 60 分以上', category: 'exam', icon: 'star', condition: { value: 'majorExamBestScore', target: 60 } },
    { id: 'major-exam-90', name: '大考前段班', description: '大考拿到 90 分以上', category: 'exam', icon: 'star', condition: { value: 'majorExamBestScore', target: 90 } },
    { id: 'major-exam-100', name: '大考狀元', description: '大考拿到 100 分', category: 'exam', icon: 'crown', condition: { value: 'majorExamBestScore', target: 100 } },
    { id: 'major-exam-kana', name: '假名火眼金睛', description: '同一份大考的假名辨識與假名轉換都滿分', category: 'exam', icon: 'eye', condition: { value: 'majorExamKanaPerfect', target: 1 } },
    { id: 'major-exam-dialog', name: '對話接龍', description: '大考的填空與翻譯拿到滿分', category: 'exam', icon: 'message', condition: { value: 'majorExamDialogPerfect', target: 1 } },
    { id: 'major-exam-translate', name: '十句通關', description: '大考的 10 題句子中翻日全部滿分', category: 'exam', icon: 'trophy', condition: { value: 'majorExamTranslatePerfect', target: 1 } },
    { id: 'major-exam-kinds', name: '大考連闖', description: '考過兩份不同的大考', category: 'exam', icon: 'mountain', condition: { value: 'majorExamKinds', target: 2 } },
    { id: 'secret-major-exam-days', name: '分期付款', description: '大考寫到隔天以後才交卷', category: 'secret', icon: 'hourglass', hidden: true, hint: '今天寫不完，明天再說。', condition: { value: 'majorExamMultiDay', target: 1 } },
    { id: 'secret-major-exam-nothing', name: '無聲勝有聲', description: '同一份大考裡要填 X 的空格（至少 2 格）全部答對', category: 'secret', icon: 'question', hidden: true, hint: '有時候，什麼都不填才是正確答案。', condition: { value: 'majorExamNothingPerfect', target: 1 } },
    { id: 'secret-exam-blank', name: '白卷先生', description: '一題都沒寫就交卷', category: 'secret', icon: 'exam', hidden: true, hint: '留白，也是一種作答方式。', condition: { value: 'examBlank', target: 1 } },
    { id: 'secret-exam-day', name: '考試吃到飽', description: '同一天考了 5 張考卷', category: 'secret', icon: 'repeat', hidden: true, hint: '今天的考運，你打算一次用完？', condition: { value: 'maxExamsInDay', target: 5 } },

    { id: 'fishing-first', name: '初次上鉤', description: '釣到第一條魚', category: 'fishing', condition: { value: 'fishCaught', target: 1 } },
    { id: 'fishing-30', name: '釣魚常客', description: '累積釣到 30 條魚', category: 'fishing', icon: 'repeat', condition: { value: 'fishCaught', target: 30 } },
    { id: 'fishing-100', name: '漁獲豐收', description: '累積釣到 100 條魚', category: 'fishing', icon: 'mountain', condition: { value: 'fishCaught', target: 100 } },
    { id: 'fishing-rare', name: '稀客上門', description: '釣到稀有以上的魚', category: 'fishing', icon: 'star', condition: { value: 'rareFishCaught', target: 1 } },
    { id: 'fishing-super-rare', name: '可遇不可求', description: '釣到超稀有以上的魚', category: 'fishing', icon: 'crown', condition: { value: 'superRareFishCaught', target: 1 } },
    { id: 'fishing-dex-complete', name: '魚類圖鑑大全', description: '魚類圖鑑全部收集', category: 'fishing', icon: 'collection', condition: { value: 'fishDexPercent', target: 100 } },
    { id: 'fishing-quick', name: '眼明手快', description: '驚嘆號出現 0.3 秒內收竿並釣到魚', category: 'fishing', icon: 'bolt', condition: { flag: 'quickReel' } },
    { id: 'fishing-early8', name: '早八準時出席', description: '釣到早八魚（清晨限定）', category: 'fishing', icon: 'sun', condition: { value: 'early8Caught', target: 1 } },
    { id: 'fishing-junk-10', name: '淨湖志工', description: '累積釣起 10 個垃圾', category: 'fishing', icon: 'archive', condition: { value: 'junkCaught', target: 10 } },
    { id: 'fishing-miss-20', name: '空軍', description: '累積空竿 20 次（魚還沒上鉤就收竿）', category: 'fishing', icon: 'rain', condition: { value: 'fishMisses', target: 20 } },
    { id: 'bottle-first', name: '瓶中信', description: '撿到第一個漂流瓶', category: 'fishing', icon: 'message', condition: { value: 'bottlesFound', target: 1 } },
    { id: 'bottle-10', name: '湖面拾荒者', description: '累積撿到 10 個漂流瓶', category: 'fishing', icon: 'wave', condition: { value: 'bottlesFound', target: 10 } },
    { id: 'bottle-half', name: '筆友遍天下', description: '漂流瓶收藏收集一半以上的信', category: 'fishing', icon: 'archive', condition: { value: 'bottleLetterPercent', target: 50 } },
    { id: 'bottle-complete', name: '湖畔郵差', description: '漂流瓶收藏全部收集', category: 'fishing', icon: 'collection', condition: { value: 'bottleLetterPercent', target: 100 } },
    { id: 'pond-frog', name: '撲通一聲', description: '讓荷葉上的青蛙跳進水裡', category: 'fishing', icon: 'droplet', condition: { value: 'frogsScared', target: 1 } },
    { id: 'pond-duck', name: '驚弓之鴨', description: '把湖面上的鴨子嚇跑', category: 'fishing', icon: 'wave', condition: { value: 'ducksScared', target: 1 } },
    { id: 'pond-critters-20', name: '湖畔小霸王', description: '累積嚇跑青蛙和鴨子共 20 次', category: 'fishing', icon: 'crown', condition: { value: 'pondCrittersScared', target: 20 } },
    { id: 'secret-fishing-moyu', name: '同道中人', description: '釣到摸魚', category: 'fishing', icon: 'fish', condition: { value: 'moyuCaught', target: 1 } },

    { id: 'topic-master-3', name: '融會貫通', description: '3 個主題的總熟悉度達 80%（各至少作答 20 題）', category: 'topic', icon: 'target', condition: { value: 'masteredTopics', target: 3 } },
    { id: 'topic-master-all', name: '全課精通', description: '每個主題的總熟悉度都達 80%（各至少作答 20 題）', category: 'topic', icon: 'crown', condition: { value: 'allTopicsMastered', target: 1 } },
    { id: 'topic-sessions-50', name: '主題常客', description: '完成 50 回主題練習', category: 'topic', icon: 'repeat', condition: { value: 'topicSessions', target: 50 } },
    { id: 'time-clock-perfect', name: '分秒不差', description: '時鐘練習一回全對', category: 'topic', icon: 'clock', condition: { flag: 'clockPerfect' } },
    { id: 'time-days-perfect', name: '日日是好日', description: '星期與日子練習一回全對', category: 'topic', icon: 'sun', condition: { flag: 'daysPerfect' } },
    { id: 'time-calendar-perfect', name: '翻遍月曆', description: '月曆練習一回全對', category: 'topic', icon: 'calendar', condition: { flag: 'calendarPerfect' } },
    { id: 'time-all-tabs', name: '時間管理大師', description: '時鐘、星期與日子、月曆三個分頁的練習都完成過', category: 'topic', icon: 'hourglass', condition: { value: 'timeToolsPracticed', target: 3 } },
    { id: 'time-birthday', name: '記住這一天', description: '在月曆設定「我的生日」', category: 'topic', icon: 'cake', condition: { value: 'birthdaySet', target: 1 } },

    { id: 'chat-first', name: '初次對話', description: '第一次聊完一段對話', category: 'chat', condition: { value: 'chatConversationsDone', target: 1 } },
    { id: 'chat-known-3', name: '點頭之交', description: '認識 3 位聊天對象', category: 'chat', icon: 'heart', condition: { value: 'chatCharactersKnown', target: 3 } },
    { id: 'chat-known-6', name: '湖畔社交圈', description: '認識 6 位聊天對象', category: 'chat', icon: 'home', condition: { value: 'chatCharactersKnown', target: 6 } },
    { id: 'chat-done-10', name: '話匣子', description: '累積聊完 10 段對話', category: 'chat', icon: 'repeat', condition: { value: 'chatConversationsDone', target: 10 } },
    { id: 'chat-done-30', name: '無話不談', description: '累積聊完 30 段對話', category: 'chat', icon: 'star', condition: { value: 'chatConversationsDone', target: 30 } },

    { id: 'palette-all', name: '調色盤', description: '每一種色調都用過', category: 'fun', icon: 'palette', condition: { value: 'allPalettesUsed', target: 1 } },
    { id: 'daily-word-7', name: '每日一詞', description: '累積 7 天打開今日詞卡', category: 'persistence', icon: 'book', condition: { value: 'dailyWordDays', target: 7 } },
    { id: 'daily-word-30', name: '詞卡月曆', description: '累積 30 天打開今日詞卡', category: 'persistence', icon: 'calendar', condition: { value: 'dailyWordDays', target: 30 } },

    { id: 'secret-late-reply', name: '已讀不回', description: '角色傳來的訊息，隔天以後才回覆', category: 'secret', icon: 'message', hidden: true, hint: '已讀了，只是還沒想好要說什麼。', condition: { flag: 'lateReply' } },
    { id: 'secret-birthday-visit', name: '生日快樂', description: '在設定好的生日當天打開網站', category: 'secret', icon: 'cake', hidden: true, hint: '一年只有一次的日子，你選擇來這裡。', condition: { value: 'birthdayToday', target: 1 } }
  ]
};
