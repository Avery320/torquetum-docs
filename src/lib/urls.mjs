// @ts-check
import process from "node:process";

import { documentationNavigation } from "../../navigation.mjs";

export const guideBase = `${(process.env.TORQUETUM_DOCS_BASE || "/").replace(/\/+$/u, "")}/`;

/** @param {keyof typeof documentationNavigation} section */
const pageUrl = (section, id = "", suffix = "") =>
  `${guideBase}${documentationNavigation[section].directory}${id ? `${id}/` : ""}index.html${suffix}`;

export const blogPostUrl = (id = "") => pageUrl("blog", id);

export const nodeGroupUrl = (group = "") => pageUrl("asterism", group);

/** @param {string} id */
export function nodeDocumentUrl(id) {
  const [group, anchor] = id.split("/");
  return `${nodeGroupUrl(group)}#${anchor}`;
}

export const rosTopicUrl = (topic = "") =>
  pageUrl("ros2", topic ? `topics/${topic}` : "topics");

export const semaphoreComponentUrl = (id = "", suffix = "") =>
  pageUrl("semaphore", id, suffix);

export const documentLink = {
  href: pageUrl("integrations"),
  label: documentationNavigation.integrations.label,
};

export const ROUTES = {
  integrations: documentLink.href,
  torquetum: pageUrl("torquetum"),
  asterism: nodeGroupUrl(),
  ros2: pageUrl("ros2"),
  semaphore: semaphoreComponentUrl(),
  torApi: pageUrl("torApi"),
  torquetumRos: pageUrl("torquetumRos"),
  blog: blogPostUrl(),
};
