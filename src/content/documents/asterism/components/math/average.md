---
title: "Average"
description: "計算同型態數值、Point、向量或複數的算術平均。"
groupId: math
group: Math
groupOrder: 60
category: "Util"
order: 370
inputs:
  - name: "Values"
    type: "Value List"
    description: "欲計算平均的同型態資料清單。"
outputs:
  - name: "Arithmetic Mean"
    type: "Number"
    description: "與輸入資料同類型的算術平均值。"
---

## 使用方式

接入 Values 清單，各項以相等權重計算。對 Point 和 Vector 求分量平均，複數則對實部及虛部平均。

## 輸入限制

所有項目須為相同的有效數值類型；空清單沒有平均結果。
