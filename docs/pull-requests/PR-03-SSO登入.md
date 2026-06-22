# PR #3:新增 SSO 單一登入

**來源分支**:`feature/sso登入` → **目標**:`develop`
**開發者**:Harler
**Reviewer**:Leo
**狀態**:✅ 已合併

## 做了什麼
在 `src/auth/sso.js` 實作 SSO 單一登入(模擬),透過剛重構好的
`createApiClient` 向 SSO 服務換取 token。此分支是從**重構合併後**的
`develop` 切出來的,所以一開始就用得到新的 apiClient 介面。

## 改動檔案(模擬 diff 摘要)
```
~ src/auth/sso.js   (實作 login,共用 apiClient)
```

## Review 紀錄
- 💬 **Leo**:token 是假的沒問題,記得之後接真實 SSO 要把帳密處理好。
- 💬 **Harler**:這版只是教學模擬,真實版會走 OAuth 授權碼流程。
- ✅ **Leo approved**

## 測試
- `POST /login`,body 傳 `{ "account": "harler" }` → 回 `ok: true` 與假 token。
- 沒帶 account → 回「缺少帳號」。
