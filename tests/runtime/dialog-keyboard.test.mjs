// 無障礙測試：只用鍵盤打開各對話框（Enter），檢查焦點進入對話框、Esc 能關閉、關閉後焦點回到觸發按鈕。
// 執行：node tests/runtime/dialog-keyboard.test.mjs（約 20 秒）
import { launchBrowser, sleep } from '../lib/browser.mjs';

async function key(page, name) {
  const codes = { Enter: [13, '\r'], Escape: [27, undefined] };
  const [code, text] = codes[name];
  await page.send('Input.dispatchKeyEvent', { type: 'keyDown', key: name, code: name, windowsVirtualKeyCode: code, nativeVirtualKeyCode: code, text });
  await page.send('Input.dispatchKeyEvent', { type: 'keyUp', key: name, code: name, windowsVirtualKeyCode: code, nativeVirtualKeyCode: code });
}

const cases = [
  ['#/topics', '#settingsToggle', 'settingsDialog'],
  ['#/topics', '#dailyWordToggle', 'dailyWordDialog'],
  ['#/topics', '#chatToggle', 'chatDialog'],
  ['#/topics', '#announcementCompose', 'announcementDialog'],
  ['#/other/fortune', '#openFortuneCollection', 'fortuneCollectionDialog'],
  ['#/other/fishing', '#openFishDex', 'fishDexDialog'],
  ['#/other/fishing', '#openBottleDex', 'bottleDexDialog'],
  ['#/other/fishing', '#openFishWeather', 'fishWeatherDialog'],
  ['#/topics/minna-lesson-1', '#startTopicExam', 'topicExamDialog'],
  ['#/chart', '.kana-card button', 'kanaStrokeDialog'],
  ['#/topics', '.major-exam-start', 'majorExamDialog'],
];

const browser = await launchBrowser();
let failed = 0;
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  for (const [route, trigger, id] of cases) {
    await page.evaluate((r) => { document.querySelectorAll('dialog[open]').forEach((d) => d.close()); location.hash = r; }, route);
    await sleep(300);
    // 記下觸發按鈕的文字與 class，按鈕若被重畫，仍可找「同一個位置的新按鈕」
    await page.evaluate((s) => { const el = document.querySelector(s); el.scrollIntoView({ block: 'center' }); el.focus(); }, trigger);
    await key(page, 'Enter');
    await sleep(500);
    const opened = await page.evaluate((i) => { const d = document.getElementById(i); return { open: d.open, inside: d.contains(document.activeElement) }; }, id);
    await key(page, 'Escape');
    await sleep(500);
    const closed = await page.evaluate((i, s) => ({
      closed: !document.getElementById(i).open,
      focusBack: document.activeElement === document.querySelector(s),
      active: `${document.activeElement.tagName.toLowerCase()}${document.activeElement.id ? '#' + document.activeElement.id : ''}`,
    }), id, trigger);
    const problems = [];
    if (!opened.open) problems.push('Enter 沒有打開');
    else {
      if (!opened.inside) problems.push('焦點沒有進入對話框');
      if (!closed.closed) problems.push('Esc 沒有關閉');
      else if (!closed.focusBack) problems.push(`關閉後焦點在 ${closed.active}，沒有回到 ${trigger}`);
    }
    if (problems.length) { failed++; console.log(`✗ ${id}：${problems.join('；')}`); }
    else console.log(`✓ ${id}`);
  }
  if (page.errors.length) { failed++; console.log('錯誤', page.errors); }
} finally {
  await browser.close();
}
process.exitCode = failed ? 1 : 0;
