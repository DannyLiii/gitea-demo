# 內部系統 API(Gitea 協作教學範例)

這是一個用來教學 **Gitea feature branch + Pull Request 流程**的範例後端服務。
程式碼刻意保持簡單,但可以真的用 `node src/server.js` 跑起來,不接真實資料庫。

## 團隊
- **Leo**:主管 / Reviewer(負責審查與合併)
- **Danny**:開發者
- **Harler**:開發者

## 功能列表
- 功能:簽核(單筆 / 批次)、SSO 單一登入(已完整支援)、LDAP 群組同步

## 如何執行
```bash
npm start
# 或
node src/server.js
```
啟動後預設監聽 http://localhost:3000 。

## API 路由
| 方法 | 路徑 | 說明 |
| --- | --- | --- |
| GET | `/` | 健康檢查 |
| POST | `/login` | SSO 登入(模擬) |
| POST | `/approval` | 簽核,body 傳單筆物件或批次陣列 |
| GET | `/ldap/groups?account=danny` | 查詢 LDAP 群組(模擬) |

## 開發流程
- 分支與 commit 規範:見 [docs/分支與commit規範.md](docs/分支與commit規範.md)
- 模擬的 Pull Request 紀錄:見 [docs/pull-requests/](docs/pull-requests/)
