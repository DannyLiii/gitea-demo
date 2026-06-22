// 簽核功能:支援單筆簽核
const { callApi } = require('../utils/apiClient');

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
 * 簽核入口(目前支援單筆)
 * @param {object} doc 單據
 */
function approve(doc) {
  const result = approveOne(doc);
  // 透過共用 apiClient 記錄簽核結果(初版:寫死位址的 callApi)
  callApi('/approval/log').catch(() => {});
  return result;
}

module.exports = { approve, approveOne };
