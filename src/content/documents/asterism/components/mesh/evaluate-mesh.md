---
title: "Evaluate Mesh"
description: "依邏輯面、面內三角索引及重心權重求點、法向量與色彩。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Get"
order: 280
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "待取樣的 Mesh，可包含邏輯四邊面。"
  - name: "Face Index"
    type: "Number"
    description: "邏輯三角或四邊面的索引。"
    defaultValue: "0"
  - name: "Barycentric Weights"
    type: "Vector"
    description: "相對三個三角面頂點的權重，依頂點順序排列。"
    defaultValue: "[1/3, 1/3, 1/3]"
  - name: "Triangle Within Face"
    type: "Number"
    description: "邏輯面內的三角索引，三角面為 0、四邊面為 0 或 1。"
    defaultValue: "0"
outputs:
  - name: "Point"
    type: "Point"
    description: "三頂點按權重內插所得的點。"
  - name: "Normal"
    type: "Vector"
    description: "由該三角面幾何及繞序決定的法向。"
  - name: "Color"
    type: "Color"
    description: "根據三角面頂點色彩與重心權重取得的顏色。"
---

## 使用方式

選擇 Face Index 及 Triangle Within Face，設定三個 Barycentric Weights 可取得三角面內的位置。可直接接入 Mesh Closest Point 的相應輸出。Color 回傳該位置的頂點色彩插值。

## 輸入限制

面與三角索引必須有效，三個權重需形成有效重心座標。來源沒有頂點色彩時使用既有的 Mesh 色彩行為。

## 相關 Node

[Mesh Closest Point](mesh-closest-point.md)、[Face Normals](face-normals.md)。
