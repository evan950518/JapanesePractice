// 墨鏡魚的聊天劇本（第一話由使用者提供的 sunglasses_fish_intro_v1.json 轉成）。
// 寫法：
//   一段劇本 = registerChatScript({ id, characterId, title, order, start, nodes })
//     order  同一角色的第幾話，依序解鎖（一天最多一話）
//     start  第一個節點的代號
//   節點：{ ja, zh, choices } 或結尾節點 { ja, zh, end: true, ending }
//     ja / zh   角色說的話與翻譯；用 \n 分段，每段是一個對話泡泡（ja 與 zh 的段數要一樣）
//     choices   使用者的回覆，2～4 個：{ id, ja, zh, next }，next 是下一個節點的代號
//     ending    結局代號，記在聊天紀錄裡，之後的劇本或成就可以用
//   標音：漢字後面接 [讀音]，例如 湖[みずうみ]、見[み]る目[め]；只標在緊接的那串漢字上。

registerChatScript({
  id: 'sunglasses_intro_01',
  characterId: 'sunglasses_fish',
  title: '湖中第一帥',
  type: 'first_meeting',
  order: 1,
  start: 'intro',
  nodes: {
    intro: {
      ja: 'おい、そこの君[きみ]！\nオレはこの湖[みずうみ]で一番[いちばん]かっこいい魚[さかな]、サングラスフィッシュだ！\nこのサングラス、どうだ？',
      zh: '喂，那邊的你！\n我是這座湖裡最帥的魚，墨鏡魚！\n這副墨鏡怎麼樣？',
      choices: [
        { id: 'praise', ja: 'すごくかっこいいね！', zh: '超帥的耶！', next: 'praise_reply' },
        { id: 'question', ja: '魚[さかな]なのに、どうしてサングラスをかけているの？', zh: '明明是魚，為什麼要戴墨鏡？', next: 'question_reply' },
        { id: 'banana', ja: '昨日[きのう]、バナナと話[はな]したよ。', zh: '昨天我跟香蕉說話了。', next: 'banana_reply' },
        { id: 'where', ja: 'そのサングラス、どこで買[か]ったの？', zh: '那副墨鏡在哪裡買的？', next: 'where_reply' }
      ]
    },
    praise_reply: {
      ja: 'だろ？君[きみ]は見[み]る目[め]があるな！\nじゃあ、オレのファンになるか？',
      zh: '對吧？你真有眼光！\n那你要當我的粉絲嗎？',
      choices: [
        { id: 'fan_yes', ja: 'もちろん！サインをください！', zh: '當然！請給我簽名！', next: 'fan_ending' },
        { id: 'fan_no', ja: '友達[ともだち]ならいいよ。', zh: '當朋友的話可以喔。', next: 'friend_ending' },
        { id: 'fan_why', ja: 'ファンになると、何[なに]かもらえるの？', zh: '當粉絲會得到什麼嗎？', next: 'fan_benefit' }
      ]
    },
    fan_benefit: {
      ja: '毎日[まいにち]、オレのかっこいい話[はなし]が聞[き]けるぞ！',
      zh: '每天都能聽我講帥氣的故事喔！',
      choices: [
        { id: 'benefit_pass', ja: 'じゃあ、友達[ともだち]でいいや。', zh: '那還是當朋友就好。', next: 'friend_ending' },
        { id: 'benefit_deal', ja: 'それはすごいね！', zh: '那真厲害耶！', next: 'fan_ending' }
      ]
    },
    question_reply: {
      ja: 'いい質問[しつもん]だ。\n必要[ひつよう]だからじゃない。かっこいいからだ！',
      zh: '問得好。\n不是因為需要，而是因為帥！',
      choices: [
        { id: 'question_dark', ja: 'でも、水[みず]の中[なか]は暗[くら]くない？', zh: '可是水裡不會很暗嗎？', next: 'dark_reply' },
        { id: 'question_agree', ja: 'なるほど。かっこよさは大事[だいじ]だね。', zh: '原來如此，帥氣很重要呢。', next: 'philosophy_ending' },
        { id: 'question_remove', ja: 'ちょっと外[はず]してみて！', zh: '拿下來一下嘛！', next: 'remove_reply' }
      ]
    },
    dark_reply: {
      ja: '……たまに岩[いわ]にぶつかる。\nでも、これは秘密[ひみつ]だぞ！',
      zh: '……偶爾會撞到石頭。\n但這可是秘密喔！',
      choices: [
        { id: 'dark_keep', ja: '誰[だれ]にも言[い]わないよ。', zh: '我不會跟別人說的。', next: 'secret_ending' },
        { id: 'dark_laugh', ja: 'それ、危[あぶ]ないよ！', zh: '那很危險耶！', next: 'safety_ending' }
      ]
    },
    remove_reply: {
      ja: 'だ、だめだ！これはオレの大事[だいじ]なアイデンティティーなんだ！',
      zh: '不、不行！這可是我重要的身分象徵！',
      choices: [
        { id: 'remove_ok', ja: 'わかった。ごめんね。', zh: '知道了，抱歉啦。', next: 'friend_ending' },
        { id: 'remove_why', ja: 'じゃあ、寝[ね]るときもかけるの？', zh: '那睡覺時也戴著嗎？', next: 'sleep_ending' }
      ]
    },
    banana_reply: {
      ja: '……は？バナナ？\nオレのサングラスの話[はなし]をしてたよな！？',
      zh: '……蛤？香蕉？\n我們剛剛不是在講我的墨鏡嗎！？',
      choices: [
        { id: 'banana_fish', ja: 'バナナは魚[さかな]だと思[おも]う？', zh: '你覺得香蕉是魚嗎？', next: 'banana_fish_reply' },
        { id: 'banana_apology', ja: 'ごめん、ちょっと言[い]ってみたかった。', zh: '抱歉，只是突然想講講看。', next: 'banana_apology_ending' },
        { id: 'banana_glasses', ja: 'そのバナナもサングラスをかけていたよ。', zh: '那根香蕉也戴著墨鏡喔。', next: 'banana_rival_reply' }
      ]
    },
    banana_fish_reply: {
      ja: '違[ちが]うに決[き]まってるだろ！\n……でも、泳[およ]げるバナナなら少[すこ]し見[み]てみたいな。',
      zh: '當然不是啊！\n……不過，如果是會游泳的香蕉，我倒有點想看看。',
      choices: [
        { id: 'banana_end', ja: '見[み]つけたら教[おし]えるね。', zh: '找到的話再告訴你。', next: 'banana_ending' },
        { id: 'banana_hunt', ja: 'じゃあ、一緒[いっしょ]に探[さが]そう！', zh: '那一起找吧！', next: 'banana_hunt_ending' }
      ]
    },
    banana_rival_reply: {
      ja: 'なにっ！？オレのライバルがバナナだと！？\nそいつ、どこにいるんだ！',
      zh: '什麼！？我的對手竟然是香蕉！？\n那傢伙在哪裡！',
      choices: [
        { id: 'rival_unknown', ja: 'もう帰[かえ]ったよ。', zh: '牠已經回去了。', next: 'banana_rival_ending' },
        { id: 'rival_joke', ja: 'たぶん、スーパーにいるよ。', zh: '大概在超市吧。', next: 'supermarket_ending' }
      ]
    },
    where_reply: {
      ja: 'ふふん、これは湖[みずうみ]の宝物[たからもの]だ！\nある日[ひ]、水[みず]の上[うえ]から落[お]ちてきたんだ。',
      zh: '哼哼，這可是湖裡的寶物！\n某天它從水面上掉下來的。',
      choices: [
        { id: 'where_lost', ja: 'それ、誰[だれ]かの落[お]とし物[もの]じゃない？', zh: '那不是別人掉的東西嗎？', next: 'lost_reply' },
        { id: 'where_lucky', ja: 'いいものを見[み]つけたね！', zh: '你撿到好東西了呢！', next: 'treasure_ending' },
        { id: 'where_more', ja: 'ほかにも何[なに]か落[お]ちてくるの？', zh: '還會有其他東西掉下來嗎？', next: 'lake_reply' }
      ]
    },
    lost_reply: {
      ja: '……えっ。\nじゃ、じゃあ、持[も]ち主[ぬし]を探[さが]したほうがいいかな？',
      zh: '……咦。\n那、那是不是該找找主人？',
      choices: [
        { id: 'lost_yes', ja: 'うん、それがいいと思[おも]う。', zh: '嗯，我覺得那樣比較好。', next: 'honest_ending' },
        { id: 'lost_no', ja: 'まずは湖[みずうみ]の友達[ともだち]に聞[き]いてみよう。', zh: '先問問湖裡的朋友吧。', next: 'friend_ending' }
      ]
    },
    lake_reply: {
      ja: '空[あ]き缶[かん]とか、古[ふる]い靴[くつ]とか……。\nこの前[まえ]は変[へん]な手紙[てがみ]も見[み]たぞ。',
      zh: '空罐頭啦、舊鞋子啦……\n前陣子還看過一封奇怪的信喔。',
      choices: [
        { id: 'lake_letter', ja: '変[へん]な手紙[てがみ]？気[き]になる！', zh: '奇怪的信？我很好奇！', next: 'letter_ending' },
        { id: 'lake_trash', ja: '湖[みずうみ]をきれいにしたいね。', zh: '真想把湖整理乾淨呢。', next: 'clean_ending' }
      ]
    },
    fan_ending: {
      ja: 'よし！ファン第一号[だいいちごう]にしてやる！\nまた連絡[れんらく]するぜ！',
      zh: '好！就讓你當我的頭號粉絲！\n下次再聯絡啦！',
      end: true,
      ending: 'fan'
    },
    friend_ending: {
      ja: '友達[ともだち]か。悪[わる]くないな！\nこれからよろしくな！',
      zh: '朋友啊，也不錯嘛！\n以後多多指教！',
      end: true,
      ending: 'friend'
    },
    philosophy_ending: {
      ja: 'そうだろ！君[きみ]とは気[き]が合[あ]いそうだ。\nまた話[はな]そうぜ！',
      zh: '對吧！感覺我們很合得來。\n下次再聊！',
      end: true,
      ending: 'philosophy'
    },
    secret_ending: {
      ja: '助[たす]かるぜ！君[きみ]は信用[しんよう]できるな。\nじゃあ、またな！',
      zh: '幫大忙了！你真值得信任。\n那下次見！',
      end: true,
      ending: 'secret'
    },
    safety_ending: {
      ja: 'わ、わかってるよ！明日[あした]から気[き]をつける！\n……たぶん。',
      zh: '我、我知道啦！明天開始會小心！\n……大概吧。',
      end: true,
      ending: 'safety'
    },
    sleep_ending: {
      ja: 'もちろん！……いや、寝[ね]るときは外[はず]すかな。\nこの話[はなし]は内緒[ないしょ]だぞ！',
      zh: '當然！……不對，睡覺時應該會拿下來吧。\n這件事要保密喔！',
      end: true,
      ending: 'sleep'
    },
    banana_apology_ending: {
      ja: '変[へん]なやつだな、君[きみ]は。\nでも、ちょっと面白[おもしろ]かったぜ！',
      zh: '你這人真奇怪。\n不過，還滿好笑的啦！',
      end: true,
      ending: 'banana_apology'
    },
    banana_ending: {
      ja: '約束[やくそく]だぞ！\nオレも湖[みずうみ]の中[なか]を探[さが]してみる！',
      zh: '說好了喔！\n我也去湖裡找找！',
      end: true,
      ending: 'banana'
    },
    banana_hunt_ending: {
      ja: 'よし、バナナ探検隊[たんけんたい]の結成[けっせい]だ！\n……なんでこうなったんだ？',
      zh: '好，香蕉探險隊成立！\n……事情怎麼會變這樣？',
      end: true,
      ending: 'banana_hunt'
    },
    banana_rival_ending: {
      ja: '逃[に]げたか……。\n次[つぎ]に会[あ]ったら勝負[しょうぶ]だ！',
      zh: '逃走了嗎……\n下次見面一定要決勝負！',
      end: true,
      ending: 'banana_rival'
    },
    supermarket_ending: {
      ja: 'スーパー！？\n……オレ、陸[りく]には行[い]けないんだけど。',
      zh: '超市！？\n……可是我沒辦法上岸耶。',
      end: true,
      ending: 'supermarket'
    },
    treasure_ending: {
      ja: 'だろ？運[うん]も実力[じつりょく]のうちさ！\nまたオレの宝物[たからもの]を見[み]せてやるよ！',
      zh: '對吧？運氣也是實力的一部分！\n下次再給你看我的寶物！',
      end: true,
      ending: 'treasure'
    },
    honest_ending: {
      ja: 'そうだな。ちょっと探[さが]してみるよ。\nでも、似合[にあ]ってるだろ？',
      zh: '也是啦。我會稍微找找看。\n不過，真的很適合我吧？',
      end: true,
      ending: 'honest'
    },
    letter_ending: {
      ja: 'オレもよく読[よ]めなかったんだ。\nまた見[み]つけたら教[おし]えるぜ！',
      zh: '我也沒看清楚內容。\n再找到的話就告訴你！',
      end: true,
      ending: 'letter'
    },
    clean_ending: {
      ja: 'そうだな。きれいな湖[みずうみ]のほうがオレも映[は]えるし！\nまたな！',
      zh: '是啊，乾淨的湖才更能襯托我的帥氣！\n下次見！',
      end: true,
      ending: 'clean'
    }
  }
});

