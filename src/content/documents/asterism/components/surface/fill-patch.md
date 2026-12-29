---
title: "Fill Patch"
description: "依邊界、連續性及選用的控制點填補一張曲面。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 140
inputs:
  - name: "Boundary Edges"
    type: "Curve List"
    description: "構成待填補區域的曲線邊。"
  - name: "Continuity"
    type: "Text"
    description: "沒有個別設定時採用的邊界連續性，G0 位置、G1 切線、G2 曲率。"
    defaultValue: "G0 position"
    options: "G0 position / G1 tangent / G2 curvature。接線值為 position / tangent / curvature。"
  - name: "Edge Continuities (0/1/2)"
    type: "Number List"
    description: "選用。按邊界順序指定每條邊的連續性，0、1、2 分別對應 G0、G1、G2。"
    defaultValue: "[]"
  - name: "Support Faces"
    type: "Surface List"
    description: "選用。提供一張共用參考曲面或依順序為各邊提供參考曲面，供切線或曲率銜接使用。"
    defaultValue: "[]"
  - name: "Control Points"
    type: "Point List"
    description: "選用。曲面填補時額外加入的點約束。"
    defaultValue: "[]"
  - name: "Degree"
    type: "Number"
    description: "填補曲面的次數參數，整數 2 至 9。"
    defaultValue: "3"
  - name: "Samples per Curve"
    type: "Number"
    description: "各邊界的取樣數，至少 2。"
    defaultValue: "15"
  - name: "Iterations"
    type: "Number"
    description: "計算迭代次數，至少 1。"
    defaultValue: "2"
  - name: "Tolerance"
    type: "Number"
    description: "正值，曲面填補容差，使用專案長度單位。"
    defaultValue: "0.001"
outputs:
  - name: "Surface"
    type: "Surface"
    description: "依輸入約束計算的 Surface。"
---

## 使用方式

先連接完整邊界，使用 G0 檢視填補結果。需要與相鄰曲面平滑銜接時，調整 Continuity，並將對應的參考曲面接入 Support Faces。可提供每一邊各自的連續性及額外控制點。

## 輸入限制

邊界、參考曲面及點約束須相容。個別連續性須提供與邊數一致的清單，每個值為 0、1 或 2。提供多張參考曲面時，其數量也須與邊數一致。

## 相關 Node

[Boundary Patch](boundary-patch.md)、[Surface Control Net](surface-control-net.md)。
