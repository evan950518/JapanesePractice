// 設定：色調（畫面在 js/palette.js）、語音選擇、音量、語速與試播，大喇叭速度、翻頁模式與固定在頂端，今日詞卡自動跳出與依課程進度挑選，釣魚天氣；所有語音播放都經過 speakJapanese。

const SETTINGS_KEY = 'kana-settings-v1';
const SPEECH_TEST_TEXT = 'こんにちは。わたしは マイク・ミラーです。';
// 「自動」時依序找比較自然的語音（Chrome 的 Google 日本語、Edge 的 Natural／Online 語音），
// 都沒有才交給瀏覽器決定。電腦裝了日文輸入法後會多出本機語音，瀏覽器可能改用它們。
const PREFERRED_VOICE_PATTERNS = [/google/i, /natural/i, /online/i];
const DEFAULT_SETTINGS = {
  // 色調 id（data/palettes.js）；深淺另外存在 kana-practice-theme。
  palette: 'default',
  voiceURI: '', volume: 1, rate: 0.9, announcementSpeed: 1, announcementFlip: false, announcementSticky: true, dailyWordAutoOpen: true,
  // 今日詞卡依課程進度挑選（js/daily-word.js 的 getDailyWordProgressPool），預設關閉。
  dailyWordFollowProgress: false,
  // 釣魚場景依定位查詢天氣；要連網並傳送位置，所以預設關閉。
  fishingWeather: false
};
const SETTING_SWITCHES = ['announcementFlip', 'announcementSticky', 'dailyWordAutoOpen', 'dailyWordFollowProgress', 'fishingWeather'];
const SETTING_RANGES = {
  volume: [0, 1],
  rate: [0.5, 1.5],
  announcementSpeed: [0.5, 2]
};

const siteSettings = loadSiteSettings();
// 正在播放的語音；音量或語速改變時從最後念到的位置重新播放（語音播放中無法直接改音量）。
let currentSpeech = null;

function loadSiteSettings() {
  const settings = { ...DEFAULT_SETTINGS };
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY));
    if (saved && typeof saved.voiceURI === 'string') settings.voiceURI = saved.voiceURI;
    if (saved && PALETTES.some((palette) => palette.id === saved.palette)) settings.palette = saved.palette;
    SETTING_SWITCHES.forEach((key) => {
      if (saved && typeof saved[key] === 'boolean') settings[key] = saved[key];
    });
    Object.entries(SETTING_RANGES).forEach(([key, [min, max]]) => {
      if (saved && Number.isFinite(saved[key])) settings[key] = Math.min(max, Math.max(min, saved[key]));
    });
  } catch {}
  return settings;
}

// 只寫這次改的設定，其他的以儲存中的為準：同時開兩個分頁時，A 分頁改的音量不會被 B 分頁整包寫回蓋掉（健檢 E-03）。
function saveSiteSettings(...keys) {
  try {
    let saved = null;
    try {
      saved = JSON.parse(localStorage.getItem(SETTINGS_KEY));
    } catch {}
    const merged = saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : { ...siteSettings };
    keys.forEach((key) => {
      merged[key] = siteSettings[key];
    });
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(merged));
  } catch {}
}

function getJapaneseVoices() {
  if (!('speechSynthesis' in window)) return [];
  return window.speechSynthesis.getVoices().filter((voice) => /^ja([-_]|$)/i.test(voice.lang));
}

function getSpeechVoice() {
  const voices = getJapaneseVoices();
  if (siteSettings.voiceURI) {
    const chosen = voices.find((voice) => voice.voiceURI === siteSettings.voiceURI);
    if (chosen) return chosen;
  }
  for (const pattern of PREFERRED_VOICE_PATTERNS) {
    const voice = voices.find((item) => pattern.test(item.name));
    if (voice) return voice;
  }
  return null;
}

function speakJapanese(text, offset = 0) {
  if (!('speechSynthesis' in window)) {
    alert('這個瀏覽器不支援語音播放，請使用支援 Japanese TTS 的瀏覽器。');
    return;
  }

  window.speechSynthesis.cancel();
  const speech = { text, offset };
  const utterance = new SpeechSynthesisUtterance(text.slice(offset));
  utterance.lang = 'ja-JP';
  utterance.rate = siteSettings.rate;
  utterance.pitch = 1.1;
  utterance.volume = siteSettings.volume;
  const voice = getSpeechVoice();
  if (voice) utterance.voice = voice;
  // 有些語音（例如 Google 日本語）不回報念到哪裡，重新播放時就從頭開始。
  utterance.addEventListener('boundary', (event) => {
    speech.offset = offset + event.charIndex;
  });
  const finish = () => {
    if (currentSpeech === speech) currentSpeech = null;
  };
  utterance.addEventListener('end', finish);
  utterance.addEventListener('error', finish);
  currentSpeech = speech;
  window.speechSynthesis.speak(utterance);
}

