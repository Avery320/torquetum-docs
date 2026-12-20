import { expect, test } from "@playwright/test";

import { documentationNavigation } from "../navigation.mjs";
import { blogPostUrl, documentLink, nodeDocumentUrl, nodeGroupUrl, pageUrl, semaphoreComponentUrl } from "../src/lib/urls.mjs";

test("lists the configured document sections and opens their pages", async ({ page }) => {
  await page.goto(documentLink.href);
  await expect(page.getByRole("heading", { level: 1, name: documentLink.label, exact: true })).toBeVisible();
  const sections = Object.entries(documentationNavigation)
    .filter(([, section]) => section.parent === "integrations");
  await expect(page.locator("main section.guide-section > h2")).toHaveText(
    sections.map(([, section], index) => `${String(index + 1).padStart(2, "0")} / ${section.label}`),
  );
  for (const [id, section] of sections) {
    const link = page.locator(`section[id="${id}"]`).getByRole("link", {
      name: `${section.overview?.action ?? "查看"} ${section.label}`,
      exact: true,
    });
    await expect(link).toHaveAttribute("href", pageUrl(id));
    await link.click();
    await expect(page).toHaveURL(pageUrl(id));
    await expect(page.getByRole("heading", { level: 1 })).toContainText(section.label);
    await page.getByRole("link", { name: `← ${documentLink.label}`, exact: true }).click();
  }
});

test("opens the six Torquetum guide chapters from the sticky navigation", async ({ page }) => {
  await page.goto(pageUrl("torquetum"));
  await expect(page.locator("main article > header p")).toHaveCount(0);
  const chapters = [
    "01 / Project & Workspace", "02 / Robot & Frames", "03 / Geometry & Modeling",
    "04 / IK & OLP", "05 / ROS2 Integration", "06 / Collaboration & Extensions",
  ];
  const navigation = page.getByRole("navigation", { name: "Torquetum 頁面導覽" });
  await expect(navigation).toHaveCSS("position", "sticky");
  await expect(navigation.getByRole("link")).toHaveText(chapters);
  await expect(page.getByRole("heading", { level: 2 })).toHaveText(chapters);

  for (const title of chapters) {
    await navigation.getByRole("link", { name: title, exact: true }).click();
    await expect(page.locator("section:target > h2")).toHaveText(title);
  }

  const guideLinks = [
    { label: "Asterism 元件指南 →", href: pageUrl("asterism") },
    { label: "ROS2 操作指南 →", href: pageUrl("ros2") },
    { label: "Semaphore 元件指南 →", href: pageUrl("semaphore") },
  ];
  for (const { label, href } of guideLinks) {
    await page.getByRole("link", { name: label, exact: true }).click();
    await expect(page).toHaveURL(href);
    await page.goto(pageUrl("torquetum"));
  }
});

test("shows Asterism node icons and links", async ({ page }) => {
  await page.goto(pageUrl("asterism"));
  const geometry = page.locator("#geometry");
  await expect(geometry.locator("summary svg.ui-icon")).toBeVisible();
  await geometry.locator("summary").click();
  await expect(geometry.getByRole("link", { name: "Set Geometry", exact: true })).toHaveAttribute(
    "href", nodeDocumentUrl("parameter/set-geometry"),
  );
});

test("opens the IK, ROS2 and reserved Flow catalogs", async ({ page }) => {
  await page.goto(pageUrl("asterism"));
  const navigation = page.getByRole("navigation", { name: "Node 群組" });
  await expect(navigation.getByRole("link")).toHaveText([
    "Parameter", "Exchange", "Point", "Plane", "Curve", "Mesh", "Surface", "BRep",
    "Vector", "Intersect", "Transform", "Math", "Display", "List", "IK", "ROS2", "Flow",
  ]);

  await navigation.getByRole("link", { name: "IK", exact: true }).click();
  await expect(page).toHaveURL(nodeGroupUrl("robot"));
  const frame = page.locator("#frame");
  await expect(frame.locator("summary svg.ui-icon")).toBeVisible();
  await frame.locator("summary").click();
  await expect(frame.getByRole("link", { name: "Publish TFMessage" })).toHaveAttribute(
    "href", nodeDocumentUrl("ros/publish-tfmessage"),
  );

  await navigation.getByRole("link", { name: "ROS2", exact: true }).click();
  await expect(page).toHaveURL(nodeGroupUrl("ros"));
  const publish = page.locator("#publish-markerarray");
  await publish.locator("summary").click();
  await expect(publish.getByText("Durability", { exact: true })).toBeVisible();
  await expect(publish.getByText("Depth", { exact: true })).toBeVisible();

  await navigation.getByRole("link", { name: "Flow", exact: true }).click();
  await expect(page).toHaveURL(nodeGroupUrl("flow"));
  await expect(page.getByRole("heading", { level: 2, name: "Flow", exact: true })).toBeVisible();
  await expect(navigation.getByRole("link", { name: "Flow", exact: true })).toHaveAttribute("aria-current", "page");
  await expect(page.locator(".catalog-content details")).toHaveCount(0);
});

