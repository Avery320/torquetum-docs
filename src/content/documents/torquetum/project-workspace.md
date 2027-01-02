---
title: Project & Workspace
order: 1
---

每份 Project 管理自己的工作站幾何、機器人、運動程序與 ROS 2 連線。可建立純幾何專案，並依需求加入 Robot 或 ROS 2 功能。

從 Project Settings 建立專案或使用 **Open Project** 選取 `.tor`，確認設定後選擇 **Open in Studio** 進入工作區。

### Project Settings

- **Project name** — 設定專案名稱。
- **Length unit** — 選擇 m、cm 或 mm 作為長度輸入與顯示單位。專案幾何座標以公尺保存。
- **Model size** — 選擇 Small Model 或 Large Model，設定網格範圍及間距。
- **Save Asterism preview** — 選擇是否在 Project File 保存符合條件的最後一次成功求值的幾何預覽，預設關閉。啟用後可在大型 Graph 重新開啟時先查看已保存的幾何，檔案大小會隨預覽資料增加。
- **ROS / Robot** — 設定 ROS Bridge、機器人來源與 Tool Frame。

### Project Opening

開啟既有專案時，Studio 先還原 Station、Workspace、Asterism 節點圖與 Canvas 設定。若檔案含有效的 Saved Preview，還原後可直接查看幾何，接著在 Asterism 使用 **Run** 求值並取得目前的節點結果。

開檔、啟動及預覽還原期間會顯示 Working 對話框並鎖定工作區操作。Saved Preview 還原可透過 Cancel 取消，仍能使用 Run 執行 Graph。開啟或啟動另一份專案前，系統會先提交目前待處理的 Asterism 輸入。

### Station Tree

| 群組 | 用途 |
| --- | --- |
| Robot | 機器人模型與 URDF Link 階層。 |
| Workspace | 工作站、工件、治具、環境幾何及 Workcell 設備定義。 |
| Movement | Program、運動指令、Simulation Event 與相關 Frame。 |
| Display | ROS Topic、匯入模型及一般 Bake 的幾何。 |

### Workspace & Inspector

同一個 Project 可開啟多個 Workspace，共用 Station Tree 的資料及物件選取。各視窗可設定自己的相機、Grid、Axes 與 Fixed Frame，並從 Workspace 頁籤右側的 Display Mode 選單切換 Wireframe（框線）與 Shaded（著色）。透過 Inspector 檢視及編輯所選物件的屬性。

### Project File

使用 File 中的 Save 或 Save As 將專案儲存為 `.tor` 檔案，保存 Station 資料（含 Workcell 設備及事件設定）、幾何資產、Robot 與 ROS 設定、Asterism 節點圖（含 Cluster 定義）與 Canvas 視角、已完成的 Station Program 求解結果及視窗配置。Workcell 製程結果可先 Bake 為正式 CAD 幾何，再與專案一同儲存。

Web 與 Desktop 共用 `.tor` v5 文件格式，並支援讀取 v4。重新儲存舊版文件時會遷移至 v5 的結構化 Cluster 資料。Save Asterism preview 啟用時，符合條件的本機幾何預覽可一併儲存。含外部引用或即時 Flow 等動態資料的 Graph 仍以 Run 取得實際結果。