// 切換畫面時停止正在念的語音（健檢 E-08，2026-12-02 使用者決定；由 js/router.js 呼叫）。
function stopJapaneseSpeech() {
  currentSpeech = null;
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

function restartCurrentSpeech() {
  if (currentSpeech) speakJapanese(currentSpeech.text, currentSpeech.offset);
}

function setupSettings() {
  const dialog = document.getElementById('settingsDialog');
  const voiceSelect = document.getElementById('settingsVoice');
  const voiceNote = document.getElementById('settingsVoiceNote');

  const renderVoiceNote = () => {
    const voices = getJapaneseVoices();
    if (!voices.length) {
      voiceNote.textContent = '找不到日文語音，將由瀏覽器自行決定。';
      return;
    }
    const voice = getSpeechVoice();
    voiceNote.textContent = voice ? `目前使用：${voice.name}` : '目前使用：瀏覽器預設的日文語音';
  };

  const renderVoiceOptions = () => {
    const voices = getJapaneseVoices();
    voiceSelect.replaceChildren(new Option('自動（優先使用較自然的語音）', ''));
    voices.forEach((voice) => {
      const label = voice.localService ? voice.name : `${voice.name}（線上）`;
      voiceSelect.append(new Option(label, voice.voiceURI));
    });
    const hasSaved = voices.some((voice) => voice.voiceURI === siteSettings.voiceURI);
    voiceSelect.value = hasSaved ? siteSettings.voiceURI : '';
    renderVoiceNote();
  };

  // 拖動滑桿時稍等一下再重新播放，避免每移動一格就重念一次。
  let restartTimeout;
  const scheduleSpeechRestart = () => {
    window.clearTimeout(restartTimeout);
    restartTimeout = window.setTimeout(restartCurrentSpeech, 200);
  };

  const bindRange = (key, format, onChange) => {
    const input = document.getElementById(`settings-${key}`);
    const output = document.getElementById(`settings-${key}-value`);
    // 自訂滑桿樣式：用 --range-fill 記錄目前位置，CSS 據此畫出已填滿的那一段。
    const updateFill = () => {
      const min = Number(input.min);
      const max = Number(input.max);
      const percent = max > min ? ((Number(input.value) - min) / (max - min)) * 100 : 0;
      input.style.setProperty('--range-fill', `${percent}%`);
    };
    input.value = String(siteSettings[key]);
    output.textContent = format(siteSettings[key]);
    updateFill();
    input.addEventListener('input', () => {
      siteSettings[key] = Number(input.value);
      output.textContent = format(siteSettings[key]);
      updateFill();
      saveSiteSettings(key);
      onChange();
    });
  };

  renderVoiceOptions();
  // 語音清單在部分瀏覽器是非同步載入，載好後再更新一次。
  if ('speechSynthesis' in window) {
    window.speechSynthesis.addEventListener('voiceschanged', renderVoiceOptions);
  }

  voiceSelect.addEventListener('change', () => {
    siteSettings.voiceURI = voiceSelect.value;
    saveSiteSettings('voiceURI');
    renderVoiceNote();
    restartCurrentSpeech();
  });
  bindRange('volume', (value) => `${Math.round(value * 100)}%`, scheduleSpeechRestart);
  bindRange('rate', (value) => `${value.toFixed(1)} 倍`, scheduleSpeechRestart);
  bindRange('announcementSpeed', (value) => `${value} 倍`, () => {
    document.dispatchEvent(new CustomEvent('settingschange', { detail: { key: 'announcementSpeed' } }));
  });

  SETTING_SWITCHES.forEach((key) => {
    const input = document.getElementById(`settings-${key}`);
    input.checked = siteSettings[key];
    input.addEventListener('change', () => {
      siteSettings[key] = input.checked;
      saveSiteSettings(key);
      document.dispatchEvent(new CustomEvent('settingschange', { detail: { key } }));
    });
  });

  document.getElementById('settingsToggle').addEventListener('click', () => {
    renderVoiceOptions();
    if (!dialog.open) dialog.showModal();
  });
  document.getElementById('closeSettings').addEventListener('click', () => dialog.close());
  document.getElementById('playSettingsTest').addEventListener('click', () => speakJapanese(SPEECH_TEST_TEXT));
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => window.speechSynthesis && window.speechSynthesis.cancel());
}
