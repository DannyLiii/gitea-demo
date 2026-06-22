// 簽核功能:支援單筆與批次簽核
const { createApiClient } = require('../utils/apiClient');

// 改用重構後的 apiClient,明確指定簽核服務位址
const approvalApi = createApiClient('http://approval.internal');

// 批次簽核上限,先設 50 筆(Leo review 時討論的結果,之後可調)
const BATCH_LIMIT = 50;

/**
 * 單筆簽核
 * @param {object} doc 單據,例如 { id, title }
 * @returns {object} 簽核結果
 */
function approveOne(doc) {
  if (!doc || !doc.id) {
    return { ok: false, message: '缺少單據 id' };
  }
  return { ok: true, id: doc.id, status: '已簽核' };
}

/**
 * 批次簽核(上限 50 筆)
 * @param {Array<object>} docs 單據陣列
 * @returns {object} 批次簽核結果
 */
function approveBatch(docs) {
  if (!Array.isArray(docs)) {
    return { ok: false, message: '批次簽核需要傳入陣列' };
  }
  if (docs.length > BATCH_LIMIT) {
    return { ok: false, message: `批次上限為 ${BATCH_LIMIT} 筆,本次 ${docs.length} 筆` };
  }
  return { ok: true, count: docs.length, results: docs.map(approveOne) };
}

/**
 * 簽核入口:傳陣列走批次,傳單一物件走單筆
 * @param {object|Array<object>} payload
 */
function approve(payload) {
  const result = Array.isArray(payload) ? approveBatch(payload) : approveOne(payload);
  // 改用重構後的 apiClient.call() 記錄簽核結果,舊功能照常運作
  approvalApi.call('/approval/log', { method: 'POST', body: result }).catch(() => {});
  return result;
}

module.exports = { approve, approveOne, approveBatch, BATCH_LIMIT };
