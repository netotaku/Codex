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
      permissions: ["clipboard-read", "clipboard-write"],
    });
    const base = "http://127.0.0.1:" + server.port;
    p.setDefaultTimeout(3500);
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
    await p.goto(base + "/cookbook/#banana");
    await p.waitForSelector(".recipe-hero__credits");
    await p.fill("input[type=number]", "6");
    await p.check("input[value=plain]");
    await p.click("[type=submit]");
    await p.check("input[type=checkbox] >> nth=0");
    await p.click("#method-tab");
    assert((await p.innerText("ol")).includes("450g plain flour"));
    await p.click("#ingredients-tab");
    assert(await p.isChecked("input[type=checkbox] >> nth=0"));
    await p.click("[aria-controls=export-options]");
    await p.click("text=Copy text");
    assert(
      (await p.evaluate(() => navigator.clipboard.readText())).includes(
        "450g plain flour",
      ),
    );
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
    await p.emulateMedia({ media: "screen" });
    for (const path of ["/cookbook/cookies.html", "/", "/patterns/"]) {
      const response = await p.goto(base + path);
      assert.equal(response.status(), 200);
      assert.equal(await p.getAttribute("html", "data-theme"), "light");
      assert.equal((await p.innerText("footer a:last-child")).length, 7);
    }
    await p.waitForSelector("astro-island:not([ssr])");
    await p.click("#method-tab");
    await p.waitForSelector("#method-panel:visible");
    assert.deepEqual(errors, []);
    console.log("Browser interaction checks passed");
  } finally {
    await b.close();
  }
} finally {
  await server.stop();
}
