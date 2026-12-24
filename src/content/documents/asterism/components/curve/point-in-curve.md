---
title: "Point In Curve"
description: "把點投影到封閉曲線的平面，再判斷投影點與邊界的關係。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 380
inputs:
  - name: "Point"
    type: "Point"
    description: "要分類的空間點。"
    defaultValue: "(0, 0, 0)"
  - name: "Curve"
    type: "Curve"
    description: "封閉且共面的曲線，需能界定有效區域。"
outputs:
  - name: "Relationship"
    type: "Number"
    description: "分類值為 0 外部、1 邊界、2 內部。"
  - name: "Point"
    type: "Point"
    description: "輸入點在曲線平面上的投影。"
---
