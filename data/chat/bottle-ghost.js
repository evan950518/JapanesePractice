// 漂流瓶幽靈的聊天劇本（第一話由使用者撰寫，2026-11-23 加入）。寫法見 data/chat/sunglasses-fish.js 開頭的說明。

registerChatScript({
  id: 'bottle_ghost_intro_01',
  characterId: 'bottle_ghost',
  title: '沒有收件人的信',
  type: 'first_meeting',
  order: 1,
  start: 'intro',
  nodes: {
    intro: {
      ja: '……届[とど]いた？\nよかった。誰[だれ]かに届[とど]いたんだね。私[わたし]は瓶[びん]の中[なか]にいた幽霊[ゆうれい]。手紙[てがみ]を誰[だれ]に送[おく]るのか、忘[わす]れちゃった。',
      zh: '……送到了嗎？\n太好了，總算送到某個人手上了。我是待在瓶子裡的幽靈。我忘記這封信要寄給誰了。',
      choices: [
        { id: 'help_find', ja: '一緒[いっしょ]に探[さが]しましょう。', zh: '我們一起找吧。', next: 'help_reply' },
        { id: 'letter_content', ja: '手紙[てがみ]には何[なに]が書[か]いてありますか。', zh: '信上寫了什麼？', next: 'fragment_reply' },
        { id: 'for_me', ja: 'もしかして、私[わたし]への手紙[てがみ]ですか。', zh: '該不會是寫給我的信吧？', next: 'recipient_reply' }
      ]
    },
    help_reply: {
      ja: 'ありがとう。うれしい。\nでも、手紙[てがみ]の字[じ]が薄[うす]くて、ほとんど読[よ]めないの。',
      zh: '謝謝你，我很高興。\n可是信上的字跡很淡，幾乎讀不出來。',
      choices: [
        { id: 'read_together', ja: 'ゆっくり読[よ]んでみましょう。', zh: '我們慢慢讀看看吧。', next: 'fragment_reply' },
        { id: 'ask_name', ja: 'あなたの名前[なまえ]は書[か]いてありますか。', zh: '上面有寫你的名字嗎？', next: 'name_reply' }
      ]
    },
    fragment_reply: {
      ja: 'ここだけ読[よ]めるよ。\n「月[つき]が湖[みずうみ]に沈[しず]む夜[よる]、また……」',
      zh: '只有這一段還看得清楚。\n「月亮沉入湖中的夜晚，再次……」',
      choices: [
        { id: 'meet', ja: '「会[あ]いましょう」かな。', zh: '後面是「再見面吧」嗎？', next: 'meet_end' },
        { id: 'goodbye', ja: '「さようなら」かもしれません。', zh: '也可能是「再見」吧。', next: 'goodbye_end' },
        { id: 'pudding', ja: '「プリンを食[た]べましょう」かな。', zh: '會不會是「一起吃布丁吧」？', next: 'pudding_reply' }
      ]
    },
    recipient_reply: {
      ja: 'あなた宛[あ]てかな……。でも、名前[なまえ]がありません。\nあなたは、手紙[てがみ]を待[ま]っていましたか。',
      zh: '或許是寄給你的……可是上面沒有名字。\n你一直在等一封信嗎？',
      choices: [
        { id: 'waiting_yes', ja: 'はい。どこかで待[ま]っていた気[き]がします。', zh: '是的，我覺得自己好像一直在等。', next: 'waiting_end' },
        { id: 'waiting_no', ja: 'いいえ。でも読[よ]んでみたいです。', zh: '沒有，不過我想讀讀看。', next: 'fragment_reply' }
      ]
    },
    name_reply: {
      ja: '私[わたし]の名前[なまえ]も、思[おも]い出[だ]せないの。\n瓶[びん]に書[か]いてあるのは「湖[みずうみ]へ」だけ。',
      zh: '我也想不起自己的名字。\n瓶子上只寫著「往湖裡」。',
      choices: [
        { id: 'lake_destination', ja: '湖[みずうみ]に来[き]たかったんですね。', zh: '你是想來湖裡吧。', next: 'lake_end' },
        { id: 'letter_again', ja: '手紙[てがみ]をもう一度[いちど]読[よ]みましょう。', zh: '我們再讀一次信吧。', next: 'fragment_reply' }
      ]
    },
    meet_end: {
      ja: 'そうだったらいいな。誰[だれ]かと会[あ]う約束[やくそく]だったのかも。\n本当[ほんとう]の答[こた]えは、まだ思[おも]い出[だ]せない。',
      zh: '如果真是這樣就好了。也許是和某人約好見面。\n真正的答案，我還想不起來。',
      end: true,
      ending: 'letter_guess'
    },
    goodbye_end: {
      ja: 'お別[わか]れの手紙[てがみ]……。そう考[かんが]えると、少[すこ]しさびしいね。\nでも、また読[よ]んでみるよ。',
      zh: '道別的信……這麼一想，覺得有點寂寞呢。\n不過，我會再讀讀看。',
      end: true,
      ending: 'letter_guess'
    },
    pudding_reply: {
      ja: 'プリン？手紙[てがみ]に食[た]べ物[もの]のことが書[か]いてあったかな。\n分[わ]からないけど、甘[あま]い匂[にお]いは少[すこ]し覚[おぼ]えている。',
      zh: '布丁？信上有寫食物嗎？\n我不太確定，但好像還記得一點甜甜的味道。',
      choices: [
        { id: 'share_pudding', ja: '今度[こんど]、一緒[いっしょ]に食[た]べましょう。', zh: '下次我們一起吃吧。', next: 'pudding_end' },
        { id: 'not_food', ja: '手紙[てがみ]とは関係[かんけい]ないかもしれません。', zh: '或許和信沒有關係。', next: 'mystery_end' }
      ]
    },
    waiting_end: {
      ja: 'そうなんだね。じゃあ、この手紙[てがみ]を預[あず]けてもいい？\nいつか答[こた]えが分[わ]かったら、また会[あ]おう。',
      zh: '原來如此。那我可以先把這封信交給你嗎？\n哪天知道答案的話，我們再見面吧。',
      end: true,
      ending: 'letter_guess'
    },
    lake_end: {
      ja: 'そうかもしれない。湖[みずうみ]の水[みず]の音[おと]は、前[まえ]から知[し]っていた気[き]がする。\n少[すこ]し安心[あんしん]した。',
      zh: '或許是吧。我覺得自己好像早就認得湖水的聲音。\n我安心了一點。',
      end: true,
      ending: 'letter_memory'
    },
    pudding_end: {
      ja: '約束[やくそく]ね。幽霊[ゆうれい]もプリンを食[た]べられるかな。\n忘[わす]れないように、瓶[びん]に書[か]いておくね。',
      zh: '說好了喔。幽靈也能吃布丁嗎？\n為了不要忘記，我寫在瓶子上吧。',
      end: true,
      ending: 'letter_memory'
    },
    mystery_end: {
      ja: 'そうだね。食[た]べ物[もの]の匂[にお]いだけが残[のこ]ったのかも。\n手紙[てがみ]の続[つづ]きは、まだ秘密[ひみつ]にしておく。',
      zh: '也是，或許只留下了食物的味道。\n信的後半段，先繼續保密吧。',
      end: true,
      ending: 'letter_memory'
    }
  }
});

