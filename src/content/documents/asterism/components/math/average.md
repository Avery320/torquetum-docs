---
title: "Average"
description: "逐分支計算數值清單的算術平均。"
groupId: math
group: Math
groupOrder: 60
category: "Util"
order: 350
inputs:
  - name: "Numbers"
    type: "Number List"
    description: "要取平均的有限數值。"
outputs:
  - name: "Arithmetic Mean"
    type: "Number"
    description: "每個有資料分支的算術平均。"
---

例如 `[2, 4, 9]` 的平均為 `5`。空分支沒有平均值。
