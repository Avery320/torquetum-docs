---
title: "Circle"
description: "在指定 Plane 上，以原點為圓心建立 Circle。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 30
inputs:
  - name: "Plane"
    type: "Plane"
    description: "幾何所在的座標平面；未連線時使用 World XY。"
    defaultValue: "World XY"
  - name: "Radius"
    type: "Number"
    description: "有限且大於零的半徑；控制項依專案長度單位顯示。"
    defaultValue: "1 m"
outputs:
  - name: "Circle"
    type: "Curve"
    description: "正式 Circle 幾何，初始 Domain 為 [0, 2π]。"
---

## 使用方式

Plane 決定圓心與座標軸，Radius 決定半徑。預設為 World XY 上半徑 1 公尺的圓，Radius 控制項依專案 m／cm／mm 換算顯示。

可接續通用 Curve 操作，也可作為 Boundary Surface 的封閉邊界。此節點支援 Preview 與 Bake。

## 輸入限制

Radius 必須大於 0，不接受零半徑或負半徑。Circle 是封閉 Curve，不是填滿的 Surface；需要面時另接 Boundary Surface。

## 相關 Node

[Ellipse](ellipse.md)、[Curve Domain](curve-domain.md)、[Divide Curve](divide-curve.md)。
