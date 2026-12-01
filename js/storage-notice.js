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
