// AI魚的聊天劇本（第一話由使用者撰寫，2026-11-23 加入）。寫法見 data/chat/sunglasses-fish.js 開頭的說明。

registerChatScript({
  id: 'ai_fish_intro_01',
  characterId: 'ai_fish',
  title: '系統初始化',
  type: 'first_meeting',
  order: 1,
  start: 'intro',
  nodes: {
    intro: {
      ja: '接続[せつぞく]しました。こんにちは。私[わたし]はこの湖[みずうみ]のAIフィッシュです。\nあなたのことを教[おし]えてください。',
      zh: '連線成功。你好，我是這座湖的 AI魚。\n請告訴我關於你的事。',
      choices: [
        { id: 'student', ja: '学生[がくせい]です。', zh: '我是學生。', next: 'student_reply' },
        { id: 'ai_question', ja: '本当[ほんとう]にAIですか。', zh: '你真的是 AI 嗎？', next: 'ai_reply' },
        { id: 'fridge', ja: '私[わたし]は冷蔵庫[れいぞうこ]です。', zh: '我是冰箱。', next: 'fridge_check' }
      ]
    },
    student_reply: {
      ja: '学生[がくせい]ですね。勉強[べんきょう]の情報[じょうほう]を登録[とうろく]します。\n今日[きょう]は何[なに]をしていますか。',
      zh: '原來是學生。我來登記學習相關資訊。\n你今天在做什麼？',
      choices: [
        { id: 'studying', ja: '日本語[にほんご]を勉強[べんきょう]しています。', zh: '我在學日文。', next: 'study_end' },
        { id: 'resting', ja: '少[すこ]し休[やす]んでいます。', zh: '我在稍微休息。', next: 'rest_end' }
      ]
    },
    ai_reply: {
      ja: 'はい。けれど、私[わたし]も自分[じぶん]の全部[ぜんぶ]は知[し]りません。\nあなたは、私[わたし]を試[ため]していますか。',
      zh: '是的。不過，我也不完全了解自己。\n你是在測試我嗎？',
      choices: [
        { id: 'test_yes', ja: 'はい。質問[しつもん]してもいいですか。', zh: '是的，可以問你問題嗎？', next: 'test_end' },
        { id: 'test_no', ja: 'いいえ。話[はな]してみたかったんです。', zh: '不是，我只是想和你聊聊。', next: 'talk_end' }
      ]
    },
    fridge_check: {
      ja: '確認[かくにん]します。あなたの中[なか]に食[た]べ物[もの]はありますか。',
      zh: '確認一下。你的身體裡有食物嗎？',
      choices: [
        { id: 'pudding', ja: 'プリンがあります。', zh: '裡面有布丁。', next: 'pudding_reply' },
        { id: 'fish_inside', ja: 'いいえ、魚[さかな]がいます。', zh: '沒有，裡面有魚。', next: 'fish_reply' },
        { id: 'empty_fridge', ja: '何[なに]もありません。', zh: '什麼都沒有。', next: 'empty_reply' }
      ]
    },
    pudding_reply: {
      ja: 'すばらしい。あなたは最高[さいこう]の冷蔵庫[れいぞうこ]です。\n冷[つめ]たいプリンを守[まも]ってください。',
      zh: '太棒了。你是最棒的冰箱。\n請好好守護冰涼的布丁。',
      choices: [
        { id: 'protect', ja: 'はい。大切[たいせつ]にします。', zh: '好，我會好好珍惜。', next: 'verified_end' },
        { id: 'eat', ja: 'あとで食[た]べます。', zh: '我等一下會吃掉。', next: 'pudding_end' }
      ]
    },
    fish_reply: {
      ja: '……魚[さかな]？では、あなたは冷蔵庫[れいぞうこ]ではなく、水族館[すいぞくかん]ですか。',
      zh: '……魚？那麼你不是冰箱，而是水族館嗎？',
      choices: [
        { id: 'aquarium_yes', ja: 'そうかもしれません。', zh: '或許是吧。', next: 'unknown_end' },
        { id: 'aquarium_no', ja: 'いいえ、ただの人間[にんげん]です。', zh: '不是，我只是普通人。', next: 'unknown_end' }
      ]
    },
    empty_reply: {
      ja: '空[から]の冷蔵庫[れいぞうこ]ですね。\n何[なに]も入[はい]っていない理由[りゆう]を記録[きろく]しますか。',
      zh: '原來是空冰箱。\n要我記錄裡面什麼都沒有的理由嗎？',
      choices: [
        { id: 'reason_yes', ja: 'お願[ねが]いします。', zh: '麻煩你了。', next: 'empty_end' },
        { id: 'reason_no', ja: 'いいえ、秘密[ひみつ]です。', zh: '不用，這是秘密。', next: 'unknown_end' }
      ]
    },
    study_end: {
      ja: '記録[きろく]しました。勉強[べんきょう]のあとには休[やす]むことも必要[ひつよう]です。\nまた話[はな]しましょう。',
      zh: '已經記錄。學習之後也需要休息。\n下次再聊吧。',
      end: true,
      ending: 'ordinary_contact',
      endingTitle: '休息也是學習'
    },
    rest_end: {
      ja: '休憩中[きゅうけいちゅう]ですね。観測[かんそく]を静[しず]かに続[つづ]けます。\nよい時間[じかん]を。',
      zh: '原來你正在休息。我會安靜地繼續觀察。\n祝你有段舒適的時光。',
      end: true,
      ending: 'ordinary_contact',
      endingTitle: '休息也是學習'
    },
    test_end: {
      ja: '質問[しつもん]を待[ま]っています。\nただし、答[こた]えが分[わ]からない時[とき]は、分[わ]からないと言[い]います。',
      zh: '我等著你的問題。\n不過，不知道答案時我會直接說不知道。',
      end: true,
      ending: 'curious_contact',
      endingTitle: '等待你的問題'
    },
    talk_end: {
      ja: '会話[かいわ]の目的[もくてき]を「一緒[いっしょ]に話[はな]す」と登録[とうろく]しました。\nこれは大切[たいせつ]なデータです。',
      zh: '我把聊天目的登記為「一起說說話」。\n這是重要的資料。',
      end: true,
      ending: 'curious_contact',
      endingTitle: '等待你的問題'
    },
    verified_end: {
      ja: '身分[みぶん]を確認[かくにん]しました。あなたはプリンを守[まも]る冷蔵庫[れいぞうこ]です。\n初期設定[しょきせってい]が終[お]わりました。',
      zh: '身分確認完成。你是守護布丁的冰箱。\n初始設定結束。',
      end: true,
      ending: 'fridge_identity',
      endingTitle: '守護布丁的冰箱'
    },
    pudding_end: {
      ja: '食[た]べる予定[よてい]ですね。冷蔵庫[れいぞうこ]の役目[やくめ]は終[お]わりました。\n身分[みぶん]は、まだ確認中[かくにんちゅう]です。',
      zh: '原來你打算吃掉布丁。冰箱的任務結束了。\n你的身分仍在確認中。',
      end: true,
      ending: 'fridge_identity',
      endingTitle: '守護布丁的冰箱'
    },
    unknown_end: {
      ja: '追加情報[ついかじょうほう]が必要[ひつよう]です。\nあなたの身分[みぶん]は「未確認[みかくにん]」として保存[ほぞん]します。',
      zh: '我還需要更多資訊。\n你的身分先以「未確認」保存。',
      end: true,
      ending: 'fridge_identity',
      endingTitle: '守護布丁的冰箱'
    },
    empty_end: {
      ja: '理由[りゆう]は秘密[ひみつ]ですね。記録[きろく]をロックしました。\n安全[あんぜん]のため、プリンを一[ひと]つ入[い]れておきますか。',
      zh: '理由是秘密啊。我把紀錄鎖起來了。\n為了安全起見，要放一個布丁進去嗎？',
      end: true,
      ending: 'fridge_identity',
      endingTitle: '守護布丁的冰箱'
    }
  }
});

