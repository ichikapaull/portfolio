import { expect, test } from "@playwright/test";

test.use({
  viewport: { width: 320, height: 740 },
  isMobile: true,
  hasTouch: true,
});

test("mobile navigation is operable with familiar controls", async ({
  page,
}) => {
  await page.goto("/tr");
  await page.getByRole("button", { name: /Menü/ }).click();
  const menu = page.getByRole("dialog", { name: "Site menüsü" });
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: "Hizmetler" }).click();
  await expect(page).toHaveURL(/\/tr\/services$/);
});

test("320px layouts do not create page-level horizontal overflow", async ({
  page,
}) => {
  for (const path of [
    "/tr",
    "/tr/projects/mentora",
    "/tr/writing/infrastructure-changes-how-you-build-products",
    "/tr/contact",
  ]) {
    await page.goto(path);
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow, `horizontal overflow at ${path}`).toBeLessThanOrEqual(1);
  }
});

test("reduced motion keeps the intentional static hero and omits canvas", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/tr");
  await expect(page.locator(".portrait-stage")).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(0);
});
