import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("homepage establishes the positioning and exposes primary navigation", async ({
  page,
}) => {
  await page.goto("/tr");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Problemini anlar",
  );
  await expect(
    page.getByText("Ürün Odaklı Full-Stack Geliştirici", { exact: true }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Seçili projeleri gör" }).click();
  await expect(page).toHaveURL(/\/tr\/projects$/);
});

test("theme selection is remembered", async ({ page }) => {
  await page.goto("/tr");
  const before = await page.locator("html").getAttribute("data-theme");
  await page.getByRole("button", { name: /Renk teması:/ }).click();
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
  await page.goto("/tr");
  await expect
    .poll(() => page.locator("html").getAttribute("data-command-palette-ready"))
    .toBe("true");
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog", { name: "Nereye gitmek istersin?" });
  await expect(dialog).toBeVisible();
  await dialog
    .getByPlaceholder("Sayfa, proje ve yazılarda ara")
    .fill("Mentora");
  await expect(dialog.getByRole("link", { name: /Mentora/ })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("project case study exposes overview and technical deep dive in the document", async ({
  page,
}) => {
  await page.goto("/tr/projects/mentora");
  await expect(
    page.getByRole("heading", { level: 1, name: "Mentora" }),
  ).toBeVisible();
  await expect(
    page.getByText("Teknik detaylar", { exact: true }).first(),
  ).toBeVisible();
  await expect(page.getByText("Bağlantı paylaşılmadı")).toBeVisible();
});

test("writing filters use shareable query parameters and provide a reset", async ({
  page,
}) => {
  await page.goto("/tr/writing");
  await page
    .getByRole("searchbox", { name: "Yazılarda ara" })
    .fill("not-a-real-topic");
  await page.getByRole("button", { name: "Filtreleri uygula" }).click();
  await expect(page).toHaveURL(/q=not-a-real-topic/);
  await expect(
    page.getByRole("heading", { name: "Bu filtrelerle eşleşen yazı yok." }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Tüm filtreleri temizle" }).click();
  await expect(page.getByText("Bu görünümde 1 yazı var.")).toBeVisible();
});

test("contact and comment forms expose accessible client-side validation", async ({
  page,
}) => {
  await page.goto("/tr/contact");
  await page.getByRole("button", { name: "Talebi gönder" }).click();
  await expect(
    page.getByText("Lütfen işaretli alanları kontrol et.", { exact: true }),
  ).toBeVisible();

  await page.goto("/tr/writing/infrastructure-changes-how-you-build-products");
  const writeComment = page.getByRole("button", { name: "Yorum yaz" });
  if (await writeComment.isVisible()) await writeComment.click();
  await page.getByRole("button", { name: "İnceleme için gönder" }).click();
  await expect(
    page.getByText("İşaretli alanları kontrol et.", { exact: true }),
  ).toBeVisible();
});

test("locale negotiation redirects unavailable English requests to Turkish", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL(/\/tr$/);
  await page.goto("/en/projects");
  await expect(page).toHaveURL(/\/tr\/projects$/);
});

test("unknown pages render the custom not-found experience", async ({
  page,
}) => {
  const response = await page.goto("/tr/this-page-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: /faydalı bir sisteme çıkmıyor/i }),
  ).toBeVisible();
});

for (const path of [
  "/tr",
  "/tr/projects/mentora",
  "/tr/writing/infrastructure-changes-how-you-build-products",
  "/tr/contact",
]) {
  test(`has no automatically detectable accessibility violations: ${path}`, async ({
    page,
  }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}
