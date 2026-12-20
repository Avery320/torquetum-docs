import { expect, test } from "@playwright/test";

import { documentationNavigation } from "../navigation.mjs";
import { blogPostUrl, documentLink, nodeDocumentUrl, pageUrl, semaphoreComponentUrl } from "../src/lib/urls.mjs";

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

test("keeps the Torquetum overview limited to its own sections", async ({ page }) => {
  await page.goto(pageUrl("torquetum"));
  await expect(page.locator("article#visualization, article#geometry, article#ros2, section#guides")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "查閱 Asterism" })).toHaveCount(0);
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

test("keeps ROS2 sections linked by the sticky navigation", async ({ page }) => {
  await page.goto(pageUrl("ros2"));
  await expect(page.getByRole("heading", { level: 2 })).toHaveText(["01 /", "02 /", "03 /", "04 /"]);
  const navigation = page.getByRole("navigation", { name: "本篇指南目錄" });
  await expect(navigation).toHaveCSS("position", "sticky");
  await navigation.getByRole("link", { name: "04 /", exact: true }).click();
  await expect(page.locator("#section-04:target")).toBeVisible();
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
