# Nokia Store — Interactive E-commerce Concept

一套可直接操作的電商網站作品，涵蓋前台購物、模擬結帳、會員中心、商品上架與營運後台。

## Demo features

- 商品分類、搜尋、排序與收藏
- 購物袋、數量調整與免運進度
- 配送及付款流程模擬
- 會員點數、訂單紀錄與個人資料
- 後台營運圖表、訂單、會員及庫存管理
- 新增商品後即時同步至前台
- 響應式桌面與手機版面

## Tech

- Semantic HTML
- CSS Grid / Flexbox / Responsive Design
- Vanilla JavaScript
- LocalStorage

## Publish with GitHub Pages

1. 在 GitHub 建立一個新的 Public repository。
2. 將此資料夾內的所有檔案上傳到 repository 根目錄。
3. 進入 `Settings` → `Pages`。
4. 在 `Build and deployment` 選擇 `Deploy from a branch`。
5. Branch 選擇 `main`，資料夾選擇 `/ (root)`，按下 `Save`。
6. 等待約一至三分鐘，GitHub 會顯示公開網站網址。

## Project structure

```text
.
├── index.html
├── assets
│   ├── css
│   │   └── styles.css
│   ├── js
│   │   └── app.js
│   └── favicon.svg
├── .gitignore
├── .nojekyll
└── README.md
```

## Notes

此專案為作品集用的前端互動原型。會員、商品、購物袋與訂單資料保存在瀏覽器 LocalStorage；未串接真實登入、資料庫或金流服務。

Made by Nokia.
