# PR #4:新增 LDAP 群組同步(含一次合併衝突)

**來源分支**:`feature/ldap` → **目標**:`develop`
**開發者**:Danny
**Reviewer**:Leo
**狀態**:✅ 已合併(解過衝突)

## 做了什麼
在 `src/auth/ldap.js` 實作 LDAP 群組查詢(模擬),並在 `README.md`
功能列表加上「LDAP 群組同步」。

## 改動檔案(模擬 diff 摘要)
```
~ src/auth/ldap.js   (實作 getGroups,假目錄資料)
~ README.md          (功能列表加上 LDAP)
```

## ⚠️ 合併衝突紀錄
這個 PR 開著的期間,`develop` 上另一個 commit(`docs: 更新 README 功能列表`)
也改了 README **同一行**功能列表,於是合併時 `README.md` 發生衝突:

```
<<<<<<< HEAD   (develop)
- 功能:簽核(單筆 / 批次)、SSO 單一登入(已完整支援)
=======
- 功能:簽核(單筆 / 批次)、SSO 單一登入、LDAP 群組同步
>>>>>>> feature/ldap
```

**解法**:兩邊的修改都要保留,手動合成一行後刪掉衝突標記:
```
- 功能:簽核(單筆 / 批次)、SSO 單一登入(已完整支援)、LDAP 群組同步
```
再 `git add README.md` → `git commit` 完成合併。

## Review 紀錄
- 💬 **Leo**:這行剛好我也動到,合併會衝突,記得兩邊內容都留。
- 💬 **Danny**:已手動解掉,LDAP 跟「已完整支援」都保留了。
- ✅ **Leo approved**

## 測試
- `GET /ldap/groups?account=leo` → 回 leo 的群組清單。
- 沒帶 account → 回「缺少帳號」。
- README 功能列表同時包含 SSO 與 LDAP,且無衝突標記殘留。
