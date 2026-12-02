// 考卷與大考的出題與判分回歸測試（規格：docs/features.md「考卷」「大考」）。
// - 主題考卷：每個主題出 100 份，題數 12／3／2（不考聽力時替代 2 題），滿分 100；把正確答案（漢字寫法與全假名寫法）餵回判分要拿滿分。
// - 判分邊界：全形／半形空白、標點、「」、半形片假名、前後空白、空字串、平片假名錯寫、混寫（ごじゅう円、先せい）。
// - 大考：出 200 份，五部分題數 10／10／10／4／2、滿分 100，第一～三部分讀音不重複、對話不重複、數字不超過 99、自我判分滿分。
// - 「已知問題」區塊對應健檢報告 C 的發現；修好之前這幾項會失敗（失敗即代表問題還在）。
// 執行：node tests/logic/exam-grading.test.mjs（約 30 秒）
import { runLogicTest } from './check.mjs';

await runLogicTest('考卷與大考判分', async ({ page, check }) => {
  const r = await page.evaluate(() => {
    const kanjiAns = (tokens) => tokens.filter((t) => !t.optional).map((t) => t.forms[0]).join('');
    const kanaAns = (tokens) => tokens.filter((t) => !t.optional).map((t) => t.fallback || t.forms[1] || t.forms[0]).join('');
    const topicProblems = [];
    for (const topic of topicModules) {
      for (let i = 0; i < 100; i += 1) {
        const exam = buildTopicExam(topic);
        const words = exam.fixed.filter((q) => q.type === 'word');
        const trans = exam.fixed.filter((q) => q.type === 'translate');
        const total = [...exam.fixed, ...exam.listening].reduce((s, q) => s + q.points, 0);
        const totalNoListening = [...exam.fixed, ...exam.replacement].reduce((s, q) => s + q.points, 0);
        if (words.length !== 12 || trans.length !== 3 || exam.listening.length !== 2 || exam.replacement.length !== 2 || total !== 100 || totalNoListening !== 100) {
          topicProblems.push([topic.id, 'counts', words.length, trans.length, exam.listening.length, exam.replacement.length, total, totalNoListening]);
        }
        words.forEach((q) => [q.item.japanese, q.item.reading].forEach((a) => {
          if (gradeExamWord(q, normalizeExamAnswer(a)) !== 5) topicProblems.push([topic.id, 'word', a]);
        }));
        [...trans, ...exam.listening, ...exam.replacement].forEach((q) => q.lines.forEach((line) => {
          [kanjiAns(line.tokens), kanaAns(line.tokens)].forEach((a) => {
            if (gradeExamLine(line.tokens, a).deduction) topicProblems.push([topic.id, 'line', q.sentence.pattern.ja, a]);
          });
        }));
        if (topicProblems.length > 10) break;
      }
    }

    const name = { japanese: '佐藤', reading: 'さとう', zh: '佐藤', isName: true };
    const job = { japanese: '先生', reading: 'せんせい', zh: '老師' };
    const tokens = buildExamSentenceLines('{p}さんは{job}です。', { p: name, job }).flat();
    const d = (a) => gradeExamLine(tokens, a).deduction;
    const allItems = topicModules.flatMap((t) => t.lessons.flatMap((l) => l.items));
    const wordQ = (jp) => {
      const item = allItems.find((i) => i.japanese === jp);
      return {
        accepted: new Set(allItems.filter((o) => o.meaning === item.meaning).flatMap((o) => [o.japanese, o.reading]).map(normalizeExamAnswer).filter(Boolean)),
        writings: allItems.filter((o) => o.meaning === item.meaning).map((o) => [o.japanese, o.reading])
      };
    };
    const w = (jp, a) => gradeExamWord(wordQ(jp), normalizeExamAnswer(a));
    const listenTokens = buildExamSentenceLines('[昼|ひる]は[働|はたら]きます。[晩|ばん]は[勉強|べんきょう]します。', {}, {}, { rubySynonyms: false }).flat();
    // 實際出的聽力題也不能帶 晩／夜 同義詞
    let listeningWithSynonym = 0;
    for (const topic of topicModules) for (let i = 0; i < 30; i += 1) {
      buildTopicExam(topic).listening.forEach((q) => q.lines.forEach((line) => line.tokens.forEach((token) => {
        if (token.forms.some((form) => form.startsWith('夜')) && token.forms.some((form) => form.startsWith('晩'))) listeningWithSynonym += 1;
      })));
    }

    const major = [];
    for (let i = 0; i < 200; i += 1) {
      const qs = buildMajorExam(majorExams[0]);
      const count = (type) => qs.filter((q) => q.type === type).length;
      if ([count('romaji'), count('convert'), count('word'), count('dialog'), count('translate')].join() !== '10,10,10,4,2') major.push('counts');
      if (qs.reduce((s, q) => s + q.points, 0) !== 100) major.push('points');
      const readings = [...qs.filter((q) => q.type === 'romaji').map((q) => q.answer), ...qs.filter((q) => q.type === 'convert').map((q) => q.prompt), ...qs.filter((q) => q.type === 'word').map((q) => q.reading)];
      if (new Set(readings).size !== readings.length) major.push('dupReading');
      const dialogs = qs.filter((q) => q.type === 'dialog');
      if (new Set(dialogs.map((q) => q.source)).size !== 4) major.push('dupDialog');
      qs.forEach((q) => {
        if (q.type === 'romaji') q.selected = q.answer;
        if (q.type === 'convert') q.input = q.answer;
        if (q.type === 'word') { q.input = q.japanese; if (!isMajorExamSmallNumber(q.meaning)) major.push('bigNumber'); }
        if (q.type === 'dialog') { getMajorExamDialogBlanks(q).forEach((p) => { p.input = p.text; }); q.selected = q.zh; if (getMajorExamDialogBlanks(q).length !== 3) major.push('blanks'); }
        if (q.type === 'translate') q.lines.forEach((l) => { l.input = kanjiAns(l.tokens); });
        gradeMajorExamQuestion(q);
        if (q.score !== q.points) major.push(`self:${q.type}`);
      });
    }

    return {
      topicProblems: topicProblems.slice(0, 10),
      edges: {
        full: d('佐藤さんは先生です。'), kana: d('さとうさんはせんせいです'), spaces: d('　佐藤さん　は　先生　です　。'), trim: d(' 佐藤さんは先生です '),
        quotes: d('佐藤さんは「先生」です'), punct: d('佐藤さんは先生です！？'), halfwidth: d('ｻﾄｳさんはｾﾝｾｲです'), otherName: d('鈴木さんは先生です'),
        particle: d('佐藤さんわ先生です'), katakana: d('佐藤さんはセンセイです'), mixed: d('佐藤さんは先せいです'), garbage: d('あいうえお'),
        scorable: countExamScorableTokens(tokens), empty: normalizeExamAnswer('　 。'),
        wordMixed: [w('五十円', 'ごじゅう円'), w('五十円', '五じゅうえん'), w('五十円', '円じゅうえん')], wordKata: [w('テレビ', 'てれび'), w('テレビ', 'ﾃﾚﾋﾞ')], wordKanaOnly: w('かばん', '鞄')
      },
      c02: (() => {
        const meTokens = buildExamSentenceLines('[私|わたし]は{p}です。', { p: name }).flat();
        const extra = gradeExamLine(tokens, '佐藤さんは先生ですです');
        const doubled = gradeExamLine(tokens, '佐藤さんはは先生です');
        return {
          meParticle: gradeExamLine(meTokens, '私わ佐藤です').deduction,
          extraMarked: [...extra.wrong].map((i) => tokens[i].forms[0]),
          doubledMarked: [...doubled.wrong].map((i) => tokens[i].forms[0])
        };
      })(),
      repeated: (() => {
        const t = buildExamSentenceLines('{p}さんは[毎晩|まいばん][勉強|べんきょう]します。[私|わたし]も[毎晩|まいばん][勉強|べんきょう]します。', { p: name }).flat();
        return [
          '佐藤さんはまいばん勉強します。わたしも毎晩勉強します。',
          '佐藤さんは毎晩勉強します。私もまいばん勉強します。',
          '佐藤さんは毎晩勉強します。私も毎晩べんきょうします。',
          '佐藤さんはまいばんべんきょうします。わたしもまいばん勉強します。'
        ].map((a) => gradeExamLine(t, a).deduction);
      })(),
      repeatedWrong: (() => {
        const t = buildExamSentenceLines('{p}さんは[毎晩|まいばん][勉強|べんきょう]します。[私|わたし]も[毎晩|まいばん][勉強|べんきょう]します。', { p: name }).flat();
        return [...gradeExamLine(t, '佐藤さんはまいばん勉強します。わたしも毎日勉強します。').wrong].map((i) => [i, t[i].forms[0]]);
      })(),
      c07: (() => {
        const input = createExamInput('測試');
        document.body.appendChild(input);
        input.value = '５０円';
        input.dispatchEvent(new Event('change'));
        const warned = input.classList.contains('has-digit-warning') && input.nextElementSibling?.classList.contains('exam-digit-hint');
        input.value = 'ごじゅうえん';
        input.dispatchEvent(new Event('input'));
        const cleared = !input.classList.contains('has-digit-warning') && !document.querySelector('.exam-digit-hint');
        input.remove();
        const major = { type: 'word', input: '50円', points: 5, accepted: ['五十円', 'ごじゅうえん'], writings: [['五十円', 'ごじゅうえん']] };
        gradeMajorExamQuestion(major);
        return { warned, cleared, majorScore: major.score };
      })(),
      known: {
        nameAdjacentInsert: [d('佐藤ではありませんさんは先生です'), d('あいうえお佐藤さんは先生です')],
        arabicDigits: w('五十円', '50円'),
        listeningSynonym: listeningWithSynonym ? 0 : gradeExamLine(listenTokens, 'ひるははたらきます。よるはべんきょうします').deduction
      },
      major: [...new Set(major)]
    };
  });
  check('主題考卷：題數、配分、正確答案自我判分', r.topicProblems.length === 0, r.topicProblems);
  const e = r.edges;
  check('句子題：漢字、假名、空白、前後空白、「」、標點、半形片假名都不扣分', [e.full, e.kana, e.spaces, e.trim, e.quotes, e.punct, e.otherName, e.mixed].every((x) => x === 0), e);
  check('句子題：半形ｾﾝｾｲ統一成全形後仍是片假名，扣 1 分', e.halfwidth === 1, e.halfwidth);
  check('句子題：助詞錯（わ）、平假名詞寫片假名，各扣 1 分', e.particle === 1 && e.katakana === 1, e);
  check('句子題：全錯時扣分達計分詞數（交卷時算 0 分）', e.garbage >= e.scorable, e);
  check('只有空白與標點時視為空白', e.empty === '', e.empty);
  check('單字題混寫：ごじゅう円、五じゅうえん 滿分；円じゅうえん 不算全對', e.wordMixed[0] === 5 && e.wordMixed[1] === 5 && e.wordMixed[2] < 5, e.wordMixed);
  check('單字題：片假名詞寫平假名 0 分、半形片假名算對、只寫假名的詞寫漢字 0 分', e.wordKata[0] === 0 && e.wordKata[1] === 5 && e.wordKanaOnly === 0, e);
  check('[C-02] 私わ佐藤です：姓氏前的助詞寫錯要扣分', r.c02.meParticle === 1, r.c02);
  check('[C-02] 多寫的字標在對的詞：先生ですです→です、はは→は', r.c02.extraMarked.join() === 'です' && r.c02.doubledMarked.join() === 'は', r.c02);
  check('同一個詞出現兩次、一次寫漢字一次寫假名（まいばん…毎晩）都不扣分', r.repeated.every((x) => x === 0), r.repeated);
  check('同一個詞出現兩次、只錯第二個：扣分標在第二個毎晩', r.repeatedWrong.length === 1 && r.repeatedWrong[0][1] === '毎晩' && r.repeatedWrong[0][0] > 4, r.repeatedWrong);
  check('[C-07] 作答框打完有阿拉伯數字時紅框＋提示，改掉後收起；大考單字題寫 50円 為 0 分', r.c07.warned && r.c07.cleared && r.c07.majorScore === 0, r.c07);
  check('大考：題數、配分、讀音與對話不重複、數字 ≤ 99、自我判分滿分', r.major.length === 0, r.major);
  console.log('  -- 已知問題（健檢 C 的發現；修好之前會失敗） --');
  check('[C-02] 緊鄰姓氏的多寫文字要扣分（佐藤ではありませんさんは先生です、あいうえお佐藤さんは…）', r.known.nameAdjacentInsert.every((x) => x > 0), r.known.nameAdjacentInsert);
  check('[C-06] 聽力題不適用晩／夜同義詞：聽到ばん寫よる要扣分', r.known.listeningSynonym > 0, r.known.listeningSynonym);
  check('[C-07] 阿拉伯數字不算對：五十円寫 50円 應為 0 分', r.known.arabicDigits === 0, r.known.arabicDigits);
});
