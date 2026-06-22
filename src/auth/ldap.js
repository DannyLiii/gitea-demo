// LDAP 群組查詢(初版:佔位,實作於「階段 D」)

/**
 * 查詢使用者所屬的 LDAP 群組(初版佔位,尚未實作)
 * @param {object} user 使用者,例如 { account }
 * @returns {object}
 */
function getGroups(user) {
  return { ok: false, message: 'LDAP 尚未實作', user };
}

module.exports = { getGroups };
