---
title: "Offset Surface"
description: "以曲面法向或控制點方式進行 Offset，可選擇重建裁切。"
groupId: surface
group: Surface
groupOrder: 48
category: "Operations"
order: 510
inputs:
  - name: "Surface"
    type: "Surface"
    description: "接入 Surface 或單面 BRep。多面結果可先用 Deconstruct BRep 選出所需的面。"
  - name: "Distance"
    type: "Number"
    description: "帶正負號的距離，使用專案長度單位。零距離輸出來源的面。"
    defaultValue: "0.1"
  - name: "Retrim"
    type: "Boolean"
    description: "Retrim 的布林值。"
    defaultValue: "true"
  - name: "Loose"
    type: "Boolean"
    description: "Loose 的布林值。"
    defaultValue: "false"
outputs:
  - name: "Surface"
    type: "Surface"
    description: "偏移後的單一曲面，可接入 Area、Divide Surface 等操作。"
---

## 使用方式

設定有符號 Distance。Loose 為 false 時採曲面法向偏移，為 true 時使用控制點方式偏移。Retrim 開啟時嘗試保留或重建來源裁切，關閉時保留底層偏移曲面。

## 輸入限制

來源須可建立有效精確曲面，過大的距離可能導致偏移退化。
