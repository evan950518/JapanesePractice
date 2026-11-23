// 鹹魚（シオ）的聊天劇本（第一話由使用者撰寫，2026-11-23 加入）。寫法見 data/chat/sunglasses-fish.js 開頭的說明。

registerChatScript({
  id: 'lazy_fish_intro_01',
  characterId: 'lazy_fish',
  title: '請勿打擾',
  type: 'first_meeting',
  order: 1,
  start: 'intro',
  nodes: {
    intro: {
      ja: '……あれ。おやすみモードにしたかったのに、メッセージを一斉[いっせい]に送[おく]っちゃった。\nまあ、いいや。こんにちは。私[わたし]はシオ。みんなは塩魚[しおざかな]って呼[よ]ぶよ。',
      zh: '……咦。我本來想開勿擾模式，卻不小心按成群發訊息了。\n算了。你好，我是小鹽。大家都叫我鹹魚。',
      choices: [
        { id: 'why_name', ja: 'どうしてシオっていうの？', zh: '為什麼叫小鹽？', next: 'name_reply' },
        { id: 'sleepy', ja: '眠[ねむ]そうですね。', zh: '你看起來好睏。', next: 'sleep_reply' },
        { id: 'group', ja: 'みんなに送[おく]ったの？', zh: '你傳給所有人了嗎？', next: 'group_reply' }
      ]
    },
    name_reply: {
      ja: '塩[しお]がついているから。シオは短[みじか]くて楽[らく]でしょう。\n名前[なまえ]も省力[しょうりょく]したいんだ。',
      zh: '因為我身上有鹽。小鹽比較短，叫起來省力吧。\n連名字我都想省點力。',
      choices: [
        { id: 'name_cute', ja: 'かわいい名前[なまえ]ですね。', zh: '名字很可愛耶。', next: 'name_end' },
        { id: 'name_lazy', ja: 'そこまで省[はぶ]くんですか。', zh: '連這種地方也要省嗎？', next: 'philosophy_end' }
      ]
    },
    sleep_reply: {
      ja: 'うん。魚[さかな]は寝[ね]る時[とき]、目[め]を閉[と]じないけどね。\nあなたは眠[ねむ]い？',
      zh: '嗯。不過魚睡覺時不會閉上眼睛喔。\n你睏了嗎？',
      choices: [
        { id: 'yes_sleep', ja: '私[わたし]も寝[ね]たいです。', zh: '我也想睡覺。', next: 'contest_reply' },
        { id: 'no_sleep', ja: 'まだ大丈夫[だいじょうぶ]です。', zh: '我還撐得住。', next: 'contest_end' }
      ]
    },
    contest_reply: {
      ja: 'じゃあ、出[で]なくてもいい睡眠大会[すいみんたいかい]に来[き]て。\n場所[ばしょ]はここ。時間[じかん]は今[いま]。',
      zh: '那來參加不用出席的睡覺大賽吧。\n地點就在這裡，時間就是現在。',
      choices: [
        { id: 'contest_join', ja: '参加[さんか]します。', zh: '我參加。', next: 'sleep_contest_end' },
        { id: 'contest_rules', ja: 'ルールを教[おし]えてください。', zh: '請告訴我規則。', next: 'rules_end' }
      ]
    },
    group_reply: {
      ja: 'たぶん、湖[みずうみ]のみんなに送[おく]った。\n返事[へんじ]が来[き]ても、起[お]きてから読[よ]むね。',
      zh: '我大概傳給湖裡的大家了。\n就算收到回覆，我也等睡醒再看。',
      choices: [
        { id: 'disturb', ja: '通知[つうち]が多[おお]くて大変[たいへん]そう。', zh: '通知太多好像很麻煩。', next: 'mute_end' },
        { id: 'help', ja: '次[つぎ]は一緒[いっしょ]に設定[せってい]しよう。', zh: '下次我陪你一起設定吧。', next: 'help_end' }
      ]
    },
    name_end: {
      ja: 'ありがとう。ほめられると少[すこ]し起[お]きていられる。\n……もう無理[むり]。おやすみ。',
      zh: '謝謝。被稱讚的話，我可以稍微多醒一下。\n……不行了。晚安。',
      end: true,
      ending: 'sleepy_chat'
    },
    philosophy_end: {
      ja: 'うん。動[うご]かないのが一番[いちばん]の省力[しょうりょく]だよ。\nこの話[はなし]も、ここまでにしよう。',
      zh: '嗯。不動就是最省力的做法。\n這段對話也到此為止吧。',
      end: true,
      ending: 'lazy_chat'
    },
    contest_end: {
      ja: '無理[むり]しないでね。起[お]きている人[ひと]がいたら、優勝[ゆうしょう]でいいよ。\nおやすみ。',
      zh: '別勉強自己喔。只要還有人醒著，就算你贏了。\n晚安。',
      end: true,
      ending: 'sleepy_chat'
    },
    sleep_contest_end: {
      ja: '開会[かいかい]のあいさつは省略[しょうりゃく]します。\n……すう。\n大会[たいかい]は始[はじ]まる前[まえ]に全員[ぜんいん]が寝[ね]ました。',
      zh: '開幕致詞就省略吧。\n……呼。\n比賽開始前，參賽者就全都睡著了。',
      end: true,
      ending: 'sleepy_chat'
    },
    rules_end: {
      ja: 'ルールは簡単[かんたん]。何[なに]もしないこと。\nもう説明[せつめい]したから、寝[ね]るね。',
      zh: '規則很簡單：什麼都不做。\n說明完了，我要睡了。',
      end: true,
      ending: 'sleepy_chat'
    },
    mute_end: {
      ja: 'そうだね。次[つぎ]は本当[ほんとう]のおやすみモードにする。\n設定[せってい]は明日[あした]でいいかな。',
      zh: '也是。下次我會開真正的勿擾模式。\n設定留到明天再弄好了。',
      end: true,
      ending: 'message_mishap'
    },
    help_end: {
      ja: '助[たす]かるよ。今[いま]はもう、画面[がめん]が遠[とお]い……。\nまた今度[こんど]ね。',
      zh: '那就太好了。不過現在螢幕離我好遠……\n下次再說吧。',
      end: true,
      ending: 'message_mishap'
    }
  }
});
