import { expect, test } from "@playwright/test";

import { documentationNavigation } from "../navigation.mjs";
import { blogPostUrl, documentLink, pageUrl, semaphoreComponentUrl } from "../src/lib/urls.mjs";

test("lists the configured document sections and opens their pages", async ({ page }) => {
  await page.goto(documentLink.href);
  const header = page.locator("main > article > header");
  await expect(header.locator("h1.studio-page-title")).toHaveText(documentLink.label);
  await expect(header.locator(".guide-back-link")).toHaveCount(0);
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
    await expect(header.locator("h1.studio-page-title")).toContainText(section.label);
    const back = header.locator("h1 + div > a.guide-back-link");
    await expect(back).toHaveText(`← ${documentLink.label}`);
    await back.click();
    await expect(page).toHaveURL(documentLink.href);
  }
});

for (const guide of ["torquetum", "ros2", "tor-api", "torquetum-ros"]) {
  test(`${guide} follows its chapter navigation`, async ({ page }) => {
    await page.goto(pageUrl(guide));
    const navigation = page.locator(".marketing-product-nav");
    const links = navigation.getByRole("link");
    await expect(navigation).toHaveCSS("position", "sticky");
    await expect(links.first()).toBeVisible();
    await expect(links).toHaveText(await page.getByRole("heading", { level: 2 }).allTextContents());
    for (const link of await links.all()) {
      const title = await link.innerText();
      await link.click();
      await expect(page.locator("h2:target, section:target > h2")).toHaveText(title);
    }

    const references = await page.locator('.guide-section a[href^="../"]').evaluateAll(
      links => links.map(link => (link as HTMLAnchorElement).href),
    );
    for (const href of references) {
      expect((await page.request.get(href)).ok(), href).toBe(true);
    }
  });
}

test("opens Asterism groups and related nodes", async ({ page }) => {
  await page.goto(pageUrl("asterism"));
  const related = 'a[href*="/asterism/nodes/"][href*="#"]';
  const card = page.locator(".catalog-content details").filter({ has: page.locator(related) }).first();
  await expect(card.locator("summary svg.ui-icon")).toBeVisible();
  await card.locator("summary").click();
  await expect(card).toHaveAttribute("open", "");
  await card.locator(related).first().click();
  await expect(page.locator("details:target")).toBeVisible();

  const groups = page.getByRole("navigation", { name: "Node 群組" }).getByRole("link");
  await expect(groups.first()).toBeVisible();
  for (const group of await groups.all()) {
    const title = await group.innerText();
    await group.click();
    await expect(page.locator(".catalog-heading h2")).toHaveText(title);
    await expect(group).toHaveAttribute("aria-current", "page");
  }
});

test("opens a Semaphore component and returns to the catalog", async ({ page }) => {
  await page.goto(semaphoreComponentUrl());
  const component = page.locator(".catalog-content section a").first();
  const title = await component.locator(".text-heading").innerText();
  const href = await component.getAttribute("href");
  await component.click();
  await expect(page.locator("#component-title")).toHaveText(title);
  await expect(page.locator('nav a[aria-current="page"]')).toHaveAttribute("href", href!);
  await page.locator(".catalog-heading h2 ~ a.guide-back-link").click();
  await expect(page).toHaveURL(semaphoreComponentUrl());
});

test("shows the same post details in the Blog card and article header", async ({ page }) => {
  await page.goto(blogPostUrl());
  const card = page.locator('main a[aria-labelledby^="blog-"]').first();
  const title = await card.getByRole("heading", { level: 2 }).innerText();
  const description = await card.locator(".marketing-copy").innerText();
  const byline = await card.locator(".marketing-note").innerText();
  const cover = await card.getByRole("img").getAttribute("src");
  await card.click();
  const article = page.locator("main > article");
  await expect(article.locator("header h1.studio-page-title")).toHaveText(title);
  await expect(article.locator(".marketing-copy")).toHaveText(description);
  await expect(article.locator(".marketing-note")).toHaveText(byline);
  await expect(article.getByRole("img")).toHaveAttribute("src", cover!);
  const back = article.locator("header h1 + div > a.guide-back-link");
  await expect(back).toHaveText("← Blog");
  await back.click();
  await expect(page).toHaveURL(blogPostUrl());
});
