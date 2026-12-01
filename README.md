# 型動 AI V8.1

## 本機預覽

解壓後在含有 `index.html` 的資料夾開啟終端機。若電腦有 Python，執行 `py -m http.server 8000 --bind 127.0.0.1`（Windows）或 `python3 -m http.server 8000 --bind 127.0.0.1`（macOS／Linux），然後開啟 http://localhost:8000。攝影機與 PWA 需要 HTTPS 或 localhost。

首次開啟會顯示可略過的導覽，也能從「我的」重看。課表可自訂。完成訓練前先核對並勾選實際完成的組數，再儲存。攝影機可從動作頁開啟，也可從訓練中的組別開啟並回填估算值，回填後仍請手動確認。原本七種自動辨識設定保留；其餘使用骨架追蹤與手動計數。影像在瀏覽器內分析，首次載入模型通常需要網路。AI 僅供參考，請依自己的感受休息，若感到不適請停止。

從同一網址及同一瀏覽器升級時，V7 課表、已儲存紀錄和草稿沿用原本機資料。更早期的 AI 攝影機歷史會在「我的」獨立顯示。登入後可用「匯入此裝置的本機課表與紀錄」複製已儲存資料到目前帳號，草稿和更早期的 AI 歷史留在原本機資料。請在自己的瀏覽器使用會員模式。

攝影機畫面上方顯示大字計數。每次自動或手動計入一個次數，都會短暫亮起並播放提示音。可用「計數音」關閉聲音。提示代表次數已記入，姿勢結果請參考畫面提示。棒式等計時模式會持續更新秒數。

## 開啟 Firebase 會員功能

此 ZIP 已為 final-78764 填好 Web 設定。請完成下方第 2 至 4 步，並部署網站。只有換 Firebase 專案時才需要第 1 步。

1. 到 [Firebase 主控台](https://console.firebase.google.com/) 建立專案並新增 Web 應用程式。複製 Web SDK 的 `firebaseConfig` 物件，把 `firebase-config.js` 的 `null` 換成該物件。一般需要 `apiKey`、`authDomain`、`projectId` 和 `appId`。請避免將服務帳戶 JSON 或私密金鑰放入網站。 [Web 應用程式設定](https://firebase.google.com/docs/web/setup?hl=zh-tw)
2. 到 **Authentication → Sign-in method** 啟用 **Email/Password**。在 **Settings → Authorized domains** 加上部署網域，例如 `sdkgalk.github.io`。若要在本機測試，也加入 `localhost`。 [電子郵件登入設定](https://firebase.google.com/docs/auth/web/password-auth?hl=zh-tw)
3. 建立預設的 **Cloud Firestore** 資料庫，選擇正式模式。開啟 Firestore 的 **Rules**，貼上本包的 `firestore.rules` 並按 **Publish**。規則只允許已登入會員存取自己 UID 下的顯示名稱、課表與紀錄。若使用共用的 Firebase 專案，請由管理員整合規則，以免覆蓋其他功能。 [Firestore 安全規則](https://firebase.google.com/docs/firestore/security/rules-conditions?hl=zh-tw)
4. 以測試帳號在「我的」登入，儲存顯示名稱、建立一份課表並儲存一次訓練。等畫面顯示已同步，再用另一個瀏覽器登入同一帳號檢查三種資料。登出後確認回到本機模式。再以不同帳號確認看不到前一個帳號的資料，並在 Rules Playground 驗證其他 UID 和未登入者無法讀寫。

會員登入在目前瀏覽器工作階段有效。已登入時，離線修改會留在此瀏覽器等候上傳。重新開啟時需要先載入會員服務；若尚未上傳且已登出，請在同一瀏覽器登入原帳號後恢復同步。不同裝置同時修改同一筆資料時，以最後送達的修改為準。未完成草稿、休息計時和攝影機影像留在裝置端。

## 更新 GitHub Pages

將解壓後的所有檔案與 `icons` 資料夾放到 GitHub Pages 指定的發布根目錄。從發布目錄刪除舊版 `training.css`、`v7.css`、`v7.js`。保留專案其他用途的檔案。等 GitHub Actions 顯示部署成功後開啟原網址，確認首頁顯示 V8.1。若第一次仍看到舊版，可再次重新整理，讓新快取接管；保留網站資料即可沿用既有紀錄。

日後如果在同一份 V8 更新 Firebase 設定、樣式或程式，請同時修改 `sw.js` 的 `CACHE` 版本字串，再部署。已安裝 PWA 的使用者才會取得新資源。

