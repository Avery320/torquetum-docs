export const documentationNavigation = /** @type {const} */ ({
  integrations: {
    label: "Integrations",
    icon: "Integrations",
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
  blog: {
    label: "Blog",
    icon: "Blog",
    directory: "blog/",
  },
});
