---
title: Workcell
order: 5
---

Workcell 將 Station 工件、機器人、虛擬 I/O、設備與材料加工放在同一個製程中，可用於工件搬運、產線操作、機器人 3D 列印及切削加工的離線模擬。工件依座標關係與運動路徑移動，材料透過幾何掃掠與布林運算形成加工結果。

### Workcell Components

| 群組 | 功能 |
| --- | --- |
| Object | 引用、查詢、附著、釋放、移動、建立及刪除工件。 |
| Signal | 設定與讀取虛擬 DO／DI，監聽訊號變化及等待條件。 |
| Device | 夾爪 Gripper、輸送帶 Conveyor、感測器 Sensor，以及材料製程 Extruder、Cutter 的設備入口。 |
| Process | 設定材料增加／移除製程、啟用狀態及讀取加工結果。 |

[Workcell 節點指南 →](../asterism/nodes/simulation/index.html)

### Station & OLP

1. 在 Station 的 Workspace 群組放置工件、治具及加工幾何，並設定所需的 Robot TCP 與 Frame。
2. 在 IK Ribbon 建立 Program，加入 MoveJ、MoveL、MoveAbsJ、WAIT 或 DO 指令。
3. 由 IK 的 Workcell 工具建立設備，在 Inspector 選擇對應 Program、工件、座標、I/O 通道及製程參數。設備定義位於 Station 的 Workspace 群組。
4. 也可選取 OLP 指令，從 Instructions 加入 Simulation Event 並設定 When（Start／Done）及 Action，在指定指令邊界執行工件操作、設定訊號或切換製程。
5. Calculate 後開啟 Playback，播放軌跡及所關聯的設備。Toggle Devices 可在選取設備後進行虛擬 I/O 試運轉，亦可註冊感測器。

Workcell 使用 OLP 計算的關節取樣及共同時間軸。原有碰撞檢查可讀取該時刻的有效工件位姿、附著關係與切削後 Stock 幾何。Simulation Event 是本地製程模擬定義，OLP Export 依既有機器人控制器指令規格產生程式。

### Asterism & Flow

資料連線用於提供幾何、Frame、工件引用、設備定義及 OLP Result。Action 連線控制實際執行順序。Workcell 的動作及 IK Playback 可接收 In，成功後輸出 Done，失敗時輸出 Error 與 Message。

例如 Program 已包含取放動作並於最後釋放工件，可在此程序完成後再將工件移往下一個工位。

| 資料連線 | Action 連線 |
| --- | --- |
| Object Reference → Gripper / Move Object | Start → Playback (In) |
| Program → Calculate → Playback (Result) | Playback (Done) → Move Object (In) |
| Gripper (Device) → Playback (Devices / Processes) | Playback (Error) → 錯誤處理 |
| Construct Plane → Move Object (Target Plane) | |

重新開啟專案或取消 Graph 求值後，先使用 Run Asterism 完成求值，再使用 Start 上的 Run Flow 啟動。Robot Program 及 Workcell 狀態使用同一個 Project 播放時間，Playback 的 Done 待該次程序完成後才繼續後方的 Action。多個相連的 Playback 可依序執行各自已求解的程序，共用同一 Run 的工件與 I/O。修改製程參數或接線後，需重新啟動已停止的 Workcell Flow。

設備也可先由 Register Device 註冊，再用 Set Signal、Wait Signal、On Signal Changed 與 Flow 邏輯獨立協調。使用具唯一 ID 的設備定義，同一 Run 內可透過原 ID 持續操作。

