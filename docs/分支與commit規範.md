# 分支與 commit 規範

## 分支策略(Git Flow 簡化版)
- `main`:正式發布版本,只接受從 `develop` 來的合併,並打上版本 tag。
- `develop`:整合分支,所有功能先合併到這裡測試。
- `feature/*`:開發新功能,從 `develop` 切出,完成後發 PR 合回 `develop`。
- `refactor/*`:重構既有程式,流程同 feature。

## Commit 訊息格式
一律使用:`type(範圍): 說明`(以繁體中文撰寫)。

常用 type:
| type | 用途 |
| --- | --- |
| feat | 新增功能 |
| fix | 修正錯誤 |
| refactor | 重構(不改變外部行為) |
| docs | 文件 |
| chore | 雜項(建置、設定) |

範例:
- `feat(簽核): 支援批次簽核,上限 50 筆`
- `refactor(api): 把 apiClient 改成可帶 baseURL 參數`

## Pull Request 流程
1. 從 `develop` 切 `feature/xxx` 分支。
2. 小步 commit,訊息符合上面格式。
3. 推到 Gitea,開 PR,目標分支設為 `develop`。
4. 指派 Leo review;討論 / 修改後 approve。
5. 用 `--no-ff` 合併,保留分支線形;再刪除已合併分支。
6. 累積數個功能後,由 `develop` 合併到 `main` 發版、打 tag。
