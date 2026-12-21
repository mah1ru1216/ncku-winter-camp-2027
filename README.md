# 國立成功大學管理學院「AI 運籌世代營」（NCKU / WINTER CAMP 2027）

採用 **React + TypeScript + Vite + Tailwind CSS** 建置之響應式活動網站，視覺風格為「乾淨俐落的白色工程學術風＋瑞士網格編輯感」。

## 專案特色與架構

- **集中式資料維護**：所有活動日期、三日課表、五位主講者資訊、照片路徑與報名表單網址皆集中於 [`src/data/campData.ts`](./src/data/campData.ts)，修改單一檔案即可同步更新首頁與各獨立子頁。
- **全裝置右側漢堡抽屜選單**：桌機、平板與手機統一由右上角漢堡按鈕展開純實色白底側邊抽屜（`#FFFFFF`），收錄完整 9 個分頁並以 `#EFF6FF` 底色與左側 `3px` 深工程藍豎條（`#1D4ED8`）標示目前所在頁。
- **鎖定比例圖片與預留系統**：
  - 左上角導覽列已置入國立成功大學校徽（`public/images/ncku-emblem.png`）。
  - Hero 活動輪播相框鎖定 `4:3` 比例（`object-cover`），已置入 3 張營隊活動照片（`hero-01.png`～`hero-03.png`），支援輪播切換與點擊開啟大圖燈箱。
  - 五位主講教授頭像鎖定 `1:1` 正方形（`object-cover object-top`），已依序置入 `speaker-01.png`～`speaker-05.jpg`。

## 日後更新圖片與開放報名方式

1. **替換或新增活動照片與教授頭像**：
   - 將圖片檔案放入 `public/images/` 目錄。
   - 開啟 `src/data/campData.ts`，在 `HERO_SLIDES` 的 `imageUrl` 或 `SPEAKERS` 的 `avatarUrl` 填入 `'images/檔名.png'`。
2. **開放報名表單**：
   - 開啟 `src/data/campData.ts`，於 `REGISTRATION_INFO.studentFormUrl` 填入正式 Google 表單網址（並將 `statusHeadline` 更新為正式報名起訖日期），全站「開啟報名表單 ↗」即會自動改為另開新分頁前往表單。

## 本地開發與靜態打包部署

```bash
# 安裝套件
npm install

# 啟動本地開發伺服器
npm run dev

# 打包純靜態部署檔案（輸出至 dist/ 資料夾）
npm run build
```
