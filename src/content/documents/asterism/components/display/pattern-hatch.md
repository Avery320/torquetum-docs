---
title: "Pattern Hatch"
description: "在指定平面區域內建立線式填充圖樣。"
groupId: display
group: Display
groupOrder: 70
category: "Preview"
order: 160
inputs:
  - name: "Region"
    type: "Geometry"
    description: "界定有效範圍的區域。"
  - name: "Direction (°)"
    type: "Number"
    description: "填充圖樣方向角，以度表示。"
    defaultValue: "0"
  - name: "Spacing"
    type: "Number"
    description: "相鄰圖樣線的間距。"
    defaultValue: "0.1"
  - name: "Pattern"
    type: "Select"
    description: "控制輸出選取或排列的圖樣。"
    defaultValue: "ansi31"
    options: "ANSI31 / ANSI32 / ANSI37。接線值依序為 ansi31 / ansi32 / ansi37。"
outputs:
  - name: "Lines"
    type: "Curve List"
    description: "裁切至區域及內部邊界的填充曲線。"
---

## 使用方式

接入平面區域，在 ANSI31、ANSI32、ANSI37 中選擇 Pattern，設定 Direction 與 Spacing。線條沿區域裁切並繞開孔洞，輸出實際可供後續運算的曲線。

## 輸入限制

Region 須能形成共平面且有界的區域，Spacing 必須為正值。
