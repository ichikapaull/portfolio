import { expect, test } from "@playwright/test";

const widths = [320, 360, 390, 430, 768, 1024, 1440];
const routes = [
  "/tr",
  "/tr/projects/mentora",
  "/tr/writing/infrastructure-changes-how-you-build-products",
  "/tr/contact",
];

test("representative routes stay within the viewport at every required width", async ({
  page,
}) => {
  for (const width of widths) {
    await page.setViewportSize({ width, height: width < 768 ? 820 : 900 });
    for (const route of routes) {
      await page.goto(route);
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow, `${route} overflowed at ${width}px`).toBeLessThanOrEqual(
        1,
      );
    }
  }
});
