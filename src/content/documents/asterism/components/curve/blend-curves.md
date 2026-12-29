---
title: "Blend Curves"
description: "在兩條曲線的指定端點之間建立平滑銜接曲線。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 910
inputs:
  - name: "From Curve"
    type: "Curve"
    description: "第一條來源曲線。"
  - name: "To Curve"
    type: "Curve"
    description: "第二條來源曲線。"
  - name: "Reverse From"
    type: "Boolean"
    description: "關閉時使用第一條曲線的終點，啟用時改用起點及反向切線。"
    defaultValue: "false"
  - name: "Reverse To"
    type: "Boolean"
    description: "關閉時銜接至第二條曲線的起點，啟用時改接終點及反向切線。"
    defaultValue: "false"
  - name: "Match Curvature"
    type: "Boolean"
    description: "啟用時以曲率連續為目標，關閉時以切線連續為目標。"
    defaultValue: "false"
  - name: "Bulge"
    type: "Number"
    description: "控制銜接曲線的延伸幅度，必須大於 0。"
    defaultValue: "1"
  - name: "End Bulge"
    type: "Number"
    description: "選填的末端銜接幅度。"
  - name: "Through Point"
    type: "Point"
    description: "選填的銜接曲線通過點。"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "兩條來源曲線之間的銜接曲線。"
---

## 使用方式

接上兩條 Curve，使用 Reverse From、Reverse To 選擇要銜接的端點。先以預設 Bulge 檢視結果，再依造型需要調整幅度或啟用 Match Curvature。輸出可與原曲線接續。

End Bulge 可分別控制末端形狀幅度，Through Point 可選填參考通過點以調整銜接曲線。未指定 End Bulge 時沿用起始 Bulge。

## 輸入限制

端點及其切線必須可求值，兩條曲線須能建立有效的銜接。

## 相關 Node

[Reverse Curve](reverse-curve.md)、[Combine Wires](combine-wires.md)。
