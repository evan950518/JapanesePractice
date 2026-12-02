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
  // [A-06] 作答、收竿後焦點不能留在停用的按鈕或掉到 body
  const activeId = () => page.evaluate(() => document.activeElement.id || document.activeElement.tagName);
  const focusChecks = [];
  await page.evaluate(() => { document.querySelectorAll('dialog[open]').forEach((d) => d.close()); location.hash = '#/practice'; });
  await sleep(300);
  await page.click('#startPractice');
  await sleep(200);
  await page.evaluate(() => { const b = document.querySelector('#answerOptions button'); b.focus(); b.click(); });
  focusChecks.push(['練習作答後焦點在「下一題」', 'nextQuestion', await activeId()]);
  await page.evaluate(() => { const t = topicModules[2]; location.hash = `#/topics/${t.id}/${t.lessons[0].id}`; });
  await sleep(300);
  await page.click('#startTopicPractice');
  await sleep(200);
  await page.evaluate(() => { const b = document.querySelector('#topicAnswerOptions button'); b.focus(); b.click(); });
  focusChecks.push(['單元練習作答後焦點在「下一題」', 'nextTopicQuestion', await activeId()]);
  await page.evaluate(() => { location.hash = '#/other/fishing'; });
  await sleep(500);
  await page.evaluate(() => {
    const action = document.getElementById('fishingAction');
    action.focus();
    Object.assign(fishingState, { phase: 'bite', biteFish: fishData.fish[0], biteAt: performance.now(), biteEnd: performance.now() + 60000 });
    action.click();
  });
  await sleep(1500);
  await page.evaluate(() => document.getElementById('closeFishDetail').click());
  await sleep(500);
  focusChecks.push(['收竿、關掉魚卡後焦點回到拋竿按鈕', 'fishingAction', await activeId()]);
  focusChecks.forEach(([label, expected, actual]) => {
    if (actual === expected) console.log(`✓ [A-06] ${label}`);
    else { failed++; console.log(`✗ [A-06] ${label}：焦點在 ${actual}`); }
  });

  if (page.errors.length) { failed++; console.log('錯誤', page.errors); }
} finally {
  await browser.close();
}
process.exitCode = failed ? 1 : 0;
