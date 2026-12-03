// 墨鏡魚的聊天劇本（第一話由使用者提供的 sunglasses_fish_intro_v1.json 轉成）。
// 寫法：
//   一段劇本 = registerChatScript({ id, characterId, title, order, start, nodes })
//     order  同一角色的第幾話，依序解鎖（一天最多一話）
//     start  第一個節點的代號
//   節點：{ ja, zh, choices } 或結尾節點 { ja, zh, end: true, ending }
//     ja / zh   角色說的話與翻譯；用 \n 分段，每段是一個對話泡泡（ja 與 zh 的段數要一樣）
//     choices   使用者的回覆，2～5 個：{ id, ja, zh, next }，next 是下一個節點的代號
//     ending    結局代號，記在聊天紀錄裡，之後的劇本或成就可以用
//     endingTitle  中文結局名稱（選用，第四話起有；目前畫面沒用到）
//   標音：漢字後面接 [讀音]，例如 湖[みずうみ]、見[み]る目[め]；只標在緊接的那串漢字上。
//   特殊呈現（選用；沒寫就是一般泡泡與選項）：
//     system   置中的系統訊息 { text, zh, tone, position }；tone 是 'info'／'warning'／'error'／'ok'，
//              position 是 'before'（在台詞前）或 'after'（預設，在台詞後）。例：AI 魚第三話 b2、g1、g2
//     effect   'glitch'：這個節點的泡泡與系統訊息出現時短暫故障抖動（減少動態效果時不播）
//     image    角色傳來的照片 { src, alt, after }，插在第 after 句之後（省略則放最後）；點一下放大，
//              載入失敗時顯示 alt 文字。圖檔放 assets/chat/。例：漂流瓶幽靈第三話 intro
//              可加 title／titleZh、caption／captionZh、frame: 'memory' 畫成有標題的框。例：湖之精靈第四話 a
//     cards    插在台詞中間的卡片 [{ type, after, ... }]，after 同 image。type：
//              'report' 分析報告（例：AI 魚第四話 a）、'timer' 運動計時器（鹹魚第四話 a）、
//              'news' 模擬新聞（湖邊釣客第四話 d3）、'gift' 贈禮（漂流瓶幽靈第四話 c4，贈禮用 registerChatGift 登記）、
//              'wave' 示意波形（AI 魚第五話 a）、'wish' 願望紙條＋'wishFlip' 翻面（湖之精靈第五話 a1）、
//              'letter' 可展開的舊信（漂流瓶幽靈第五話 intro）、'compare' 字跡並排（漂流瓶幽靈第五話 b1）
//     image.ratio  照片縮圖比例（預設裁成 3:2，例如 '1 / 1' 照正方形顯示）
//     system.text  可以標音
//     vote     把選項畫成投票卡 { title, zh, counter, candidates: [{ choice, name, zh, icon, votes }] }，
//              choice 對應選項 id；選完播開票動畫（可略過），票數 = votes ＋ 使用者那一票。例：本檔第三話 b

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
      ending: 'fan',
      endingTitle: '頭號粉絲'
    },
    friend_ending: {
      ja: '友達[ともだち]か。悪[わる]くないな！\nこれからよろしくな！',
      zh: '朋友啊，也不錯嘛！\n以後多多指教！',
      end: true,
      ending: 'friend',
      endingTitle: '多多指教的朋友'
    },
    philosophy_ending: {
      ja: 'そうだろ！君[きみ]とは気[き]が合[あ]いそうだ。\nまた話[はな]そうぜ！',
      zh: '對吧！感覺我們很合得來。\n下次再聊！',
      end: true,
      ending: 'philosophy',
      endingTitle: '合得來的哲學'
    },
    secret_ending: {
      ja: '助[たす]かるぜ！君[きみ]は信用[しんよう]できるな。\nじゃあ、またな！',
      zh: '幫大忙了！你真值得信任。\n那下次見！',
      end: true,
      ending: 'secret',
      endingTitle: '值得信任的人'
    },
    safety_ending: {
      ja: 'わ、わかってるよ！明日[あした]から気[き]をつける！\n……たぶん。',
      zh: '我、我知道啦！明天開始會小心！\n……大概吧。',
      end: true,
      ending: 'safety',
      endingTitle: '明天開始小心'
    },
    sleep_ending: {
      ja: 'もちろん！……いや、寝[ね]るときは外[はず]すかな。\nこの話[はなし]は内緒[ないしょ]だぞ！',
      zh: '當然！……不對，睡覺時應該會拿下來吧。\n這件事要保密喔！',
      end: true,
      ending: 'sleep',
      endingTitle: '睡覺時的祕密'
    },
    banana_apology_ending: {
      ja: '変[へん]なやつだな、君[きみ]は。\nでも、ちょっと面白[おもしろ]かったぜ！',
      zh: '你這人真奇怪。\n不過，還滿好笑的啦！',
      end: true,
      ending: 'banana_apology',
      endingTitle: '奇怪又好笑的人'
    },
    banana_ending: {
      ja: '約束[やくそく]だぞ！\nオレも湖[みずうみ]の中[なか]を探[さが]してみる！',
      zh: '說好了喔！\n我也去湖裡找找！',
      end: true,
      ending: 'banana',
      endingTitle: '尋找香蕉的約定'
    },
    banana_hunt_ending: {
      ja: 'よし、バナナ探検隊[たんけんたい]の結成[けっせい]だ！\n……なんでこうなったんだ？',
      zh: '好，香蕉探險隊成立！\n……事情怎麼會變這樣？',
      end: true,
      ending: 'banana_hunt',
      endingTitle: '香蕉探險隊成立'
    },
    banana_rival_ending: {
      ja: '逃[に]げたか……。\n次[つぎ]に会[あ]ったら勝負[しょうぶ]だ！',
      zh: '逃走了嗎……\n下次見面一定要決勝負！',
      end: true,
      ending: 'banana_rival',
      endingTitle: '宿命的對手'
    },
    supermarket_ending: {
      ja: 'スーパー！？\n……オレ、陸[りく]には行[い]けないんだけど。',
      zh: '超市！？\n……可是我沒辦法上岸耶。',
      end: true,
      ending: 'supermarket',
      endingTitle: '上不了岸的購物'
    },
    treasure_ending: {
      ja: 'だろ？運[うん]も実力[じつりょく]のうちさ！\nまたオレの宝物[たからもの]を見[み]せてやるよ！',
      zh: '對吧？運氣也是實力的一部分！\n下次再給你看我的寶物！',
      end: true,
      ending: 'treasure',
      endingTitle: '運氣也是實力'
    },
    honest_ending: {
      ja: 'そうだな。ちょっと探[さが]してみるよ。\nでも、似合[にあ]ってるだろ？',
      zh: '也是啦。我會稍微找找看。\n不過，真的很適合我吧？',
      end: true,
      ending: 'honest',
      endingTitle: '真的很適合我吧'
    },
    letter_ending: {
      ja: 'オレもよく読[よ]めなかったんだ。\nまた見[み]つけたら教[おし]えるぜ！',
      zh: '我也沒看清楚內容。\n再找到的話就告訴你！',
      end: true,
      ending: 'letter',
      endingTitle: '沒看清楚的信'
    },
    clean_ending: {
      ja: 'そうだな。きれいな湖[みずうみ]のほうがオレも映[は]えるし！\nまたな！',
      zh: '是啊，乾淨的湖才更能襯托我的帥氣！\n下次見！',
      end: true,
      ending: 'clean',
      endingTitle: '乾淨的湖襯托帥氣'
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
      ending: 'secret_search',
      endingTitle: '石頭下的祕密'
    },
    suspect_ending: {
      ja: 'あいつ、昨日[きのう]オレのサングラスを調[しら]べてたな。\nよし、今[いま]から聞[き]いてくる！',
      zh: '那傢伙昨天還在研究我的墨鏡呢。\n好，我現在就去問牠！',
      end: true,
      ending: 'suspect',
      endingTitle: '頭號嫌疑犯'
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
      ending: 'lucky',
      endingTitle: '今天運氣真好'
    },
    acting_ending: {
      ja: '……今[いま]のは全部[ぜんぶ]演技[えんぎ]だ！\nオレの演技力[えんぎりょく]もすごいだろ？',
      zh: '……剛才全部都是演技！\n本大爺的演技也很厲害吧？',
      end: true,
      ending: 'acting',
      endingTitle: '全都是演技'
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
      ending: 'fashion',
      endingTitle: '湖中新流行'
    },
    salad_ending: {
      ja: 'オレはサラダじゃないぞ！',
      zh: '本大爺可不是沙拉啊！',
      end: true,
      ending: 'salad',
      endingTitle: '本大爺不是沙拉'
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
      ending: 'self_discovery',
      endingTitle: '沒有墨鏡也很帥？'
    },
    graduation_ending: {
      ja: '卒業[そつぎょう]させるな！\nまだ探[さが]してるんだよ！',
      zh: '不要讓它畢業啊！\n我還在找耶！',
      end: true,
      ending: 'graduation',
      endingTitle: '墨鏡畢業典禮'
    }
  }
});

