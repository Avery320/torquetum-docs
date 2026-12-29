---
title: "Angular Dimensions (Mesh)"
description: "量測 Mesh 各面頂點的內角，並建立個別標註。"
groupId: display
group: Display
groupOrder: 70
category: "Dimensions"
order: 310
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "離散網格。"
  - name: "Dimension radius"
    type: "Number"
    description: "Dimension radius 的數值，使用 Project 長度單位，至少 0.0001。"
    defaultValue: "1"
  - name: "Minimum degrees"
    type: "Number"
    description: "Minimum degrees 的數值。"
    defaultValue: "0"
  - name: "Maximum degrees"
    type: "Number"
    description: "Maximum degrees 的數值。"
    defaultValue: "360"
  - name: "Text size"
    type: "Number"
    description: "文字顯示大小，使用 Project 長度單位，至少 0.0001。"
    defaultValue: "0.1"
  - name: "Override text"
    type: "Text"
    description: "Override text 的文字。"
    defaultValue: ""
outputs:
  - name: "Measurements"
    type: "Number List"
    description: "符合角度篩選範圍的面內角度，以度表示。"
---

## 使用方式

接入 Mesh，Minimum degrees 與 Maximum degrees 指定欲顯示的角度範圍，輸出每個符合條件的角度。量測的是面內各頂點的角，而非相鄰面之間的二面角。
