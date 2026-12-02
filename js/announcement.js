// ---- 大喇叭系統 ----
// 公告跑馬燈：平常隨機播 data/announcement-messages.js、使用者存下的公告與今日一詞；
// 手動插播和系統公告（成就、彩蛋、稀有魚、考卷滿分）排進插播佇列，下一輪優先播。
// 排在 app.js 之前載入：setupAnnouncementTicker 由 app.js 的 init 呼叫；今日一詞用到 js/daily-word.js，播放時才取。
const savedAnnouncementMessagesKey = 'kana-announcement-messages-v1';
// 不叫 announcementMessages：和資料檔的 window.announcementMessages 同名時，資料檔改寫成 const 會讓這裡重複宣告而整個檔案起不來（健檢 B-07）。
const defaultAnnouncementMessages = Array.isArray(window.announcementMessages) && window.announcementMessages.length
  ? window.announcementMessages
  : [
      '今天也要學一點日文！',
      '待辦：複習五十音，至少 10 題。',
      '垃圾話：先做事，後面再感傷。',
      '小提醒：たのしい = 很開心。'
    ];
// 插播佇列：{ text, tone }，tone 決定跑馬燈的底色與特效（對應 styles.css 的 data-tone）。
// 放在最外層，讓其他系統在跑馬燈啟動前呼叫也不會漏掉。
const announcementPriorityQueue = [];

// 系統公告入口：不算進「插播次數」成就（使用者決定），也不立刻切入，等這一則播完（使用者決定，留點餘韻）。
function broadcastAnnouncement(text, tone = '') {
  if (!text) return;
  announcementPriorityQueue.push({ text, tone });
}

function getDailyWordAnnouncement() {
  try {
    const word = getDailyWord(new Date());
    const reading = word.reading && word.reading !== word.word ? `（${word.reading}）` : '';
    return `📖 今日一詞：${word.word}${reading} ${word.meaning}`;
  } catch {
    return '';
  }
}

