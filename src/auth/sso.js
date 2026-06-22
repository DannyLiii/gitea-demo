// SSO 單一登入(模擬):共用重構後的 apiClient
const { createApiClient } = require('../utils/apiClient');

// SSO 服務位址(透過重構後的 apiClient 帶入)
const ssoApi = createApiClient('http://sso.internal');

/**
 * SSO 單一登入(模擬)
 * @param {object} user 使用者,例如 { account }
 * @returns {Promise<object>} 登入結果(含假 token)
 */
async function login(user) {
  if (!user || !user.account) {
    return { ok: false, message: '缺少帳號' };
  }
  // 透過共用 apiClient 向 SSO 服務換取 token(模擬)
  const res = await ssoApi.call('/oauth/token', {
    method: 'POST',
    body: { account: user.account },
  });
  return {
    ok: true,
    account: user.account,
    token: `fake-sso-token-${user.account}`,
    via: res.url,
  };
}

module.exports = { login };
