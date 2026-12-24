---
title: "Revolve"
description: "將 Curve 或 Surface 繞指定軸旋轉建立曲面。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 110
inputs:
  - name: "Profile"
    type: "Curve, Surface or single-face BRep"
    description: "旋轉的來源曲線或單一 Face。"
  - name: "Axis Origin"
    type: "Point"
    description: "旋轉軸通過的位置。"
    defaultValue: "(0, 0, 0)"
  - name: "Axis Direction"
    type: "Vector"
    description: "非零旋轉軸方向。"
    defaultValue: "[0, 0, 1]"
  - name: "Angle"
    type: "Number"
    description: "旋轉角度，必須大於 0 且不超過 360 度；反向請反轉軸向。"
    defaultValue: "360"
outputs:
  - name: "Surface"
    type: "Surface List"
    description: "旋轉結果的各個曲面，支援 Preview 與 Bake。"
---

## 使用方式

Curve 或 Surface 接入 Profile，再以 Point 與 Vector 指定軸。軸不必位於世界原點。

Curve 旋轉通常得到開放面或 Shell；封閉 Curve 不會自動填面。若需要實體，先建立 Surface，再依 Profile、軸與角度的原生結果判定是否形成 Solid。

需要查詢整體共用邊或量測封閉實體時，可將 Surface 接到 [Source BRep](../brep/source-brep.md)。

## 輸入限制

Angle 不允許 0、負值、超過 360 或非有限數。Axis Direction 必須為有限的非零 Vector。Profile 與軸的位置必須能建立合法原生拓撲；元件不自動補面或修復自交。

每張曲面可直接接需要單面的 UV 或 BRep 邊線工具，並保留來源與旋轉參數供存檔及精確查詢。
