// 動畫／計時進行中途切換，之後回來不應卡住、重複觸發或殘留計時器：
//  1. 聊天：角色「輸入中」時關掉視窗、馬上再打開（反覆 3 次）→ 訊息只記一次、畫面沒有重複泡泡、最後出現選項。
//  2. 聊天：送出回覆的動畫中關掉視窗 → 再打開後劇情接續、選擇只記一次。
//  3. 釣魚：拋竿後等待中切到別的分頁 10 秒再回來 → 不會卡在等待、之後能正常收竿。
//  4. 釣魚：讀漂流瓶信時（暫停中）重新整理 → 回來後釣魚不卡在暫停。
//  5. 抽運勢動畫中切分頁 → 回來按鈕可用、結果有顯示。
// 執行：node tests/timing/interrupt.test.mjs（約 40 秒）
import { launchBrowser, sleep } from '../lib/browser.mjs';

const browser = await launchBrowser();
let failed = 0;
const check = (ok, label, detail = '') => {
  console.log(`${ok ? '✓' : '✗'} ${label}${detail ? `：${detail}` : ''}`);
  if (!ok) failed++;
};
const storage = { 'kana-settings-v1': { dailyWordAutoOpen: false }, 'kana-fishing-records-v1': { casts: 10, misses: 0, fish: {} } };

try {
  // 1 + 2 聊天（一般速度）
  {
    const page = await browser.newPage({ storage });
    for (let i = 0; i < 3; i++) {
      await page.click('#chatToggle');
      await sleep(700); // 450ms 後出現「輸入中」
      await page.evaluate(() => document.getElementById('chatDialog').close());
      await sleep(100);
    }
    await page.click('#chatToggle');
    await page.waitFor(`document.querySelectorAll('#chatChoices .chat-choice').length > 0`, 15000).catch(() => {});
    const r = await page.evaluate(() => ({
      log: Object.values(loadChatState().conversations)[0]?.log.map((e) => e.type) || [],
      bubbles: document.querySelectorAll('#chatLog .chat-group--in .chat-bubble').length,
      typing: document.querySelectorAll('#chatLog .chat-typing').length,
      choices: document.querySelectorAll('#chatChoices .chat-choice').length,
      nodeLines: (() => { const [id, c] = Object.entries(loadChatState().conversations)[0]; return getChatNodeParts(getChatScript(id).nodes[c.cursor]).length; })(),
    }));
    check(r.log.length === 1 && r.typing === 0 && r.choices > 0 && r.bubbles === r.nodeLines,
      '聊天輸入中反覆關開，訊息只記一次、沒有殘留', JSON.stringify(r));

    await page.evaluate(() => document.querySelector('#chatChoices .chat-choice').click());
    await sleep(100); // 送出動畫 220ms 內
    await page.evaluate(() => document.getElementById('chatDialog').close());
    await sleep(300);
    await page.click('#chatToggle');
    await page.waitFor(`document.querySelectorAll('#chatChoices .chat-choice').length > 0 || document.querySelector('.chat-end-divider')`, 20000).catch(() => {});
    const r2 = await page.evaluate(() => ({ log: Object.values(loadChatState().conversations)[0]?.log.map((e) => `${e.type}:${e.node}`) || [],
      outBubbles: document.querySelectorAll('#chatLog .chat-group--out .chat-bubble').length }));
    const outs = r2.log.filter((e) => e.startsWith('out')).length;
    check(outs === 1 && r2.outBubbles === 1 && r2.log.length === 3, '送出動畫中關掉，再打開後劇情接續、回覆只記一次', JSON.stringify(r2));
    check(page.errors.length === 0, '聊天沒有例外', JSON.stringify(page.errors));
    await page.close();
  }

  // 3 釣魚：等待中切走
  {
    const page = await browser.newPage({ storage, hash: '#/other/fishing' });
    await page.click('#fishingAction');
    await sleep(1500);
    await page.evaluate(() => { location.hash = '#/topics'; });
    await sleep(10000);
    await page.evaluate(() => { location.hash = '#/other/fishing'; });
    await sleep(300);
    const phase = await page.evaluate(() => fishingState.phase);
    await page.waitFor(`fishingState.phase === 'bite'`, 10000).catch(() => {});
    await page.click('#fishingAction');
    const after = await page.evaluate(() => ({ phase: fishingState.phase, running: fishingState.running }));
    check(after.phase === 'caught', '等待中切走再回來，仍能正常上鉤與收竿', `回來時 phase=${phase}，收竿後 ${JSON.stringify(after)}`);
    await page.close();
  }

  // 4 漂流瓶讀信中重新整理
  {
    const page = await browser.newPage({ storage, hash: '#/other/fishing' });
    await page.evaluate(() => { driftBottleState.bottle = driftBottleState.bottle || { x: 100, y: 100 }; openDriftBottle(); });
    const paused = await page.evaluate(() => fishingState.pauseDepth);
    await page.reload();
    await page.evaluate(() => { location.hash = '#/other/fishing'; });
    await sleep(300);
    await page.click('#fishingAction');
    await sleep(1500);
    const r = await page.evaluate(() => ({ depth: fishingState.pauseDepth, phase: fishingState.phase }));
    check(paused === 1 && r.depth === 0 && r.phase === 'waiting', '讀信中重新整理，回來後釣魚不卡在暫停', `讀信時 pauseDepth=${paused}，重新整理後 ${JSON.stringify(r)}`);
    await page.close();
  }

  // 5 抽運勢中切分頁
  {
    const page = await browser.newPage({ storage, hash: '#/other/fortune' });
    await page.click('#drawFortune');
    await page.evaluate(() => { location.hash = '#/topics'; });
    await sleep(2500);
    await page.evaluate(() => { location.hash = '#/other/fortune'; });
    await sleep(300);
    const r = await page.evaluate(() => ({ disabled: document.getElementById('drawFortune').disabled, shown: !document.getElementById('fortuneResult').classList.contains('hidden') }));
    check(!r.disabled && r.shown, '抽運勢動畫中切分頁，回來後結果有顯示、按鈕可用', JSON.stringify(r));
    await page.close();
  }
} finally {
  await browser.close();
}
process.exitCode = failed ? 1 : 0;
