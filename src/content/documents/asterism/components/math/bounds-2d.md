---
title: "Bounds 2D"
description: "取每個分支的 X 與 Y 極值，組成包住點座標的二維區間。"
groupId: math
group: Math
groupOrder: 60
category: "Domain"
order: 230
inputs:
  - name: "Coordinates"
    type: "Point List"
    description: "要計算範圍的點。X 對應 U，Y 對應 V。"
outputs:
  - name: "Domain"
    type: "Domain² List"
    description: "每個有資料的分支輸出一組 U、V 範圍。"
---

接入 `(2, 6, 30)` 與 `(4, 12, -15)`，得到 U `[2, 4]`、V `[6, 12]`。用 [Deconstruct Domain²](deconstruct-domain-2d.md) 讀取兩軸，或接到 [Divide Domain²](divide-domain-2d.md) 等分。
