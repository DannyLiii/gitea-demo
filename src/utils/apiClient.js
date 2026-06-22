// 共用的 API client(初版:baseURL 寫死在這裡)
// 註:這個版本之後會在「階段 C」被重構成可帶參數的通用版本,當作教學範例。

// 內部系統位址寫死(之後重構會拿掉)
const BASE_URL = 'http://internal.example.com';

/**
 * 呼叫內部 API(初版:只能打固定的 BASE_URL,不接受參數)
 * @param {string} path 路徑,例如 /users
 * @returns {Promise<object>} 模擬的假資料
 */
function callApi(path) {
  // 這裡用假資料模擬,不實際發出網路請求
  return Promise.resolve({
    ok: true,
    url: `${BASE_URL}${path}`,
    data: `來自 ${BASE_URL}${path} 的假資料`,
  });
}

module.exports = { callApi };
