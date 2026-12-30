import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

/** Opens a page as if from a link on the site, which skips the redirect home. */
async function open(page: Page, path: string) {
  await page.goto(path, {
    waitUntil: "networkidle",
    referer: "http://localhost:4173/",
  });
}

for (const path of ["/", "/office-supplies"]) {
  test(`${path} has no accessibility violations or script errors`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    await open(page, path);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
    expect(errors).toEqual([]);
  });

  test(`${path} never scrolls sideways`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await open(page, path);
    const width = await page.evaluate(
      () => document.documentElement.scrollWidth,
    );
    expect(width).toBeLessThanOrEqual(320);
  });
}

test("navigation reaches the contact section from another page", async ({
  page,
}) => {
  await open(page, "/office-supplies");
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
  expect(html).toContain("CLCVAEQ9MCB4");
  expect(html).toContain('name="description"');
  const supplies = await (await request.get("/office-supplies")).text();
  expect(supplies).toContain("If your office needs it, ask us");
});

test("chip can be switched between devices", async ({ page }) => {
  await open(page, "/");
  await page.getByText("New chip", { exact: true }).click();
  await expect(page.getByLabel("New chip")).toBeChecked();
  await page.getByText("Original chip", { exact: true }).click();
  await expect(page.getByLabel("Original chip")).toBeChecked();
});

test("choosing a service changes the email", async ({ page }) => {
  await open(page, "/");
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
    await open(page, path);
    const links = page.getByRole("link", { name: "Email a request" });
    await expect(links).toHaveCount(2);
    const href = decodeURIComponent(
      (await links.first().getAttribute("href")) ?? "",
    );
    expect(href).toContain("The brand and product code of each item:");
  }
});

test("email buttons offer webmail and copying", async ({ page }) => {
  await open(page, "/");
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
  await open(page, "/no-such-page");
  await expect(
    page.getByRole("heading", { name: "Page not found" }),
  ).toBeVisible();
});

test("unknown addresses never load the homepage first", async ({ request }) => {
  const html = await (await request.get("/no-such-page")).text();
  expect(html).toContain("Page not found");
  expect(html).not.toContain("Office supplies for public agencies");
});

test("titles start with the company name", async ({ page }) => {
  for (const path of ["/", "/office-supplies", "/no-such-page"]) {
    await open(page, path);
    await expect(page).toHaveTitle(/^AVS Consultants( LLC)? \| /);
  }
});

for (const path of ["/office-supplies", "/#technology", "/no-such-page"]) {
  test(`entering at ${path} redirects to the homepage`, async ({ page }) => {
    // The redirect can interrupt this navigation, so wait only for its start.
    await page.goto(path, { waitUntil: "commit" });
    await expect(page).toHaveURL("/");
    await expect(
      page.getByRole("heading", {
        name: "Office supplies for public agencies",
      }),
    ).toBeInViewport();
  });
}

test("a link from another site opens the page it points to", async ({
  page,
}) => {
  await page.goto("/office-supplies", {
    waitUntil: "networkidle",
    referer: "https://www.google.com/",
  });
  await expect(page).toHaveURL("/office-supplies");
  await expect(
    page.getByRole("heading", { name: "If your office needs it, ask us" }),
  ).toBeVisible();
});

test("section links work before the scripts load", async ({ page }) => {
  await page.route(/\/assets\/.*\.js/, (route) => route.abort());
  await page.goto("/");
  await page.getByRole("link", { name: "Contact", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Tell us what you need" }),
  ).toBeInViewport();
  await expect(page).toHaveURL("/#contact");
});

test("reloading and going back keep the current page", async ({ page }) => {
  const heading = page.getByRole("heading", {
    name: "If your office needs it, ask us",
  });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.getByRole("link", { name: "Supplies", exact: true }).click();
  await expect(heading).toBeVisible();
  await page.reload({ waitUntil: "networkidle" });
  await expect(page).toHaveURL("/office-supplies");
  await expect(heading).toBeVisible();
  await page.goto("about:blank");
  await page.goBack({ waitUntil: "networkidle" });
  await expect(page).toHaveURL("/office-supplies");
  await expect(heading).toBeVisible();
});

test("a site link opened in a new tab keeps its page", async ({
  page,
  context,
}) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const opened = context.waitForEvent("page");
  await page
    .getByRole("link", { name: "Supplies", exact: true })
    .click({ modifiers: ["ControlOrMeta"] });
  const tab = await opened;
  await tab.waitForLoadState("networkidle");
  await expect(tab).toHaveURL("/office-supplies");
});

test("typing a section address while on the site redirects to the homepage", async ({
  page,
}) => {
  for (const path of ["/", "/office-supplies"]) {
    await open(page, path);
    // Like the address bar, this changes the hash without loading a page.
    await page.evaluate(() => {
      location.hash = "technology";
    });
    await expect(page).toHaveURL("/");
    await expect(
      page.getByRole("heading", {
        name: "Office supplies for public agencies",
      }),
    ).toBeInViewport();
  }
});

test("section links, reloading and going back keep the section", async ({
  page,
}) => {
  const heading = page.getByRole("heading", { name: "We also do technology" });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.getByRole("link", { name: "Technology", exact: true }).click();
  await expect(page).toHaveURL("/#technology");
  await expect(heading).toBeInViewport();
  await page.reload({ waitUntil: "networkidle" });
  await expect(page).toHaveURL("/#technology");
  await page.getByRole("link", { name: "Contact", exact: true }).click();
  await expect(page).toHaveURL("/#contact");
  await page.goBack();
  await expect(page).toHaveURL("/#technology");
});

test("the skip link stays on the current page", async ({ page }) => {
  await open(page, "/office-supplies");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/office-supplies#main");
  await page.waitForLoadState("networkidle");
  await expect(page).toHaveURL("/office-supplies#main");
});
