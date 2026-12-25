const assert = require("node:assert/strict");
const { existsSync, mkdirSync } = require("node:fs");
const { extname, join, resolve, sep } = require("node:path");
const bundled = process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES;
const { chromium } = require(bundled ? join(bundled, "playwright") : "playwright");

const dist = resolve(__dirname, "../dist");
const fixture = "http://localhost:3000/";
const mime = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".css": "text/css", ".webp": "image/webp", ".png": "image/png",
  ".jpg": "image/jpeg", ".woff2": "font/woff2", ".txt": "text/plain"
};
const screenshots = process.env.HLG_SCREENSHOT_DIR;

async function serveFixture(page) {
  await page.route(fixture + "**", async (route) => {
    const pathname = new URL(route.request().url()).pathname;
    const file = resolve(dist, "." + (pathname === "/" ? "/index.html" : pathname));
    if (!file.startsWith(dist + sep) || !existsSync(file)) {
      return route.fulfill({ status: 404, body: "Fixture file not found." });
    }
    return route.fulfill({ path: file, contentType: mime[extname(file)] });
  });
}

async function createPage(browser, options = {}) {
  const page = await browser.newPage({ reducedMotion: "reduce", ...options });
  await serveFixture(page);
  page.setDefaultTimeout(7000);
  return page;
}

async function testLayout(browser) {
  const page = await createPage(browser);
  for (const width of [320, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(fixture);
    await page.evaluate(() => document.fonts.ready);
    const dimensions = await page.evaluate(() => ({
      width: document.documentElement.scrollWidth,
      hero: document.querySelector(".hero-image").naturalWidth
    }));
    assert.equal(dimensions.width, width, "Horizontal overflow at viewport " + width);
    assert.ok(dimensions.hero > 0);
    const frames = await page.locator("img[data-frame]").all();
    assert.equal(frames.length, 12);
    for (const frame of frames) {
      await frame.scrollIntoViewIfNeeded();
      const snapshot = await frame.evaluate(async (img) => {
        await img.decode();
        return {
          naturalWidth: img.naturalWidth,
          visibleWidth: img.getBoundingClientRect().width,
          source: img.currentSrc,
          position: getComputedStyle(img).objectPosition
        };
      });
      assert.ok(snapshot.naturalWidth > 0 && snapshot.visibleWidth > 0, snapshot.source);
      assert.ok(snapshot.source.endsWith(".webp"), snapshot.source);
      assert.match(snapshot.position, /^\d+(?:\.\d+)?% \d+(?:\.\d+)?%$/);
    }
    if (width === 390) {
      assert.match(await page.locator(".hero-image").evaluate(img => img.currentSrc), /v-halong-sunset-720\.webp$/);
    }
    if (screenshots && [390, 1440].includes(width)) {
      mkdirSync(screenshots, { recursive: true });
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: join(screenshots, "harold-hero-" + width + ".png") });
      await page.locator("#core").scrollIntoViewIfNeeded();
      await page.screenshot({ path: join(screenshots, "harold-core-" + width + ".png") });
      await page.locator("#visit-plan").scrollIntoViewIfNeeded();
      await page.screenshot({ path: join(screenshots, "harold-visit-" + width + ".png") });
      await page.locator("#journeys").scrollIntoViewIfNeeded();
      await page.screenshot({ path: join(screenshots, "harold-journeys-" + width + ".png") });
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(fixture);
  await page.getByRole("button", { name: "Open menu" }).click();
  assert.equal(await page.locator("#site-nav").isVisible(), true);
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("#site-nav").isVisible(), false);
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.locator("#site-nav").getByRole("link", { name: "Interpreter", exact: true }).click();
  assert.equal(await page.locator("#site-nav").isVisible(), false);
  assert.equal(await page.locator('#site-nav a[href="#interpreting"]').getAttribute("aria-current"), "location");
  await page.close();

  const retina = await createPage(browser, {viewport:{width:390,height:844},deviceScaleFactor:2});
  await retina.goto(fixture);
  const hero = retina.locator(".hero-image");
  await hero.evaluate(img => img.decode());
  assert.match(await hero.evaluate(img => img.currentSrc), /v-halong-sunset-1600\.webp$/);
  await retina.close();
}

