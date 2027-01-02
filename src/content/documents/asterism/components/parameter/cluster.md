---
title: "Cluster"
description: "封裝選取的資料求值節點及其對外接線，形成可展開的局部 Graph。"
groupId: parameter
group: Parameter
groupOrder: 30
category: "Util"
order: 120
inputs:
  - name: "Boundary Inputs"
    type: "Data Tree"
    description: "依封裝前的外部連線及局部圖輸入建立的動態接口。"
outputs:
  - name: "Boundary Outputs"
    type: "Data Tree"
    description: "對應局部圖結果的動態外部接口。"
---

## 使用方式

在 Canvas 選取一組 Dataflow 節點，按右鍵選擇 Cluster Selection。系統依原接線建立外部資料端口，內部仍使用相同的節點求值器與 Data Tree，依對外輸出需要的資料進行求值。選取 Cluster 後使用 Expand Cluster 即可展開局部圖，保留外部連線、動態插槽及原有的多輸入接線順序。Cluster 可複製至同一 Graph，各實例依自己的輸入獨立求值。Cluster 定義會隨 `.tor` 專案文件保存。

## 輸入限制

Flow、Exchange 或跨 Cluster 的 Action 邊界不適用；內部圖不得循環引用 Cluster。
