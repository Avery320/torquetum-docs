---
title: "Proximity 3D"
description: "依空間距離與指定半徑範圍建立三維近鄰連線。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 400
inputs:
  - name: "Points"
    type: "Point List"
    description: "依輸入次序排列的點。"
  - name: "Nearest Points"
    type: "Number"
    description: "Nearest Points 的數值，至少 0。"
    defaultValue: "3"
  - name: "Minimum Radius"
    type: "Number"
    description: "Minimum Radius 的數值，使用 Project 長度單位，至少 0。"
    defaultValue: "0"
  - name: "Maximum Radius"
    type: "Number"
    description: "Maximum Radius 的數值，使用 Project 長度單位，至少 0。"
outputs:
  - name: "Links"
    type: "Curve List"
    description: "Links 的曲線清單。"
  - name: "Link Endpoints"
    type: "Number Tree"
    description: "Link Endpoints 的數值，保留 Data Tree 分支。"
  - name: "Nearest Point Indices"
    type: "Number Tree"
    description: "Nearest Point Indices 的數值，保留 Data Tree 分支。"
---

## 使用方式

設定 Points、Nearest Points 及距離篩選範圍，可依實際空間距離建立 Links。Link Endpoints 與 Nearest Point Indices 保留點清單原始索引，適合後續圖網拓撲分析。
