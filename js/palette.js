// 色調：套用到 <html data-palette>，並在設定「外觀」畫出預覽卡。深淺仍由 data-theme 決定（app.js 的 setupThemeToggle）。
// index.html 開頭會先依儲存的設定套用一次，避免開頁閃一下預設色；這裡再用檢查過的值校正（例如已不存在的色調）。

function applyPalette(id) {
  const root = document.documentElement;
  if (id === 'default') delete root.dataset.palette;
  else root.dataset.palette = id;
}

function createPaletteOption(palette) {
  const label = document.createElement('label');
  label.className = 'palette-option';

  const input = document.createElement('input');
  input.type = 'radio';
  input.name = 'palette';
  input.value = palette.id;
  input.className = 'visually-hidden';
  input.checked = siteSettings.palette === palette.id;

  // 預覽區用 data-palette 套自己的顏色，深淺跟著網站目前的模式。
  const preview = document.createElement('span');
  preview.className = 'palette-preview';
  preview.dataset.palette = palette.id;
  preview.setAttribute('aria-hidden', 'true');
  ['bar', 'line', 'button'].forEach((part) => {
    const element = document.createElement('span');
    element.className = `palette-preview-${part}`;
    preview.append(element);
  });

  const name = document.createElement('span');
  name.className = 'palette-name';
  name.lang = 'ja';
  const ruby = document.createElement('ruby');
  const reading = document.createElement('rt');
  reading.textContent = palette.reading;
  ruby.append(palette.name, reading);
  name.append(ruby);

  const meaning = document.createElement('span');
  meaning.className = 'palette-meaning';
  meaning.textContent = palette.meaning;

  input.addEventListener('change', () => {
    siteSettings.palette = palette.id;
    applyPalette(palette.id);
    saveSiteSettings('palette');
    recordPaletteUsed(palette.id);
  });
  label.append(input, preview, name, meaning);
  return label;
}

function setupPalette() {
  applyPalette(siteSettings.palette);
  // 成就「每種色調都用過」：目前的色調也算（成就在 setupAchievements 補發時才檢查）。
  recordPaletteUsed(siteSettings.palette, { check: false });
  document.getElementById('paletteOptions').replaceChildren(...PALETTES.map(createPaletteOption));
}
