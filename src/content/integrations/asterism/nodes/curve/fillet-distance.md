---
title: "Fillet Distance"
description: "依每個尖角兩側的裁切距離，為平面曲線建立圓角。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 70
inputs:
  - name: "Curve"
    type: "Curve"
    description: "具有平面尖角的曲線。每個尖角相鄰的兩段必須為直線。"
  - name: "Distance"
    type: "Number"
    description: "從每個尖角沿各相鄰線段量測的正裁切距離。"
    defaultValue: "0.1 m"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "完成圓角的曲線，各圓角的半徑依原角度計算。"
---

## 輸入限制

裁切距離須能容納於各相鄰線段。若相鄰圓角無法同時建立，節點會回報錯誤。
