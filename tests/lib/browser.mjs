// 無頭 Chrome 測試工具：直接用 Chrome DevTools Protocol（Node 24 內建 WebSocket），不需安裝套件。
// 用法見 tests/README.md。每個 newPage 預設開在獨立的瀏覽器環境（獨立 localStorage），不碰使用者平常的瀏覽器資料。

import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, existsSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const INDEX_URL = pathToFileURL(join(ROOT, 'index.html')).href;

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function launchBrowser({ headless = true, executable } = {}) {
  const exe = executable || CHROME_CANDIDATES.find((p) => existsSync(p));
  if (!exe) throw new Error('找不到 Chrome，請設定 CHROME_PATH');
  const userDataDir = mkdtempSync(join(tmpdir(), 'jp-test-'));
  const args = [
    `--user-data-dir=${userDataDir}`,
    '--remote-debugging-port=0',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-extensions',
    '--disable-background-networking',
    '--allow-file-access-from-files',
    '--autoplay-policy=no-user-gesture-required',
    '--mute-audio',
  ];
  if (headless) args.push('--headless=new');
  args.push('about:blank');
  const proc = spawn(exe, args, { stdio: 'ignore' });

  const portFile = join(userDataDir, 'DevToolsActivePort');
  for (let i = 0; i < 200 && !existsSync(portFile); i++) await sleep(50);
  if (!existsSync(portFile)) throw new Error('Chrome 沒有啟動 DevTools');
  let lines = [];
  for (let i = 0; i < 50; i++) {
    lines = readFileSync(portFile, 'utf8').trim().split('\n');
    if (lines.length >= 2) break;
    await sleep(50);
  }
  const ws = new WebSocket(`ws://127.0.0.1:${lines[0]}${lines[1]}`);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  const browser = new Browser(ws, proc, userDataDir);
  return browser;
}

class Browser {
  constructor(ws, proc, userDataDir) {
    this.ws = ws;
    this.proc = proc;
    this.userDataDir = userDataDir;
    this.nextId = 1;
    this.pending = new Map();
    this.sessions = new Map();
    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve: ok, reject: fail } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) fail(new Error(`${msg.error.message} ${msg.error.data || ''}`));
        else ok(msg.result);
        return;
      }
      if (msg.sessionId && this.sessions.has(msg.sessionId)) this.sessions.get(msg.sessionId)._event(msg.method, msg.params);
    };
  }

  send(method, params = {}, sessionId) {
    const id = this.nextId++;
    const payload = { id, method, params };
    if (sessionId) payload.sessionId = sessionId;
    return new Promise((ok, fail) => {
      this.pending.set(id, { resolve: ok, reject: fail });
      this.ws.send(JSON.stringify(payload));
    });
  }

  // 新的獨立瀏覽器環境（localStorage 與其他分頁隔離）。多分頁測試時把同一個 context 傳給多個 newPage。
  async newContext() {
    const { browserContextId } = await this.send('Target.createBrowserContext', { disposeOnDetach: true });
    return browserContextId;
  }

  /**
   * 開新分頁並載入網站。
   * options:
   *  - context: 共用的 browserContextId（多分頁測試），預設新開一個
   *  - hash: 例如 '#/topics'
   *  - storage: { key: value(字串或物件) }，載入前寫進 localStorage（只在這個 context 第一次載入時寫入）
   *  - clearStorage: 預設 true，寫入前先清空
   *  - now: 假的現在時間（Date 或 ISO 字串或毫秒），之後可用 page.setNow / page.advance 調整
   *  - viewport: { width, height, mobile, deviceScaleFactor }
   *  - colorScheme: 'dark' | 'light'（prefers-color-scheme）
   *  - offline: true 模擬離線
   *  - blockExternal: 預設 true，擋掉所有 http(s) 請求並記錄（避免測試真的連網）
   *  - load: 預設 true，false 時只開分頁不載入
   *  - waitInit: 預設 true，等到 app.js 的 init 跑完（state 與 #/ 網址出現）
   */
  async newPage(options = {}) {
    const context = options.context || await this.newContext();
    const { targetId } = await this.send('Target.createTarget', { url: 'about:blank', browserContextId: context });
    const { sessionId } = await this.send('Target.attachToTarget', { targetId, flatten: true });
    const page = new Page(this, sessionId, targetId, context);
    this.sessions.set(sessionId, page);
    await page._setup(options);
    if (options.load !== false) await page.goto(options.hash || '', options);
    return page;
  }

  async close() {
    try { await this.send('Browser.close'); } catch {}
    await sleep(300);
    try { this.proc.kill(); } catch {}
    try { rmSync(this.userDataDir, { recursive: true, force: true }); } catch {}
  }
}

class Page {
  constructor(browser, sessionId, targetId, context) {
    this.browser = browser;
    this.sessionId = sessionId;
    this.targetId = targetId;
    this.context = context;
    this.errors = [];      // { type, text, url, line }
    this.console = [];     // 所有 console 訊息
    this.requests = [];    // 被擋或失敗的請求
    this.listeners = new Map();
    this.loadPromise = null;
  }

