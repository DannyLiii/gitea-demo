// LDAP 群組同步 / 查詢(模擬)

// 假的目錄資料(教學用,不接真實 LDAP server)
const FAKE_DIRECTORY = {
  danny: ['開發部', '簽核者'],
  harler: ['開發部'],
  leo: ['主管', '簽核者', '管理員'],
};

/**
 * 查詢使用者所屬的 LDAP 群組(模擬假資料)
 * @param {object} user 使用者,例如 { account }
 * @returns {object} 群組清單
 */
function getGroups(user) {
  if (!user || !user.account) {
    return { ok: false, message: '缺少帳號' };
  }
  const groups = FAKE_DIRECTORY[user.account] || ['訪客'];
  return { ok: true, account: user.account, groups };
}

module.exports = { getGroups };
