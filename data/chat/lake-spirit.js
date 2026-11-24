// 湖之精靈的聊天劇本（第一話由使用者撰寫，2026-11-23 加入）。寫法見 data/chat/sunglasses-fish.js 開頭的說明。

registerChatScript({
  id: 'lake_spirit_intro_01',
  characterId: 'lake_spirit',
  title: '湖水的問候',
  type: 'first_meeting',
  order: 1,
  start: 'intro',
  nodes: {
    intro: {
      ja: 'こんにちは。私[わたし]の声[こえ]が聞[き]こえる？\n私[わたし]はこの湖[みずうみ]の精霊[せいれい]。人間[にんげん]と話[はな]すのは久[ひさ]しぶり。',
      zh: '你好。你聽得見我的聲音嗎？\n我是這座湖的精靈。好久沒有和人類說話了。',
      choices: [
        { id: 'busy', ja: '最近[さいきん]、あまり休[やす]む時間[じかん]がありません。', zh: '最近我沒有多少休息時間。', next: 'rest_reply' },
        { id: 'why_busy', ja: '人間[にんげん]はどうして忙[いそが]しいのかな。', zh: '人類為什麼這麼忙呢？', next: 'busy_reply' },
        { id: 'fish_joke', ja: '実[じつ]は、私[わたし]は魚[さかな]です。', zh: '其實，我是一條魚。', next: 'fish_reply' }
      ]
    },
    rest_reply: {
      ja: 'そう……。じゃあ、今[いま]だけは何[なに]もしなくていいよ。\n湖[みずうみ]の音[おと]を聞[き]いて、ゆっくり息[いき]をして。',
      zh: '這樣啊……那麼，至少現在什麼都不用做喔。\n聽聽湖水的聲音，慢慢呼吸。',
      choices: [
        { id: 'watch_water', ja: '湖[みずうみ]を見[み]ていたいです。', zh: '我想看看湖面。', next: 'water_end' },
        { id: 'ask_name', ja: 'あなたの名前[なまえ]を教[おし]えてください。', zh: '可以告訴我你的名字嗎？', next: 'name_end' }
      ]
    },
    busy_reply: {
      ja: '勉強[べんきょう]や仕事[しごと]があるからかな。\nでも、忙[いそが]しくない時間[じかん]も大切[たいせつ]だと思[おも]うよ。',
      zh: '或許是因為有學習和工作吧。\n不過，不忙碌的時間也很重要喔。',
      choices: [
        { id: 'agree', ja: 'そうですね。休[やす]むことも大切[たいせつ]です。', zh: '是啊，休息也很重要。', next: 'rest_end' },
        { id: 'ask_spirit', ja: '精霊[せいれい]も休[やす]みますか。', zh: '精靈也會休息嗎？', next: 'spirit_rest_end' }
      ]
    },
    fish_reply: {
      ja: 'そうなの？魚[さかな]なら、水[みず]の中[なか]で息[いき]ができるね。\n私[わたし]は魚[さかな]の友達[ともだち]がたくさんいるよ。',
      zh: '真的嗎？如果是魚，就能在水裡呼吸呢。\n我有很多魚朋友喔。',
      choices: [
        { id: 'pretend_yes', ja: 'はい。泳[およ]ぎ方[かた]も知[し]っています。', zh: '是啊，我也會游泳。', next: 'fish_yes_end' },
        { id: 'pretend_no', ja: 'うそです。人間[にんげん]です。', zh: '騙你的，我是人類。', next: 'fish_no_end' }
      ]
    },
    water_end: {
      ja: '水[みず]は何[なに]も急[いそ]がないよ。\nここにいる間[あいだ]、あなたも急[いそ]がなくていい。',
      zh: '水不會趕時間。\n待在這裡的時候，你也不必著急。',
      end: true,
      ending: 'quiet_rest'
    },
    name_end: {
      ja: '名前[なまえ]は、湖[みずうみ]が呼[よ]ぶ音[おと]みたいなもの。\n今[いま]は「湖[みずうみ]の精霊[せいれい]」でいいよ。また会[あ]おうね。',
      zh: '名字就像湖水呼喚時的聲音。\n現在叫我「湖之精靈」就可以了。下次見喔。',
      end: true,
      ending: 'quiet_rest'
    },
    rest_end: {
      ja: 'うん。休[やす]むと、心[こころ]にも水[みず]が戻[もど]る気[き]がするの。\n話[はな]してくれてありがとう。',
      zh: '嗯。休息的時候，感覺心裡也重新有了水。\n謝謝你告訴我。',
      end: true,
      ending: 'quiet_rest'
    },
    spirit_rest_end: {
      ja: '私[わたし]は夜[よる]に休[やす]むよ。月[つき]が水[みず]に映[うつ]る時[とき]、静[しず]かになるの。\nあなたも休[やす]めますように。',
      zh: '我在夜裡休息。月亮映在水面上的時候，湖就安靜下來了。\n希望你也能好好休息。',
      end: true,
      ending: 'quiet_rest'
    },
    fish_yes_end: {
      ja: 'すごいね。じゃあ、今度[こんど]いっしょに泳[およ]ごう。\n……あ、岸[きし]まで来[こ]られる？',
      zh: '好厲害。那下次一起游泳吧。\n……啊，你能游到岸邊嗎？',
      end: true,
      ending: 'playful_fish'
    },
    fish_no_end: {
      ja: 'ふふ、そうだと思[おも]った。\n人間[にんげん]でも魚[さかな]でも、ここではゆっくりしてね。',
      zh: '呵呵，我就猜到了。\n不管是人類還是魚，在這裡都可以慢慢休息喔。',
      end: true,
      ending: 'playful_fish'
    }
  }
});

