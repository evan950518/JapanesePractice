// 釣魚天氣的網路異常（不連外網：用 initScript 換掉 fetch 與 navigator.geolocation）：
// 情境：成功、網路失敗、HTTP 500、回傳格式錯誤、定位被拒、定位逾時、請求一直沒回應（逾時）。
// 每個情境都打開設定裡的「釣魚天氣」開關，檢查：沒有例外、狀態文字合理、天氣退回晴天、
// 請求次數有限（不無限重試）；「一直沒回應」時，按「重新定位」應該能重新查詢（不會永遠卡在「正在取得…」）。
// 執行：node tests/timing/weather-network.test.mjs（約 45 秒）
import { launchBrowser, sleep } from '../lib/browser.mjs';

const browser = await launchBrowser();
let failed = 0;
const check = (ok, label, detail = '') => {
  console.log(`${ok ? '✓' : '✗'} ${label}${detail ? `：${detail}` : ''}`);
  if (!ok) failed++;
};

const makeInit = (fetchMode, geoMode) => `(() => {
  window.__fetchCalls = 0; window.__geoCalls = 0;
  const fetchMode = ${JSON.stringify(fetchMode)};
  window.fetch = (url) => {
    window.__fetchCalls++;
    if (fetchMode === 'ok') return Promise.resolve(new Response(JSON.stringify({ current: { weather_code: 61 } }), { status: 200 }));
    if (fetchMode === 'fail') return Promise.reject(new TypeError('Failed to fetch'));
    if (fetchMode === '500') return Promise.resolve(new Response('oops', { status: 500 }));
    if (fetchMode === 'badjson') return Promise.resolve(new Response('<html>', { status: 200 }));
    if (fetchMode === 'nocode') return Promise.resolve(new Response('{"current":{}}', { status: 200 }));
    return new Promise(() => {}); // hang
  };
  const geoMode = ${JSON.stringify(geoMode)};
  const geo = {
    getCurrentPosition(ok, fail, opts) {
      window.__geoCalls++;
      if (geoMode === 'ok') setTimeout(() => ok({ coords: { latitude: 25.03, longitude: 121.56 } }), 10);
      else if (geoMode === 'denied') setTimeout(() => fail({ code: 1, message: 'denied' }), 10);
      else if (geoMode === 'timeout') setTimeout(() => fail({ code: 3, message: 'timeout' }), 10);
    },
    watchPosition() { return 0; }, clearWatch() {},
  };
  Object.defineProperty(navigator, 'geolocation', { configurable: true, get: () => geo });
})();`;

const cases = [
  { name: '成功', fetch: 'ok', geo: 'ok', weather: 'rain' },
  { name: '網路失敗', fetch: 'fail', geo: 'ok', weather: 'clear', status: /無法取得天氣/ },
  { name: 'HTTP 500', fetch: '500', geo: 'ok', weather: 'clear', status: /無法取得天氣/ },
  { name: '格式錯誤', fetch: 'badjson', geo: 'ok', weather: 'clear', status: /無法取得天氣/ },
  { name: '沒有天氣代碼', fetch: 'nocode', geo: 'ok', weather: 'clear', status: /無法取得天氣/ },
  { name: '定位被拒', fetch: 'ok', geo: 'denied', weather: 'clear', status: /沒有定位權限/ },
  { name: '定位逾時', fetch: 'ok', geo: 'timeout', weather: 'clear', status: /無法取得天氣/ },
];

try {
  for (const c of cases) {
    const page = await browser.newPage({ hash: '#/other/fishing', initScript: makeInit(c.fetch, c.geo) });
    await page.evaluate(() => { const s = document.getElementById('settings-fishingWeather'); s.checked = true; s.dispatchEvent(new Event('change')); });
    await sleep(2500);
    const r = await page.evaluate(() => ({ weather: fishingState.weather, status: document.getElementById('settingsWeatherStatus')?.textContent, fetches: window.__fetchCalls, geos: window.__geoCalls }));
    const ok = r.weather === c.weather && (!c.status || c.status.test(r.status)) && r.fetches <= 1 && page.errors.length === 0;
    check(ok, `天氣：${c.name}`, `weather=${r.weather} 狀態「${r.status}」 fetch=${r.fetches} 定位=${r.geos}${page.errors.length ? ` 錯誤=${JSON.stringify(page.errors)}` : ''}`);
    await page.close();
  }

  // 一直沒回應
  {
    const page = await browser.newPage({ hash: '#/other/fishing', initScript: makeInit('hang', 'ok') });
    await page.evaluate(() => { const s = document.getElementById('settings-fishingWeather'); s.checked = true; s.dispatchEvent(new Event('change')); });
    await sleep(2000);
    const first = await page.evaluate(() => ({ status: document.getElementById('settingsWeatherStatus')?.textContent, fetches: window.__fetchCalls }));
    await page.click('#settingsRelocate'); // 使用者按「重新定位」重試
    await sleep(1000);
    const retry = await page.evaluate(() => ({ status: document.getElementById('settingsWeatherStatus')?.textContent, fetches: window.__fetchCalls, pending: Boolean(fishingWeatherRequest) }));
    check(retry.fetches > first.fetches, '請求一直沒回應時，按「重新定位」能重新查詢',
      `狀態「${first.status}」，按重新定位後 fetch 次數 ${first.fetches} → ${retry.fetches}，請求仍卡著=${retry.pending}（fetch 沒有逾時，fishingWeatherRequest 永遠不會清掉）`);
    await page.close();
  }

  // 一直沒回應、使用者也不動：15 秒後放棄，維持晴天並顯示無法取得（健檢 E-04）
  {
    const page = await browser.newPage({ hash: '#/other/fishing', initScript: makeInit('hang', 'ok') });
    await page.evaluate(() => { const s = document.getElementById('settings-fishingWeather'); s.checked = true; s.dispatchEvent(new Event('change')); });
    await sleep(16500);
    const r = await page.evaluate(() => ({ status: document.getElementById('settingsWeatherStatus')?.textContent, weather: fishingState.weather, pending: Boolean(fishingWeatherRequest) }));
    check(!r.pending && r.weather === 'clear' && /無法取得天氣/.test(r.status), '[E-04-timeout] 請求 15 秒沒回應就放棄、維持晴天', JSON.stringify(r));
    await page.close();
  }
} finally {
  await browser.close();
}
process.exitCode = failed ? 1 : 0;