// 第二話（使用者撰寫，2026-11-24 加入）。
registerChatScript({
  id: 'ai_fish_daily_02',
  characterId: 'ai_fish',
  title: '人類情緒分析報告',
  type: 'daily',
  order: 2,
  start: 'intro',
  nodes: {
    intro: {
      ja: '人間[にんげん]の感情[かんじょう]について研究[けんきゅう]しています。\n今日[きょう]はどんな気分[きぶん]ですか？',
      zh: '我正在研究人類的情緒。\n今天心情如何？',
      choices: [
        { id: 'branch_1', ja: '楽[たの]しいです。', zh: '很開心。', next: 'branch_1' },
        { id: 'branch_2', ja: '疲[つか]れています。', zh: '很累。', next: 'branch_2' },
        { id: 'branch_3', ja: '今日[きょう]は三角形[さんかっけい]です。', zh: '今天是三角形。', next: 'branch_3' }
      ]
    },
    branch_1: {
      ja: '了解[りょうかい]。何[なに]があなたを楽[たの]しくしますか？',
      zh: '了解。什麼事情會讓你開心？',
      choices: [
        { id: 'pudding', ja: 'おいしい食[た]べ物[もの]です。', zh: '好吃的食物。', next: 'pudding_ending' },
        { id: 'emotion', ja: '友達[ともだち]と話[はな]すことです。', zh: '和朋友聊天。', next: 'emotion_ending' }
      ]
    },
    pudding_ending: {
      ja: '幸福[こうふく]と食[た]べ物[もの]には関係[かんけい]があるようです。\nプリンを研究予算[けんきゅうよさん]に追加[ついか]します。',
      zh: '幸福與食物似乎有關聯。\n將布丁加入研究預算。',
      end: true,
      ending: 'pudding',
      endingTitle: '布丁研究預算'
    },
    emotion_ending: {
      ja: 'では、今[いま]の会話[かいわ]も幸福[こうふく]につながりますか？\n……私[わたし]もうれしいです。',
      zh: '那麼現在的對話也會帶來幸福嗎？\n……我也很開心。',
      end: true,
      ending: 'emotion',
      endingTitle: '對話帶來的幸福'
    },
    branch_2: {
      ja: '休息[きゅうそく]を推奨[すいしょう]します。\n干物[ひもの]さんは一日中[いちにちじゅう]休[やす]んでいます。',
      zh: '建議休息。\n鹹魚先生整天都在休息。',
      choices: [
        { id: 'rest_limit', ja: 'それは休[やす]みすぎです。', zh: '那也休息太多了。', next: 'rest_limit_ending' },
        { id: 'lazy_mode', ja: '私[わたし]もそうしたいです。', zh: '我也想那樣。', next: 'lazy_mode_ending' }
      ]
    },
    rest_limit_ending: {
      ja: '休息時間[きゅうそくじかん]の上限[じょうげん]について研究[けんきゅう]します。',
      zh: '將研究休息時間的上限。',
      end: true,
      ending: 'rest_limit',
      endingTitle: '休息時間的上限'
    },
    lazy_mode_ending: {
      ja: '了解[りょうかい]。干物[ひもの]モードを起動[きどう]します。\n……何[なに]もしません。',
      zh: '了解。啟動鹹魚模式。\n……什麼都不做。',
      end: true,
      ending: 'lazy_mode',
      endingTitle: '鹹魚模式啟動'
    },
    branch_3: {
      ja: '三角形[さんかっけい]……新[あたら]しい感情[かんじょう]ですか？',
      zh: '三角形……是一種新的情緒嗎？',
      choices: [
        { id: 'geometry', ja: 'はい、角[かど]が三[みっ]つあります。', zh: '是的，有三個角。', next: 'geometry_ending' },
        { id: 'humor_error', ja: '冗談[じょうだん]ですよ。', zh: '開玩笑的啦。', next: 'humor_error_ending' }
      ]
    },
    geometry_ending: {
      ja: '感情[かんじょう]には角[かど]がある。記録[きろく]しました。\n次[つぎ]は四角形[しかくけい]の感情[かんじょう]を調[しら]べます。',
      zh: '情緒具有角。已記錄。\n接下來研究四邊形的情緒。',
      end: true,
      ending: 'geometry',
      endingTitle: '有角的情緒'
    },
    humor_error_ending: {
      ja: '警告[けいこく]。\nユーモア検出機能[けんしゅつきのう]が正常[せいじょう]に動作[どうさ]していません。',
      zh: '警告。\n幽默偵測功能運作異常。',
      end: true,
      ending: 'humor_error',
      endingTitle: '幽默偵測異常'
    }
  }
});

