// 儲存空間不足提示（健檢 R1，2026-12-01）：任何系統寫入 localStorage 因空間不足失敗時，跳出一次網站風格的提示視窗。
// 各系統的存檔多半是 try { localStorage.setItem(...) } catch {}，失敗時沒有任何提示；這裡包住 Storage.prototype.setItem，
// 不必逐一修改各系統。最早載入（在所有會寫入 localStorage 的檔案之前）。
const storageNoticeState = { shown: false, suppressed: 0 };

function isStorageQuotaError(error) {
  return Boolean(error) && (
    error.name === 'QuotaExceededError' ||
    error.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
    error.code === 22 ||
    error.code === 1014
  );
}

// 呼叫端會自己處理失敗（例如練習紀錄會先彙整再重試）時，用這個包住，避免重試成功前就跳出提示。
function withStorageNoticeSuppressed(callback) {
  storageNoticeState.suppressed += 1;
  try {
    return callback();
  } finally {
    storageNoticeState.suppressed -= 1;
  }
}

function showStorageFullNotice() {
  if (storageNoticeState.shown) return;
  storageNoticeState.shown = true;
  const open = () => {
    const dialog = document.getElementById('storageFullDialog');
    if (!dialog || dialog.open) return;
    try {
      dialog.showModal();
    } catch {
      dialog.setAttribute('open', '');
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', open, { once: true });
  else open();
}

(function guardStorageWrites() {
  const proto = window.Storage?.prototype;
  if (!proto || proto.setItem.storageNoticeGuard) return;
  const originalSetItem = proto.setItem;
  const guardedSetItem = function setItem(key, value) {
    try {
      return originalSetItem.call(this, key, value);
    } catch (error) {
      if (isStorageQuotaError(error) && !storageNoticeState.suppressed) showStorageFullNotice();
      throw error;
    }
  };
  guardedSetItem.storageNoticeGuard = true;
  proto.setItem = guardedSetItem;
})();

// 讀取 localStorage 時共用的型別檢查（健檢 D-02）：外部寫壞的內層資料（例如 [null]、該是陣列的地方是數字）
// 在讀取時就濾掉，不讓某個系統的初始化丟出例外。濾掉的結果不立刻寫回，等該系統下次正常存檔時才覆蓋。
function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

// 只留下 keep(value, key) 為真的項目。
function filterObjectEntries(object, keep) {
  return Object.fromEntries(Object.entries(isPlainObject(object) ? object : {}).filter(([key, value]) => keep(value, key)));
}

function isDateKeyString(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

// 計數器：不是非負有限數字（例如被寫壞成 "abc"、null、NaN）就當 0，避免字串相加後寫回 "NaN1"（健檢 D-06）。
function toSafeCount(value) {
  const number = typeof value === 'number' ? value : typeof value === 'string' && value.trim() ? Number(value) : NaN;
  return Number.isFinite(number) && number >= 0 ? number : 0;
}

// 讀寫一個 JSON 物件（各系統的存檔共用；讀到的不是物件時回傳 null）。
function loadJsonObject(storageKey) {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey) || 'null');
    return value && typeof value === 'object' && !Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
}

function saveJsonObject(storageKey, value) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(value));
  } catch (error) {
    console.error(`無法儲存資料（${storageKey}）。`, error);
  }
}
