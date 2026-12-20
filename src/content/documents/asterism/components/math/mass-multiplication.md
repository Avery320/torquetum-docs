---
title: "Mass Multiplication"
description: "計算各分支總乘積及依輸入順序累計的乘積。"
groupId: math
group: Math
groupOrder: 60
category: "Operations"
order: 160
inputs:
  - name: "Numbers"
    type: "Number List"
    description: "各 Data Tree 分支中的有限數值。"
outputs:
  - name: "Result"
    type: "Number"
    description: "分支總乘積。空分支為 1。"
  - name: "Partial Results"
    type: "Number List"
    description: "累計至各項時的乘積。"
---

例如 `[3, −2, 4]` 的 Result 為 `−24`，Partial Results 為 `[3, −6, −24]`。
