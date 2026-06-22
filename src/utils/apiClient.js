// 共用的 API client(重構版:baseURL 改成由呼叫端帶入的通用版本)
// 取代舊版寫死 BASE_URL 的 callApi,讓不同服務(SSO、簽核…)都能共用。

/**
 * 建立一個 API client,baseURL 由呼叫端決定。
 * @param {string} baseURL 服務位址,例如 http://sso.internal
 * @returns {{ call: (path: string, options?: object) => Promise<object> }}
 */
function createApiClient(baseURL) {
  if (!baseURL) {
    throw new Error('createApiClient 需要傳入 baseURL');
  }

  return {
    /**
     * 呼叫 API(可帶 method / body 等選項)
     * @param {string} path 路徑,例如 /oauth/token
     * @param {object} [options] 選項,例如 { method, body }
     * @returns {Promise<object>} 模擬的假資料
     */
    call(path, options = {}) {
      const method = options.method || 'GET';
      // 這裡用假資料模擬,不實際發出網路請求
      return Promise.resolve({
        ok: true,
        method,
        url: `${baseURL}${path}`,
        data: `來自 ${baseURL}${path} 的假資料`,
        body: options.body || null,
      });
    },
  };
}

module.exports = { createApiClient };
