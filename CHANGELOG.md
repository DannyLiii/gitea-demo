# 變更紀錄(Changelog)

本檔案記錄各版本的重要變更,格式參考 Keep a Changelog,版本採語意化版本號。

## [v7.05] - 2026-06-22
### 新增(feat)
- 簽核:單筆與批次簽核,批次上限 50 筆。
- SSO:新增單一登入,共用重構後的 apiClient。
- LDAP:新增群組同步 / 查詢。

### 重構(refactor)
- apiClient 由寫死位址改為可帶 `baseURL` 參數的通用版本。
- 簽核改用重構後的 apiClient 介面(行為不變)。

### 文件(docs)
- 更新 README 功能列表。
- 補上分支與 commit 規範、PR #1~#4 模擬紀錄。

## [未發布]
- (目前無)