  send(method, params) { return this.browser.send(method, params, this.sessionId); }

  on(method, fn) {
    if (!this.listeners.has(method)) this.listeners.set(method, []);
    this.listeners.get(method).push(fn);
  }

  _event(method, params) {
    if (method === 'Runtime.exceptionThrown') {
      const d = params.exceptionDetails;
      this.errors.push({ type: 'exception', text: d.exception?.description || d.text, url: d.url, line: d.lineNumber });
    } else if (method === 'Runtime.consoleAPICalled') {
      const text = params.args.map((a) => a.value ?? a.description ?? a.type).join(' ');
      this.console.push({ type: params.type, text });
      if (params.type === 'error' || params.type === 'assert') this.errors.push({ type: `console.${params.type}`, text });
    } else if (method === 'Log.entryAdded') {
      const e = params.entry;
      if (e.level === 'error') this.errors.push({ type: `log.${e.source}`, text: e.text, url: e.url });
    } else if (method === 'Network.loadingFailed') {
      if (!params.canceled && params.errorText !== 'net::ERR_BLOCKED_BY_CLIENT') this.errors.push({ type: 'network', text: params.errorText, url: this._reqUrls?.get(params.requestId) });
    } else if (method === 'Network.requestWillBeSent') {
      (this._reqUrls ||= new Map()).set(params.requestId, params.request.url);
    } else if (method === 'Fetch.requestPaused') {
      this.requests.push({ url: params.request.url, blocked: true });
      this.send('Fetch.failRequest', { requestId: params.requestId, errorReason: 'BlockedByClient' }).catch(() => {});
    } else if (method === 'Page.loadEventFired') {
      this._loaded?.();
    }
    for (const fn of this.listeners.get(method) || []) fn(params);
  }

