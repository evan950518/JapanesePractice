// 念法產生器的回歸測試（規格：docs/features.md「數字主題」「時鐘」）。
// - 數字產生器 getPlainNumber／getAgeNumber／getYenNumber：和數字主題 71 張單字卡逐一比對；0～99,999 全跑一遍檢查假名只含平假名；
//   抽查音變（さんびゃく、ろっぴゃく、はっぴゃく、さんぜん、はっせん、いちまんいっせん、はたち、よえん…）與羅馬拼音的「'」。
// - 隨機題目 generateRandomNumberQuestion：干擾項 3 個、不含正解、不重複；純數字位數比例約 10:20:30:25:15。
// - 時鐘 getClockReading：0:00～23:59 兩種時制逐分鐘檢查（只含平假名、alternates 不重複且不等於主念法、沒有音變的錯誤念法不會是正解），
//   抽查 よじ、しちじ、くじ、れいじ、いっぷん、さんぷん、よんぷん、ろっぷん、はっぷん、じゅっぷん／じっぷん、半。
// 執行：node tests/logic/generators.test.mjs（約 10 秒）
import { runLogicTest } from './check.mjs';

await runLogicTest('念法產生器', async ({ page, check }) => {
  const r = await page.evaluate(() => {
    const numTopic = topicModules.find((t) => t.id === 'numbers');
    const mismatch = [];
    numTopic.lessons.forEach((lesson) => lesson.items.forEach((item) => {
      const n = Number(String(item.value).replace(/[^0-9]/g, ''));
      const g = lesson.id === 'age' ? getAgeNumber(n) : lesson.id === 'yen' ? getYenNumber(n) : getPlainNumber(n);
      const exp = { kanji: item.japanese, kana: item.reading, romaji: item.romaji, meaning: item.meaning };
      Object.keys(exp).forEach((k) => { if (g[k] !== exp[k]) mismatch.push([item.value, k, g[k], exp[k]]); });
    }));
    const badKana = [];
    for (let n = 0; n <= 99999; n += 1) if (!/^[ぁ-ゖ]+$/u.test(getPlainNumber(n).kana)) badKana.push(n);
    const spot = (fn, n) => `${fn(n).kana}/${fn(n).romaji}`;
    const qBad = [];
    for (let i = 0; i < 5000; i += 1) {
      const q = generateRandomNumberQuestion(numTopic);
      const { japanese: dj, meaning: dm } = q.distractors;
      if (dj.length !== 3 || dm.length !== 3 || dj.includes(q.reading) || dm.includes(q.meaning) || new Set(dj).size !== 3 || new Set(dm).size !== 3) qBad.push(q.meaning);
    }
    const digits = [0, 0, 0, 0, 0];
    const N = 50000;
    for (let i = 0; i < N; i += 1) digits[String(randomNumberKinds.plain.pick()).length - 1] += 1;
    const clockBad = [];
    for (const hourMode of ['12', '24']) for (let h = 0; h < 24; h += 1) for (let m = 0; m < 60; m += 1) {
      const rd = getClockReading(h, m, { hourMode });
      const alt = rd.alternates.map((a) => a.kana);
      const naive = getClockNaiveReadings(h, m, { hourMode });
      if (!/^[ぁ-ゖ]+$/u.test(rd.kana) || alt.includes(rd.kana) || new Set(alt).size !== alt.length
        || naive.some((x) => x === rd.kana || alt.includes(x))) clockBad.push(`${hourMode} ${h}:${m}`);
    }
    const c = (h, m, o = { hourMode: '24' }) => getClockReading(h, m, o);
    return {
      mismatch, badKana: badKana.slice(0, 5), qBad: qBad.slice(0, 5), digits: digits.map((x) => x / N), clockBad: clockBad.slice(0, 5),
      plain: [300, 600, 800, 3000, 8000, 10000, 11000, 1001].map((n) => spot(getPlainNumber, n)),
      age: [1, 8, 10, 20, 30].map((n) => spot(getAgeNumber, n)),
      yen: [4, 14, 1000, 2000].map((n) => spot(getYenNumber, n)),
      clock: [c(4, 0).kana, c(7, 0).kana, c(9, 0).kana, c(0, 0).kana, c(14, 0).kana, c(19, 0).kana],
      minutes: [1, 3, 4, 6, 8, 10].map((m) => c(1, m).kana),
      ten: c(1, 10).alternates.map((a) => a.kana),
      half: [c(1, 30).kana, ...c(1, 30).alternates.map((a) => a.kana)],
      noon: [c(0, 0, { hourMode: '12' }).kanji, c(12, 0, { hourMode: '12' }).kanji]
    };
  });
  check('數字產生器與 71 張單字卡一致', r.mismatch.length === 0, r.mismatch);
  check('0～99,999 假名只含平假名', r.badKana.length === 0, r.badKana);
  check('音變：300 600 800 3000 8000 10000 11000 1001', JSON.stringify(r.plain) === JSON.stringify(['さんびゃく/sanbyaku', 'ろっぴゃく/roppyaku', 'はっぴゃく/happyaku', 'さんぜん/sanzen', 'はっせん/hassen', 'いちまん/ichiman', "いちまんいっせん/ichiman'issen", "せんいち/sen'ichi"]), r.plain);
  check('歲數：1 8 10 20 30', JSON.stringify(r.age) === JSON.stringify(['いっさい/issai', 'はっさい/hassai', 'じゅっさい/jussai', 'はたち/hatachi', 'さんじゅっさい/sanjussai']), r.age);
  check('金額：4 14 1000 2000', JSON.stringify(r.yen) === JSON.stringify(['よえん/yoen', 'じゅうよえん/juuyoen', "せんえん/sen'en", "にせんえん/nisen'en"]), r.yen);
  check('隨機數字題：干擾項 3 個、不含正解、不重複', r.qBad.length === 0, r.qBad);
  const expected = [0.1, 0.2, 0.3, 0.25, 0.15];
  check('純數字位數比例約 10:20:30:25:15（誤差 < 1%）', r.digits.every((p, i) => Math.abs(p - expected[i]) < 0.01), r.digits);
  check('時鐘 0:00～23:59 兩種時制的念法不變式', r.clockBad.length === 0, r.clockBad);
  check('時：よじ しちじ くじ れいじ じゅうよじ じゅうくじ', JSON.stringify(r.clock) === JSON.stringify(['よじ', 'しちじ', 'くじ', 'れいじ', 'じゅうよじ', 'じゅうくじ']), r.clock);
  check('分：いっぷん さんぷん よんぷん ろっぷん はっぷん じゅっぷん', JSON.stringify(r.minutes) === JSON.stringify(['いちじいっぷん', 'いちじさんぷん', 'いちじよんぷん', 'いちじろっぷん', 'いちじはっぷん', 'いちじじゅっぷん']), r.minutes);
  check('10 分也算對 じっぷん', JSON.stringify(r.ten) === JSON.stringify(['いちじじっぷん']), r.ten);
  check('30 分以半為主，さんじゅっぷん／さんじっぷん 也算對', JSON.stringify(r.half) === JSON.stringify(['いちじはん', 'いちじさんじゅっぷん', 'いちじさんじっぷん']), r.half);
  check('12 小時制：午前零時、午後十二時', JSON.stringify(r.noon) === JSON.stringify(['午前零時', '午後十二時']), r.noon);
});