// 第二話（使用者撰寫，2026-11-24 加入）。
registerChatScript({
  id: 'lake_spirit_daily_02',
  characterId: 'lake_spirit',
  title: '人類為什麼要上學？',
  type: 'daily',
  order: 2,
  start: 'intro',
  nodes: {
    intro: {
      ja: 'ねえ、人間[にんげん]は学校[がっこう]で何[なに]をするの？\n湖[みずうみ]にも学校[がっこう]があったら楽[たの]しそうだね。',
      zh: '欸，人類在學校都做什麼呢？\n如果湖裡也有學校，好像會很有趣呢。',
      choices: [
        { id: 'branch_1', ja: 'いろいろなことを勉強[べんきょう]するよ。', zh: '學習各種事情喔。', next: 'branch_1' },
        { id: 'branch_2', ja: '友達[ともだち]に会[あ]うところだよ。', zh: '是和朋友見面的地方喔。', next: 'branch_2' },
        { id: 'branch_3', ja: '試験[しけん]を受[う]けるところです。', zh: '是參加考試的地方。', next: 'branch_3' }
      ]
    },
    branch_1: {
      ja: 'じゃあ、湖[みずうみ]の学校[がっこう]では何[なに]を教[おし]えようかな？',
      zh: '那湖泊學校要教些什麼呢？',
      choices: [
        { id: 'swimming_school', ja: '泳[およ]ぎ方[かた]かな。', zh: '游泳的方法吧。', next: 'swimming_school_ending' },
        { id: 'japanese_school', ja: '日本語[にほんご]を教[おし]えよう。', zh: '教日文吧。', next: 'japanese_school_ending' }
      ]
    },
    swimming_school_ending: {
      ja: 'でも、魚[さかな]はみんな泳[およ]げるよ？\nあ、人間[にんげん]のための学校[がっこう]にしようか！',
      zh: '可是魚本來就會游泳呀？\n啊，那就開一間給人類的學校吧！',
      end: true,
      ending: 'swimming_school'
    },
    japanese_school_ending: {
      ja: 'いいね！最初[さいしょ]の言葉[ことば]は「こんにちは」にしよう！',
      zh: '好啊！第一個詞就學「你好」吧！',
      end: true,
      ending: 'japanese_school'
    },
    branch_2: {
      ja: 'それなら、魚[さかな]たちも学校[がっこう]に来[き]てくれるかな？',
      zh: '那魚兒們也會來上學嗎？',
      choices: [
        { id: 'dream_school', ja: '干物[ひもの]は来[こ]ないと思[おも]う。', zh: '我覺得鹹魚不會來。', next: 'dream_school_ending' },
        { id: 'everyone_school', ja: 'みんな来[く]るといいね。', zh: '希望大家都會來呢。', next: 'everyone_school_ending' }
      ]
    },
    dream_school_ending: {
      ja: 'じゃあ、寝[ね]ながら授業[じゅぎょう]を受[う]けられるようにしよう！',
      zh: '那就設計成可以一邊睡覺一邊上課吧！',
      end: true,
      ending: 'dream_school'
    },
    everyone_school_ending: {
      ja: 'うん。誰[だれ]でも来[こ]られる場所[ばしょ]にしたいな。',
      zh: '嗯。我想讓它成為任何人都能來的地方。',
      end: true,
      ending: 'everyone_school'
    },
    branch_3: {
      ja: '試験[しけん]？そういえば、試験[しけん]という名前[なまえ]の魚[さかな]がいるよ。\n人間[にんげん]はその魚[さかな]が怖[こわ]いの？',
      zh: '考試？這麼說來，有一隻名字叫考試的魚喔。\n人類很怕那隻魚嗎？',
      choices: [
        { id: 'no_exams', ja: 'とても怖[こわ]いです。', zh: '非常可怕。', next: 'no_exams_ending' },
        { id: 'courage', ja: '準備[じゅんび]すれば大丈夫[だいじょうぶ]だよ。', zh: '做好準備就沒問題喔。', next: 'courage_ending' }
      ]
    },
    no_exams_ending: {
      ja: 'じゃあ、湖[みずうみ]の学校[がっこう]には試験[しけん]を作[つく]らないね。',
      zh: '那湖泊學校就不要設置考試了喔。',
      end: true,
      ending: 'no_exams'
    },
    courage_ending: {
      ja: 'そうなんだ。怖[こわ]いものにも立[た]ち向[む]かえるんだね。',
      zh: '原來如此。即使是害怕的事物，也能勇敢面對呢。',
      end: true,
      ending: 'courage'
    }
  }
});
