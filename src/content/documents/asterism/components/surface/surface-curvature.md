---
title: "Surface Curvature"
description: "在曲面指定 UV 位置分析主曲率、平均曲率、高斯曲率和主方向。"
groupId: surface
group: Surface
groupOrder: 48
category: "Analysis"
order: 330
inputs:
  - name: "Surface"
    type: "Surface"
    description: "要分析的單一曲面。"
  - name: "UV"
    type: "UV or Point"
    description: "可選的正規化 UV 座標。若提供則依此取樣。"
  - name: "U Ratio"
    type: "Number"
    description: "未提供 UV 時使用的 U 座標比例。"
    defaultValue: "0.5"
  - name: "V Ratio"
    type: "Number"
    description: "未提供 UV 時使用的 V 座標比例。"
    defaultValue: "0.5"
outputs:
  - name: "Point"
    type: "Point"
    description: "取樣點的世界座標。"
  - name: "Normal"
    type: "Vector"
    description: "該位置的曲面法向。"
  - name: "max Curvature (1/m)"
    type: "Number"
    description: "最大主曲率，單位 1/m。"
  - name: "min Curvature (1/m)"
    type: "Number"
    description: "最小主曲率，單位 1/m。"
  - name: "mean Curvature (1/m)"
    type: "Number"
    description: "兩主曲率的平均值，單位 1/m。"
  - name: "gaussian Curvature (1/m²)"
    type: "Number"
    description: "兩主曲率的乘積，單位 1/m²。"
  - name: "Max Direction"
    type: "Vector"
    description: "最大主曲率對應的切向方向。"
  - name: "Min Direction"
    type: "Vector"
    description: "最小主曲率對應的切向方向。"
---

## 使用方式

利用 U Ratio、V Ratio 在曲面上選取位置，也可接入 Surface Closest Point 得到的 UV。平面曲率為 0，高斯曲率可用於辨識局部凸面、鞍面與零曲率區域。主曲率的正負受曲面方向影響。

## 輸入限制

正規化 U、V 介於 0 至 1。曲率需在該位置具有有效的曲面微分資料，奇異區域或無定義位置可能回報錯誤。

## 相關 Node

[Surface Closest Point](surface-closest-point.md)、[Evaluate Surface](evaluate-surface.md)、[Surface Type](surface-type.md)。
