---
title: "Invert Matrix"
description: "對可逆方陣求逆矩陣，並回傳成功狀態。"
groupId: math
group: Math
groupOrder: 60
category: "Matrix"
order: 650
inputs:
  - name: "Matrix"
    type: "Matrix"
    description: "矩陣資料。"
  - name: "Relative tolerance"
    type: "Number"
    description: "Relative tolerance 的數值。"
    defaultValue: "1e-12"
outputs:
  - name: "Matrix"
    type: "Matrix"
    description: "矩陣資料。"
  - name: "Success"
    type: "Boolean"
    description: "是否成功求得有效逆矩陣。"
---

## 使用方式

接入 Matrix，Relative tolerance 設定相對最大係數的樞紐容差。Success 表示是否產生有限的逆矩陣，可用來篩選後續矩陣操作。

## 輸入限制

需為方陣且可逆，容差非負。奇異、非方陣或無法得到有限逆矩陣時 Success 為 false。