// 第二話（使用者撰寫，2026-11-24 加入）。
registerChatScript({
  id: 'sunglasses_daily_02',
  characterId: 'sunglasses_fish',
  title: '墨鏡失蹤事件',
  type: 'daily',
  order: 2,
  start: 'intro',
  nodes: {
    intro: {
      ja: '大変[たいへん]だ！！！\nいや、別[べつ]に慌[あわ]ててないけど。オレのサングラスが見[み]つからないんだ！',
      zh: '出大事了！！！\n不，我才沒有慌張。本大爺的墨鏡找不到了！',
      choices: [
        { id: 'branch_1', ja: '一緒[いっしょ]に探[さが]そう！', zh: '一起找吧！', next: 'branch_1' },
        { id: 'branch_2', ja: '頭[あたま]の上[うえ]にない？', zh: '是不是在你頭上？', next: 'branch_2' },
        { id: 'branch_3', ja: '葉[は]っぱで作[つく]れば？', zh: '用樹葉做一副如何？', next: 'branch_3' },
        { id: 'branch_4', ja: 'おめでとうございます。', zh: '恭喜你。', next: 'branch_4' }
      ]
    },
    branch_1: {
      ja: 'さすがだ！まず、どこを探[さが]せばいい？',
      zh: '不愧是你！首先該去哪裡找？',
      choices: [
        { id: 'secret_search', ja: '湖[みずうみ]の底[そこ]は？', zh: '湖底呢？', next: 'secret_search_ending' },
        { id: 'suspect', ja: 'AIフィッシュに聞[き]いてみよう。', zh: '問問AI魚吧。', next: 'suspect_ending' }
      ]
    },
    secret_search_ending: {
      ja: 'あった！石[いし]の下[した]にあったぞ！\n……誰[だれ]にも言[い]うなよ。',
      zh: '找到了！在石頭下面！\n……不准告訴任何人喔。',
      end: true,
      ending: 'secret_search'
    },
    suspect_ending: {
      ja: 'あいつ、昨日[きのう]オレのサングラスを調[しら]べてたな。\nよし、今[いま]から聞[き]いてくる！',
      zh: '那傢伙昨天還在研究我的墨鏡呢。\n好，我現在就去問牠！',
      end: true,
      ending: 'suspect'
    },
    branch_2: {
      ja: 'そんなわけないだろ！\n……あっ。これは、その……。',
      zh: '怎麼可能啦！\n……啊。這個嘛，那個……。',
      choices: [
        { id: 'lucky', ja: '見[み]つかってよかったね。', zh: '找到就好啦。', next: 'lucky_ending' },
        { id: 'acting', ja: 'かっこいいね。', zh: '真帥呢。', next: 'acting_ending' }
      ]
    },
    lucky_ending: {
      ja: 'そうだな！今日[きょう]は運[うん]がいいぜ！',
      zh: '是啊！今天運氣真好！',
      end: true,
      ending: 'lucky'
    },
    acting_ending: {
      ja: '……今[いま]のは全部[ぜんぶ]演技[えんぎ]だ！\nオレの演技力[えんぎりょく]もすごいだろ？',
      zh: '……剛才全部都是演技！\n本大爺的演技也很厲害吧？',
      end: true,
      ending: 'acting'
    },
    branch_3: {
      ja: 'なるほど！新[あたら]しいファッションだな！',
      zh: '原來如此！是新的時尚風格啊！',
      choices: [
        { id: 'fashion', ja: '緑[みどり]が似合[にあ]うよ。', zh: '綠色很適合你喔。', next: 'fashion_ending' },
        { id: 'salad', ja: 'キャベツもいいよ。', zh: '高麗菜也不錯喔。', next: 'salad_ending' }
      ]
    },
    fashion_ending: {
      ja: '明日[あした]から湖[みずうみ]で流行[りゅうこう]するかもな！',
      zh: '說不定明天就會在湖裡流行起來！',
      end: true,
      ending: 'fashion'
    },
    salad_ending: {
      ja: 'オレはサラダじゃないぞ！',
      zh: '本大爺可不是沙拉啊！',
      end: true,
      ending: 'salad'
    },
    branch_4: {
      ja: '何[なに]がめでたいんだよ！？',
      zh: '有什麼好恭喜的啊！？',
      choices: [
        { id: 'self_discovery', ja: '新[あたら]しい自分[じぶん]になれるよ。', zh: '你可以成為全新的自己。', next: 'self_discovery_ending' },
        { id: 'graduation', ja: '今日[きょう]はサングラスの卒業式[そつぎょうしき]です。', zh: '今天是墨鏡的畢業典禮。', next: 'graduation_ending' }
      ]
    },
    self_discovery_ending: {
      ja: '……サングラスがなくても、オレはかっこいいのか？\nいや、やっぱり探[さが]してくる！',
      zh: '……就算沒有墨鏡，本大爺也很帥嗎？\n不行，我還是去找好了！',
      end: true,
      ending: 'self_discovery'
    },
    graduation_ending: {
      ja: '卒業[そつぎょう]させるな！\nまだ探[さが]してるんだよ！',
      zh: '不要讓它畢業啊！\n我還在找耶！',
      end: true,
      ending: 'graduation'
    }
  }
});
