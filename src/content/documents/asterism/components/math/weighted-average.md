---
title: "Weighted Average"
description: "依權重計算同型態數值、Point、向量或複數的平均。"
groupId: math
group: Math
groupOrder: 60
category: "Util"
order: 470
inputs:
  - name: "Values"
    type: "Value List"
    description: "資料項目。"
  - name: "Weights"
    type: "Value List"
    description: "依來源次序排列的權重。"
outputs:
  - name: "Arithmetic Mean"
    type: "Value"
    description: "Arithmetic Mean 的資料。"
---

## 使用方式

將 Values 與一一對應的 Weights 接入，例如 [10,20] 配 [1,3] 得 17.5。對 Point、Vector 與 Complex 依各自分量加權。

## 輸入限制

數值及權重須有效，權重個數與數值相同且總和非零，所有 Values 需同型態。
