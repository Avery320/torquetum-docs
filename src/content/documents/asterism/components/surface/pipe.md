---
title: "Pipe"
description: "沿曲線掃掠固定半徑的圓形截面，可為開放曲線加上端蓋。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 300
inputs:
  - name: "Curve"
    type: "Curve"
    description: "切線連續的路徑曲線，例如直線或圓。路徑有尖角時，先用 Fillet 處理。"
  - name: "Radius"
    type: "Number"
    description: "管道半徑，必須為正長度。"
    defaultValue: "0.1"
  - name: "Caps"
    type: "Text"
    description: "開放路徑的端部樣式。None 為開口，Flat 為平面端蓋，Round 為半球端蓋。"
    defaultValue: "None"
    options: "None / Flat / Round。接線值依序為 none / flat / round。"
outputs:
  - name: "Surface"
    type: "Surface List"
    description: "側面及已建立的端蓋，逐面輸出，可接入 Surface 查詢或 BRep Edges。"
---

## 使用方式

例如將 [Line SDL](../curve/line-sdl.md) 接到 Curve，再選 Flat，可取得一個管道側面和兩個端面。封閉路徑沿接縫閉合。

半徑與路徑曲率必須能建立有效掃掠。若要從開口管道建立封閉 BRep，可將開口側面接入 [Cap Holes](../brep/cap-holes.md)。

需要查詢整體共用邊或量測封閉實體時，可將 Surface 接到 [Source BRep](../brep/source-brep.md)。