[Playback 節點 →](../asterism/nodes/robot/index.html#playback)

### Flow & Playback Time

Action 連線可達 Workcell 模擬動作或 IK Playback 時，Start、Trigger 等來源會加入 Project 的 Workcell 執行工作階段。一般 Viewport Flow 使用瀏覽器的動畫時間，製程 Flow 使用 OLP 的虛擬時間。

| 操作 | Workcell 中的行為 |
| --- | --- |
| Start / Trigger | Run Flow 啟動一次流程，Trigger 每次按下時發出一次 Action。 |
| Delay | 以 Delay (ms) 等待指定虛擬時間，到期後輸出 Done。 |
| Interval | 第一次 Tick 立即輸出，後續依 Interval (ms) 排程。Count 可限制次數。 |
| Render | 隨虛擬時間向前推進輸出 Frame、Delta Time (ms) 與 Elapsed Time (ms)，適合使用時間驅動預覽。 |
| Wait Signal | 在 Timeout (s) 內等待 DO 或 DI 達到預期布林值。 |
| On Signal Changed | Run Flow 後監聽實際訊號變化，輸出 Action、Value 與事件時間。 |
| Boolean Gate | 依目前 Condition 選擇 True 或 False 的 Action 分支。 |

[Flow 節點指南 →](../asterism/nodes/flow/index.html)

Playback 的 Play、Pause、Stop、步進、Seek 及倍率控制共用同一時間軸。Pause 會凍結虛擬時間，回看已記錄的時間點可重現機器人關節、工件、虛擬訊號及準備完成的材料狀態。回看期間不會重新發送歷史訊號事件。要繼續執行新的 Workcell Action，須先播放回已記錄的最新時間點。Flow 中一般 Counter、互動輸入等控制狀態依各自節點的生命週期執行。

虛擬 I/O 由 Workcell 管理。需要發送 ROS2 實際控制命令時，使用原有 ROS2 執行流程。

### Pick & Place

1. 建立工件及 Gripper，指定工件引用、TCP、Close DO 1 與 Holding DI 1。
2. 在 Program 依序加入 Approach、Pick、DO 1 = true、Lift、Transfer、Place、DO 1 = false 與 Retract 等運動及指令。
3. 播放後，工件在 DO 1 為 true 時保留當下位姿附著於 TCP，在 DO 1 為 false 時於目前位置釋放，Holding DI 反映抓取狀態。
4. 可以 Seek 至抓取前或釋放後檢查不同時間點的工件位置。在 Flow 中可使用 Wait Signal 確認虛擬 Holding DI，完成後啟動下一段程序。

### Material Processing

**3D 列印**由 Geometry 建立逐層路徑與 Tool Frame，再以 MoveL 產生 OLP 路徑。設定 Extruder 的寬度、層高、Build Frame 與 Enable Signal。跨層移動前關閉擠出，抵達下一層再啟用。

**切削加工**準備封閉 BRep 或 Mesh Stock，設定 Cutter 的 TCP、Stock Frame、截面及 Enable Signal。Tool Profile 可提供局部 XY 平面的封閉刀具截面。切削期間 Stock 須保持固定。

材料掃掠使用固定工具軸，其方向與 Build／Stock Frame 的 Z 軸平行或反向，啟用區段的 TCP 運動方向須垂直於該軸。完成時，可從 Station 選取製程設備並使用 IK → Workcell → Bake Process Geometry。Asterism 則使用 Process Geometry 取得沉積材料或剩餘 Stock，透過 Bake Geometry 加入正式的 CAD 幾何。

### Conveyor & Sensor

配置 Conveyor 的 Path Curve、工件與速度，將 Sensor 的固定封閉 Region 放在取物位置，例如透過 DO 2 啟動輸送帶，由 DI 2 表示工件原點是否進入感測區域。使用 Flow 的 Wait Signal 等待 DI 2 為 true，關閉 DO 2 後，繼續 Gripper 的取放程序。Sensor 依虛擬時間取樣工件原點，感測區域大小與速度應配合取樣間距。

### Project File

`.tor` 保存 Station 設備及 Simulation Event 定義、Asterism Workcell 節點圖與原有 Program 及幾何資料。Stop 結束模擬時，會清除暫態工件與加工結果並還原 Station 狀態。想保留加工後的幾何，請先 Bake 再儲存專案。Web 和 Desktop App 開啟包含 Workcell 的專案時，皆須使用提供這些節點的產品版本。