  async _setup(options) {
    await Promise.all([
      this.send('Page.enable'), this.send('Runtime.enable'), this.send('Log.enable'), this.send('Network.enable'),
    ]);
    const vp = options.viewport || { width: 1280, height: 800 };
    await this.setViewport(vp);
    if (options.colorScheme) await this.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: options.colorScheme }] });
    if (options.offline) await this.setOffline(true);
    if (options.blockExternal !== false) await this.send('Fetch.enable', { patterns: [{ urlPattern: 'http*://*' }] });

    // 假時鐘：Date 以「真實時間 + offset」運作，計時器照真實時間跑。window.__testClock.set(ms) 可調。
    const now = options.now !== undefined ? new Date(options.now).getTime() : null;
    // quiet（預設 true）：今日詞卡不自動跳出，否則全新使用者一進站就有對話框，網址切換會被擋下（設計如此）。
    // 測試自動跳出、或 storage 已自帶 kana-settings-v1 時，這個預設不會生效。
    const storage = { ...(options.storage || {}) };
    if (options.quiet !== false && options.clearStorage !== false && !('kana-settings-v1' in storage)) storage['kana-settings-v1'] = { dailyWordAutoOpen: false };
    const clear = options.clearStorage !== false;
    const script = `(() => {
      const seed = ${JSON.stringify(storage)};
      const clear = ${clear};
      try {
        if (!sessionStorage.getItem('__testSeeded')) {
          if (clear) localStorage.clear();
          if (seed) for (const [k, v] of Object.entries(seed)) localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v));
          sessionStorage.setItem('__testSeeded', '1');
        }
      } catch (e) {}
      const fixed = ${now};
      const RealDate = Date;
      const realNow = RealDate.now.bind(RealDate);
      let offset = 0;
      try { const saved = sessionStorage.getItem('__testClockOffset'); if (saved !== null) offset = Number(saved); else if (fixed !== null) offset = fixed - realNow(); } catch (e) { if (fixed !== null) offset = fixed - realNow(); }
      const persist = () => { try { sessionStorage.setItem('__testClockOffset', String(offset)); } catch (e) {} };
      if (fixed !== null) persist();
      window.__testClock = {
        set(ms) { offset = ms - realNow(); persist(); },
        advance(ms) { offset += ms; persist(); },
        now() { return realNow() + offset; },
      };
      if (fixed === null && offset === 0) return;
      class FakeDate extends RealDate {
        constructor(...args) { if (args.length === 0) super(realNow() + offset); else super(...args); }
        static now() { return realNow() + offset; }
      }
      FakeDate.parse = RealDate.parse; FakeDate.UTC = RealDate.UTC;
      window.Date = FakeDate;
    })();`;
    await this.send('Page.addScriptToEvaluateOnNewDocument', { source: script });
    if (options.initScript) await this.send('Page.addScriptToEvaluateOnNewDocument', { source: options.initScript });
  }

  async setViewport({ width, height, mobile = false, deviceScaleFactor = 1 }) {
    await this.send('Emulation.setDeviceMetricsOverride', { width, height, mobile, deviceScaleFactor });
    if (mobile) await this.send('Emulation.setTouchEmulationEnabled', { enabled: true });
  }

  async setOffline(offline) {
    await this.send('Network.emulateNetworkConditions', { offline, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  }

  // 載入（或重新載入）網站。hash 例如 '#/topics'。
  async goto(hash = '', { waitInit = true, timeout = 15000 } = {}) {
    const loaded = new Promise((ok) => { this._loaded = ok; });
    await this.send('Page.navigate', { url: INDEX_URL + (hash || '') });
    await Promise.race([loaded, sleep(timeout)]);
    if (waitInit) await this.waitFor(`typeof state !== 'undefined' && location.hash.startsWith('#/')`, timeout);
    await sleep(150);
  }

  async reload({ waitInit = true, timeout = 15000 } = {}) {
    const loaded = new Promise((ok) => { this._loaded = ok; });
    await this.send('Page.reload', {});
    await Promise.race([loaded, sleep(timeout)]);
    if (waitInit) await this.waitFor(`typeof state !== 'undefined' && location.hash.startsWith('#/')`, timeout);
    await sleep(150);
  }

  /** 在頁面裡執行。可傳字串運算式，或函式加參數（函式會被序列化，不能用外部變數）。支援 async。 */
  async evaluate(fnOrExpr, ...args) {
    const expression = typeof fnOrExpr === 'function'
      ? `(${fnOrExpr.toString()})(...${JSON.stringify(args)})`
      : fnOrExpr;
    const res = await this.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true, userGesture: true });
    if (res.exceptionDetails) {
      throw new Error(`evaluate 失敗：${res.exceptionDetails.exception?.description || res.exceptionDetails.text}`);
    }
    return res.result.value;
  }

  async waitFor(expr, timeout = 5000) {
    const start = Date.now();
    while (Date.now() - start < timeout) {
      try { if (await this.evaluate(`!!(${expr})`)) return true; } catch {}
      await sleep(50);
    }
    throw new Error(`waitFor 逾時：${expr}`);
  }

  /** 用 element.click() 點擊（快、不受遮擋影響）。 */
  async click(selector) {
    const ok = await this.evaluate((sel) => { const el = document.querySelector(sel); if (!el) return false; el.click(); return true; }, selector);
    if (!ok) throw new Error(`找不到元素：${selector}`);
    await sleep(30);
  }

  /** 用真實滑鼠事件點擊元素中心（會受遮擋影響，適合測試可點性）。 */
  async mouseClick(selector) {
    const box = await this.evaluate((sel) => {
      const el = document.querySelector(sel); if (!el) return null;
      el.scrollIntoView({ block: 'center' });
      const r = el.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
    }, selector);
    if (!box) throw new Error(`找不到元素：${selector}`);
    for (const type of ['mousePressed', 'mouseReleased']) {
      await this.send('Input.dispatchMouseEvent', { type, x: box.x, y: box.y, button: 'left', clickCount: 1 });
    }
    await sleep(30);
  }

  async press(key, code = key) {
    await this.send('Input.dispatchKeyEvent', { type: 'keyDown', key, code });
    await this.send('Input.dispatchKeyEvent', { type: 'keyUp', key, code });
  }

  async type(text) { await this.send('Input.insertText', { text }); }

  async setNow(ms) { await this.evaluate(`window.__testClock.set(${new Date(ms).getTime()})`); }
  async advance(ms) { await this.evaluate(`window.__testClock.advance(${ms})`); }

  /** 模擬分頁切到背景／回到前景（visibilityState 與事件）。 */
  async setVisible(visible) {
    await this.send('Emulation.setFocusEmulationEnabled', { enabled: visible });
    await this.evaluate((v) => {
      Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => (v ? 'visible' : 'hidden') });
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => !v });
      document.dispatchEvent(new Event('visibilitychange'));
      window.dispatchEvent(new Event(v ? 'focus' : 'blur'));
    }, visible);
  }

  async storage() { return this.evaluate(() => Object.fromEntries(Object.keys(localStorage).map((k) => [k, localStorage.getItem(k)]))); }

  async screenshot(path, { fullPage = false } = {}) {
    const params = { format: 'png' };
    if (fullPage) params.captureBeyondViewport = true;
    const { data } = await this.send('Page.captureScreenshot', params);
    writeFileSync(path, Buffer.from(data, 'base64'));
  }

  async metrics() {
    const { metrics } = await this.send('Performance.getMetrics').catch(async () => { await this.send('Performance.enable'); return this.send('Performance.getMetrics'); });
    return Object.fromEntries(metrics.map((m) => [m.name, m.value]));
  }

  async close() {
    try { await this.browser.send('Target.closeTarget', { targetId: this.targetId }); } catch {}
    this.browser.sessions.delete(this.sessionId);
  }
}

export { sleep };
