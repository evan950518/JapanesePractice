// 語音（用 initScript 換掉 speechSynthesis，記錄每次 speak／cancel）：
//  1. 一開始沒有任何日文語音（getVoices 回傳空陣列）→ 播放仍送出 lang=ja-JP、不指定 voice、沒有例外；設定顯示「找不到日文語音」。
//  2. getVoices 延遲載入（之後觸發 voiceschanged）→ 「自動」改用 Google 日文語音；先前存的 voiceURI 載入後生效。
//  3. 連按播放 5 次 → 每次先 cancel 再 speak，不會排隊累積。
//  4. 播放中切換畫面（網址或點分頁按鈕）要停止語音；同一個畫面內的點擊不停（健檢 E-08）。
// 執行：node tests/timing/speech.test.mjs（約 8 秒）
import { launchBrowser, sleep } from '../lib/browser.mjs';

const browser = await launchBrowser();
let failed = 0;
const check = (ok, label, detail = '') => {
  console.log(`${ok ? '✓' : '✗'} ${label}${detail ? `：${detail}` : ''}`);
  if (!ok) failed++;
};

const init = `(() => {
  const listeners = {};
  let voices = [];
  window.__speech = { log: [], queue: 0 };
  const synth = {
    getVoices: () => voices,
    speak(u) { window.__speech.log.push({ op: 'speak', lang: u.lang, voice: u.voice ? u.voice.name : null, text: u.text }); window.__speech.queue++; },
    cancel() { window.__speech.log.push({ op: 'cancel' }); window.__speech.queue = 0; },
    pause() {}, resume() {}, speaking: false, pending: false,
    addEventListener(type, fn) { (listeners[type] ||= []).push(fn); },
    removeEventListener() {},
  };
  window.__setVoices = (list) => { voices = list; (listeners.voiceschanged || []).forEach((fn) => fn(new Event('voiceschanged'))); };
  Object.defineProperty(window, 'speechSynthesis', { configurable: true, get: () => synth });
  // 假語音物件不是真的 SpeechSynthesisVoice，所以 utterance 也換成一般物件
  window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } addEventListener() {} };
})();`;

try {
  const page = await browser.newPage({
    initScript: init,
    storage: { 'kana-settings-v1': { dailyWordAutoOpen: false, voiceURI: 'local-kyoko', volume: 1, rate: 0.9 } },
  });
  await page.evaluate(() => playText('あ'));
  const first = await page.evaluate(() => ({ last: window.__speech.log.at(-1), note: document.getElementById('settingsVoiceNote').textContent }));
  check(first.last.op === 'speak' && first.last.lang === 'ja-JP' && first.last.voice === null && /找不到日文語音/.test(first.note),
    '沒有日文語音時仍以 ja-JP 播放、設定有提示', JSON.stringify(first));

  await page.evaluate(() => window.__setVoices([
    { name: 'Microsoft Ayumi', lang: 'ja-JP', voiceURI: 'ms-ayumi', localService: true },
    { name: 'Google 日本語', lang: 'ja-JP', voiceURI: 'google-ja', localService: false },
    { name: 'Kyoko', lang: 'ja-JP', voiceURI: 'local-kyoko', localService: true },
  ]));
  await page.evaluate(() => playText('い'));
  const second = await page.evaluate(() => ({ voice: window.__speech.log.at(-1).voice, select: document.getElementById('settingsVoice').value }));
  check(second.voice === 'Kyoko' && second.select === 'local-kyoko', '語音延遲載入後，先前存的語音生效', JSON.stringify(second));

  await page.evaluate(() => { for (let i = 0; i < 5; i++) playText('う'); });
  const q = await page.evaluate(() => window.__speech.queue);
  check(q === 1, '連按播放 5 次不會累積排隊', `佇列 ${q}`);

  await page.evaluate(() => playText('ながい ぶんしょう です。'));
  const n = await page.evaluate(() => window.__speech.log.length);
  await page.evaluate(() => { location.hash = '#/other/fishing'; });
  await sleep(200);
  const afterNav = await page.evaluate((count) => window.__speech.log.slice(count).map((e) => e.op), n);
  check(afterNav.includes('cancel'), '[E-08] 播放中用網址切換畫面時停止語音', JSON.stringify(afterNav));
  await page.evaluate(() => playText('ながい ぶんしょう です。'));
  const m = await page.evaluate(() => window.__speech.log.length);
  await page.click('.tab-button[data-tab="practice"]');
  await sleep(200);
  const afterClick = await page.evaluate((count) => window.__speech.log.slice(count).map((e) => e.op), m);
  check(afterClick.includes('cancel'), '[E-08] 播放中點分頁按鈕切換畫面時停止語音', JSON.stringify(afterClick));
  await page.evaluate(() => playText('みじかい'));
  const k = await page.evaluate(() => window.__speech.log.length);
  await page.evaluate(() => document.querySelector('main h1, h1').click());
  await sleep(200);
  const sameScreen = await page.evaluate((count) => window.__speech.log.slice(count).map((e) => e.op), k);
  check(sameScreen.length === 0, '[E-08] 同一個畫面內的點擊不會停止語音', JSON.stringify(sameScreen));
  check(page.errors.length === 0, '沒有例外', JSON.stringify(page.errors));
  await page.close();
} finally {
  await browser.close();
}
process.exitCode = failed ? 1 : 0;
