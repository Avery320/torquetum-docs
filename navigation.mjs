/** @type {Readonly<Record<string, {
 *   label: string,
 *   icon: string,
 *   directory: string,
 *   parent?: string,
 *   overview?: {
 *     note?: string,
 *     description?: string,
 *     action?: string,
 *     product?: "semaphore",
 *   },
 * }>>} */
export const documentationNavigation = {
  integrations: {
    label: "Document",
    icon: "ProjectFile",
    directory: "integrations/",
  },
  torquetum: {
    label: "Torquetum",
    icon: "StationWorkspace",
    directory: "integrations/torquetum/",
    parent: "integrations",
    overview: { note: "Geometry / Robot / IK / OLP / Workcell / ROS 2" },
  },
  asterism: {
    label: "Asterism",
    icon: "GeometryNode",
    directory: "integrations/asterism/nodes/",
    parent: "integrations",
    overview: { note: "Node Graph / Data Tree / Flow / Workcell / Preview / Bake", action: "查閱" },
  },
  ros2: {
    label: "ROS2",
    icon: "RosTopics",
    directory: "integrations/ros2/",
    parent: "integrations",
    overview: { note: "ROS 2 / TF / Camera / Marker / PlanningScene" },
  },
  semaphore: {
    label: "Semaphore",
    icon: "Semaphore",
    directory: "integrations/semaphore/components/",
    parent: "integrations",
    overview: {
      note: "Rhino 8 / Grasshopper / ROS 2",
      description: "在 Grasshopper 訂閱機器人與感測資料，並透過 ROS 2 發布設計幾何，讓 Torquetum 的 Workspace 可在同一個場景對照模型、資料與座標。",
      product: "semaphore",
    },
  },
  "tor-api": {
    label: "tor-api",
    icon: "RequestConnection",
    directory: "integrations/tor-api/",
    parent: "integrations",
  },
  "torquetum-ros": {
    label: "torquetum-ros",
    icon: "RosConnect",
    directory: "integrations/torquetum-ros/",
    parent: "integrations",
  },
  blog: {
    label: "Blog",
    icon: "Blog",
    directory: "blog/",
  },
};
