---
title: "Is Planar"
description: "在指定容差下檢查曲面或其裁切內部的平面性。"
groupId: surface
group: Surface
groupOrder: 48
category: "Get"
order: 370
inputs:
  - name: "Surface"
    type: "Surface"
    description: "曲面。"
  - name: "Trimmed Interior"
    type: "Boolean"
    description: "Trimmed Interior 的布林值。"
    defaultValue: "false"
  - name: "Tolerance"
    type: "Number"
    description: "幾何容差，使用 Project 長度單位，至少 0。"
    defaultValue: "1e-07"
outputs:
  - name: "Planar"
    type: "Boolean"
    description: "Planar 的布林值。"
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
---

## 使用方式

將 Surface 接入，Trimmed Interior 可選擇是否針對裁切內部求參考平面。Planar 回傳判斷結果，Plane 為可取得的平面參考。

## 輸入限制

Tolerance 為正數。曲面平面性與輪廓是否封閉為不同的幾何條件。