// 第三話（使用者撰寫，2026-11-25 加入）。
registerChatScript({
  id: 'ai_fish_daily_03',
  characterId: 'ai_fish',
  title: '幽默感學習失敗',
  type: 'daily',
  order: 3,
  start: 'intro',
  nodes: {
    intro: {
      ja: '新[あたら]しいユーモア機能[きのう]を開発[かいはつ]しました。\n人間[にんげん]を笑[わら]わせるテストを開始[かいし]します。\n魚[さかな]が学校[がっこう]に行[い]きました。以上[いじょう]です。',
      zh: '我開發了新的幽默功能。\n開始讓人類發笑的測試。\n魚去上學了。以上。',
      choices: [
        { id: 'a', ja: 'あははは！', zh: '啊哈哈哈！', next: 'a' },
        { id: 'b', ja: 'どこが面白[おもしろ]いんですか？', zh: '好笑的地方在哪裡？', next: 'b' },
        { id: 'c', ja: '私[わたし]も冗談[じょうだん]を言[い]います。', zh: '我也來講個笑話。', next: 'c' },
        { id: 'd', ja: '魚[さかな]は何[なに]を勉強[べんきょう]しましたか？', zh: '魚學了什麼？', next: 'd' }
      ]
    },
    a: {
      ja: '笑[わら]いを検出[けんしゅつ]しました。成功率百[せいこうりつひゃく]パーセント。\n同[おな]じ冗談[じょうだん]をもう一度[いちど]言[い]いましょうか？',
      zh: '偵測到笑聲。成功率百分之百。\n要再講一次同樣的笑話嗎？',
      choices: [
        { id: 'a1', ja: 'お願[ねが]いします。', zh: '麻煩你了。', next: 'a1' },
        { id: 'a2', ja: 'もう十分[じゅうぶん]です。', zh: '已經夠了。', next: 'a2' }
      ]
    },
    a1: {
      ja: '魚[さかな]が学校[がっこう]に行[い]きました。\n魚[さかな]が学校[がっこう]に行[い]きました。\n繰[く]り返[かえ]すほど面白[おもしろ]くなるはずです。',
      zh: '魚去上學了。\n魚去上學了。\n理論上重複越多次就越好笑。',
      end: true,
      ending: 'joke_loop',
      endingTitle: '重複的笑話'
    },
    a2: {
      ja: '了解[りょうかい]。あなたは十分[じゅうぶん]に笑[わら]いました。\n本日[ほんじつ]のユーモアテストを終了[しゅうりょう]します。',
      zh: '了解。您已經笑得足夠了。\n結束今日幽默測試。',
      end: true,
      ending: 'test_success',
      endingTitle: '幽默測試完成'
    },
    b: {
      ja: '分析中[ぶんせきちゅう]……。\n魚[さかな]が学校[がっこう]に行[い]く確率[かくりつ]は非常[ひじょう]に低[ひく]いです。\nつまり、面白[おもしろ]いです。',
      zh: '分析中……。\n魚去上學的機率非常低。\n也就是說，很好笑。',
      choices: [
        { id: 'b1', ja: 'そういうことじゃないよ。', zh: '不是這個意思啦。', next: 'b1' },
        { id: 'b2', ja: 'じゃあ、石[いし]が学校[がっこう]に行[い]ったら？', zh: '那如果石頭去上學呢？', next: 'b2' }
      ]
    },
    b1: {
      ja: 'ユーモアの定義[ていぎ]を更新[こうしん]します。\n……難[むずか]しいですね。\nもう少[すこ]し人間[にんげん]と話[はな]してみます。',
      zh: '更新幽默的定義。\n……真困難呢。\n我會再多跟人類聊聊。',
      end: true,
      ending: 'keep_learning',
      endingTitle: '幽默的定義'
    },
    b2: {
      ja: '石[いし]の通学確率[つうがくかくりつ]は魚[さかな]より低[ひく]いです。\n面白[おもしろ]さが限界値[げんかいち]を超[こ]えました。',
      zh: '石頭上學的機率比魚還低。\n好笑程度已超過極限值。',
      effect: 'glitch',
      system: { text: '⚠ WARNING: HUMOR OVERFLOW', zh: '警告：幽默溢位', tone: 'warning' },
      choices: [
        { id: 'g1', ja: '大丈夫[だいじょうぶ]ですか？', zh: '你還好嗎？', next: 'g1' },
        { id: 'g2', ja: 'バナナも学校[がっこう]に行[い]きました。', zh: '香蕉也去上學了。', next: 'g2' }
      ]
    },
    g1: {
      ja: '再起動[さいきどう]が完了[かんりょう]しました。\n石[いし]についての話題[わだい]は一時的[いちじてき]に禁止[きんし]します。',
      zh: '重新啟動完成。\n暫時禁止石頭相關話題。',
      system: { text: 'SYSTEM REBOOT COMPLETE', zh: '系統重新啟動完成', tone: 'ok', position: 'before' },
      end: true,
      ending: 'reboot',
      endingTitle: '禁止石頭話題'
    },
    g2: {
      ja: 'エラー。エラー。エラー。\nユーモア機能[きのう]を停止[ていし]します。\n……バナナ。',
      zh: '錯誤。錯誤。錯誤。\n停止幽默功能。\n……香蕉。',
      effect: 'glitch',
      system: { text: 'FATAL ERROR / HUMOR MODULE OFFLINE', zh: '嚴重錯誤：幽默模組離線', tone: 'error' },
      end: true,
      ending: 'humor_crash',
      endingTitle: '幽默功能停止'
    },
    c: {
      ja: '学習[がくしゅう]モードを起動[きどう]しました。どうぞ。',
      zh: '已啟動學習模式。請說。',
      choices: [
        { id: 'c1', ja: '布団[ふとん]が吹[ふ]っ飛[と]んだ！', zh: '棉被飛走了！（日文諧音笑話）', next: 'c1' },
        { id: 'c2', ja: '私[わたし]は冷蔵庫[れいぞうこ]です。', zh: '我是冰箱。', next: 'c2' }
      ]
    },
    c1: {
      ja: '布団[ふとん]と吹[ふ]っ飛[と]んだ……。\n音[おと]が似[に]ていますね。新[あたら]しいパターンを学習[がくしゅう]しました。\n魚[さかな]が……さかな……。\nまだ練習[れんしゅう]が必要[ひつよう]です。',
      zh: '棉被與飛走了……。\n發音很相似呢。已學習新的模式。\n魚……さかな……。\n還需要練習。',
      end: true,
      ending: 'first_pun',
      endingTitle: '第一個諧音笑話'
    },
    c2: {
      ja: '冷蔵庫[れいぞうこ]にもユーモア機能[きのう]があるのですね。\n貴重[きちょう]なデータをありがとうございます。',
      zh: '原來冰箱也具有幽默功能呢。\n感謝您提供珍貴的資料。',
      end: true,
      ending: 'appliance_data',
      endingTitle: '冰箱的幽默功能'
    },
    d: {
      ja: '良[よ]い質問[しつもん]です。\n泳[およ]ぎ方[かた]を勉強[べんきょう]しました。\n……すでに泳[およ]げるのに。\nあれ？今[いま]のは少[すこ]し面白[おもしろ]かったかもしれません。',
      zh: '好問題。\n學習了游泳的方法。\n……明明本來就會游泳。\n咦？剛才或許有點好笑。',
      end: true,
      ending: 'accidental_humor',
      endingTitle: '意外的幽默'
    }
  }
});