// 第三話（使用者撰寫，2026-11-25 加入）。
registerChatScript({
  id: 'sunglasses_daily_03',
  characterId: 'sunglasses_fish',
  title: '全湖人氣投票',
  type: 'daily',
  order: 3,
  start: 'intro',
  nodes: {
    intro: {
      ja: '重大発表[じゅうだいはっぴょう]だ！\n第一回[だいいっかい]、湖[みずうみ]の人気投票[にんきとうひょう]を開催[かいさい]するぞ！\n候補者[こうほしゃ]は……オレだ！以上[いじょう]！',
      zh: '重大宣布！\n第一屆全湖人氣投票正式舉辦！\n候選人是……本大爺！以上！',
      choices: [
        { id: 'a', ja: '君[きみ]に一票[いっぴょう]！', zh: '投你一票！', next: 'a' },
        { id: 'b', ja: 'ほかの候補者[こうほしゃ]は？', zh: '其他候選人呢？', next: 'b' },
        { id: 'c', ja: '石[いし]に投票[とうひょう]したい。', zh: '我想投給石頭。', next: 'c' },
        { id: 'd', ja: '選挙管理委員会[せんきょかんりいいんかい]はありますか？', zh: '請問有選舉委員會嗎？', next: 'd' }
      ]
    },
    a: {
      ja: 'さすが、見[み]る目[め]があるな！\nところで、もう一票[いっぴょう]入[い]れないか？',
      zh: '不愧是你，真有眼光！\n話說，要不要再投一票？',
      choices: [
        { id: 'a1', ja: '一人一票[ひとりいっぴょう]だよ。', zh: '一人一票喔。', next: 'a1' },
        { id: 'a2', ja: '百票[ひゃっぴょう]入[い]れます。', zh: '我要投一百票。', next: 'a2' }
      ]
    },
    a1: {
      ja: '厳[きび]しいな……。\nまあ、一票[いっぴょう]でもオレの魅力[みりょく]は伝[つた]わるからな！',
      zh: '真嚴格啊……。\n算了，即使只有一票也能傳達本大爺的魅力！',
      end: true,
      ending: 'fair_vote',
      endingTitle: '一票的魅力'
    },
    a2: {
      ja: 'よし！これで圧勝[あっしょう]だ！\n……AIフィッシュに九十九票[きゅうじゅうきゅうひょう]も消[け]された。',
      zh: '好！這下壓倒性勝利了！\n……被AI魚刪掉了九十九票。',
      end: true,
      ending: 'invalid_votes',
      endingTitle: '九十九張廢票'
    },
    b: {
      ja: 'え？オレだけじゃダメなのか？\n仕方[しかた]ない。石[いし]とバナナも候補[こうほ]に入[い]れよう。',
      zh: '咦？只有本大爺不行嗎？\n沒辦法。就把石頭跟香蕉也列入候選名單吧。',
      choices: [
        { id: 'b1', ja: 'サングラスフィッシュに投票[とうひょう]する。', zh: '投給墨鏡魚。', next: 'b1' },
        { id: 'b2', ja: '石[いし]に投票[とうひょう]する。', zh: '投給石頭。', next: 'b2' },
        { id: 'b3', ja: 'バナナに投票[とうひょう]する。', zh: '投給香蕉。', next: 'b3' }
      ],
      // 投票卡：原本 8、10、1 票，加上使用者那一票；石頭一定當選（劇情笑點）。
      vote: {
        title: '第一回[だいいっかい] 湖[みずうみ]の人気投票[にんきとうひょう]',
        zh: '第一屆全湖人氣投票',
        counter: '計票：AI 魚',
        candidates: [
          { choice: 'b1', name: 'サングラスフィッシュ', zh: '墨鏡魚', icon: '🕶️', votes: 8 },
          { choice: 'b2', name: '石[いし]', zh: '石頭', icon: '🪨', votes: 10 },
          { choice: 'b3', name: 'バナナ', zh: '香蕉', icon: '🍌', votes: 1 }
        ]
      }
    },
    b1: {
      ja: '開票結果[かいひょうけっか]が出[で]たぞ！\nオレは九票[きゅうひょう]、石[いし]は十票[じゅっぴょう]……。\n待[ま]て！石[いし]は何[なに]もしてないだろ！？',
      zh: '開票結果出來了！\n本大爺九票，石頭十票……。\n等等！石頭明明什麼都沒做吧！？',
      end: true,
      ending: 'graceful_defeat',
      endingTitle: '輸給什麼都沒做的石頭'
    },
    b2: {
      ja: '石[いし]が十一票[じゅういっぴょう]で優勝[ゆうしょう]……。\nAIフィッシュ！もう一度[いちど]数[かぞ]えてくれ！\n……結果[けっか]は同[おな]じだって。',
      zh: '石頭以十一票獲勝……。\nAI魚！給本大爺重新計票！\n……牠說結果一樣。',
      end: true,
      ending: 'stone_wins',
      endingTitle: '重新計票也一樣'
    },
    b3: {
      ja: 'バナナに二票[にひょう]も入[はい]ってるぞ！？\nもう一人[ひとり]は誰[だれ]だよ！\nまさか、あの瓶[びん]の幽霊[ゆうれい]か……？',
      zh: '香蕉竟然有兩票！？\n另一個人到底是誰啊！\n難道是那個瓶子裡的幽靈……？',
      end: true,
      ending: 'banana_supporter',
      endingTitle: '香蕉的神祕支持者'
    },
    c: {
      ja: '石[いし]のどこがいいんだよ！？',
      zh: '石頭到底哪裡好啊！？',
      choices: [
        { id: 'c1', ja: '静[しず]かなところ。', zh: '安靜這一點。', next: 'c1' },
        { id: 'c2', ja: 'かっこいいところ。', zh: '很帥這一點。', next: 'c2' }
      ]
    },
    c1: {
      ja: '…………。\nどうだ？静[しず]かなオレもかっこいいだろ？',
      zh: '…………。\n如何？安靜的本大爺也很帥吧？',
      end: true,
      ending: 'silent_campaign',
      endingTitle: '安靜的競選'
    },
    c2: {
      ja: 'オレよりかっこいい石[いし]なんて認[みと]めないぞ！\n今度[こんど]、その石[いし]にサングラスをかけてみるか……。',
      zh: '本大爺才不承認有比我帥的石頭！\n下次要不要幫那塊石頭戴上墨鏡呢……。',
      end: true,
      ending: 'handsome_stone',
      endingTitle: '戴墨鏡的石頭'
    },
    d: {
      ja: 'もちろん！オレが委員長[いいんちょう]だ！',
      zh: '當然！本大爺就是委員長！',
      choices: [
        { id: 'd1', ja: '候補者[こうほしゃ]もあなたですよね？', zh: '候選人也是你吧？', next: 'd1' },
        { id: 'd2', ja: 'AIフィッシュに任[まか]せよう。', zh: '交給AI魚吧。', next: 'd2' }
      ]
    },
    d1: {
      ja: 'そうだ！司会[しかい]もオレだ！\n……忙[いそが]しいから、そろそろ行[い]くぞ！',
      zh: '沒錯！主持人也是本大爺！\n……我很忙，差不多該走了！',
      end: true,
      ending: 'many_roles',
      endingTitle: '主持人也是本大爺'
    },
    d2: {
      ja: 'よし、あいつに頼[たの]もう！\n……候補者[こうほしゃ]と委員長[いいんちょう]は別[べつ]にしろって言[い]われた。\n面倒[めんどう]だから、今日[きょう]は中止[ちゅうし]だ！',
      zh: '好，就拜託那傢伙吧！\n……牠說候選人跟委員長必須是不同人。\n太麻煩了，今天取消！',
      end: true,
      ending: 'election_cancelled',
      endingTitle: '選舉取消'
    }
  }
});

