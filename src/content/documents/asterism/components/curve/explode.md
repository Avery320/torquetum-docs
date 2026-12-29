---
title: "Explode"
description: "依曲線方向拆成精確分段，並輸出各段的接點。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 890
inputs:
  - name: "Curve"
    type: "Curve"
    description: "要拆解的曲線。"
  - name: "Recursive"
    type: "Boolean"
    description: "Recursive 的布林值。"
    defaultValue: "true"
outputs:
  - name: "Segments"
    type: "Curve List"
    description: "依原曲線順序排列的分段，可接入其他 Curve 操作。"
  - name: "Vertices"
    type: "Point List"
    description: "分段的起點與開放曲線的末端。封閉曲線省略重複的接縫點。"
---

## 使用方式

例如閉合矩形通常得到四條邊和四個頂點，單一 Circle 保留為一個曲線段。可用 [Combine Wires](combine-wires.md) 組合相連的分段。

Recursive 預設開啟，展開可辨識的更細分段。關閉時只拆分第一層曲線結構。
