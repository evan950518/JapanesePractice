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

// 第二話（使用者撰寫，2026-11-24 加入）。
registerChatScript({
  id: 'lazy_fish_daily_02',
  characterId: 'lazy_fish',
  title: '睡眠研究所',
  type: 'daily',
  order: 2,
  start: 'intro',
  nodes: {
    intro: {
      ja: '新[あたら]しい研究[けんきゅう]を始[はじ]めたんだ。\n一日中[いちにちじゅう]寝[ね]ると、どのくらい元気[げんき]になるか調[しら]べてる。',
      zh: '我開始了一項新研究。\n正在研究睡一整天會變得多有精神。',
      choices: [
        { id: 'branch_1', ja: '私[わたし]も参加[さんか]したい。', zh: '我也想參加。', next: 'branch_1' },
        { id: 'branch_2', ja: '研究結果[けんきゅうけっか]は？', zh: '研究結果呢？', next: 'branch_2' },
        { id: 'branch_3', ja: '朝[あさ]早[はや]く起[お]きたほうがいいよ。', zh: '早點起床比較好喔。', next: 'branch_3' }
      ]
    },
    branch_1: {
      ja: 'いいよ。研究[けんきゅう]に必要[ひつよう]なものは何[なん]だと思[おも]う？',
      zh: '好啊。你覺得研究需要什麼？',
      choices: [
        { id: 'experiment', ja: '枕[まくら]です。', zh: '枕頭。', next: 'experiment_ending' },
        { id: 'alarm_banned', ja: '目覚[めざ]まし時計[どけい]です。', zh: '鬧鐘。', next: 'alarm_banned_ending' }
      ]
    },
    experiment_ending: {
      ja: '正解[せいかい]。あと、静[しず]かな場所[ばしょ]。\nじゃあ、研究開始[けんきゅうかいし]……すー……。',
      zh: '答對了。還有安靜的地方。\n那麼研究開始……呼……。',
      end: true,
      ending: 'experiment'
    },
    alarm_banned_ending: {
      ja: 'それは研究[けんきゅう]の邪魔[じゃま]だよ。\n研究所[けんきゅうじょ]への持[も]ち込[こ]みは禁止[きんし]ね。',
      zh: '那會妨礙研究啦。\n禁止帶進研究所喔。',
      end: true,
      ending: 'alarm_banned'
    },
    branch_2: {
      ja: 'まだ分[わ]からない。寝[ね]てたから。',
      zh: '還不知道。因為我睡著了。',
      choices: [
        { id: 'delayed', ja: '誰[だれ]かに手伝[てつだ]ってもらえば？', zh: '找人幫忙如何？', next: 'delayed_ending' },
        { id: 'researcher', ja: 'もう一度[いちど]実験[じっけん]しよう。', zh: '再做一次實驗吧。', next: 'researcher_ending' }
      ]
    },
    delayed_ending: {
      ja: '先延[さきの]ばしが得意[とくい]な魚[さかな]に頼[たの]んだんだけど……。\nまだ返事[へんじ]が来[こ]ないんだ。',
      zh: '我拜託了一隻很擅長拖延的魚……\n牠還沒回覆。',
      end: true,
      ending: 'delayed'
    },
    researcher_ending: {
      ja: 'いいね。君[きみ]は研究者[けんきゅうしゃ]に向[む]いてるよ。',
      zh: '不錯。你很適合當研究員喔。',
      end: true,
      ending: 'researcher'
    },
    branch_3: {
      ja: '朝[あさ]早[はや]く起[お]きる魚[さかな]がいるんだけど、僕[ぼく]には理解[りかい]できない。',
      zh: '有一隻很早起的魚，但我完全無法理解。',
      choices: [
        { id: 'tomorrow', ja: '一緒[いっしょ]に早起[はやお]きしてみよう。', zh: '試著一起早起吧。', next: 'tomorrow_ending' },
        { id: 'sleep_friend', ja: 'じゃあ、寝[ね]よう。', zh: '那就睡吧。', next: 'sleep_friend_ending' }
      ]
    },
    tomorrow_ending: {
      ja: '明日[あした]からね。\n……明日[あした]になったら、また明日[あした]から。',
      zh: '明天開始吧。\n……到了明天，就再從明天開始。',
      end: true,
      ending: 'tomorrow'
    },
    sleep_friend_ending: {
      ja: 'うん。やっぱり君[きみ]とは気[き]が合[あ]うね。',
      zh: '嗯。我們果然很合得來呢。',
      end: true,
      ending: 'sleep_friend'
    }
  }
});

