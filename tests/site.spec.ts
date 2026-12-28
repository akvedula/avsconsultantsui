import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

for (const path of ["/", "/office-supplies"]) {
  test(`${path} has no accessibility violations or script errors`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    await page.goto(path, { waitUntil: "networkidle" });
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
    expect(errors).toEqual([]);
  });

  test(`${path} never scrolls sideways`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto(path);
    const width = await page.evaluate(
      () => document.documentElement.scrollWidth,
    );
    expect(width).toBeLessThanOrEqual(320);
  });
}

test("navigation reaches the contact section from another page", async ({
  page,
}) => {
  await page.goto("/office-supplies", { waitUntil: "networkidle" });
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Contact" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Tell us what you need" }),
  ).toBeInViewport();
});

test("content is in the HTML without JavaScript", async ({ request }) => {
  const html = await (await request.get("/")).text();
  expect(html).toContain("ASIC verification");
  expect(html).toContain('name="description"');
  const supplies = await (await request.get("/office-supplies")).text();
  expect(supplies).toContain("If your office needs it, ask us");
});

test("chip can be switched between devices", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.getByText("New chip", { exact: true }).click();
  await expect(page.getByLabel("New chip")).toBeChecked();
  await page.getByText("Original chip", { exact: true }).click();
  await expect(page.getByLabel("Original chip")).toBeChecked();
});

test("choosing a service changes the email", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.getByRole("radio", { name: "Web design" }).check({
    force: true,
  });
  await expect(
    page.getByText("What visitors should be able to do"),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Write the email" }),
  ).toHaveAttribute("href", /subject=Web%20design%20enquiry/);
});

test("a supply request asks for the brand and product code", async ({
  page,
}) => {
  for (const path of ["/", "/office-supplies"]) {
    await page.goto(path);
    const links = page.getByRole("link", { name: "Email a request" });
    await expect(links).toHaveCount(2);
    const href = decodeURIComponent(
      (await links.first().getAttribute("href")) ?? "",
    );
    expect(href).toContain("The brand and product code of each item:");
  }
});

test("email buttons offer webmail and copying", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const button = page.getByRole("link", { name: "Email a request" }).first();
  await button.click();
  const dialog = page.getByRole("dialog", { name: "How do you send email?" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("link", { name: "Gmail" })).toHaveAttribute(
    "href",
    /^https:\/\/mail\.google\.com\/.*avsconsultantsllc/,
  );
  await expect(dialog.getByRole("link", { name: "Outlook" })).toBeVisible();
  await expect(dialog.getByRole("link", { name: "Mail app" })).toHaveAttribute(
    "href",
    /^mailto:/,
  );
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(button).toBeFocused();
});

test("unknown addresses show the not found page", async ({ page }) => {
  await page.goto("/no-such-page");
  await expect(
    page.getByRole("heading", { name: "Page not found" }),
  ).toBeVisible();
});
