// 【稽核】舊版資料相容：在舊版網站交一份大考、留一份暫存，再用目前的網站接續作答、交卷、查看。
// 先取出舊版（例如大考初版 ab33022）：
//   mkdir -p tests/results/old && git archive ab33022 | tar -x -C tests/results/old
// 執行：node tests/audit/legacy-major-exam.mjs tests/results/old
// 改了大考暫存或成績格式時跑一次。
const base = new URL('../', import.meta.url).href;
const { launchBrowser, sleep, INDEX_URL } = await import(new URL(base + 'lib/browser.mjs').href);
import { pathToFileURL } from 'node:url';
const oldUrl = pathToFileURL(process.argv[2] + '/index.html').href;
const browser = await launchBrowser();
try {
  const p = await browser.newPage({ load: false });
  await p.send('Page.navigate', { url: oldUrl }); await sleep(2500);
  const made = await p.evaluate(() => {
    try { document.getElementById('dailyWordDialog')?.close(); } catch {}
    const exam = majorExams[0];
    // 第一份：作答後交卷（產生舊格式的 review 與 result）
    startMajorExam(exam, { fresh: true });
    document.querySelectorAll('#majorExamDialog input[type=text], #majorExamDialog textarea').forEach((el, i) => { if (i % 2) { el.value = 'あ'; el.dispatchEvent(new Event('input', { bubbles: true })); } });
    document.querySelector('#majorExamDialog input[type=radio]')?.click();
    submitMajorExam();
    document.querySelectorAll('dialog[open]').forEach((d) => d.close());
    // 第二份：作答一半不交（舊格式草稿）
    startMajorExam(exam, { fresh: true });
    document.querySelectorAll('#majorExamDialog input[type=text], #majorExamDialog textarea').forEach((el, i) => { if (i % 3 === 0) { el.value = 'わたし'; el.dispatchEvent(new Event('input', { bubbles: true })); } });
    saveMajorExamDraft();
    document.querySelectorAll('dialog[open]').forEach((d) => d.close());
    return { keys: Object.keys(localStorage), draftQ: JSON.parse(localStorage.getItem('kana-major-exam-drafts-v1'))[exam.id].questions.length, types: [...new Set(JSON.parse(localStorage.getItem('kana-major-exam-drafts-v1'))[exam.id].questions.map((q) => q.type))] };
  });
  console.log('old', JSON.stringify(made), 'old errors', p.errors.length, p.errors.slice(0, 3));
  p.errors.length = 0;
  await p.send('Page.navigate', { url: INDEX_URL + '#/topics' }); await sleep(2500);
  const r = await p.evaluate(() => {
    const out = {};
    out.dot = !document.querySelector('.tab-button[data-tab="topics"] .tab-reminder-dot').classList.contains('hidden');
    try { startMajorExam(majorExams[0]); out.eyebrow = document.getElementById('majorExamEyebrow').textContent; out.answered = countMajorExamAnswers(majorExamState.questions); } catch (e) { out.startErr = String(e); }
    try { document.querySelectorAll('#majorExamDialog input[type=text]').forEach((el) => { el.value = 'あ'; el.dispatchEvent(new Event('input', { bubbles: true })); }); submitMajorExam(); out.score = document.getElementById('majorExamScore').textContent; } catch (e) { out.submitErr = String(e); }
    document.querySelectorAll('dialog[open]').forEach((d) => d.close());
    try { location.hash = '#/stats/exam'; } catch {}
    return out;
  });
  await sleep(300);
  const r2 = await p.evaluate(() => { const out = {}; try { const reviews = loadMajorExamReviews(); out.reviews = reviews.length; openMajorExamReview(reviews[0]); out.reviewOk = document.getElementById('majorExamDialog').open; } catch (e) { out.reviewErr = String(e); } return out; });
  console.log('new', JSON.stringify(r), JSON.stringify(r2));
  console.log('new errors', [...new Set(p.errors.map((e) => (e.text || '').split('\n').slice(0, 2).join(' | ').replace(/file:\/\/\/\S*?%E4%B8%80\//g, '')))]);
} finally { await browser.close(); }
