---
title: "Rebuild Surface Degree"
description: "指定 U、V 目標次數與容差重建 Surface，可要求保留修剪邊界。"
groupId: surface
group: Surface
groupOrder: 48
category: "Operations"
order: 20
inputs:
  - name: "Surface"
    type: "Surface"
    description: "接入 Surface 或單面 BRep。多面 BRep 可先解構並選定一張 Face。"
  - name: "U Degree"
    type: "Number"
    description: "U 方向目標次數，節點要求為正整數。"
    defaultValue: "3"
  - name: "V Degree"
    type: "Number"
    description: "V 方向目標次數，節點要求為正整數。"
    defaultValue: "3"
  - name: "Tolerance"
    type: "Number"
    description: "近似重建容差，必須為非負有限長度。"
    defaultValue: "0.0001 m"
  - name: "Keep Trim"
    type: "Boolean"
    description: "要求保留來源 Face 的修剪邊界。"
    defaultValue: "false"
outputs:
  - name: "Surface"
    type: "Surface"
    description: "保存來源、重建參數與新顯示網格的正式 Surface。"
---

## 使用方式

接入 Surface，設定 U Degree、V Degree 與 Tolerance。核心處理升階或降階近似，不重新由 Viewer 網格擬合曲面；輸出支援 Preview 與 Bake。

Tolerance 控制項依專案長度單位顯示，預設內部值為 0.0001 公尺。Keep Trim 為 false 時由核心以底層曲面的自然範圍重建，原修剪邊界或孔洞不保證保留；需要保留時啟用 Keep Trim。

## 輸入限制

節點接受正整數 Degree 與非負容差，實際可達次數與近似結果依輸入曲面及容差而定。降階可能改變形狀，保留修剪也受曲面參數範圍與建面條件限制。

此操作不提供控制點數、Knot 或整批 BRep 面重建設定。需要確認重建後參數範圍，可接 Surface Domain。

## 相關 Node

[Surface Domain](surface-domain.md)、[Flip Surface UV](flip-surface-uv.md)、[Area](area.md)。
