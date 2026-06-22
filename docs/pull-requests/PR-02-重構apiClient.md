# PR #2:重構共用 apiClient

**來源分支**:`refactor/api-client` → **目標**:`develop`
**開發者**:Harler
**Reviewer**:Leo
**狀態**:✅ 已合併

## 做了什麼
為了讓接下來的 SSO 功能能共用同一套 API client,先把舊版寫死 `BASE_URL`
的 `callApi` 重構成 `createApiClient(baseURL)`,baseURL 由呼叫端帶入。
同時把現有的簽核功能改用新介面,確保舊功能不受影響。

> 這是一個「為了做新功能,要先重構舊的」的典型例子。

## 改動檔案(模擬 diff 摘要)
```
~ src/utils/apiClient.js        (重寫,callApi → createApiClient)
~ src/approval/approval.js      (改用 createApiClient,行為不變)
```

## Review 紀錄
- 💬 **Leo**:重構同一個 PR 裡也改了 approval,會不會太大?
- 💬 **Harler**:因為改了介面,不一起改 approval 會壞掉,所以放一起;但有確認簽核行為沒變。
- 💬 **Leo**:合理,重構要連帶把相依的呼叫端一起處理。
- ✅ **Leo approved**

## 測試
- 簽核功能照舊:`POST /approval` 單筆 / 批次都正常(沒有行為改變)。
- `createApiClient` 沒帶 baseURL 會丟錯,屬預期行為。
