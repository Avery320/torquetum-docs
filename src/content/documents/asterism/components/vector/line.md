---
title: "Field Line"
description: "依向量場方向從種子位置積分生成流線。"
groupId: vector
group: Vector
groupOrder: 50
category: "Field"
order: 230
inputs:
  - name: "Field"
    type: "Field"
    description: "可合併及求值的向量場資料。"
  - name: "Point"
    type: "Point"
    description: "位置點。"
  - name: "Signed Step"
    type: "Number"
    description: "Signed Step 的數值，使用 Project 長度單位。"
    defaultValue: "0.1"
  - name: "Maximum Steps"
    type: "Number"
    description: "Maximum Steps 的數值，至少 0。"
    defaultValue: "100"
  - name: "Accuracy"
    type: "Number"
    description: "Accuracy 的數值，使用 Project 長度單位，至少 0。"
    defaultValue: "0.0001"
  - name: "Solver"
    type: "Select"
    description: "Solver 的文字。"
    defaultValue: "4"
    options: "Euler / RK2 / RK3 / RK4。接線值依序為 1 / 2 / 3 / 4。"
outputs:
  - name: "Field Line"
    type: "Curve"
    description: "Field Line 的曲線。"
  - name: "Samples"
    type: "Point List"
    description: "取樣數量或取樣結果。"
---

## 使用方式

Point 為追蹤起點，Signed Step 的正負決定沿場方向或反方向行進。Solver 提供 Euler、RK2、RK3、RK4，Accuracy 控制取樣精度。Maximum Steps 限制追蹤長度，輸出折線及樣本點。

## 輸入限制

Accuracy 須為正數，最大步數為 65,536。場值不足以繼續積分時會停止追蹤。
