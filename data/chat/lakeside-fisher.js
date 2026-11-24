// 湖邊釣客的聊天劇本（第一話由使用者撰寫，2026-11-23 加入）。寫法見 data/chat/sunglasses-fish.js 開頭的說明。

registerChatScript({
  id: 'fisher_intro_01',
  characterId: 'lakeside_fisher',
  title: '湖邊的陌生人',
  type: 'first_meeting',
  order: 1,
  start: 'intro',
  nodes: {
    intro: {
      ja: 'こんにちは。君[きみ]もこの湖[みずうみ]に来[き]たんだね。\n私[わたし]はよくここで釣[つ]りをしているんだ。今日[きょう]は何[なに]をしに来[き]たの？',
      zh: '你好，你也來這座湖了呢。\n我常常在這裡釣魚。你今天來做什麼？',
      choices: [
        { id: 'fishing', ja: '魚[さかな]を釣[つ]りに来[き]ました。', zh: '我來釣魚。', next: 'fishing_reply' },
        { id: 'walk', ja: '散歩[さんぽ]に来[き]ました。', zh: '我來散步。', next: 'walk_reply' },
        { id: 'talk_fish', ja: '魚[さかな]と話[はな]しに来[き]ました。', zh: '我來跟魚聊天。', next: 'talk_reply' }
      ]
    },
    fishing_reply: {
      ja: 'いいね。釣[つ]れない日[ひ]も、水[みず]を見[み]ているだけで楽[たの]しいよ。\n釣[つ]りは初[はじ]めて？',
      zh: '不錯啊。就算釣不到魚，光是看著湖水也很愉快。\n你第一次釣魚嗎？',
      choices: [
        { id: 'first_time', ja: 'はい、初[はじ]めてです。', zh: '是的，第一次。', next: 'first_fishing_end' },
        { id: 'experienced', ja: '何度[なんど]かしたことがあります。', zh: '我釣過幾次。', next: 'fishing_end' }
      ]
    },
    walk_reply: {
      ja: '散歩[さんぽ]にもいい場所[ばしょ]だよ。風[かぜ]が静[しず]かでしょう。\n向[む]こう岸[ぎし]まで歩[ある]いたことはある？',
      zh: '這裡也很適合散步。風很平靜吧。\n你走到過對岸嗎？',
      choices: [
        { id: 'across', ja: 'まだです。行[い]ってみたいです。', zh: '還沒，我想去看看。', next: 'walk_end' },
        { id: 'stay', ja: 'ここでゆっくりしたいです。', zh: '我想在這裡慢慢休息。', next: 'stay_end' }
      ]
    },
    talk_reply: {
      ja: '魚[さかな]と話[はな]すの？……実[じつ]は、私[わたし]も昔[むかし]、魚[さかな]の声[こえ]を聞[き]いたことがあるんだ。\n何[なに]を言[い]ったか、聞[き]きたい？',
      zh: '跟魚聊天？……其實，我以前也聽過魚的聲音。\n想知道牠說了什麼嗎？',
      choices: [
        { id: 'ask_quote', ja: 'はい。何[なん]と言[い]ったんですか。', zh: '想，牠說了什麼？', next: 'quote_reply' },
        { id: 'daily_talk', ja: '私[わたし]は毎日[まいにち]話[はな]しています。', zh: '我每天都在跟魚聊天。', next: 'daily_end' },
        { id: 'doubt', ja: '本当[ほんとう]ですか。', zh: '真的嗎？', next: 'doubt_end' }
      ]
    },
    quote_reply: {
      ja: '「オレが一番[いちばん]だ！」って聞[き]こえたんだ。\nずいぶん自信[じしん]のある魚[さかな]だったよ。',
      zh: '我聽見牠說：「本大爺才是第一名！」\n那真是一條很有自信的魚。',
      choices: [
        { id: 'which_fish', ja: 'どんな魚[さかな]でしたか。', zh: '那是什麼樣的魚？', next: 'mystery_end' },
        { id: 'believe', ja: 'きっと一番[いちばん]なんですね。', zh: '牠一定真的是第一名吧。', next: 'believe_end' }
      ]
    },
    walk_end: {
      ja: 'じゃあ、今度[こんど]は向[む]こう岸[ぎし]まで行[い]ってみるといいよ。\n足元[あしもと]に気[き]をつけてね。',
      zh: '那下次可以試著走到對岸看看。\n小心腳邊喔。',
      end: true,
      ending: 'lake_visit'
    },
    stay_end: {
      ja: 'それもいいね。急[いそ]がなくていい場所[ばしょ]だから。\nまた会[あ]ったら、釣[つ]りの話[はなし]をしよう。',
      zh: '那也很好。這裡不需要趕時間。\n下次見面再聊釣魚吧。',
      end: true,
      ending: 'lake_visit'
    },
    first_fishing_end: {
      ja: '最初[さいしょ]は、竿[さお]を持[も]って待[ま]つだけで十分[じゅうぶん]だよ。\n焦[あせ]らず楽[たの]しんで。',
      zh: '第一次的話，拿著釣竿等著就很足夠了。\n別著急，好好享受吧。',
      end: true,
      ending: 'lake_visit'
    },
    fishing_end: {
      ja: '慣[な]れているんだね。釣[つ]れた魚[さかな]の話[はなし]も、いつか聞[き]かせてよ。\nよい一日[いちにち]を。',
      zh: '你滿熟練的嘛。有機會也跟我說說你釣到的魚吧。\n祝你今天愉快。',
      end: true,
      ending: 'lake_visit'
    },
    daily_end: {
      ja: '毎日[まいにち]か。魚[さかな]も、君[きみ]が来[く]るのを待[ま]っているかもしれないね。\nまた湖[みずうみ]で。',
      zh: '每天都聊啊。說不定魚也在等你來呢。\n湖邊再見。',
      end: true,
      ending: 'fish_story'
    },
    doubt_end: {
      ja: '私[わたし]も最初[さいしょ]は信[しん]じなかったよ。\nでも、あの声[こえ]は今[いま]も覚[おぼ]えている。',
      zh: '我一開始也不相信。\n不過，我到現在還記得那個聲音。',
      end: true,
      ending: 'fish_story'
    },
    mystery_end: {
      ja: 'よく見[み]えなかったんだ。黒[くろ]い眼鏡[めがね]をかけていたような……。\nいや、気[き]のせいかもしれないね。',
      zh: '我沒看清楚。好像戴著黑色眼鏡……\n不，也可能只是我看錯了。',
      end: true,
      ending: 'mystery_fish'
    },
    believe_end: {
      ja: 'そうかもしれないね。あんなに大[おお]きな声[こえ]だったから。\nまた会[あ]ったら確[たし]かめてみるよ。',
      zh: '或許吧，牠的聲音那麼大。\n下次遇見牠，我再確認看看。',
      end: true,
      ending: 'mystery_fish'
    }
  }
});