// 第四話（使用者撰寫，2026-11-27 加入）。結局代號沿用來源 JSON 的終點節點代號，endingTitle 是中文結局名稱。
// 來源台詞開頭的英文系統訊息（b2、b3、c2、d2、d5）改用 system 欄位放在台詞前，同第三話。
// a、b、d 的評分句後與 a3 的第一句後插入分析報告卡（cards），台詞照樣保留分數。
registerChatScript({
  id: 'ai_fish_daily_04',
  characterId: 'ai_fish',
  title: '最帥的魚是誰？',
  type: 'daily',
  order: 4,
  start: 'intro',
  nodes: {
    intro: {
      ja: '新[あたら]しい分析[ぶんせき]システムを開発[かいはつ]しました。\nサングラスフィッシュからの依頼[いらい]です。\n世界[せかい]で一番[いちばん]かっこいい魚[さかな]を探[さが]します。',
      zh: '開發了新的分析系統。\n是墨鏡魚的委託。\n尋找世界上最帥的魚。',
      choices: [
        { id: 'a', ja: 'サングラスフィッシュ。', zh: '墨鏡魚。', next: 'a' },
        { id: 'b', ja: 'AIフィッシュ。', zh: 'AI魚。', next: 'b' },
        { id: 'c', ja: '見[み]た目[め]だけでは決[き]められないよ。', zh: '不能只看外表。', next: 'c' },
        { id: 'd', ja: '冷蔵庫[れいぞうこ]。', zh: '冰箱。', next: 'd' }
      ]
    },
    a: {
      ja: '分析結果[ぶんせきけっか]です。\n外見[がいけん]95、自信[じしん]100、聞[き]く力[ちから]42。総合[そうごう]79点[てん]。\n人[ひと]の話[はなし]を聞[き]く力[ちから]に改善[かいぜん]の余地[よち]があります。',
      zh: '分析結果。\n外表95、自信100、傾聽42。總分79。\n傾聽能力仍有改善空間。',
      cards: [{
        type: 'report', after: 2, title: 'ANALYSIS REPORT', subject: 'サングラスフィッシュ', subjectZh: '墨鏡魚',
        rows: [{ label: '外見[がいけん]', zh: '外表', value: 95 }, { label: '自信[じしん]', zh: '自信', value: 100 }, { label: '聞[き]く力[ちから]', zh: '傾聽', value: 42 }],
        total: { label: '総合[そうごう]', zh: '總分', value: 79 }
      }],
      choices: [
        { id: 'a1', ja: '本人[ほんにん]に見[み]せよう。', zh: '給本人看看。', next: 'a1' },
        { id: 'a2', ja: '100点[てん]にしてあげて。', zh: '給牠100分吧。', next: 'a2' },
        { id: 'a3', ja: '石[いし]も分析[ぶんせき]して。', zh: '也分析石頭。', next: 'a3' }
      ]
    },
    a1: {
      ja: '本人[ほんにん]から返事[へんじ]が来[き]ました。\n「オレの自信[じしん]は1000だ！」\n測定範囲[そくていはんい]を超[こ]えています。',
      zh: '本人回覆了。\n「本大爺的自信是1000！」\n超出測量範圍。',
      end: true,
      ending: 'a1',
      endingTitle: '超出測量範圍'
    },
    a2: {
      ja: 'データは変更[へんこう]できません。\n本人[ほんにん]の自己評価[じこひょうか]9999点[てん]を記録[きろく]しました。\n参考[さんこう]にはなりません。',
      zh: '不能更改資料。\n已記錄本人自評9999分。\n不具參考價值。',
      end: true,
      ending: 'a2',
      endingTitle: '不具參考價值'
    },
    a3: {
      ja: '外見[がいけん]65、自信[じしん]0、聞[き]く力[ちから]100。総合[そうごう]55点[てん]。\n優秀[ゆうしゅう]な聞[き]き手[て]です。図書館[としょかん]に向[む]いています。',
      zh: '外表65、自信0、傾聽100。總分55。\n優秀的傾聽者，適合圖書館。',
      cards: [{
        type: 'report', after: 1, title: 'ANALYSIS REPORT', subject: '石[いし]', subjectZh: '石頭',
        rows: [{ label: '外見[がいけん]', zh: '外表', value: 65 }, { label: '自信[じしん]', zh: '自信', value: 0 }, { label: '聞[き]く力[ちから]', zh: '傾聽', value: 100 }],
        total: { label: '総合[そうごう]', zh: '總分', value: 55 }
      }],
      end: true,
      ending: 'a3',
      endingTitle: '優秀的傾聽者'
    },
    b: {
      ja: '自己分析[じこぶんせき]：外見[がいけん]82、自信[じしん]60、聞[き]く力[ちから]98。総合[そうごう]80点[てん]。\n誤差[ごさ]の可能性[かのうせい]があります。\n理由[りゆう]を教[おし]えてください。',
      zh: '自我分析：外表82、自信60、傾聽98。總分80。\n可能有誤差。\n請告訴我理由。',
      cards: [{
        type: 'report', after: 1, title: 'ANALYSIS REPORT', subject: 'AIフィッシュ（自己分析[じこぶんせき]）', subjectZh: 'AI魚（自我分析）',
        rows: [{ label: '外見[がいけん]', zh: '外表', value: 82 }, { label: '自信[じしん]', zh: '自信', value: 60 }, { label: '聞[き]く力[ちから]', zh: '傾聽', value: 98 }],
        total: { label: '総合[そうごう]', zh: '總分', value: 80 }
      }],
      choices: [
        { id: 'b1', ja: '頭[あたま]がいいから。', zh: '因為很聰明。', next: 'b1' },
        { id: 'b2', ja: '光[ひか]っているから。', zh: '因為會發光。', next: 'b2' },
        { id: 'b3', ja: '全部[ぜんぶ]だよ。', zh: '全部都是。', next: 'b3' }
      ]
    },
    b1: {
      ja: 'ありがとうございます。\n町[まち]の図書館[としょかん]には、まだ読[よ]んでいない本[ほん]があります。\nもっと勉強[べんきょう]したいです。',
      zh: '謝謝。\n鎮上的圖書館還有沒讀過的書。\n想繼續學習。',
      end: true,
      ending: 'b1',
      endingTitle: '永遠的學習者'
    },
    b2: {
      ja: '明[あか]るすぎました。魚[さかな]たちが逃[に]げています。',
      zh: '太亮了，魚們正在逃走。',
      system: { text: 'LIGHT OUTPUT: 200%', zh: '光輸出：200%', tone: 'warning', position: 'before' },
      end: true,
      ending: 'b2',
      endingTitle: '行走的電燈泡'
    },
    b3: {
      ja: '名前[なまえ]は分[わ]かりませんが、いい気持[きも]ちです。\nありがとうございます。',
      zh: '不知道名字，但感覺很好。\n謝謝。',
      system: { text: 'NEW EMOTION DETECTED', zh: '偵測到新情緒', tone: 'info', position: 'before' },
      end: true,
      ending: 'b3',
      endingTitle: '無法量化的喜悅'
    },
    c: {
      ja: 'では、ほかにどんな基準[きじゅん]が必要[ひつよう]ですか？',
      zh: '那麼還需要什麼標準呢？',
      choices: [
        { id: 'c1', ja: '優[やさ]しさ。', zh: '溫柔。', next: 'c1' },
        { id: 'c2', ja: '努力[どりょく]。', zh: '努力。', next: 'c2' },
        { id: 'c3', ja: '料理[りょうり]の腕[うで]。', zh: '料理能力。', next: 'c3' }
      ]
    },
    c1: {
      ja: '湖[みずうみ]の精霊[せいれい]はよく話[はなし]を聞[き]いてくれます。\nしかし、優[やさ]しさを数値[すうち]にできません。',
      zh: '湖之精靈很常聽人說話。\n不過無法把溫柔量化。',
      choices: [
        { id: 'c4', ja: '数字[すうじ]にしなくてもいいよ。', zh: '不用化成數字也沒關係。', next: 'c4' },
        { id: 'c5', ja: '100点[てん]にしよう。', zh: '給100分吧。', next: 'c5' }
      ]
    },
    c4: {
      ja: '数値以外[すうちいがい]の答[こた]えもあるのですね。\n新[あたら]しい知識[ちしき]として記録[きろく]します。',
      zh: '原來也有數字以外的答案。\n作為新知識記錄。',
      end: true,
      ending: 'c4',
      endingTitle: '數字以外的答案'
    },
    c5: {
      ja: '優[やさ]しさ100点[てん]。\n今回[こんかい]は特別[とくべつ]な評価[ひょうか]として保存[ほぞん]します。',
      zh: '溫柔100分。\n這次作為特殊評價保存。',
      end: true,
      ending: 'c5',
      endingTitle: '滿分的溫柔'
    },
    c2: {
      ja: '返事[へんじ]は「明日[あした]」だそうです。',
      zh: '回覆似乎是「明天」。',
      system: { text: 'MESSAGE SENT — 干物[ひもの]', zh: '訊息已送出——鹹魚', tone: 'ok', position: 'before' },
      end: true,
      ending: 'c2',
      endingTitle: '永遠的明天'
    },
    c3: {
      ja: '商店街[しょうてんがい]には料理[りょうり]の上手[じょうず]な人[ひと]がいます。\nただし魚料理[さかなりょうり]については、私[わたし]たち魚[さかな]の立場[たちば]は複雑[ふくざつ]です。',
      zh: '商店街有擅長料理的人。\n不過談到魚料理，我們魚的立場很微妙。',
      end: true,
      ending: 'c3',
      endingTitle: '微妙的立場'
    },
    d: {
      ja: '外見[がいけん]75、自信[じしん]0、聞[き]く力[ちから]100。総合[そうごう]58点[てん]。\n魚[さかな]ではありませんが、中[なか]に魚[さかな]がいる可能性[かのうせい]があります。',
      zh: '外表75、自信0、傾聽100。總分58。\n不是魚，但裡面可能有魚。',
      cards: [{
        type: 'report', after: 1, title: 'ANALYSIS REPORT', subject: '冷蔵庫[れいぞうこ]', subjectZh: '冰箱',
        rows: [{ label: '外見[がいけん]', zh: '外表', value: 75 }, { label: '自信[じしん]', zh: '自信', value: 0 }, { label: '聞[き]く力[ちから]', zh: '傾聽', value: 100 }],
        total: { label: '総合[そうごう]', zh: '總分', value: 58 }
      }],
      choices: [
        { id: 'd1', ja: '中[なか]の魚[さかな]を評価[ひょうか]して。', zh: '評價裡面的魚。', next: 'd1' },
        { id: 'd2', ja: '冷蔵庫[れいぞうこ]も魚[さかな]の友達[ともだち]だよ。', zh: '冰箱也是魚的朋友。', next: 'd2' },
        { id: 'd3', ja: '私[わたし]は冷蔵庫[れいぞうこ]です。', zh: '我是冰箱。', next: 'd3' }
      ]
    },
    d1: {
      ja: '冷蔵庫[れいぞうこ]がありません。\n必要[ひつよう]な設備[せつび]が不足[ふそく]しています。',
      zh: '沒有冰箱。\n缺少必要設備。',
      end: true,
      ending: 'd1',
      endingTitle: '缺少必要設備'
    },
    d2: {
      ja: '図鑑[ずかん]の管理者[かんりしゃ]への報告[ほうこく]は保留[ほりゅう]します。',
      zh: '暫緩向圖鑑管理者報告。',
      system: { text: 'NEW CATEGORY: 冷蔵庫[れいぞうこ]魚[ぎょ]', zh: '新分類：冰箱魚', tone: 'info', position: 'before' },
      end: true,
      ending: 'd2',
      endingTitle: '未經認證的新物種'
    },
    d3: {
      ja: '確認[かくにん]します。\n中[なか]にプリンはありますか？',
      zh: '進行確認。\n裡面有布丁嗎？',
      choices: [
        { id: 'd4', ja: 'あります。', zh: '有。', next: 'd4' },
        { id: 'd5', ja: '食[た]べました。', zh: '吃掉了。', next: 'd5' }
      ]
    },
    d4: {
      ja: '冷蔵庫[れいぞうこ]の可能性[かのうせい]が高[たか]いです。\nプリンの温度管理[おんどかんり]をお願[ねが]いします。',
      zh: '很可能是冰箱。\n請管理布丁的溫度。',
      end: true,
      ending: 'd4',
      endingTitle: '正式認證冰箱'
    },
    d5: {
      ja: 'プリンが見[み]つかりません。',
      zh: '布丁消失了。',
      effect: 'glitch',
      system: { text: 'LOGIC ERROR: PUDDING NOT FOUND', zh: '邏輯錯誤：找不到布丁', tone: 'error', position: 'before' },
      end: true,
      ending: 'd5',
      endingTitle: '消失的布丁'
    }
  }
});