async function testJourneysAndInquiry(browser) {
  const page = await createPage(browser, { viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(fixture);
  assert.match(await page.title(), /Business Trips, Cars & Interpreters in Vietnam/);
  await page.getByRole("link", { name: "See a sample visit", exact: true }).click();
  assert.match(page.url(), /#visit-plan$/);
  await page.getByRole("link", { name: "Share my product list", exact: true }).click();
  assert.equal(await page.locator('[name="service"]').inputValue(), "Remote product sourcing");
  await page.getByRole("textbox", { name: "Your name" }).fill("Overseas buyer");
  await page.getByRole("textbox", { name: /Products and specifications/ }).fill("Printed kraft packaging");
  await page.getByRole("textbox", { name: "Company", exact: true }).fill("Sample Imports");
  await page.getByRole("textbox", { name: "Target quantity" }).fill("500 boxes");
  await page.getByRole("textbox", { name: "Destination market" }).fill("Netherlands");
  await page.getByRole("button", { name: "Review my inquiry" }).click();
  const remoteDraft = await page.getByRole("textbox", { name: "Prepared inquiry" }).inputValue();
  assert.match(remoteDraft, /Remote product sourcing/i);
  assert.match(remoteDraft, /Products and specifications: Printed kraft packaging/);
  assert.match(remoteDraft, /Target quantity: 500 boxes/);
  assert.match(remoteDraft, /Destination market: Netherlands/);
  await page.getByRole("button", { name: "Close inquiry" }).click();
  await page.getByRole("link", { name: "Ask about inspection or freight" }).click();
  assert.equal(await page.locator('[name="service"]').inputValue(), "Sample, inspection and freight coordination");
  assert.equal(await page.getByRole("textbox", { name: /Support you need/ }).isVisible(), true);
  await page.getByRole("link", { name: "Plan a factory visit", exact: true }).click();
  assert.equal(await page.locator('[name="service"]').inputValue(), "Business visit and introductions");
  await page.getByRole("link", { name: "Plan a pickup" }).click();
  assert.equal(await page.locator("#procurement-fields").isVisible(), false);
  await page.getByRole("button", { name: "Review my inquiry" }).click();
  const transferDraft = await page.getByRole("textbox", { name: "Prepared inquiry" }).inputValue();
  assert.doesNotMatch(transferDraft, /500 boxes|Sample Imports|Netherlands/);
  await page.getByRole("button", { name: "Close inquiry" }).click();
  assert.equal(await page.locator(".journey-card:visible").count(), 5);
  await page.getByRole("button", { name: "A few hours or a day" }).click();
  assert.equal(await page.locator(".journey-card:visible").count(), 2);
  await page.getByLabel("Destination", { exact: true }).selectOption("sa-pa");
  assert.equal(await page.locator(".journey-card:visible").count(), 0);
  await page.getByRole("button", { name: "Show all journeys" }).click();
  assert.equal(await page.locator(".journey-card:visible").count(), 5);
  await page.getByRole("button", { name: "Multi-day", exact: true }).click();
  assert.equal(await page.locator(".journey-card:visible").count(), 4);
  await page.getByRole("button", { name: "All journeys" }).click();
  await page.locator('.route-line [data-stop="sa-pa"]').click();
  assert.equal(await page.getByLabel("Destination", { exact: true }).inputValue(), "sa-pa");
  assert.equal(await page.locator(".journey-card:visible").count(), 1);
  assert.equal(await page.locator('.route-line [data-stop="sa-pa"]').getAttribute("aria-pressed"), "true");
  await page.locator('.route-line [data-stop="all"]').click();
  assert.equal(await page.locator(".journey-card:visible").count(), 5);

  for (const [link, service, detail] of [
    ["Ask for a car", "Private car and driver", /Pickup, stops and drop-off/],
    ["Ask for an interpreter", "Interpreting for meetings and visits", /Languages and subject/]
  ]) {
    await page.getByRole("link", { name: link, exact: true }).click();
    assert.equal(await page.locator('[name="service"]').inputValue(), service);
    assert.equal(await page.getByRole("textbox", { name: detail }).isVisible(), true);
    assert.equal(await page.locator("#also-needed label:visible").count(), 3);
  }
  await page.getByRole("checkbox", { name: "Car with a driver" }).check();
  await page.getByRole("checkbox", { name: "Airport pickup" }).check();
  await page.getByRole("button", { name: "Review my inquiry" }).click();
  assert.match(await page.getByRole("textbox", { name: "Prepared inquiry" }).inputValue(), /interpreting for meetings and visits[\s\S]*Also needed: car with a driver, airport pickup/);
  await page.getByRole("button", { name: "Close inquiry" }).click();
  await page.getByRole("link", { name: "Share my product list", exact: true }).click();
  assert.equal(await page.locator("#also-needed").isVisible(), false);
  await page.getByRole("button", { name: "Review my inquiry" }).click();
  assert.doesNotMatch(await page.getByRole("textbox", { name: "Prepared inquiry" }).inputValue(), /Also needed/);
  await page.getByRole("button", { name: "Close inquiry" }).click();

  const expected = [
    ["A Taste of Hanoi", "food", 3], ["Rivers & Rice Fields", "ninh-binh", 4],
    ["City, Country & Bay", "north-loop", 3], ["Hanoi, In Detail", "hanoi", 3],
    ["Northern Vietnam, Slowly", "ten-days", 10]
  ];
  for (const [title, key, stops] of expected) {
    await page.getByRole("button", { name: "View itinerary for " + title, exact: true }).click();
    assert.equal(await page.locator("#tour-title").innerText(), title);
    assert.equal(await page.locator("#tour-days>div").count(), stops);
    assert.equal(await page.locator("#tour-highlights li").count(), 3);
    assert.equal(new URL(await page.locator("#tour-link").getAttribute("href")).searchParams.get("journey"), key);
    await page.keyboard.press("Escape");
  }
  await page.goto(fixture + "?journey=ten-days");
  assert.equal(await page.locator("#tour-title").innerText(), "Northern Vietnam, Slowly");
  await page.getByRole("link", { name: "Plan this itinerary" }).click();
  assert.equal(await page.locator('[name="service"]').inputValue(), "Custom private trip");
  assert.match(await page.locator("#chosen-route").innerText(), /Northern Vietnam, Slowly/);
  await page.getByRole("textbox", { name: "Your name" }).fill("Sample traveler");
  await page.getByRole("textbox", { name: /What should I know/ }).fill("Keep this visitor note");
  await page.getByRole("button", { name: "Review my inquiry" }).click();
  let draft = await page.getByRole("textbox", { name: "Prepared inquiry" }).inputValue();
  assert.match(draft, /Preferred itinerary: Northern Vietnam, Slowly/);
  assert.match(draft, /Keep this visitor note/);
  await page.getByRole("button", { name: "Edit details" }).click();
  assert.equal(await page.getByRole("textbox", { name: /What should I know/ }).inputValue(), "Keep this visitor note");

  await page.getByRole("link", { name: "Scope my business visit" }).click();
  assert.equal(await page.locator("#chosen-route").isVisible(), false);
  await page.getByRole("textbox", { name: /Industry or visit goal/ }).fill("Furniture sourcing");
  await page.getByRole("textbox", { name: /Travel dates/ }).fill("12–18 April");
  await page.getByRole("spinbutton", { name: /Travelers/ }).fill("3");
  await page.getByRole("textbox", { name: /Budget range/ }).fill("USD 900 total");
  await page.getByRole("checkbox", { name: "My dates are flexible" }).check();
  await page.getByRole("button", { name: "Review my inquiry" }).click();
  draft = await page.getByRole("textbox", { name: "Prepared inquiry" }).inputValue();
  assert.match(draft, /Furniture sourcing/);
  assert.match(draft, /USD 900 total/);
  assert.match(draft, /Travel dates are flexible/);
  const email = await page.getByRole("link", { name: "Open email draft" }).getAttribute("href");
  assert.match(email, /^mailto:haroldcontract@gmail.com\?/);
  assert.match(decodeURIComponent(email), /Business visit and introductions · 12–18 April/);
  assert.match(await page.locator("#send-whatsapp").getAttribute("href"), /^https:\/\/wa.me\/447462522308\?text=/);
  await page.getByRole("button", { name: "Copy inquiry" }).click();
  await page.getByText(/Inquiry copied|Inquiry selected/).waitFor();
  await page.getByRole("button", { name: "Close inquiry" }).click();
  await page.getByRole("link", { name: "Plan a pickup" }).click();
  assert.equal(await page.getByRole("textbox", { name: /Flight and drop-off/ }).inputValue(), "");
  await page.getByRole("textbox", { name: "Your name" }).fill("   ");
  await page.getByRole("button", { name: "Review my inquiry" }).click();
  assert.equal(await page.locator("#inquiry-dialog").isVisible(), false);
  await page.goto(fixture + "?journey=constructor");
  assert.equal(await page.locator("#tour-dialog").isVisible(), false);
  assert.deepEqual(errors, []);
  await page.close();
}

async function testContactAndNoScript(browser) {
  const page = await createPage(browser);
  await page.addInitScript(() => {
    Object.defineProperty(window, "businessContact", {
      set() {},
      get() {
        return {
          whatsappNumber: "+12025550123", instagramHandle: "test.vietnam",
          facebookUrl: "https://www.facebook.com/test.vietnam", email: "hello@example.com"
        };
      }
    });
  });
  await page.goto(fixture);
  for (const href of await page.locator('a[data-channel="facebook"]').evaluateAll(links => links.map(link => link.getAttribute("href")))) {
    assert.equal(href, "https://www.facebook.com/test.vietnam");
  }
  for (const href of await page.locator('a[data-channel="instagram"]').evaluateAll(links => links.map(link => link.getAttribute("href")))) {
    assert.equal(href, "https://www.instagram.com/test.vietnam/");
  }
  assert.equal(await page.getByRole("link", { name: "Harold on Instagram" }).isVisible(), true);
  assert.equal(await page.getByRole("link", { name: "Instagram @mhung.ng" }).isVisible(), true);
  await page.getByRole("textbox", { name: "Your name" }).fill("Sample traveler");
  await page.locator('[name="service"]').selectOption("Private guide");
  await page.getByRole("button", { name: "Review my inquiry" }).click();
  assert.match(await page.getByRole("link", { name: "Continue to WhatsApp" }).getAttribute("href"), /^https:\/\/wa.me\/12025550123\?text=/);
  await page.close();

  const noScript = await createPage(browser, { javaScriptEnabled: false });
  await noScript.goto(fixture);
  assert.equal(await noScript.getByRole("button", { name: "Review my inquiry" }).isEnabled(), false);
  assert.equal(await noScript.getByRole("link", { name: "email Harold directly" }).getAttribute("href"), "mailto:haroldcontract@gmail.com");
  await noScript.close();
}

(async () => {
  const executablePath = process.env.HLG_CHROMIUM;
  const browser = await chromium.launch(executablePath ? { executablePath } : {});
  try {
    await testLayout(browser);
    await testJourneysAndInquiry(browser);
    await testContactAndNoScript(browser);
    console.log("Passed: 72 decoded image layouts at 6 widths, responsive phone assets at 1×/2×, menu and navigation, destination filters, 5 shareable itineraries, itinerary handoff, car, interpreter and combined requests, remote sourcing, freight, factory visits and airport requests, validation, edit, copy, email, configured WhatsApp/social links and no-JavaScript fallback.");
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