// 第三話（使用者撰寫，2026-11-25 加入）。
registerChatScript({
  id: 'lazy_fish_daily_03',
  characterId: 'lazy_fish',
  title: '今天也不想努力',
  type: 'daily',
  order: 3,
  start: 'intro',
  nodes: {
    intro: {
      ja: '仕事[しごと]の誘[さそ]いが来[き]たんだ。\n仕事内容[しごとないよう]を読[よ]んでたら、疲[つか]れちゃった。',
      zh: '有人邀請我去工作。\n光是閱讀工作內容就累了。',
      choices: [
        { id: 'a', ja: 'どんな仕事[しごと]？', zh: '什麼工作？', next: 'a' },
        { id: 'b', ja: '断[ことわ]ってもいいんじゃない？', zh: '拒絕也沒關係吧？', next: 'b' },
        { id: 'c', ja: '寝[ね]る仕事[しごと]を探[さが]そう。', zh: '找一份睡覺的工作吧。', next: 'c' }
      ]
    },
    a: {
      ja: '湖[みずうみ]の底[そこ]にある石[いし]を数[かぞ]える仕事[しごと]だって。\n一日八時間[いちにちはちじかん]……長[なが]いなあ。',
      zh: '據說是數湖底石頭的工作。\n一天八小時……好長啊。',
      choices: [
        { id: 'a1', ja: '一[ひと]つずつ数[かぞ]えよう。', zh: '一顆一顆慢慢數吧。', next: 'a1' },
        { id: 'a2', ja: 'AIフィッシュに頼[たの]めば？', zh: '拜託AI魚如何？', next: 'a2' }
      ]
    },
    a1: {
      ja: '一[ひと]つ……二[ふた]つ……。\nすー……。',
      zh: '一顆……兩顆……。\n呼……。',
      end: true,
      ending: 'counting_stones'
    },
    a2: {
      ja: 'いいね。じゃあ、僕[ぼく]は何[なに]をすればいい？',
      zh: '好主意。那我要做什麼？',
      choices: [
        { id: 'a3', ja: '結果[けっか]を確認[かくにん]する。', zh: '確認結果。', next: 'a3' },
        { id: 'a4', ja: '寝[ね]て待[ま]つ。', zh: '睡覺等結果。', next: 'a4' }
      ]
    },
    a3: {
      ja: 'それならできそう。\n確認[かくにん]するのは明日[あした]でいいかな。',
      zh: '那樣好像做得到。\n明天再確認可以嗎？',
      end: true,
      ending: 'new_manager'
    },
    a4: {
      ja: '君[きみ]、仕事[しごと]ができるね。\nじゃあ、おやすみ。',
      zh: '你很會工作耶。\n那麼，晚安。',
      end: true,
      ending: 'perfect_delegation'
    },
    b: {
      ja: 'そうだよね。\n毎日[まいにち]仕事[しごと]の愚痴[ぐち]を言[い]ってる魚[さかな]がいるんだ。\nあの魚[さかな]、ちゃんと休[やす]んでるのかな。',
      zh: '也是呢。\n有一隻每天都在抱怨工作的魚。\n那隻魚有好好休息嗎？',
      choices: [
        { id: 'b1', ja: '休[やす]むことも大切[たいせつ]だよ。', zh: '休息也很重要喔。', next: 'b1' },
        { id: 'b2', ja: '一緒[いっしょ]に休[やす]もう。', zh: '一起休息吧。', next: 'b2' }
      ]
    },
    b1: {
      ja: 'うん。頑張[がんば]る日[ひ]も、休[やす]む日[ひ]もあっていいよね。\n僕[ぼく]は今日[きょう]も休[やす]む日[ひ]だけど。',
      zh: '嗯。有努力的日子，也有休息的日子，這樣就好。\n不過我今天也是休息日。',
      end: true,
      ending: 'rest_is_life'
    },
    b2: {
      ja: '今度[こんど]、あの魚[さかな]も誘[さそ]ってみようかな。\n三人[さんにん]で何[なに]もしない会[かい]。楽[たの]しそう。',
      zh: '下次也邀請那隻魚好了。\n三個人什麼都不做的聚會。好像很有趣。',
      end: true,
      ending: 'nothing_club'
    },
    c: {
      ja: 'そんな仕事[しごと]があるの？',
      zh: '有那種工作嗎？',
      choices: [
        { id: 'c1', ja: '枕[まくら]のテストです。', zh: '測試枕頭。', next: 'c1' },
        { id: 'c2', ja: 'プロの干物[ひもの]です。', zh: '職業鹹魚。', next: 'c2' }
      ]
    },
    c1: {
      ja: 'もう毎日[まいにち]やってるよ。\n……お金[かね]、もらってないけど。',
      zh: '我每天都在做了。\n……不過沒有領到錢。',
      end: true,
      ending: 'unpaid_researcher'
    },
    c2: {
      ja: 'それ、僕[ぼく]だよ。\nもうプロだったんだね。',
      zh: '那就是我啊。\n原來我早就是職業級的了呢。',
      end: true,
      ending: 'professional_salted'
    }
  }
});