// 第四話（使用者撰寫，2026-11-27 加入）。結局代號沿用來源 JSON 的終點節點代號，endingTitle 是中文結局名稱。
registerChatScript({
  id: 'sunglasses_daily_04',
  characterId: 'sunglasses_fish',
  title: '香蕉的逆襲',
  type: 'daily',
  order: 4,
  start: 'intro',
  nodes: {
    intro: {
      ja: 'おい、大変[たいへん]だ！\n町[まち]の商店街[しょうてんがい]で、バナナが売[う]られているらしい。\nしかも、すごい人気[にんき]だそうだ。\nまさか……オレの人気[にんき]を奪[うば]うつもりか！？',
      zh: '喂，大事不好了！\n聽說鎮上的商店街在賣香蕉。\n而且似乎超受歡迎。\n難道……想搶走本大爺的人氣！？',
      choices: [
        { id: 'a', ja: 'ただのバナナだよ。', zh: '只是香蕉啦。', next: 'a' },
        { id: 'b', ja: '負[ま]けないように頑張[がんば]って！', zh: '加油，別輸了！', next: 'b' },
        { id: 'c', ja: 'バナナを買[か]いに行[い]こう。', zh: '去買香蕉吧。', next: 'c' },
        { id: 'd', ja: '実[じつ]は、私[わたし]もバナナです。', zh: '其實我也是香蕉。', next: 'd' }
      ]
    },
    a: {
      ja: '人気投票[にんきとうひょう]でもバナナの話[はなし]が出[で]たんだぞ！\n何[なに]かの計画[けいかく]に違[ちが]いない！',
      zh: '人氣投票時也有人提到香蕉啊！\n一定有什麼計畫！',
      choices: [
        { id: 'a1', ja: '考[かんが]えすぎだよ。', zh: '你想太多了。', next: 'a1' },
        { id: 'a2', ja: 'バナナに聞[き]いてみたら？', zh: '問問香蕉如何？', next: 'a2' }
      ]
    },
    a1: {
      ja: 'そうか？\nところで、バナナってどんな味[あじ]なんだ？',
      zh: '是嗎？\n話說香蕉是什麼味道啊？',
      end: true,
      ending: 'a1',
      endingTitle: '逐漸被香蕉吸引'
    },
    a2: {
      ja: '三十分[さんじゅっぷん]も話[はな]しかけたのに返事[へんじ]がない！\n手[て]ごわい相手[あいて]だ……。',
      zh: '跟它說了三十分鐘都沒回應！\n真是難纏的對手……。',
      end: true,
      ending: 'a2',
      endingTitle: '沉默的對手'
    },
    b: {
      ja: 'よし、オレも店[みせ]を開[ひら]くぞ！\n何[なに]を売[う]ればいい？',
      zh: '好，本大爺也開店！\n賣什麼好？',
      choices: [
        { id: 'b1', ja: 'サングラス。', zh: '墨鏡。', next: 'b1' },
        { id: 'b2', ja: 'バナナ。', zh: '香蕉。', next: 'b2' },
        { id: 'b3', ja: '石[いし]。', zh: '石頭。', next: 'b3' }
      ]
    },
    b1: {
      ja: 'みんながかっこよくなったら、オレはどうなるんだ？',
      zh: '大家都變帥的話，本大爺怎麼辦？',
      choices: [
        { id: 'b4', ja: 'みんなでかっこよくなろう！', zh: '大家一起變帥吧！', next: 'b4' },
        { id: 'b5', ja: '世界[せかい]で一番高[いちばんたか]いサングラスをかけよう。', zh: '戴世界上最貴的墨鏡吧。', next: 'b5' }
      ]
    },
    b4: {
      ja: 'よし！町中[まちじゅう]をサングラスでいっぱいにするぞ！',
      zh: '好！讓整座小鎮充滿墨鏡吧！',
      end: true,
      ending: 'b4',
      endingTitle: '全民墨鏡計畫'
    },
    b5: {
      ja: '……そんな金[かね]はないぞ。',
      zh: '……本大爺沒那麼多錢。',
      end: true,
      ending: 'b5',
      endingTitle: '資金不足'
    },
    b2: {
      ja: 'サングラスとバナナを売[う]る会社[かいしゃ]だ！\nこれで敵[てき]も味方[みかた]になるぞ！',
      zh: '開一家賣墨鏡和香蕉的公司！\n這下敵人也變成夥伴了！',
      end: true,
      ending: 'b2',
      endingTitle: '墨鏡香蕉有限公司'
    },
    b3: {
      ja: '石[いし]にも票[ひょう]が入[はい]ったんだぞ！\n湖[みずうみ]の底[そこ]にいくらでもあるな。',
      zh: '石頭也有人投票啊！\n湖底多得是呢。',
      end: true,
      ending: 'b3',
      endingTitle: '零成本創業'
    },
    c: {
      ja: '新[あたら]しい店[みせ]があるらしいぞ。\nでも、魚[さかな]はどうやって行[い]くんだ？',
      zh: '聽說有新店喔。\n不過魚要怎麼去？',
      choices: [
        { id: 'c1', ja: 'バケツに入[はい]って行[い]こう。', zh: '坐水桶去吧。', next: 'c1' },
        { id: 'c2', ja: '釣[つ]り人[びと]に頼[たの]もう。', zh: '拜託釣客吧。', next: 'c2' },
        { id: 'c3', ja: '空[そら]を飛[と]ぼう。', zh: '飛過去吧。', next: 'c3' }
      ]
    },
    c1: {
      ja: '黒[くろ]いバケツにサングラスをつけてくれ！\n最高[さいこう]の乗[の]り物[もの]だ！',
      zh: '幫黑色水桶戴上墨鏡！\n最棒的座駕！',
      end: true,
      ending: 'c1',
      endingTitle: '豪華水桶座駕'
    },
    c2: {
      ja: 'あいつはよく商店街[しょうてんがい]に行[い]くからな。\nバナナを頼[たの]んでみるか。\nべ、別[べつ]に食[た]べたいわけじゃないぞ！',
      zh: '那傢伙常去商店街。\n拜託他買香蕉吧。\n才、才不是想吃呢！',
      end: true,
      ending: 'c2',
      endingTitle: '口是心非'
    },
    c3: {
      ja: '魚[さかな]が鳥[とり]になるのか！？\nAIフィッシュに聞[き]いてみるぞ！',
      zh: '魚要變成鳥嗎！？\n去問AI魚！',
      end: true,
      ending: 'c3',
      endingTitle: '飛行計畫'
    },
    d: {
      ja: 'なんだと！？\nいつからバナナなんだ？',
      zh: '什麼！？\n從何時開始是香蕉的？',
      choices: [
        { id: 'd1', ja: '生[う]まれた時[とき]から。', zh: '出生開始。', next: 'd1' },
        { id: 'd2', ja: '昨日[きのう]から。', zh: '昨天開始。', next: 'd2' },
        { id: 'd3', ja: '今[いま]から。', zh: '現在開始。', next: 'd3' }
      ]
    },
    d1: {
      ja: 'バナナでも友達[ともだち]だ！\nでも人気投票[にんきとうひょう]には出[で]るなよ！',
      zh: '就算是香蕉也是朋友！\n不過別參加人氣投票喔！',
      end: true,
      ending: 'd1',
      endingTitle: '跨物種的友情'
    },
    d2: {
      ja: '町[まち]で変[へん]なものを食[た]べたのか？\n明日[あした]には戻[もど]るといいな。',
      zh: '在鎮上吃了奇怪的東西嗎？\n希望明天能變回來。',
      end: true,
      ending: 'd2',
      endingTitle: '暫時性香蕉化'
    },
    d3: {
      ja: '待[ま]て！急[いそ]ぐな！\n人間[にんげん]のままでも生[い]きていけるぞ。\nオレは魚[さかな]だけどな。',
      zh: '等等！別急！\n當人類也能活下去啊。\n雖然本大爺是魚。',
      end: true,
      ending: 'd3',
      endingTitle: '阻止香蕉化'
    }
  }
});

