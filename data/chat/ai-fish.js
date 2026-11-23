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
