// 大考暫存作答與 pagehide：
//  1. 開始大考 → 關視窗 → 按「放棄重考」確認 → 重新整理：暫存不應該復活（pagehide 會呼叫 saveMajorExamDraft）。
//  2. 兩個分頁：A 交卷後，B（之前開過同一份大考）關掉分頁時不應把暫存寫回來。
//  3. 作答中把電腦時間調回 1 小時再交卷：作答時間 seconds 不應是負數。
//  4. [R2-stale-tab] B 開著大考沒動，A 多寫了幾格，B 直接關掉分頁：不能用 B 的舊作答蓋掉 A 的。
//  5. [R2-open-after-submit] B 開著大考，A 交卷，B 直接關掉分頁：不能把已交卷的暫存寫回來。
//  6. [R2-reload-while-open] 作答到一半直接重新整理：暫存要保留，寫過的格子也在（pagehide 仍要存）。
// 執行：node tests/timing/major-exam-draft.test.mjs（約 15 秒）
import { launchBrowser, sleep } from '../lib/browser.mjs';

const browser = await launchBrowser();
let failed = 0;
const check = (ok, label, detail = '') => {
  console.log(`${ok ? '✓' : '✗'} ${label}${detail ? `：${detail}` : ''}`);
  if (!ok) failed++;
};
const drafts = (page) => page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('kana-major-exam-drafts-v1') || '{}')));
// 暫存裡第一份大考已寫的格數（沒有暫存時是 null）。
const filled = (page) => page.evaluate(() => {
  const draft = JSON.parse(localStorage.getItem('kana-major-exam-drafts-v1') || '{}')[majorExams[0].id];
  return draft ? countMajorExamAnswers(draft.questions) : null;
});
// 在開著的大考視窗裡，用 input 事件在前 n 個空格填字（和真人作答一樣觸發暫存）。
const typeAnswers = (page, n) => page.evaluate((n) => {
  [...document.querySelectorAll('#majorExamBody .topic-exam-input:not(:disabled)')].slice(0, n).forEach((input) => {
    input.value = 'あ';
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
}, n);

try {
  // 1. 放棄重考後重新整理
  {
    const page = await browser.newPage({ hash: '#/topics' });
    await page.evaluate(() => { startMajorExam(majorExams[0]); });
    await page.click('#closeMajorExam');
    const before = await drafts(page);
    await page.click('.major-exam-discard');
    await page.click('#confirmMajorExamDiscard');
    const afterDiscard = await drafts(page);
    await page.reload();
    const afterReload = await drafts(page);
    const status = await page.evaluate(() => document.querySelector('.major-exam-status')?.textContent || '');
    check(before.length === 1 && afterDiscard.length === 0, '放棄重考後暫存被刪除', `${JSON.stringify(before)} → ${JSON.stringify(afterDiscard)}`);
    check(afterReload.length === 0, '重新整理後暫存不應復活', `重新整理後 drafts=${JSON.stringify(afterReload)}，目錄顯示「${status}」`);
    await page.close();
  }

  // 2. 兩個分頁
  {
    const a = await browser.newPage({ hash: '#/topics' });
    const b = await browser.newPage({ context: a.context, clearStorage: false, hash: '#/topics' });
    await b.evaluate(() => { startMajorExam(majorExams[0]); document.getElementById('closeMajorExam').click(); });
    await a.evaluate(() => { startMajorExam(majorExams[0]); submitMajorExam(); });
    const afterSubmit = await drafts(a);
    await b.close(); // 觸發 pagehide
    await sleep(300);
    const afterClose = await drafts(a);
    check(afterSubmit.length === 0, 'A 交卷後沒有暫存', JSON.stringify(afterSubmit));
    check(afterClose.length === 0, 'B 關掉後不應把已交卷的暫存寫回來', JSON.stringify(afterClose));
    await a.close();
  }

  // 4. 舊分頁不能蓋掉新作答
  {
    const a = await browser.newPage({ hash: '#/topics' });
    const b = await browser.newPage({ context: a.context, clearStorage: false, hash: '#/topics' });
    await a.evaluate(() => startMajorExam(majorExams[0]));
    await typeAnswers(a, 2);
    await a.click('#closeMajorExam');
    await b.evaluate(() => startMajorExam(majorExams[0])); // B 接續作答（2 格），視窗開著不動
    await a.evaluate(() => startMajorExam(majorExams[0]));
    await typeAnswers(a, 12);
    const beforeClose = await filled(a);
    await b.close(); // B 視窗還開著就關分頁 → pagehide
    await sleep(300);
    const afterClose = await filled(a);
    check(beforeClose === 12 && afterClose === 12, '[R2-stale-tab] 舊分頁關掉時不能用舊作答蓋掉新作答', `B 關掉前 ${beforeClose} 格 → 關掉後 ${afterClose} 格`);
    await a.close();
  }

  // 5. 開著的舊分頁不能把已交卷的暫存寫回來
  {
    const a = await browser.newPage({ hash: '#/topics' });
    const b = await browser.newPage({ context: a.context, clearStorage: false, hash: '#/topics' });
    await b.evaluate(() => startMajorExam(majorExams[0])); // 視窗開著
    await a.evaluate(() => { startMajorExam(majorExams[0]); submitMajorExam(); });
    await b.close();
    await sleep(300);
    check((await drafts(a)).length === 0, '[R2-open-after-submit] 大考視窗開著的分頁關掉時，不能把已交卷的暫存寫回來', JSON.stringify(await drafts(a)));
    await a.close();
  }

  // 6. 作答到一半直接重新整理（回歸：pagehide 仍要存）
  {
    const page = await browser.newPage({ hash: '#/topics' });
    await page.evaluate(() => startMajorExam(majorExams[0]));
    await typeAnswers(page, 3);
    await page.reload();
    const after = await filled(page);
    const status = await page.evaluate(() => document.querySelector('.major-exam-status')?.textContent || '');
    check(after === 3, '[R2-reload-while-open] 作答中重新整理後暫存保留', `已寫 ${after} 格，目錄顯示「${status}」`);
    await page.close();
  }

  // 3. 時間倒退
  {
    const page = await browser.newPage({ hash: '#/topics', now: '2026-12-01T12:00:00+08:00' });
    await page.evaluate(() => startMajorExam(majorExams[0]));
    await page.advance(-3600e3);
    const entry = await page.evaluate(() => {
      submitMajorExam();
      const results = JSON.parse(localStorage.getItem('kana-major-exam-results-v1') || '{}');
      const list = results[majorExams[0].id] || [];
      return { ...list[list.length - 1], parts: undefined, shown: formatExamDuration(list[list.length - 1].seconds) };
    });
    check(entry.seconds >= 0, '時間倒退後作答秒數不為負', `seconds=${entry.seconds}，顯示「${entry.shown}」`);
    await page.close();
  }
} finally {
  await browser.close();
}
process.exitCode = failed ? 1 : 0;
