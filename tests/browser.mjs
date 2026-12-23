import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { preview } from "astro";
const server = await preview({ server: { host: "127.0.0.1", port: 8045 } });
try {
  const b = await chromium.launch({ channel: "chrome" });
  try {
    const p = await b.newPage({
      reducedMotion: "reduce",
    });
    const base = "http://127.0.0.1:" + server.port;
    p.setDefaultTimeout(3500);
    async function checkControls() {
      await p.evaluate(() => document.fonts.ready);
      const mismatches = await p.evaluate(() => {
        const height = parseFloat(getComputedStyle(document.documentElement)
          .getPropertyValue("--control-height"));
        return [...document.querySelectorAll("button, .field, .checkbox, .radio")]
          .filter(el => el.offsetWidth && (
            el.offsetHeight < height ||
            (el.matches("button, .field") && el.offsetHeight !== height) ||
            (el.matches(".button--icon") && el.offsetWidth !== height) ||
            el.scrollWidth > el.clientWidth + 1
          ))
          .map(el => [el.className, el.textContent.trim(), el.offsetHeight, el.scrollWidth, el.clientWidth]);
      });
      assert.deepEqual(mismatches, []);
    }
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.addInitScript(() => {
      Object.defineProperty(navigator, "wakeLock", {
        value: {
          async request() {
            const lock = new EventTarget();
            lock.release = async () => {
              lock.released = true;
              lock.dispatchEvent(new Event("release"));
            };
            return lock;
          },
        },
      });
    });
    await p.route("https://cdn.counter.dev/**", r => r.abort());
    await p.route("https://commons.wikimedia.org/**", (r) =>
      r.fulfill({
        json: {
          query: {
            pages: {
              1: {
                imageinfo: [
                  {
                    thumburl:
                      base +
                      "/cookbook/7E102EE4-5280-4E7F-BFA6-E18E8BBEAA16.png",
                    descriptionurl: "https://commons.wikimedia.org/",
                    extmetadata: { Artist: { value: "Example" } },
                  },
                ],
              },
            },
          },
        },
      }),
    );
    await p
      .context()
      .addCookies([
        { url: base + "/cookbook/", name: "recipe-theme", value: "dark" },
      ]);
    await p.goto(base + "/cookbook/");
    await p.waitForSelector("astro-island:not([ssr])");
    assert.equal(await p.getAttribute("html", "data-theme"), "dark");
    await p.click("#theme");
    await checkControls();
    await p.click("#wake-toggle");
    await p.waitForSelector("#wake-toggle[aria-pressed=true]");
    await p.click("#wake-toggle");
    await p.waitForSelector("#wake-toggle[aria-pressed=false]");
    await p.click("#healthy");
    await p.waitForSelector("#healthy[aria-pressed=true]");
    const choices = await p
      .locator("tbody a")
      .evaluateAll((as) => as.map((a) => a.hash));
    await p.click("#random-recipe");
    await p.waitForSelector("form");
    assert(choices.includes(new URL(p.url()).hash));
    await p.goBack();
    await p.waitForSelector("#healthy[aria-pressed=true]");
    await p.click('a[href="#healthy-1"]');
    await p.waitForSelector("dialog[open]");
    await p.click('[aria-label="Increase quantity"]');
    assert.equal(await p.inputValue('dialog input[type=number]'), "3");
    await p.keyboard.press("Escape");
    await p.waitForSelector("dialog", { state: "detached" });
    assert.equal(new URL(p.url()).hash, "#healthy");
    await p.setViewportSize({ width: 320, height: 568 });
    await p.goto(base + "/cookbook/#banana");
    await p.waitForSelector("dialog[open]");
    assert(await p.locator("dialog").evaluate(el => el.scrollWidth <= el.clientWidth));
    await p.click('[aria-controls="recipe-details"]');
    await checkControls();
    await p.waitForSelector("#recipe-details .facts");
    assert.equal(await p.locator("dialog figure").count(), 0);
    const info = await p.locator('[aria-controls="recipe-details"]').boundingBox();
    const submit = await p.locator("dialog [type=submit]").boundingBox();
    assert(info.x < submit.x && Math.abs(info.y - submit.y) < 3);
    await p.click('[aria-label="Close recipe details"]');
    assert(await p.isHidden("#recipe-details"));
    await p.fill("input[type=number]", "6");
    await p.check("input[value=plain]");
    await p.click("[type=submit]");
    await p.waitForSelector(".hero > .hero__photo");
    assert.equal(await p.locator("main .recipe img").count(), 0);
    assert.match(await p.innerText("footer .footer__credit"), /Example/);
    assert.equal(await p.getAttribute("footer .footer__credit", "href"), "https://commons.wikimedia.org/");
    const trail = p.locator(".navigation__trail");
    assert.deepEqual(await trail.locator("li").allTextContents(), ["Home", "Cookbook", "Banana bread"]);
    await p.waitForSelector(".navigation__trail--more");
    assert.match(await trail.evaluate(el => getComputedStyle(el).maskImage), /linear-gradient/);
    const folder = await p.locator(".navigation__folder").boundingBox();
    assert(await trail.evaluate(el => {
      el.scrollLeft = el.scrollWidth;
      return el.scrollLeft > 0 && el.clientHeight < 44 && document.documentElement.scrollWidth <= innerWidth;
    }));
    await p.waitForSelector(".navigation__trail--more", { state: "detached" });
    assert.deepEqual(await p.locator(".navigation__folder").boundingBox(), folder);
    assert(await p.isVisible("#info-panel .facts"));
    await checkControls();
    await p.click("#ingredients-tab");
    assert(await p.isHidden("#info-panel"));
    await p.setViewportSize({ width: 1280, height: 800 });
    await p.check("input[type=checkbox] >> nth=0");
    await p.click("#info-tab");
    assert(await p.isVisible("#info-panel .facts"));
    await p.click("#method-tab");
    await p.waitForSelector("#method-panel:visible");
    await checkControls();
    assert((await p.innerText("#method-panel ol")).includes("450g plain flour"));
    await p.click("#ingredients-tab");
    assert(await p.isChecked("input[type=checkbox] >> nth=0"));
    await p.click("[aria-controls=export-options]");
    await checkControls();
    const exportRows = await p.locator(".recipe__controls--export button")
      .evaluateAll(buttons => buttons.map(button => button.offsetTop));
    assert.equal(new Set(exportRows).size, 1);
    assert.deepEqual(await p.locator("#export-options button").allInnerTexts(), [
      "Print A4", "Print narrow", "Export receipt image",
    ]);
    const [file] = await Promise.all([
      p.waitForEvent("download"),
      p.click("text=Export receipt image"),
    ]);
    assert.equal(readFileSync(await file.path()).readUInt32BE(16), 384);
    await p.evaluate(() => (window.print = () => {}));
    await p.click("text=Print narrow");
    await p.emulateMedia({ media: "print" });
    assert(
      Math.abs(
        (await p.locator("main").evaluate((el) => el.offsetWidth)) - 181,
      ) < 1,
    );
    assert(await p.isVisible("#method-panel"));
    assert(await p.isVisible("#info-panel .facts"));
    await p.emulateMedia({ media: "screen" });
    await p.emulateMedia({ reducedMotion: "no-preference" });
    await p.click(".navigation__index");
    await p.waitForSelector(".catalogue");
    await p.waitForFunction(() =>
      Math.abs(document.querySelector("#recipe-index").getBoundingClientRect().top) < 1,
      null, { timeout: 250 },
    );
    await p.click('a[href="#healthy-1"]');
    await p.click('dialog [type="submit"]');
    await p.waitForSelector("#info-panel");
    await p.goBack();
    await p.waitForSelector(".catalogue");
    await p.waitForFunction(() =>
      Math.abs(document.querySelector("#recipe-index").getBoundingClientRect().top) < 1,
      null, { timeout: 250 },
    );
    assert.equal(await p.locator(".hero__photo, .footer__credit").count(), 0);
    for (const path of ["/privacy/", "/"]) {
      const response = await p.goto(base + path);
      assert.equal(response.status(), 200);
      if (path === "/privacy/") {
        assert.deepEqual(await p.locator(".navigation__trail li").allTextContents(), ["Home", "Privacy and cookies"]);
        assert.equal(await p.locator("h1").count(), 1);
      }
      assert.equal(await p.getAttribute("html", "data-theme"), "light");
      assert.equal((await p.innerText("footer a:last-child")).length, 7);
    }
    await p.goto(base + "/cookbook/cookies.html");
    await p.waitForURL(base + "/privacy/");
    assert.deepEqual(errors, []);
    console.log("Browser interaction checks passed");
  } finally {
    await b.close();
  }
} finally {
  await server.stop();
}