// 第二話（使用者撰寫，2026-11-24 加入）。
registerChatScript({
  id: 'bottle_ghost_daily_02',
  characterId: 'bottle_ghost',
  title: '寄給昨天的信',
  type: 'daily',
  order: 2,
  start: 'intro',
  nodes: {
    intro: {
      ja: '昨日[きのう]の自分[じぶん]に手紙[てがみ]を書[か]こうと思[おも]ってるんだ。\nでも、昨日[きのう]何[なに]をしていたか思[おも]い出[だ]せなくて……。',
      zh: '我想寫一封信給昨天的自己。\n可是，我想不起昨天做了什麼……。',
      choices: [
        { id: 'branch_1', ja: '今日[きょう]のことを書[か]けば？', zh: '寫今天的事情如何？', next: 'branch_1' },
        { id: 'branch_2', ja: '昨日[きのう]の湖[みずうみ]はどうだった？', zh: '昨天的湖泊怎麼樣？', next: 'branch_2' },
        { id: 'branch_3', ja: '昨日[きのう]の自分[じぶん]に電話[でんわ]しよう。', zh: '打電話給昨天的自己吧。', next: 'branch_3' }
      ]
    },
    branch_1: {
      ja: 'そうか。今日[きょう]のことなら、まだ覚[おぼ]えてるよ。\n何[なに]を書[か]こうかな？',
      zh: '對喔。今天的事情我還記得。\n該寫些什麼呢？',
      choices: [
        { id: 'memory', ja: '新[あたら]しい友達[ともだち]ができたこと。', zh: '交到新朋友的事情。', next: 'memory_ending' },
        { id: 'pudding_promise', ja: '明日[あした]はプリンを食[た]べよう。', zh: '明天來吃布丁吧。', next: 'pudding_promise_ending' }
      ]
    },
    memory_ending: {
      ja: '「今日[きょう]は友達[ともだち]と話[はな]しました。」……これでいいかな。\n忘[わす]れたくないことが一[ひと]つ増[ふ]えたね。',
      zh: '「今天和朋友聊天了。」……這樣就可以了吧。\n又多了一件不想忘記的事呢。',
      end: true,
      ending: 'memory'
    },
    pudding_promise_ending: {
      ja: '幽霊[ゆうれい]ってプリンを食[た]べられるのかな……。',
      zh: '幽靈到底能不能吃布丁呢……。',
      end: true,
      ending: 'pudding_promise'
    },
    branch_2: {
      ja: '水[みず]の中[なか]に小[ちい]さな光[ひかり]が見[み]えた気[き]がする。',
      zh: '我好像看見水裡有一點小小的光。',
      choices: [
        { id: 'underwater_star', ja: '星[ほし]かな？', zh: '是星星嗎？', next: 'underwater_star_ending' },
        { id: 'familiar_light', ja: '誰[だれ]かがいたのかも。', zh: '或許有誰在那裡。', next: 'familiar_light_ending' }
      ]
    },
    underwater_star_ending: {
      ja: '星[ほし]って、湖[みずうみ]の中[なか]にもあるのかな。\nいつか近[ちか]くで見[み]てみたいな。',
      zh: '星星也會出現在湖裡嗎？\n真想有一天能靠近看看。',
      end: true,
      ending: 'underwater_star'
    },
    familiar_light_ending: {
      ja: 'そうかもしれないね。\nでも、なぜか懐[なつ]かしい感[かん]じがしたんだ。',
      zh: '也許吧。\n不過不知道為什麼，有種懷念的感覺。',
      end: true,
      ending: 'familiar_light'
    },
    branch_3: {
      ja: 'えっ？そんなことができるの？',
      zh: '咦？可以做到那種事嗎？',
      choices: [
        { id: 'invalid_number', ja: '電話番号[でんわばんごう]は昨日[きのう]です。', zh: '電話號碼是昨天。', next: 'invalid_number_ending' },
        { id: 'letter_to_time', ja: 'やっぱり手紙[てがみ]にしよう。', zh: '還是寫信好了。', next: 'letter_to_time_ending' }
      ]
    },
    invalid_number_ending: {
      ja: '昨日[きのう]……昨日[きのう]……。\nごめん、数字[すうじ]が一[ひと]つもないよ。',
      zh: '昨天……昨天……。\n抱歉，裡面連一個數字都沒有耶。',
      end: true,
      ending: 'invalid_number'
    },
    letter_to_time_ending: {
      ja: 'うん。手紙[てがみ]なら、いつか届[とど]くかもしれないから。',
      zh: '嗯。因為信件的話，說不定總有一天會送到。',
      end: true,
      ending: 'letter_to_time'
    }
  }
});
