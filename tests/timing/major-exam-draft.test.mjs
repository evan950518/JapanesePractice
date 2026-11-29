// 大考暫存作答與 pagehide：
//  1. 開始大考 → 關視窗 → 按「放棄重考」確認 → 重新整理：暫存不應該復活（pagehide 會呼叫 saveMajorExamDraft）。
//  2. 兩個分頁：A 交卷後，B（之前開過同一份大考）關掉分頁時不應把暫存寫回來。
//  3. 作答中把電腦時間調回 1 小時再交卷：作答時間 seconds 不應是負數。
// 執行：node tests/timing/major-exam-draft.test.mjs（約 10 秒）
import { launchBrowser, sleep } from '../lib/browser.mjs';

const browser = await launchBrowser();
let failed = 0;
const check = (ok, label, detail = '') => {
  console.log(`${ok ? '✓' : '✗'} ${label}${detail ? `：${detail}` : ''}`);
  if (!ok) failed++;
};
const drafts = (page) => page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('kana-major-exam-drafts-v1') || '{}')));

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