test("keeps the consolidated Asterism BRep node catalog", async ({ page }) => {
  const manualTools = ["Tangent Chain", "Push/Pull Faces", "Remove Faces", "Draft", "Shell",
    "Fillet Edges", "Chamfer Edges", "Variable Fillet", "Hole", "Counterbore", "Countersink", "Boss", "Pocket"];

  await page.goto(nodeGroupUrl("brep"));
  await expect(page.locator(".catalog-content details")).toHaveCount(26);
  for (const title of manualTools) {
    await expect(page.locator(`.catalog-content summary[aria-label="${title}"]`)).toHaveCount(0);
  }
  const fillet = page.locator("#fillet-edges");
  await expect(fillet.locator("summary")).toHaveAttribute("aria-label", "Fillet Edge");
  await fillet.locator("summary").click();
  await expect(fillet.getByText("Blend", { exact: true })).toBeVisible();
  await expect(fillet.getByText("Fillet / Chamfer。接線值為 fillet / chamfer。", { exact: true })).toBeVisible();
  await expect(fillet.getByText("Radius / Distance", { exact: true })).toBeVisible();
  await expect(fillet.getByText("Edge Radii / Distances", { exact: true })).toBeVisible();
  await expect(fillet.getByText("Topology History", { exact: true })).toBeVisible();
  await expect(page.locator("#brep-topology")).toBeVisible();

  await page.goto(pageUrl("torquetum"));
  const removedGuide = pageUrl("torquetum", "modeling/brep");
  await expect(page.locator('a[href*="modeling/brep/"]')).toHaveCount(0);
  expect((await page.request.get(removedGuide)).status()).toBe(404);
});

test("keeps ROS2 sections linked by the sticky navigation", async ({ page }) => {
  await page.goto(pageUrl("ros2"));
  const sections = ["01 / Connection", "02 / Topics & Display", "03 / Publish", "04 / Services & Actions"];
  await expect(page.getByRole("heading", { level: 2 })).toHaveText(sections);
  const navigation = page.getByRole("navigation", { name: "本篇指南目錄" });
  await expect(navigation).toHaveCSS("position", "sticky");
  await expect(navigation.getByRole("link")).toHaveText(sections);

  await page.goto(pageUrl("ros2", "", "#section-04"));
  await expect(page.locator("h2:has(#section-04:target)")).toHaveText(sections[3]);
  await navigation.getByRole("link", { name: sections[3], exact: true }).click();
  await expect(page.locator("h2:target")).toHaveText(sections[3]);

  await navigation.getByRole("link", { name: sections[1], exact: true }).click();
  await expect(page.locator("h2:target")).toHaveText(sections[1]);
  const removedCatalog = pageUrl("ros2", "topics");
  await expect(page.locator(`a[href="${removedCatalog}"]`)).toHaveCount(0);
  expect((await page.request.get(removedCatalog)).status()).toBe(404);

  await page.getByRole("link", { name: "Asterism ROS2 元件 →", exact: true }).click();
  await expect(page).toHaveURL(nodeGroupUrl("ros"));
});

test("opens the torquetum-ros guide sections", async ({ page }) => {
  await page.goto(pageUrl("torquetum-ros"));
  const sections = ["01 / Getting Started", "02 / Geometry Specification", "03 / Standard Messages & Conversion", "04 / Planning Scene"];
  await expect(page.getByRole("heading", { level: 2 })).toHaveText(sections);
  const navigation = page.getByRole("navigation", { name: "本篇指南目錄" });
  await expect(navigation).toHaveCSS("position", "sticky");
  await expect(navigation.getByRole("link")).toHaveText(sections);

  const examples = page.locator("article pre");
  await expect(examples.first()).toContainText("toPointStamped");
  await navigation.getByRole("link", { name: sections[2], exact: true }).click();
  await expect(page.locator("h2:target")).toHaveText(sections[2]);
  await expect(page.getByText("readPointCloud2", { exact: true })).toBeVisible();

  await navigation.getByRole("link", { name: sections[3], exact: true }).click();
  await expect(page.locator("h2:target")).toHaveText(sections[3]);
  await expect(examples.last()).toContainText("toPlanningSceneDiff");
});

test("opens a Semaphore component and returns to the catalog", async ({ page }) => {
  await page.goto(semaphoreComponentUrl());
  await page.getByRole("link", { name: "ROS2 Connector (ros2_connector)", exact: true }).click();
  await expect(page.getByRole("heading", { level: 2, name: "ROS2 Connector", exact: true })).toBeVisible();
  await page.getByRole("link", { name: "全部元件 / Core", exact: true }).click();
  await expect(page.getByRole("heading", { level: 2, name: "Grasshopper Components" })).toBeVisible();
});

test("shows the same post details in the Blog card and article header", async ({ page }) => {
  await page.goto(blogPostUrl());
  const title = "Somphore 的正式發佈";
  const card = page.getByRole("link", { name: title, exact: true });
  const description = await card.locator(".marketing-copy").innerText();
  const byline = await card.locator(".marketing-note").innerText();
  const cover = await card.getByRole("img").getAttribute("src");
  await card.click();
  const article = page.getByRole("article");
  await expect(page.getByRole("heading", { level: 1, name: title, exact: true })).toBeVisible();
  await expect(article.locator(".marketing-copy")).toHaveText(description);
  await expect(article.locator(".marketing-note")).toHaveText(byline);
  await expect(article.getByRole("img")).toHaveAttribute("src", cover!);
  await expect(article.locator(".prose")).toHaveCount(0);
  await page.getByRole("link", { name: "← Blog" }).click();
  await expect(page).toHaveURL(blogPostUrl());
});
