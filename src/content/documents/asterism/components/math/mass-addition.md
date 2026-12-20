---
title: "Mass Addition"
description: "計算各分支總和及依輸入順序累計的和。"
groupId: math
group: Math
groupOrder: 60
category: "Operations"
order: 150
inputs:
  - name: "Numbers"
    type: "Number List"
    description: "各 Data Tree 分支中的有限數值。"
outputs:
  - name: "Result"
    type: "Number"
    description: "分支總和。空分支為 0。"
  - name: "Partial Results"
    type: "Number List"
    description: "累計至各項時的總和。"
---

例如 `[3, −2, 4]` 的 Result 為 `5`，Partial Results 為 `[3, 1, 5]`。
