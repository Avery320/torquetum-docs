---
title: IK & OLP
order: 4
---

逆運動學（IK）求解目標 TCP 位姿所對應的機器人關節值。離線編程（OLP）將一系列運動目標與程序指令組成可計算的軌跡。

### Inverse Kinematics

透過 Robot Ribbon 的 Show TCP Control 移動或旋轉 TCP。IK 以起始關節姿態及目標位置、方向為輸入，依機器人的運動鏈及關節限制求解。收斂後的有效解可套用至目前的機器人姿態。

### Program & Instructions

使用 IK Ribbon 的 New Program 建立位於 Movement 群組的 Program，設定 Reference Frame、Tool Frame 及需要的起迄關節姿態。依序加入運動或程序指令。

| 指令 | 功能 |
| --- | --- |
| MoveJ | 求解目標位姿，再以關節空間插值移動至目標。 |
| MoveL | 沿 TCP 直線路徑分段求解位置與方向。 |
| MoveAbsJ | 指定六軸關節目標，在關節空間移動。 |
| WAIT | 在程序中加入指定時間的等待。 |
| DO | 在程序中加入數位輸出事件。 |

### Calculate & Playback

Calculate 依 Program 順序計算具時間資訊的關節與 TCP 軌跡，並可在 OLP Playback 中播放及查看各時刻的姿態。

碰撞檢查使用已求解的離散姿態、URDF 碰撞網格與 Station Tree 的 Workspace 中可用的幾何網格，包含已隱藏的幾何。需納入檢查的工件與治具應放入 Workspace 群組。

Asterism 的 IK 群組也提供運動編程元件，可由參數化幾何建立運動目標與 Program，並進行 Calculate、Playback 或將 Program Bake 到 Movement 群組。重新開啟含 IK 節點的 Graph 時，先 Run Asterism 取得參數化結果，再執行節點操作。Playback 可從 Flow 接收 Action，並在程序完成時繼續後續操作。

Workcell 與 OLP 共用時間軸與 Robot 取樣，DO 指令可控制本地虛擬設備。在程式播放時可同時檢視搬運工件、設備、切削後的 Stock 與列印結果，並以 Simulation Event 在運動指令的起訖時間觸發指定操作。詳見 [Workcell](#workcell)。

### Export

OLP Playback 依機器人模型的運動學設定與求解結果提供相應的控制器程式檔匯出。產生的程式需依目標控制器確認 Base、Tool 設定及程式內容。