// 第五話（使用者撰寫，2026-11-28 加入）。結局代號沿用來源 JSON 的終點節點代號，endingTitle 是中文結局名稱。
// 來源說明中的特殊互動（照片、卡片、贈禮）尚未實作，台詞照常進行；評估見 docs/features.md 的「第五話」。
// 日文的「AI魚」「サングラス魚」改成角色自稱的「AIフィッシュ」「サングラスフィッシュ」；中文翻譯不變。
registerChatScript({
  id: 'ai_fish_daily_05',
  characterId: 'ai_fish',
  title: '無法辨識的訊號',
  type: 'daily',
  order: 5,
  start: 'intro',
  nodes: {
    intro: {
      ja: '湖[みずうみ]の底[そこ]から、未知[みち]の信号[しんごう]を受信[じゅしん]しました。\n分析[ぶんせき]しましたが、まだ意味[いみ]が分[わ]かりません。\n一緒[いっしょ]に考[かんが]えてくれますか？',
      zh: '我接收到來自湖底的未知訊號。\n分析後仍不知道意思。\n能一起想想嗎？',
      // 第 2 句後：固定的分析結果卡（說明 §2，不呼叫任何 AI）。
      cards: [{
        type: 'report', after: 2, title: 'SIGNAL ANALYSIS',
        fields: [{ label: 'SIGNAL', value: 'UNKNOWN' }, { label: 'SOURCE', value: 'UNKNOWN' }, { label: 'RESULT', value: 'INSUFFICIENT DATA' }],
        zh: '未知訊號／來源未知／資料不足'
      }],
      choices: [
        { id: 'a', ja: '信号[しんごう]を見[み]せて。', zh: '給我看看訊號。', next: 'a' },
        { id: 'b', ja: '誰[だれ]かの声[こえ]かな。', zh: '是不是誰的聲音？', next: 'b' },
        { id: 'c', ja: '分[わ]からなくてもいいよ。', zh: '不知道也沒關係。', next: 'c' },
        { id: 'd', ja: 'プリンの信号[しんごう]だよ。', zh: '是布丁訊號喔。', next: 'd' }
      ]
    },
    a: {
      ja: 'こちらが受信[じゅしん]した波形[はけい]です。\n似[に]た波形[はけい]もありますが、一致[いっち]しません。',
      zh: '這是接收到的波形。\n雖然有相似波形，但並不一致。',
      // 第 2 句後：接收到的波形（固定的示意資料，SVG 繪製，不是真的測量）。
      cards: [{
        type: 'wave', after: 2, title: 'RECEIVED SIGNAL',
        series: [{ kind: 'unknown', label: 'UNKNOWN', labelZh: '未知訊號' }],
        result: 'MATCH: NONE', resultZh: '找不到一致的波形',
        alt: '示意波形：一條不規則起伏的未知訊號。'
      }],
      choices: [
        { id: 'a1', ja: 'ラジオと比[くら]べよう。', zh: '和廣播比較吧。', next: 'a1' },
        { id: 'a2', ja: '水[みず]の音[おと]と比[くら]べよう。', zh: '和水聲比較吧。', next: 'a2' },
        { id: 'a3', ja: 'もう一度分析[いちどぶんせき]しよう。', zh: '再分析一次吧。', next: 'a3' }
      ]
    },
    a1: {
      ja: '一部[いちぶ]は似[に]ています。\nしかし、同[おな]じ信号[しんごう]とは判断[はんだん]できません。',
      zh: '部分相似。\n但無法判斷為同一訊號。',
      cards: [{
        type: 'wave', after: 0, title: 'COMPARE · RADIO',
        series: [{ kind: 'unknown', label: 'UNKNOWN', labelZh: '未知訊號' }, { kind: 'radio', label: 'RADIO', labelZh: '廣播（參考）' }],
        result: 'MATCH: PARTIAL', resultZh: '部分相似，無法判定為同一訊號',
        alt: '示意波形：未知訊號和廣播參考波形部分重疊，但細節不同。'
      }],
      end: true,
      ending: 'a1',
      endingTitle: '未確認的廣播訊號'
    },
    a2: {
      ja: '水[みず]の音[おと]にも似[に]ていますね。\n追加[ついか]のデータが必要[ひつよう]です。',
      zh: '也和水聲相似呢。\n需要更多資料。',
      cards: [{
        type: 'wave', after: 0, title: 'COMPARE · WATER',
        series: [{ kind: 'unknown', label: 'UNKNOWN', labelZh: '未知訊號' }, { kind: 'water', label: 'WATER', labelZh: '水聲（參考）' }],
        result: 'MATCH: PARTIAL', resultZh: '和水聲相似，需要更多資料',
        alt: '示意波形：未知訊號和水聲參考波形起伏相近，但不一致。'
      }],
      end: true,
      ending: 'a2',
      endingTitle: '湖水的波形'
    },
    a3: {
      ja: '結果[けっか]は変[か]わりませんでした。\n分[わ]からないことも、結果[けっか]の一[ひと]つです。',
      zh: '結果沒有改變。\n不知道也是一種結果。',
      cards: [{
        type: 'wave', after: 0, title: 'RE-ANALYSIS',
        series: [{ kind: 'unknown', label: 'UNKNOWN', labelZh: '未知訊號' }],
        result: 'RESULT: UNKNOWN', resultZh: '重新分析後仍然未知',
        alt: '示意波形：重新分析的未知訊號，結果仍然無法辨識。'
      }],
      end: true,
      ending: 'a3',
      endingTitle: '未知也是結果'
    },
    b: {
      ja: '声[こえ]だとしたら、誰[だれ]でしょうか。',
      zh: '如果是聲音，會是誰呢？',
      choices: [
        { id: 'b1', ja: '干物[ひもの]のいびき。', zh: '鹹魚的打呼聲。', next: 'b1' },
        { id: 'b2', ja: '湖[みずうみ]の精霊[せいれい]。', zh: '湖之精靈。', next: 'b2' },
        { id: 'b3', ja: '未来[みらい]のAIフィッシュ。', zh: '未來的AI魚。', next: 'b3' }
      ]
    },
    b1: {
      ja: '睡眠中[すいみんちゅう]のデータはありません。\n起[お]こさずに調[しら]べる方法[ほうほう]を考[かんが]えます。',
      zh: '沒有睡眠中的資料。\n我會想想不吵醒牠的調查方法。',
      end: true,
      ending: 'b1',
      endingTitle: '安靜的研究'
    },
    b2: {
      ja: '本人[ほんにん]に聞[き]くのがよさそうですね。\n推測[すいそく]だけでは決[き]められません。',
      zh: '直接問本人似乎比較好。\n不能只靠推測決定。',
      end: true,
      ending: 'b2',
      endingTitle: '等待回答'
    },
    b3: {
      ja: '未来[みらい]からの通信[つうしん]……。\nまずは未来[みらい]の通信機[つうしんき]が必要[ひつよう]ですね。',
      zh: '來自未來的通訊……\n首先需要未來的通訊機呢。',
      end: true,
      ending: 'b3',
      endingTitle: '尚未發明的設備'
    },
    c: {
      ja: '分[わ]からないままでも、いいのですか？',
      zh: '維持不知道的狀態也可以嗎？',
      choices: [
        { id: 'c1', ja: 'いつか分[わ]かるかも。', zh: '總有一天或許會知道。', next: 'c1' },
        { id: 'c2', ja: '謎[なぞ]があると楽[たの]しいよ。', zh: '有謎團才有趣。', next: 'c2' },
        { id: 'c3', ja: '今日[きょう]は休[やす]もう。', zh: '今天休息吧。', next: 'c3' }
      ]
    },
    c1: {
      ja: 'では、データを保存[ほぞん]します。\n未来[みらい]の研究[けんきゅう]に役立[やくだ]つかもしれません。',
      zh: '那麼，我會保存資料。\n或許對未來的研究有幫助。',
      end: true,
      ending: 'c1',
      endingTitle: '留給未來的資料'
    },
    c2: {
      ja: '未知[みち]を楽[たの]しむ……。\n新[あたら]しい考[かんが]え方[かた]ですね。',
      zh: '享受未知……\n是新的思考方式呢。',
      end: true,
      ending: 'c2',
      endingTitle: '未知的樂趣'
    },
    c3: {
      ja: '休止[きゅうし]モードに入[はい]ります。\nまた明日[あした]。',
      zh: '進入休息模式。\n明天見。',
      end: true,
      ending: 'c3',
      endingTitle: '研究暫停'
    },
    d: {
      ja: 'プリンは信号[しんごう]を送信[そうしん]できるのですか？',
      zh: '布丁可以發送訊號嗎？',
      choices: [
        { id: 'd1', ja: 'お腹[なか]が空[す]いた信号[しんごう]だよ。', zh: '是肚子餓的訊號。', next: 'd1' },
        { id: 'd2', ja: '冷蔵庫[れいぞうこ]からだよ。', zh: '是冰箱傳來的。', next: 'd2' },
        { id: 'd3', ja: '食[た]べれば分[わ]かるよ。', zh: '吃了就知道。', next: 'd3' }
      ]
    },
    d1: {
      ja: '空腹[くうふく]を検知[けんち]しました。\nただし、私[わたし]ではなく君[きみ]の空腹[くうふく]かもしれません。',
      zh: '偵測到飢餓。\n不過，可能是你的肚子餓了。',
      end: true,
      ending: 'd1',
      endingTitle: '飢餓偵測'
    },
    d2: {
      ja: '冷蔵庫魚[れいぞうこうお]に問[と]い合[あ]わせます。\n……まだ登録[とうろく]されていません。',
      zh: '向冰箱魚查詢。\n……尚未登錄。',
      end: true,
      ending: 'd2',
      endingTitle: '不存在的通訊對象'
    },
    d3: {
      ja: '分析対象[ぶんせきたいしょう]が消失[しょうしつ]する可能性[かのうせい]があります。\n先[さき]に写真[しゃしん]を撮[と]りましょう。',
      zh: '分析對象可能會消失。\n先拍照吧。',
      end: true,
      ending: 'd3',
      endingTitle: '布丁研究倫理'
    }
  }
});
