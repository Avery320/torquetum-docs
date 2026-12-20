透過標準 ROS 2 Service 與 Action，Torquetum 可向已連線的 ROS 2 系統發出請求。

### Service

| 功能 | 說明 |
| --- | --- |
| Call Service | 指定 Service 名稱、型別與 Request，取得 Response。 |
| Apply / Remove Planning Scene | 透過 MoveIt Service 新增、更新或移除相關碰撞物件。 |

### Action

| 功能 | 說明 |
| --- | --- |
| Send Action | 指定 Action 名稱、型別與 Goal，送出執行請求並取得結果。 |
| MoveIt Plan & Execute | 使用目標關節姿態及 Planning Group 送出規劃與執行請求。 |

Call Service 與 Send Action 可從指令搜尋或 Asterism 操作。Asterism 的 Action 元件提供 Feedback、Result、Status 與 Cancel。MoveIt 的規劃與執行可透過 Robot Control 與 Asterism 使用。可用服務與動作依所連線的 ROS 2 系統及 Bridge 設定而定。