function setupAnnouncementTicker() {
  const ticker = document.getElementById('announcementText');
  const marquee = ticker?.parentElement;
  const dialog = document.getElementById('announcementDialog');
  const form = document.getElementById('announcementForm');
  const input = document.getElementById('announcementInput');
  const saveCheckbox = document.getElementById('saveAnnouncement');
  const errorMessage = document.getElementById('announcementError');
  if (!ticker || !marquee || !dialog || !form || !input || !saveCheckbox || !errorMessage) return;

  let savedMessages = [];
  try {
    const storedMessages = JSON.parse(localStorage.getItem(savedAnnouncementMessagesKey) || '[]');
    if (Array.isArray(storedMessages)) {
      savedMessages = storedMessages.filter((message) => typeof message === 'string' && message.trim());
    }
  } catch (error) {
    console.error('無法讀取已儲存的大喇叭公告。', error);
  }

  const messages = [...defaultAnnouncementMessages, ...savedMessages];
  let previousMessage = '';
  let current = null;
  let animation;

  // 今日一詞每次抽時才取，跨過午夜也會換成新的一天。
  const chooseRandomMessage = () => {
    const dailyWordMessage = getDailyWordAnnouncement();
    const all = dailyWordMessage ? [...messages, dailyWordMessage] : messages;
    const choices = all.filter((message) => message !== previousMessage);
    const pool = choices.length ? choices : all;
    return pool[Math.floor(Math.random() * pool.length)];
  };

  const takeNextMessage = () => announcementPriorityQueue.shift() || { text: chooseRandomMessage(), tone: '' };
  const showCurrentMessage = () => {
    previousMessage = current.text;
    ticker.textContent = current.text;
    if (current.tone) marquee.dataset.tone = current.tone;
    else delete marquee.dataset.tone;
  };

  // 翻頁模式（設定可開，預設關閉）：訊息停在框內，換下一則時像翻頁一樣往上翻過去。
  // 停留時間依字數計算，跑馬燈速度設定用 playbackRate 調整停留時間。
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const flipOutFrames = () => reduceMotion.matches
    ? [{ opacity: 1 }, { opacity: 0 }]
    : [{ transform: 'rotateX(0deg)', opacity: 1 }, { transform: 'rotateX(90deg)', opacity: 0.3 }];
  const flipInFrames = () => reduceMotion.matches
    ? [{ opacity: 0 }, { opacity: 1 }]
    : [{ transform: 'rotateX(-90deg)', opacity: 0.3 }, { transform: 'rotateX(0deg)', opacity: 1 }];
  const getFlipHoldTime = (text) => Math.max(4000, 2500 + [...text].length * 180);

  // replay：直接翻入目前這則（切換模式時），不消耗插播佇列。
  const playFlip = ({ replay = false } = {}) => {
    animation?.cancel();
    const flipIn = () => {
      // 翻出動畫用 fill 停在翻過去的樣子，要先取消，不然翻入結束後文字又會被藏起來。
      animation?.cancel();
      showCurrentMessage();
      animation = ticker.animate(flipInFrames(), { duration: 360, easing: 'cubic-bezier(0.2, 0.7, 0.3, 1)' });
      animation.onfinish = () => {
        animation = ticker.animate([{ opacity: 1 }, { opacity: 1 }], { duration: getFlipHoldTime(current.text) });
        animation.playbackRate = siteSettings.announcementSpeed;
        animation.onfinish = () => playFlip();
      };
    };
    if ((replay && current) || !ticker.textContent) {
      current = current || takeNextMessage();
      flipIn();
      return;
    }
    current = takeNextMessage();
    animation = ticker.animate(flipOutFrames(), { duration: 260, easing: 'ease-in', fill: 'forwards' });
    animation.onfinish = flipIn;
  };

  // replay：視窗縮放時重播同一則，不消耗插播佇列。
  const playAnnouncement = ({ replay = false } = {}) => {
    if (siteSettings.announcementFlip) {
      playFlip({ replay });
      return;
    }
    animation?.cancel();
    if (!replay || !current) current = takeNextMessage();
    showCurrentMessage();

    const startX = marquee.clientWidth;
    const endX = -ticker.getBoundingClientRect().width;
    const duration = ((startX - endX) / 55) * 1000;
    animation = ticker.animate(
      [
        { transform: `translateX(${startX}px)` },
        { transform: `translateX(${endX}px)` }
      ],
      { duration, easing: 'linear' }
    );
    animation.playbackRate = siteSettings.announcementSpeed;
    animation.onfinish = () => {
      playAnnouncement();
    };
  };

  const closeDialog = () => {
    dialog.close();
  };
  dialog.addEventListener('close', () => {
    form.reset();
    errorMessage.textContent = '';
    errorMessage.classList.add('hidden');
  });

  document.getElementById('announcementCompose').addEventListener('click', () => {
    errorMessage.textContent = '';
    errorMessage.classList.add('hidden');
    dialog.showModal();
    input.focus();
  });
  document.getElementById('closeAnnouncementDialog').addEventListener('click', closeDialog);
  document.getElementById('cancelAnnouncement').addEventListener('click', closeDialog);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog();
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const message = input.value.trim();
    if (!message) {
      errorMessage.textContent = '請先輸入公告內容。';
      errorMessage.classList.remove('hidden');
      input.focus();
      return;
    }

    if (saveCheckbox.checked && !messages.includes(message)) {
      const updatedSavedMessages = [...savedMessages, message];
      try {
        localStorage.setItem(savedAnnouncementMessagesKey, JSON.stringify(updatedSavedMessages));
      } catch (error) {
        console.error('無法儲存大喇叭公告。', error);
        errorMessage.textContent = '公告無法儲存，請檢查瀏覽器儲存空間後再試。';
        errorMessage.classList.remove('hidden');
        return;
      }
      savedMessages = updatedSavedMessages;
      messages.push(message);
    }

    announcementPriorityQueue.push({ text: message, tone: '' });
    recordAnnouncementInserted(message);
    closeDialog();
  });

  let resizeTimeout;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimeout);
    // 翻頁模式的文字會自動換行，縮放時不必重播。
    if (siteSettings.announcementFlip) return;
    resizeTimeout = window.setTimeout(() => playAnnouncement({ replay: true }), 100);
  });
  const applyFlipMode = () => document.documentElement.classList.toggle('announcement-flip', siteSettings.announcementFlip);
  applyFlipMode();
  // 捲動時固定在頁面頂端（設定可關）：用 <html> 上的 class 切換 CSS 的 position: sticky。
  const applySticky = () => document.documentElement.classList.toggle('announcement-sticky', siteSettings.announcementSticky);
  applySticky();
  document.addEventListener('settingschange', (event) => {
    if (event.detail.key === 'announcementSpeed') animation?.updatePlaybackRate(siteSettings.announcementSpeed);
    if (event.detail.key === 'announcementSticky') applySticky();
    // 切換模式時用新模式重播目前這則。
    if (event.detail.key === 'announcementFlip') {
      applyFlipMode();
      playAnnouncement({ replay: true });
    }
  });
  playAnnouncement();
}
