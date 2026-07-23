import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("homepage establishes the positioning and exposes primary navigation", async ({
  page,
}) => {
  await page.goto("/en");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "complicated problems",
  );
  await expect(
    page.getByText("Product-Minded Full-Stack Developer", { exact: true }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Explore selected work" }).click();
  await expect(page).toHaveURL(/\/en\/projects$/);
});

test("theme selection is remembered", async ({ page }) => {
  await page.goto("/en");
  const before = await page.locator("html").getAttribute("data-theme");
  await page.getByRole("button", { name: /Color theme:/ }).click();
  const after = await page.locator("html").getAttribute("data-theme");
  expect(after).not.toBe(before);
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute(
    "data-theme",
    after ?? "dark",
  );
});

test("command palette supports keyboard search and navigation", async ({
  page,
}) => {
  await page.goto("/en");
  await expect
    .poll(() => page.locator("html").getAttribute("data-command-palette-ready"))
    .toBe("true");
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog", { name: "Where do you want to go?" });
  await expect(dialog).toBeVisible();
  await dialog
    .getByPlaceholder("Search pages, projects, and writing")
    .fill("Mentora");
  await expect(dialog.getByRole("link", { name: /Mentora/ })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("project case study exposes overview and technical deep dive in the document", async ({
  page,
}) => {
  await page.goto("/en/projects/mentora");
  await expect(
    page.getByRole("heading", { level: 1, name: "Mentora" }),
  ).toBeVisible();
  await expect(
    page.getByText("Technical deep dive", { exact: true }).first(),
  ).toBeVisible();
  await expect(page.getByText("Link not supplied")).toBeVisible();
});

test("writing filters use shareable query parameters and provide a reset", async ({
  page,
}) => {
  await page.goto("/en/writing");
  await page
    .getByRole("searchbox", { name: "Search writing" })
    .fill("not-a-real-topic");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(page).toHaveURL(/q=not-a-real-topic/);
  await expect(
    page.getByRole("heading", { name: "No piece matches that combination." }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Clear all filters" }).click();
  await expect(page.getByText("1 piece in the current view.")).toBeVisible();
});

test("contact and comment forms expose accessible client-side validation", async ({
  page,
}) => {
  await page.goto("/en/contact");
  await page.getByRole("button", { name: "Send the inquiry" }).click();
  await expect(
    page.getByText("Please check the highlighted fields.", { exact: true }),
  ).toBeVisible();

  await page.goto("/en/writing/infrastructure-changes-how-you-build-products");
  const writeComment = page.getByRole("button", { name: "Write a comment" });
  if (await writeComment.isVisible()) await writeComment.click();
  await page.getByRole("button", { name: "Submit for review" }).click();
  await expect(
    page.getByText("Check the highlighted fields.", { exact: true }),
  ).toBeVisible();
});

test("locale negotiation redirects unavailable Turkish requests to English", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL(/\/en$/);
  await page.goto("/tr/projects");
  await expect(page).toHaveURL(/\/en\/projects$/);
});

test("unknown pages render the custom not-found experience", async ({
  page,
}) => {
  const response = await page.goto("/en/this-page-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: /does not lead to a useful system/i }),
  ).toBeVisible();
});

for (const path of [
  "/en",
  "/en/projects/mentora",
  "/en/writing/infrastructure-changes-how-you-build-products",
  "/en/contact",
]) {
  test(`has no automatically detectable accessibility violations: ${path}`, async ({
    page,
  }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}
