在 Project Settings 的 ROS 區域設定與 ROS 2 系統的連線。

### Project Settings

| 欄位 | 說明 |
| --- | --- |
| Bridge type | 選擇 ROS Bridge、Foxglove Bridge 或 None。 |
| URL | 已啟動的 Bridge WebSocket 位址。 |
| ROSBridge URL | Foxglove 模式下的發布端點。留空時使用相同主機的 9091 port。 |

### Bridge

- **ROS Bridge** — 透過 rosbridge 連接 ROS 2，支援 Topic 訂閱、Service 與 Action。Publish 使用 ROSBridge 2.7。
- **Foxglove Bridge** — 支援 Topic 訂閱、Service、Action 及機器人資源取得。發布使用 ROSBridge 2.7 連線。

連線後，於 ROS Topics 面板確認可用的 Topic 與 Message Type。
