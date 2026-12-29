---
title: "Proximity 2D"
description: "在指定平面投影中依最近鄰及半徑範圍建立連線。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 390
inputs:
  - name: "Points"
    type: "Point List"
    description: "依輸入次序排列的點。"
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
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

接入 Points，可設定 Plane、Nearest Points 與最小及最大半徑。元件查找平面投影內的近鄰，Links 與 Link Endpoints 回傳連接線及原始索引，Nearest Point Indices 為每個點的近鄰分支。
