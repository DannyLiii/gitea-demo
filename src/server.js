// 內部系統 API 服務(教學範例)
// 使用 Node 內建 http 模組起一個 server,提供幾個假的 API 路由,回傳 JSON 假資料。
const http = require('http');
const { approve } = require('./approval/approval');
const { login } = require('./auth/sso');
const { getGroups } = require('./auth/ldap');

const PORT = process.env.PORT || 3000;

/**
 * 讀取 request body 並解析成 JSON(沒有 body 就回空物件)
 * @param {http.IncomingMessage} req
 * @returns {Promise<object>}
 */
function readJsonBody(req) {
  return new Promise((resolve) => {
    let raw = '';
    req.on('data', (chunk) => { raw += chunk; });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch (e) {
        resolve({});
      }
    });
  });
}

/**
 * 統一回傳 JSON 格式
 */
function sendJson(res, status, payload) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload, null, 2));
}

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  // 健康檢查
  if (method === 'GET' && url === '/') {
    return sendJson(res, 200, { service: '內部系統 API', status: 'ok' });
  }

  // SSO 登入:POST /login
  if (method === 'POST' && url === '/login') {
    const body = await readJsonBody(req);
    const result = await Promise.resolve(login(body));
    return sendJson(res, 200, result);
  }

  // 簽核:POST /approval,body 可為單筆物件或批次陣列
  if (method === 'POST' && url === '/approval') {
    const body = await readJsonBody(req);
    const result = await Promise.resolve(approve(body));
    return sendJson(res, 200, result);
  }

  // LDAP 群組查詢:GET /ldap/groups?account=danny
  if (method === 'GET' && url.startsWith('/ldap/groups')) {
    const account = new URL(url, `http://localhost:${PORT}`).searchParams.get('account');
    const result = await Promise.resolve(getGroups({ account }));
    return sendJson(res, 200, result);
  }

  // 其他路由
  sendJson(res, 404, { ok: false, message: '查無此路由', url });
});

server.listen(PORT, () => {
  console.log(`內部系統 API 已啟動:http://localhost:${PORT}`);
  console.log('可用路由:GET / 、POST /login 、POST /approval 、GET /ldap/groups?account=danny');
});

module.exports = server;
