import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

const routes = ["/", "/resume", "/writing", "/speaking", "/projects", "/does-not-exist"]
const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]

for (const scheme of ["light", "dark"] as const) {
  test.describe(`${scheme} mode`, () => {
    test.beforeEach(async ({ page }) => {
      if (scheme === "dark") await page.addInitScript(() => localStorage.setItem("theme", "dark"))
    })

    for (const route of routes) {
      test(`${route} has no axe violations`, async ({ page }) => {
        await page.goto(route)
        await expect(page.locator("h1")).toBeVisible()
        const { violations } = await new AxeBuilder({ page }).withTags(tags).analyze()
        expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([])
      })
    }
  })
}

test("light by default; the toggle switches to dark and the choice persists", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" })
  await page.goto("/")
  const html = page.locator("html")
  await expect(html).not.toHaveClass(/dark/)
  const toggle = page.getByRole("button", { name: "Dark mode" })
  await expect(toggle).toHaveAttribute("aria-pressed", "false")
  await toggle.click()
  await expect(html).toHaveClass(/dark/)
  await expect(toggle).toHaveAttribute("aria-pressed", "true")
  await page.reload()
  await expect(html).toHaveClass(/dark/)
  await page.getByRole("button", { name: "Dark mode" }).click()
  await page.reload()
  await expect(html).not.toHaveClass(/dark/)
})

test("every page sets its own title", async ({ page }) => {
  const titles = new Set<string>()
  for (const route of routes) {
    await page.goto(route)
    titles.add(await page.title())
  }
  expect(titles.size).toBe(routes.length)
})

test("skip link moves focus to main content", async ({ page }) => {
  await page.goto("/resume")
  // Wait for React to render the page before tabbing, or Tab can land before the skip link exists.
  await expect(page.locator("h1")).toBeVisible()
  await page.keyboard.press("Tab")
  const skip = page.getByRole("link", { name: "Skip to content" })
  await expect(skip).toBeFocused()
  await skip.press("Enter")
  await expect(page.locator("main")).toBeFocused()
})

test("mobile menu opens as a dialog, closes on Escape, and navigates", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile menu only")
  await page.goto("/")
  const open = page.getByRole("button", { name: "Open menu" })
  await open.click()
  const dialog = page.getByRole("dialog")
  await expect(dialog).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(open).toBeFocused()

  await open.click()
  await dialog.getByRole("link", { name: "Writing" }).click()
  await expect(page).toHaveURL(/\/writing$/)
  await expect(dialog).toBeHidden()
})

test("axe scan of the open mobile menu", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile menu only")
  await page.goto("/")
  await page.getByRole("button", { name: "Open menu" }).click()
  await expect(page.getByRole("dialog")).toBeVisible()
  const { violations } = await new AxeBuilder({ page }).withTags(tags).analyze()
  expect(violations.map((v) => v.id)).toEqual([])
})

test("LinkedIn video loads nothing from LinkedIn until played", async ({ page }) => {
  const linkedInRequests: string[] = []
  page.on("request", (req) => {
    if (new URL(req.url()).hostname.endsWith("linkedin.com")) linkedInRequests.push(req.url())
  })
  // Don't hit LinkedIn from CI; just confirm the iframe points there.
  await page.route("**/*linkedin.com/**", (route) => route.fulfill({ body: "" }))
  await page.goto("/")
  const play = page.getByRole("button", { name: /Play video: SPL It Out: Agent Observability/ })
  await expect(play).toBeVisible()
  expect(linkedInRequests).toEqual([])
  await play.click()
  await expect(page.locator('iframe[src*="linkedin.com/embed/feed/update/urn:li:activity:7511122699700785153"]')).toBeVisible()
})