// 第二話（使用者撰寫，2026-11-24 加入）。
registerChatScript({
  id: 'fisher_daily_02',
  characterId: 'lakeside_fisher',
  title: '今天釣到了什麼？',
  type: 'daily',
  order: 2,
  start: 'intro',
  nodes: {
    intro: {
      ja: '今日[きょう]は変[か]わったものが釣[つ]れたよ。\n何[なん]だと思[おも]う？',
      zh: '今天釣到了奇怪的東西喔。\n你覺得是什麼？',
      choices: [
        { id: 'branch_1', ja: '大[おお]きな魚[さかな]ですか？', zh: '是大魚嗎？', next: 'branch_1' },
        { id: 'branch_2', ja: '宝物[たからもの]ですか？', zh: '是寶物嗎？', next: 'branch_2' },
        { id: 'branch_3', ja: 'カエルですか？', zh: '是青蛙嗎？', next: 'branch_3' }
      ]
    },
    branch_1: {
      ja: '残念[ざんねん]。古[ふる]い靴[くつ]だったよ。',
      zh: '可惜。是一隻舊鞋子。',
      choices: [
        { id: 'shoe_shop', ja: 'もう片方[かたほう]も探[さが]しましょう。', zh: '一起找另一隻吧。', next: 'shoe_shop_ending' },
        { id: 'fish_shoes', ja: '魚[さかな]の靴[くつ]ですか？', zh: '是魚的鞋子嗎？', next: 'fish_shoes_ending' }
      ]
    },
    shoe_shop_ending: {
      ja: 'ははは、二[ふた]つそろったら履[は]いてみようかな。',
      zh: '哈哈哈，湊成一雙的話，或許可以穿穿看。',
      end: true,
      ending: 'shoe_shop'
    },
    fish_shoes_ending: {
      ja: '魚[さかな]に足[あし]があったら面白[おもしろ]いね。',
      zh: '魚要是有腳就有趣了呢。',
      end: true,
      ending: 'fish_shoes'
    },
    branch_2: {
      ja: '宝物[たからもの]かどうか分[わ]からないけど、小[ちい]さな瓶[びん]を見[み]つけたんだ。',
      zh: '不知道算不算寶物，但我發現了一個小瓶子。',
      choices: [
        { id: 'faded_letter', ja: '中[なか]に何[なに]かありますか？', zh: '裡面有什麼嗎？', next: 'faded_letter_ending' },
        { id: 'sealed_secret', ja: '開[あ]けないほうがいいかも。', zh: '或許不要打開比較好。', next: 'sealed_secret_ending' }
      ]
    },
    faded_letter_ending: {
      ja: '古[ふる]い紙[かみ]が入[はい]っていたよ。でも、文字[もじ]は読[よ]めなかった。',
      zh: '裡面有張舊紙，但字已經看不清楚了。',
      end: true,
      ending: 'faded_letter'
    },
    sealed_secret_ending: {
      ja: 'そうだね。不思議[ふしぎ]なものには気[き]をつけないと。',
      zh: '也是呢。遇到奇怪的東西得小心點。',
      end: true,
      ending: 'sealed_secret'
    },
    branch_3: {
      ja: 'カエルは釣[つ]れなかったけど、桟橋[さんばし]の近[ちか]くでよく鳴[な]いているよ。',
      zh: '沒釣到青蛙，不過牠常在碼頭附近叫喔。',
      choices: [
        { id: 'singer', ja: '歌[うた]が上手[じょうず]ですか？', zh: '牠很會唱歌嗎？', next: 'singer_ending' },
        { id: 'future_friend', ja: '友達[ともだち]になりたいです。', zh: '我想跟牠當朋友。', next: 'future_friend_ending' }
      ]
    },
    singer_ending: {
      ja: '毎晩[まいばん]練習[れんしゅう]しているみたいだね。',
      zh: '牠好像每天晚上都在練習呢。',
      end: true,
      ending: 'singer'
    },
    future_friend_ending: {
      ja: '今度[こんど]会[あ]ったら、声[こえ]をかけてみるといいよ。',
      zh: '下次遇見牠時，可以試著打聲招呼喔。',
      end: true,
      ending: 'future_friend'
    }
  }
});
