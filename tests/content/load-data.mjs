// tests/content/ 共用：開一次網站，把已載入的資料（全域變數）讀出來，並在頁面裡跑網站自己的函式
// （隨機例句、數字產生器、標音切分），結果交給各測試在 Node 這邊檢查。
// 資料以瀏覽器實際載入的物件為準，比解析原始碼可靠（例如 number-topic.js 的詞條是函式組出來的）。
import { launchBrowser } from '../lib/browser.mjs';

export { ROOT } from '../lib/browser.mjs';

// sentenceSamples：每個隨機例句樣板實際產生幾次。
// extra：額外在頁面裡執行的函式，結果放在 data.extra。
export async function loadSiteData({ sentenceSamples = 60, extra = null } = {}) {
  const browser = await launchBrowser();
  try {
    const page = await browser.newPage({});
    const data = await page.evaluate((samples) => {
      const clone = (value) => JSON.parse(JSON.stringify(value));

      // 隨機例句：逐一樣板跑 fillSentencePattern + renderSentenceJapanese／renderSentenceChinese。
      const sentenceResults = topicModules.map((topic) => {
        const pool = getSentenceWordPool(topic);
        const poolSizes = Object.fromEntries(Object.entries(pool).map(([key, words]) => [key, words.length]));
        const patterns = (topic.sentencePatterns || []).map((pattern, index) => {
          const outputs = [];
          let failures = 0;
          let errors = [];
          for (let i = 0; i < samples; i += 1) {
            let values = null;
            for (let attempt = 0; attempt < 8 && !values; attempt += 1) values = fillSentencePattern(pattern, pool);
            if (!values) { failures += 1; continue; }
            try {
              const templates = [pattern.ja, ...(pattern.examAlternatives || [])];
              const rendered = templates.map((template) => {
                const element = document.createElement('div');
                const speech = renderSentenceJapanese(element, template, values);
                const rubies = [...element.querySelectorAll('ruby')].map((ruby) => ({
                  base: [...ruby.childNodes].filter((node) => node.nodeName !== 'RT').map((node) => node.textContent).join(''),
                  rt: [...ruby.querySelectorAll('rt')].map((rt) => rt.textContent)
                }));
                return { html: element.innerHTML, text: element.textContent, speech, rubies };
              });
              const zh = renderSentenceChinese(pattern.zh, values);
              outputs.push({
                ja: rendered[0], alternatives: rendered.slice(1), zh,
                values: Object.fromEntries(Object.entries(values).map(([key, word]) => [key, word && { japanese: word.japanese, reading: word.reading, zh: word.zh }]))
              });
            } catch (error) {
              errors.push(String(error && error.message || error));
            }
          }
          return { index, ja: pattern.ja, zh: pattern.zh, slots: pattern.slots, failures, errors: [...new Set(errors)], outputs };
        });
        return { topic: topic.id, poolSizes, patterns };
      });

      // 數字詞條 ↔ 數字產生器。
      const numberChecks = (topicModules.find((topic) => topic.id === 'numbers')?.lessons || []).flatMap((lesson) => lesson.items.map((item) => {
        const raw = String(item.value || '').replace(/,/g, '');
        let generated = null;
        let kind = 'plain';
        if (/円$/.test(raw)) { kind = 'yen'; generated = getYenNumber(Number(raw.replace(/円$/, ''))); }
        else if (/[歲歳]$/.test(raw)) { kind = 'age'; generated = getAgeNumber(Number(raw.replace(/[歲歳]$/, ''))); }
        else if (/^\d+$/.test(raw)) generated = getPlainNumber(Number(raw));
        return { lesson: lesson.id, value: item.value, kind, item: { kanji: item.japanese, kana: item.reading, romaji: item.romaji, meaning: item.meaning }, generated };
      }));

      // 標音切分：每個有漢字的詞條，看 getFuriganaSegments 是否退回整詞標音。
      const furigana = topicModules.flatMap((topic) => topic.lessons.flatMap((lesson) => lesson.items.map((item) => ({
        topic: topic.id, lesson: lesson.id, japanese: item.japanese, reading: item.reading,
        segments: getFuriganaSegments(item.japanese, item.reading)
      }))));
      const dailyFurigana = dailyWords.map((item) => ({ japanese: item.word, reading: item.reading, segments: getFuriganaSegments(item.word, item.reading) }));

      return {
        topics: clone(topicModules),
        dailyWords: clone(dailyWords),
        dailyWordPool: clone(getDailyWordPool()),
        sentenceBuiltInCategories: Object.keys(sentenceBuiltInWords),
        sentenceGeneratedCategories: Object.keys(sentenceGeneratedWords),
        sentenceResults, numberChecks, furigana, dailyFurigana,
        majorExams: clone(majorExams),
        katakanaSpecialSounds: clone(katakanaSpecialSounds),
        kanaStrokeData: clone(kanaStrokeData),
        seionKana: typeof allKana !== 'undefined' ? clone(allKana) : null,
        achievementData: clone(window.achievementData),
        announcementMessages: clone(window.announcementMessages),
        bottleLetterData: clone(window.bottleLetterData),
        fishData: clone(window.fishData),
        fortuneData: clone(window.fortuneData),
        usageComments: clone(window.usageComments),
        chatData: clone(window.chatData)
      };
    }, sentenceSamples);
    // 各測試自己要在頁面裡跑的東西（函式不能用外部變數）
    if (extra) data.extra = await page.evaluate(extra);
    data.pageErrors = page.errors;
    return data;
  } finally {
    await browser.close();
  }
}

// 簡單的結果收集：check(條件, 訊息) 失敗時記下；warn 只列出不算失敗（需人工判斷的項目）。
export function createReporter(title) {
  const failures = [];
  const warnings = [];
  return {
    fail(group, message) { failures.push({ group, message }); },
    warn(group, message) { warnings.push({ group, message }); },
    finish() {
      const print = (list, mark) => {
        const groups = new Map();
        list.forEach(({ group, message }) => groups.set(group, [...(groups.get(group) || []), message]));
        for (const [group, messages] of groups) {
          console.log(`${mark} ${group}（${messages.length}）`);
          messages.forEach((message) => console.log(`    - ${message}`));
        }
      };
      console.log(`# ${title}`);
      print(failures, '✗');
      print(warnings, '△');
      console.log(`失敗 ${failures.length} 筆、需人工判斷 ${warnings.length} 筆`);
      process.exitCode = failures.length ? 1 : 0;
    }
  };
}
