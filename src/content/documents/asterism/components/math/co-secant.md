---
title: "CoSecant"
description: "計算正弦的倒數。"
groupId: math
group: Math
groupOrder: 60
category: "Trig"
order: 440
inputs:
  - name: "Radians"
    type: "Number"
    description: "弧度值。"
    defaultValue: "1"
outputs:
  - name: "Result"
    type: "Number"
    description: "1／sin(x)。"
---

輸入 π／6 時得到 `2`。分母為零時沒有有限結果。
