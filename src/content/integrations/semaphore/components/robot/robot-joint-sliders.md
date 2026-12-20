---
schemaVersion: 1
title: "Robot Joint Sliders"
nickname: "robot_joint_sliders"
componentGuid: "05a33205-9339-40b6-839e-98d93095db7f"
plugin: "Semaphore"
groupId: "robot"
group: "Robot"
exposure: "tertiary"
order: 19
description: "依 URDF movable joint order 建立 Grasshopper joint inputs，並為缺少來源的 joint input 建立受管理的 Number Slider。"
icon: "../../assets/icons/JointSliders.png"
inputs:
  - name: "urdf"
    nickname: "urdf"
    type: "Text"
    access: "item"
    description: "resolved URDF source。"
    optional: true
  - name: "initial_joints"
    nickname: "initial_joints"
    type: "Number"
    access: "list"
    description: "初始 joint values。旋轉 joint 使用 degrees；prismatic joint 使用 Rhino 文件單位。"
    optional: true
  - name: "dynamic joint inputs"
    nickname: "dynamic joint inputs"
    type: "Number"
    access: "item"
    description: "直接使用原始 URDF joint name，例如 shoulder_joint，不加品牌前綴。"
    dynamic: true
    defaultValue: "joint default"
outputs:
  - name: "joints"
    nickname: "joints"
    type: "Number"
    access: "list"
    description: "URDF movable joint order 的 joint values。旋轉 joint 使用 degrees；prismatic joint 使用 Rhino 文件單位。"
  - name: "joint_names"
    nickname: "joint_names"
    type: "Text"
    access: "list"
    description: "URDF movable joint order。"
  - name: "message"
    nickname: "message"
    type: "Text"
    access: "item"
    description: "元件執行訊息。"
---

## 動態端口

`dynamic joint inputs` 代表依 URDF movable joints 建立的端口集合，不是固定名稱的單一端口。實際名稱沿用 URDF joint name；數量、順序與初始值依載入的 URDF 決定。
