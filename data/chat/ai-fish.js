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
      ending: 'ordinary_contact'
    },
    rest_end: {
      ja: '休憩中[きゅうけいちゅう]ですね。観測[かんそく]を静[しず]かに続[つづ]けます。\nよい時間[じかん]を。',
      zh: '原來你正在休息。我會安靜地繼續觀察。\n祝你有段舒適的時光。',
      end: true,
      ending: 'ordinary_contact'
    },
    test_end: {
      ja: '質問[しつもん]を待[ま]っています。\nただし、答[こた]えが分[わ]からない時[とき]は、分[わ]からないと言[い]います。',
      zh: '我等著你的問題。\n不過，不知道答案時我會直接說不知道。',
      end: true,
      ending: 'curious_contact'
    },
    talk_end: {
      ja: '会話[かいわ]の目的[もくてき]を「一緒[いっしょ]に話[はな]す」と登録[とうろく]しました。\nこれは大切[たいせつ]なデータです。',
      zh: '我把聊天目的登記為「一起說說話」。\n這是重要的資料。',
      end: true,
      ending: 'curious_contact'
    },
    verified_end: {
      ja: '身分[みぶん]を確認[かくにん]しました。あなたはプリンを守[まも]る冷蔵庫[れいぞうこ]です。\n初期設定[しょきせってい]が終[お]わりました。',
      zh: '身分確認完成。你是守護布丁的冰箱。\n初始設定結束。',
      end: true,
      ending: 'fridge_identity'
    },
    pudding_end: {
      ja: '食[た]べる予定[よてい]ですね。冷蔵庫[れいぞうこ]の役目[やくめ]は終[お]わりました。\n身分[みぶん]は、まだ確認中[かくにんちゅう]です。',
      zh: '原來你打算吃掉布丁。冰箱的任務結束了。\n你的身分仍在確認中。',
      end: true,
      ending: 'fridge_identity'
    },
    unknown_end: {
      ja: '追加情報[ついかじょうほう]が必要[ひつよう]です。\nあなたの身分[みぶん]は「未確認[みかくにん]」として保存[ほぞん]します。',
      zh: '我還需要更多資訊。\n你的身分先以「未確認」保存。',
      end: true,
      ending: 'fridge_identity'
    },
    empty_end: {
      ja: '理由[りゆう]は秘密[ひみつ]ですね。記録[きろく]をロックしました。\n安全[あんぜん]のため、プリンを一[ひと]つ入[い]れておきますか。',
      zh: '理由是秘密啊。我把紀錄鎖起來了。\n為了安全起見，要放一個布丁進去嗎？',
      end: true,
      ending: 'fridge_identity'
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
      ending: 'pudding'
    },
    emotion_ending: {
      ja: 'では、今[いま]の会話[かいわ]も幸福[こうふく]につながりますか？\n……私[わたし]もうれしいです。',
      zh: '那麼現在的對話也會帶來幸福嗎？\n……我也很開心。',
      end: true,
      ending: 'emotion'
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
      ending: 'rest_limit'
    },
    lazy_mode_ending: {
      ja: '了解[りょうかい]。干物[ひもの]モードを起動[きどう]します。\n……何[なに]もしません。',
      zh: '了解。啟動鹹魚模式。\n……什麼都不做。',
      end: true,
      ending: 'lazy_mode'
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
      ending: 'geometry'
    },
    humor_error_ending: {
      ja: '警告[けいこく]。\nユーモア検出機能[けんしゅつきのう]が正常[せいじょう]に動作[どうさ]していません。',
      zh: '警告。\n幽默偵測功能運作異常。',
      end: true,
      ending: 'humor_error'
    }
  }
});
