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
- **Save Asterism preview** — 選擇是否在 Project File 保存當前成功求值且符合條件的可見幾何，預設關閉。啟用後可在大型 Graph 重新開啟時先查看已保存的幾何，檔案大小會隨預覽資料增加。
- **ROS / Robot** — 設定 ROS Bridge、機器人來源與 Tool Frame。

### Project Opening

開啟既有專案時，Studio 先還原 Station、Workspace、Asterism 節點圖與 Canvas 設定。若檔案含有效的 Saved Preview，還原後可直接查看幾何。在 Asterism 使用 **Run Asterism** 求值以取得目前的節點結果，之後可進行 Bake、Send 與 Flow。變更會影響幾何結果的參數或接線時，已保存的預覽將失效。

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

Web 與 Desktop 共用 `.tor` v5 文件格式，並支援讀取 v4。重新儲存舊版文件時會遷移至 v5 的結構化 Cluster 資料。

若要保存幾何預覽，先啟用 **Save Asterism preview**，在 Canvas 選擇 **Show all previews**，完成 Graph 求值並確認幾何正常呈現後儲存。快照適用於可由專案資料重現的幾何。若 Graph 包含啟用的外部幾何引用、Data Dam、Flow 或即時 Robot／ROS／Workcell 節點，系統會略過快照。預覽含標籤等非幾何內容或資料超出容量限制時也會略過。尚待求值或取消求值後仍可儲存 Graph，下次開啟再使用 Run Asterism。
