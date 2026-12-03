// 色調：每組變數齊全、選擇後套用並保留、切換深淺不影響、不存在的色調退回標準、預覽卡各用自己的顏色。
// 執行：node tests/runtime/palettes.test.mjs（約 10 秒）
import { readFileSync } from 'node:fs';
import { launchBrowser, sleep } from '../lib/browser.mjs';
import { createReport } from '../lib/report.mjs';

// 頁面底色有過渡動畫，換色後等它結束再讀。
const SETTLE = 600;
const report = createReport();
const css = readFileSync(new URL('../../palettes.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const blocks = [...css.matchAll(/([^{}]+)\{([^}]*)\}/g)].map(([, selector, body]) => ({
  id: selector.match(/data-palette="([^"]+)"/)?.[1],
  dark: selector.includes('data-theme="dark"'),
  vars: [...body.matchAll(/^\s*(--[\w-]+):/gm)].map((m) => m[1]).sort().join(' '),
})).filter((block) => block.id);
const browser = await launchBrowser();
try {
  const settings = (palette) => ({ 'kana-settings-v1': { dailyWordAutoOpen: false, palette } });
  const page = await browser.newPage({ storage: { 'kana-practice-theme': 'light' } });
  const ids = await page.evaluate(() => PALETTES.map((palette) => palette.id));
  const css1 = blocks.filter((block) => !block.dark);
  const css2 = blocks.filter((block) => block.dark);
  const same = (list) => new Set(list.map((block) => block.vars)).size === 1;
  report.check('runtime-palette-registered', ids.slice(1).every((id) => css1.some((b) => b.id === id) && css2.some((b) => b.id === id)) && blocks.length === (ids.length - 1) * 2, '每種色調在 palettes.css 都有淺色與深色，且都登記在 data/palettes.js');
  report.check('runtime-palette-vars', same(css1) && same(css2), '各色調定義的變數相同');
  const before = await page.evaluate(() => ({ palette: document.documentElement.dataset.palette, bg: getComputedStyle(document.body).backgroundColor }));
  report.check('runtime-palette-default', before.palette === undefined && before.bg === 'rgb(244, 247, 252)', '沒有存值時是標準色調', JSON.stringify(before));

  await page.click('#settingsToggle');
  const previews = () => page.evaluate(() => [...document.querySelectorAll('.palette-preview')].map((el) => getComputedStyle(el).getPropertyValue('--bg').trim()));
  const light = await previews();
  await page.click('.palette-option input[value="fuji"]');
  await sleep(SETTLE);
  const picked = await page.evaluate(() => ({ palette: document.documentElement.dataset.palette, bg: getComputedStyle(document.body).backgroundColor, saved: JSON.parse(localStorage.getItem('kana-settings-v1')) }));
  report.check('runtime-palette-pick', picked.palette === 'fuji' && picked.bg === 'rgb(246, 244, 251)' && picked.saved.palette === 'fuji' && picked.saved.dailyWordAutoOpen === false, '選了立即套用並存檔，不動其他設定', JSON.stringify(picked));
  report.check('runtime-palette-preview', new Set(light).size === ids.length && JSON.stringify(light) === JSON.stringify(await previews()), '預覽卡各用自己的顏色，不受目前色調影響', light.join(' '));
  await page.click('#themeToggle');
  await sleep(SETTLE);
  const dark = await page.evaluate(() => ({ palette: document.documentElement.dataset.palette, bg: getComputedStyle(document.body).backgroundColor }));
  report.check('runtime-palette-theme', dark.palette === 'fuji' && dark.bg === 'rgb(26, 24, 32)', '切換深淺時保留色調', JSON.stringify(dark));
  const darkPreviews = await previews();
  report.check('runtime-palette-preview-dark', new Set(darkPreviews).size === ids.length && darkPreviews[0] === '#171d20', '深色模式的預覽卡顯示深色版', darkPreviews.join(' '));
  await page.reload();
  const reloaded = await page.evaluate(() => ({ palette: document.documentElement.dataset.palette, checked: document.querySelector('.palette-option input:checked')?.value }));
  report.check('runtime-palette-reload', reloaded.palette === 'fuji' && reloaded.checked === 'fuji', '重新整理後保留', JSON.stringify(reloaded));
  await page.click('.palette-option input[value="default"]');
  await sleep(SETTLE);
  report.check('runtime-palette-back', await page.evaluate(() => getComputedStyle(document.body).backgroundColor === 'rgb(23, 29, 32)' && !document.documentElement.dataset.palette), '可以改回標準');
  report.check('runtime-palette-errors', page.errors.length === 0, '沒有錯誤', JSON.stringify(page.errors));
  await page.close();

  for (const bad of ['nope', 5, '__proto__']) {
    const other = await browser.newPage({ storage: settings(bad) });
    const state = await other.evaluate(() => ({ palette: document.documentElement.dataset.palette, setting: siteSettings.palette }));
    report.check(`runtime-palette-bad-${bad}`, state.palette === undefined && state.setting === 'default' && other.errors.length === 0, `存值 ${bad} 退回標準`, JSON.stringify(state));
    await other.close();
  }
} finally {
  await browser.close();
}
report.finish();
