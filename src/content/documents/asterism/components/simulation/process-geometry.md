---
title: "Process Geometry"
description: "取得目前時間的製程結果幾何、路徑長度、進度及名義體積。"
groupId: simulation
group: Workcell
groupOrder: 95
category: Process
order: 200
inputs:
  - name: "Process"
    type: "Process"
    description: "連接 Extruder、Cutter 或 Material Process 的定義，亦可指定已註冊的製程 ID。"
outputs:
  - name: "Geometry"
    type: "Geometry List"
    description: "沉積材料或切削後保留的 Stock 幾何。"
  - name: "Progress"
    type: "Number"
    description: "已完成加工路徑相對目前已排定有效路徑的比例（0–1）。"
  - name: "Path Length"
    type: "Number"
    description: "已完成的有效掃掠路徑長度，依 Project 長度單位。"
  - name: "Nominal Volume"
    type: "Number"
    description: "Width × Height × 已完成路徑長度，依 Project 體積單位。"
---

## 使用方式

接入 Extruder、Cutter 或 Material Process 的 Process。播放期間 Geometry 反映該時間點的製程結果，Progress、Path Length 與 Nominal Volume 隨有效加工區間更新。程序後續延伸時，Progress 的計算範圍亦會更新。

以右鍵的 Bake Geometry 將當前結果加入正式 Project 幾何，再進行後續 CAD 操作或儲存。Nominal Volume 是截面尺寸與路徑長度的乘積，實際幾何體積可由 Geometry 的 Volume 操作取得。
