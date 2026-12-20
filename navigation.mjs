export const documentationNavigation = /** @type {const} */ ({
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
  },
  asterism: {
    label: "Asterism",
    icon: "GeometryNode",
    directory: "integrations/asterism/nodes/",
    parent: "integrations",
  },
  ros2: {
    label: "ROS2",
    icon: "RosTopics",
    directory: "integrations/ros2/",
    parent: "integrations",
  },
  semaphore: {
    label: "Semaphore",
    icon: "Semaphore",
    directory: "integrations/semaphore/components/",
    parent: "integrations",
  },
  torApi: {
    label: "tor-api",
    icon: "RequestConnection",
    directory: "integrations/tor-api/",
    parent: "integrations",
  },
  torquetumRos: {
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
});