// 第五話（使用者撰寫，2026-11-28 加入）。結局代號沿用來源 JSON 的終點節點代號，endingTitle 是中文結局名稱。
// 來源說明中的特殊互動（照片、卡片、贈禮）尚未實作，台詞照常進行；評估見 docs/features.md 的「第五話」。
registerChatScript({
  id: 'sunglasses_daily_05',
  characterId: 'sunglasses_fish',
  title: '神祕的湖底來信',
  type: 'daily',
  order: 5,
  start: 'intro',
  nodes: {
    intro: {
      ja: 'おい、湖[みずうみ]の底[そこ]で手紙[てがみ]を見[み]つけたぞ！\n名前[なまえ]が書[か]いてないんだ。\nきっとオレへのファンレターだ！',
      zh: '喂，我在湖底找到一封信！\n上面沒有名字。\n一定是給本大爺的粉絲信！',
      // 第 2 句後：沒有署名的來信照片（說明 §1）。
      image: {
        src: 'assets/chat/mysterious-lake-letter.png', after: 2, ratio: '1 / 1',
        alt: '湖底的石頭旁有一封舊信，綁著麻繩、蓋著魚形的紅色封蠟，墨鏡魚在旁邊游著。',
        title: '名前[なまえ]のない手紙[てがみ]', titleZh: '沒有署名的信',
        caption: '「いつか、また会[あ]えますように」', captionZh: '「希望有一天能再見面」'
      },
      choices: [
        { id: 'a', ja: '読[よ]んでみよう。', zh: '讀讀看吧。', next: 'a' },
        { id: 'b', ja: '誰[だれ]かの落[お]とし物[もの]かも。', zh: '可能是別人的失物。', next: 'b' },
        { id: 'c', ja: '返事[へんじ]を書[か]こう。', zh: '寫回信吧。', next: 'c' },
        { id: 'd', ja: 'バナナからじゃない？', zh: '是不是香蕉寄的？', next: 'd' }
      ]
    },
    a: {
      ja: '「いつか、また会[あ]えますように」だって。\nやっぱりオレに会[あ]いたいんだな！',
      zh: '上面寫著「希望有一天能再見面」。\n果然是想見本大爺啊！',
      choices: [
        { id: 'a1', ja: '名前[なまえ]がないよ。', zh: '沒有名字喔。', next: 'a1' },
        { id: 'a2', ja: 'サインをあげよう。', zh: '送個簽名吧。', next: 'a2' },
        { id: 'a3', ja: '昔[むかし]の友達[ともだち]かも。', zh: '可能是以前的朋友。', next: 'a3' }
      ]
    },
    a1: {
      ja: '名前[なまえ]がなくてもオレだと分[わ]かるだろ？\n……まあ、分[わ]からないか。',
      zh: '沒有名字也知道是我吧？\n……好吧，可能不知道。',
      end: true,
      ending: 'a1',
      endingTitle: '無名粉絲'
    },
    a2: {
      ja: 'よし、特別[とくべつ]なサインを書[か]いたぞ！\n君[きみ]にも一枚[いちまい]あげるよ。',
      zh: '好，寫好特別簽名了！\n也送你一張。',
      // 第 2 句後：贈禮「特別簽名卡」，收下後結局。
      cards: [{ type: 'gift', after: 2, gift: 'gift_sunglasses_autograph' }],
      end: true,
      ending: 'a2',
      endingTitle: '特別簽名卡'
    },
    a3: {
      ja: '昔[むかし]の友達[ともだち]か。\nまた会[あ]えるといいな。',
      zh: '以前的朋友啊。\n希望能再見面呢。',
      end: true,
      ending: 'a3',
      endingTitle: '再次相見'
    },
    b: {
      ja: 'じゃあ、誰[だれ]の手紙[てがみ]だ？',
      zh: '那麼，是誰的信？',
      choices: [
        { id: 'b1', ja: '釣[つ]り人[びと]に聞[き]こう。', zh: '問問釣客。', next: 'b1' },
        { id: 'b2', ja: 'ラジオで知[し]らせよう。', zh: '用廣播通知吧。', next: 'b2' },
        { id: 'b3', ja: '石[いし]の手紙[てがみ]だよ。', zh: '是石頭的信。', next: 'b3' }
      ]
    },
    b1: {
      ja: 'あの人[ひと]なら何[なに]か知[し]っているかもな。',
      zh: '那個人或許知道些什麼。',
      end: true,
      ending: 'b1',
      endingTitle: '湖畔失物'
    },
    b2: {
      ja: '臨時[りんじ]ニュース！ 世界一[せかいいち]かっこいい魚[さかな]が手紙[てがみ]を発見[はっけん]！\n……手紙[てがみ]の話[はなし]だったな。',
      zh: '插播新聞！世界最帥的魚發現信件！\n……原本是在講信呢。',
      end: true,
      ending: 'b2',
      endingTitle: '偏離主題的新聞'
    },
    b3: {
      ja: '石[いし]は字[じ]も書[か]けるのか！？',
      zh: '石頭連字都會寫嗎！？',
      end: true,
      ending: 'b3',
      endingTitle: '石頭的新技能'
    },
    c: {
      ja: 'いいな！ 何[なに]を書[か]こう？',
      zh: '好啊！要寫什麼？',
      choices: [
        { id: 'c1', ja: 'また会[あ]おう。', zh: '下次再見。', next: 'c1' },
        { id: 'c2', ja: 'オレはかっこいい。', zh: '本大爺很帥。', next: 'c2' },
        { id: 'c3', ja: 'プリンを食[た]べよう。', zh: '一起吃布丁。', next: 'c3' }
      ]
    },
    c1: {
      ja: '短[みじか]いけど、いい言葉[ことば]だな。',
      zh: '雖然很短，但真是好句子。',
      end: true,
      ending: 'c1',
      endingTitle: '簡短的回信'
    },
    c2: {
      ja: '完璧[かんぺき]だ！ 百枚書[ひゃくまいか]こう！',
      zh: '完美！寫一百張吧！',
      end: true,
      ending: 'c2',
      endingTitle: '大量印刷計畫'
    },
    c3: {
      ja: '返事[へんじ]よりプリンが気[き]になるぞ。',
      zh: '比起回信，我更在意布丁。',
      end: true,
      ending: 'c3',
      endingTitle: '布丁邀請函'
    },
    d: {
      ja: 'またバナナか！？\n何[なに]が目的[もくてき]なんだ！',
      zh: '又是香蕉嗎！？\n到底有什麼目的！',
      choices: [
        { id: 'd1', ja: '友達[ともだち]になりたいんだよ。', zh: '想交朋友啦。', next: 'd1' },
        { id: 'd2', ja: 'サインが欲[ほ]しいんだよ。', zh: '想要簽名啦。', next: 'd2' },
        { id: 'd3', ja: 'ただの皮[かわ]だよ。', zh: '只是香蕉皮啦。', next: 'd3' }
      ]
    },
    d1: {
      ja: 'ライバルでも友達[ともだち]になれるか。',
      zh: '就算是對手也能成為朋友啊。',
      end: true,
      ending: 'd1',
      endingTitle: '香蕉和平協議'
    },
    d2: {
      ja: 'バナナにも人気[にんき]があるとは！',
      zh: '竟然連香蕉都喜歡我！',
      end: true,
      ending: 'd2',
      endingTitle: '跨物種粉絲'
    },
    d3: {
      ja: '皮[かわ]に手紙[てがみ]は書[か]けないだろ！',
      zh: '香蕉皮不能寫信吧！',
      end: true,
      ending: 'd3',
      endingTitle: '香蕉疑雲'
    }
  }
});

registerChatGift({
  id: 'gift_sunglasses_autograph',
  characterId: 'sunglasses_fish',
  category: 'memento',
  title: 'サングラスフィッシュの特別[とくべつ]サインカード',
  zh: '墨鏡魚的特別簽名卡',
  from: 'サングラスフィッシュ',
  fromZh: '墨鏡魚',
  image: 'assets/chat/sunglasses-autograph.png',
  ratio: '1 / 1',
  alt: '黃昏的湖邊棧道上，墨鏡魚得意地展示一張金框簽名卡，卡上有牠戴墨鏡的頭像、星星和大大的簽名，旁邊是打開的紅絨盒。',
  description: {
    ja: 'サングラスフィッシュが書[か]いてくれた、世界[せかい]に一枚[いちまい]だけのサインカード。\nサインが大[おお]きすぎて、名前[なまえ]はよく読[よ]めない。',
    zh: '墨鏡魚親手寫的、世界上獨一無二的簽名卡。\n簽名大到看不太清楚名字。'
  }
});
