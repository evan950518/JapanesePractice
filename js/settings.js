// 設定：語音選擇、音量與試播；所有語音播放都經過 speakJapanese。

const SPEECH_SETTINGS_KEY = 'kana-speech-settings-v1';
const SPEECH_TEST_TEXT = 'こんにちは。わたしは マイク・ミラーです。';
// 「自動」時依序找比較自然的語音（Chrome 的 Google 日本語、Edge 的 Natural／Online 語音），
// 都沒有才交給瀏覽器決定。電腦裝了日文輸入法後會多出本機語音，瀏覽器可能改用它們。
const PREFERRED_VOICE_PATTERNS = [/google/i, /natural/i, /online/i];

let speechSettings = loadSpeechSettings();

function loadSpeechSettings() {
  const settings = { voiceURI: '', volume: 1 };
  try {
    const saved = JSON.parse(localStorage.getItem(SPEECH_SETTINGS_KEY));
    if (saved && typeof saved.voiceURI === 'string') settings.voiceURI = saved.voiceURI;
    if (saved && Number.isFinite(saved.volume)) settings.volume = Math.min(1, Math.max(0, saved.volume));
  } catch {}
  return settings;
}

function saveSpeechSettings() {
  try {
    localStorage.setItem(SPEECH_SETTINGS_KEY, JSON.stringify(speechSettings));
  } catch {}
}

function getJapaneseVoices() {
  if (!('speechSynthesis' in window)) return [];
  return window.speechSynthesis.getVoices().filter((voice) => /^ja([-_]|$)/i.test(voice.lang));
}

function getSpeechVoice() {
  const voices = getJapaneseVoices();
  if (speechSettings.voiceURI) {
    const chosen = voices.find((voice) => voice.voiceURI === speechSettings.voiceURI);
    if (chosen) return chosen;
  }
  for (const pattern of PREFERRED_VOICE_PATTERNS) {
    const voice = voices.find((item) => pattern.test(item.name));
    if (voice) return voice;
  }
  return null;
}

function speakJapanese(text) {
  if (!('speechSynthesis' in window)) {
    alert('這個瀏覽器不支援語音播放，請使用支援 Japanese TTS 的瀏覽器。');
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ja-JP';
  utterance.rate = 0.9;
  utterance.pitch = 1.1;
  utterance.volume = speechSettings.volume;
  const voice = getSpeechVoice();
  if (voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
}

function setupSettings() {
  const dialog = document.getElementById('settingsDialog');
  const voiceSelect = document.getElementById('settingsVoice');
  const voiceNote = document.getElementById('settingsVoiceNote');
  const volumeInput = document.getElementById('settingsVolume');
  const volumeOutput = document.getElementById('settingsVolumeValue');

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
    const hasSaved = voices.some((voice) => voice.voiceURI === speechSettings.voiceURI);
    voiceSelect.value = hasSaved ? speechSettings.voiceURI : '';
    renderVoiceNote();
  };

  const renderVolume = () => {
    const percent = Math.round(speechSettings.volume * 100);
    volumeInput.value = String(percent);
    volumeOutput.textContent = `${percent}%`;
  };

  renderVoiceOptions();
  renderVolume();
  // 語音清單在部分瀏覽器是非同步載入，載好後再更新一次。
  if ('speechSynthesis' in window) {
    window.speechSynthesis.addEventListener('voiceschanged', renderVoiceOptions);
  }

  voiceSelect.addEventListener('change', () => {
    speechSettings.voiceURI = voiceSelect.value;
    saveSpeechSettings();
    renderVoiceNote();
  });
  volumeInput.addEventListener('input', () => {
    speechSettings.volume = Number(volumeInput.value) / 100;
    volumeOutput.textContent = `${volumeInput.value}%`;
    saveSpeechSettings();
  });

  document.getElementById('settingsToggle').addEventListener('click', () => {
    renderVoiceOptions();
    if (!dialog.open) dialog.showModal();
  });
  document.getElementById('closeSettings').addEventListener('click', () => dialog.close());
  document.getElementById('playSettingsTest').addEventListener('click', () => speakJapanese(SPEECH_TEST_TEXT));
  dialog.addEventListener('close', () => window.speechSynthesis && window.speechSynthesis.cancel());
}
