---
title: "Polygon Edge"
description: "以指定邊與側向參考點建立正多邊形。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 230
inputs:
  - name: "Edge Start"
    type: "Point"
    description: "Edge Start 的點。"
  - name: "Edge End"
    type: "Point"
    description: "Edge End 的點。"
  - name: "Plane Point"
    type: "Point"
    description: "Plane Point 的點。"
  - name: "Segments"
    type: "Number"
    description: "Segments 的數值，至少 3。"
    defaultValue: "6"
outputs:
  - name: "Polygon"
    type: "Curve"
    description: "Polygon 的曲線。"
  - name: "Centre"
    type: "Point"
    description: "Centre 的點。"
  - name: "Corner Radius"
    type: "Number"
    description: "多邊形中心至角點的外接圓半徑。"
  - name: "Edge Radius"
    type: "Number"
    description: "多邊形中心至邊的內切圓半徑。"
---

## 使用方式

Edge Start 和 Edge End 定義已知邊，Plane Point 決定多邊形所在平面及位於邊的哪一側。Segments 決定邊數，回傳多邊形、中心、外接圓及內切圓半徑。

## 輸入限制

至少三邊，三個參考點須形成有效平面。
