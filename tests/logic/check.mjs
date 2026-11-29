// tests/logic/ 共用的小工具：開一個頁面、收集檢查結果、印出摘要並設定 exitCode。
// 用法：
//   import { runLogicTest } from './check.mjs';
//   await runLogicTest('標題', async ({ page, check }) => { check('說明', 條件, 失敗時的細節); });
import { launchBrowser } from '../lib/browser.mjs';

export async function runLogicTest(title, body, pageOptions = { hash: '#/topics' }) {
  const browser = await launchBrowser();
  let failed = 0;
  let passed = 0;
  const check = (name, ok, detail) => {
    if (ok) {
      passed += 1;
      console.log(`  ✓ ${name}`);
    } else {
      failed += 1;
      console.log(`  ✗ ${name}${detail === undefined ? '' : `\n      ${typeof detail === 'string' ? detail : JSON.stringify(detail).slice(0, 600)}`}`);
    }
  };
  console.log(title);
  try {
    const page = await browser.newPage(pageOptions);
    await body({ page, check, browser });
    if (page.errors.length) check('頁面沒有錯誤', false, page.errors.slice(0, 3));
  } catch (error) {
    failed += 1;
    console.log(`  ✗ 例外：${error.message}`);
  } finally {
    await browser.close();
  }
  console.log(`通過 ${passed}，失敗 ${failed}`);
  process.exitCode = failed ? 1 : 0;
}
