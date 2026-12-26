// Run with Playwright and Chrome available. No saved authentication state or bypass tokens.
const { chromium } = require("playwright"),
  fs = require("fs"),
  assert = require("assert/strict");
assert.ok(
  !process.argv[2] || ["--hosted", "--production"].includes(process.argv[2]),
  "Use --hosted for the protected preview or --production for the live site",
);
require("tsx/cjs");
const { primaryProjects } = require("../src/portfolio.ts");
const local = !process.argv[2];
const production = process.argv[2] === "--production";
const site = production
  ? "https://portfolio-rust-beta-40.vercel.app"
  : local
    ? "https://portfolio.test"
    : "https://portfolio-cpanzmfmg-suhamas-projects.vercel.app";
const out =
  "build/presentation-check/" +
  (production ? "production" : local ? "local" : "hosted") +
  "/";
fs.mkdirSync(out, { recursive: true });
async function setup(p) {
  if (local && !p.url().startsWith(site))
    await p.route("**/*", (r) => {
      const u = new URL(r.request().url());
      const file = "dist" + (u.pathname === "/" ? "/index.html" : u.pathname);
      return u.origin === site && fs.existsSync(file)
        ? r.fulfill({ path: file })
        : r.abort();
    });
  p.setDefaultTimeout(12000);
  await p.goto(site + "/", { waitUntil: "domcontentloaded", timeout: 60000 });
  await p.waitForSelector(".hero-copy");
  await p.evaluate(() => document.fonts.ready);
}
(async () => {
  const b = await chromium.launch({
    channel: "chrome",
    headless: local || production,
  });
  try {
    const ctx = await b.newContext({ hasTouch: true });
    const p = await ctx.newPage();
    if (!local) {
      await p.goto(site, { waitUntil: "domcontentloaded", timeout: 90000 });
      if (!production) console.log("Waiting for Vercel sign-in");
      await p.waitForSelector(".hero-copy", {
        timeout: production ? 30000 : 420000,
      });
      assert.equal(new URL(p.url()).origin, site);
      if (production) {
        const res = await ctx.request.get(site + "/", { maxRedirects: 0 });
        assert.equal(res.status(), 200);
        assert.doesNotMatch(
          res.headers()["x-robots-tag"] || "",
          /noindex|nofollow/i,
        );
        assert.doesNotMatch(await res.text(), /noindex/i);
        assert.equal(
          await p.locator("link[rel=canonical]").getAttribute("href"),
          site + "/",
        );
        for (const path of [
          "robots.txt",
          "sitemap.xml",
          "social-preview.jpg",
        ]) {
          const asset = await ctx.request.get(site + "/" + path);
          assert.equal(asset.status(), 200);
          assert.ok(
            (await asset.body()).equals(fs.readFileSync("dist/" + path)),
            path,
          );
        }
      }
      for (const path of [
        "/api/chat-recruiter",
        "/api/match-jd",
        "/Suhama_Mustafa_AI_Engineer.pdf",
        "/Suhama_Mustafa_Full_Stack_CV.pdf",
        "/private/Suhama_Mustafa_AI_Engineer.pdf",
        "/private/Suhama_Mustafa_Full_Stack_CV.pdf",
      ]) {
        for (const method of path.startsWith("/api/")
          ? ["GET", "POST"]
          : ["GET"]) {
          const r = await ctx.request.fetch(site + path, {
            method,
            maxRedirects: 0,
          });
          console.log(path, method, r.status());
          assert.equal(r.status(), 404);
        }
      }
    }
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.name));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push("console error");
    });
    const l = (s) => p.locator(s),
      click = (s) => l(s).click(),
      wait = (n) => p.waitForTimeout(n);
    const count = async (s, n) => assert.equal(await l(s).count(), n, s);
    const ids = [
      "home",
      "about",
      "experience",
      "projects",
      "research",
      "manuscripts",
      "skills",
      "education",
      "competitions",
      "writing",
      "contact",
    ];
    for (const [width, height] of [
      [390, 844],
      [768, 1024],
      [1440, 900],
    ]) {
      await p.setViewportSize({ width, height });
      await p.emulateMedia({
        reducedMotion: width === 1440 ? "no-preference" : "reduce",
      });
      await setup(p);
      const shot = async (id) => {
        await wait(width === 1440 ? 600 : 180);
        await p.screenshot({
          path: out + width + "-" + id + ".jpg",
          quality: 87,
        });
        const diff = await p.evaluate(() => {
          let m = document.querySelector("main");
          return [
            m.scrollWidth - m.clientWidth,
            m.scrollHeight - m.clientHeight,
            document.documentElement.scrollHeight - innerHeight,
          ];
        });
        assert.equal(diff[0], 0, id);
        assert.equal(diff[2], 0, id);
        if (id === "home" && width === 1440) assert.equal(diff[1], 0);
        console.log(width, id, diff[1]);
      };
      const active = async (id) => {
        await p.waitForSelector('main[data-page="' + id + '"]');
        assert.equal(await l(".atmosphere").getAttribute("data-section"), id);
        await count('.chapters [aria-current][href="#' + id + '"]', 1);
        assert.equal(new URL(p.url()).hash, "#" + id);
      };
      const go = async (id) => {
        if (width > 900) await click('.chapters [href="#' + id + '"]');
        else if (id === "contact") await click(".nav-contact");
        else {
          await click(".menu-toggle");
          await click('#navigation [href="#' + id + '"]');
        }
        await active(id);
      };
      await count(".chapters a", 11);
      await shot("home");
      if (width === 1440) {
        await p.evaluate(() => {
          window.motionSamples = [];
          function sample() {
            const slide = document.querySelector(".slide");
            if (slide && slide.closest('[data-page="about"]')) {
              window.motionSamples.push(
                Number(getComputedStyle(slide).opacity),
              );
            }
            if (window.motionSamples.length < 90) requestAnimationFrame(sample);
          }
          requestAnimationFrame(sample);
        });
        await click(".pause");
        await click(".pause");
        await l(".chapters a").nth(1).hover();
        assert.ok(await l(".chapters a span").nth(1).isVisible());
        await p.mouse.move(520, 490);
        await p.mouse.wheel(0, 130);
        await active("about");
        await wait(500);
        assert.ok(
          await p.evaluate(() =>
            window.motionSamples.some((n) => n > 0 && n < 1),
          ),
          "section transition",
        );
        await p.keyboard.press("ArrowRight");
        await active("experience");
        await p.goBack();
        await active("about");
        await click('#navigation [href="#home"]');
        await active("home");
        await click(".hero-actions a:first-child");
        await active("projects");
        await click(".more button");
        await p.keyboard.press("Escape");
      } else {
        const c = await ctx.newCDPSession(p);
        await c.send("Input.dispatchTouchEvent", {
          type: "touchStart",
          touchPoints: [{ x: 300, y: 220 }],
        });
        await c.send("Input.dispatchTouchEvent", {
          type: "touchMove",
          touchPoints: [{ x: 90, y: 220 }],
        });
        await c.send("Input.dispatchTouchEvent", {
          type: "touchEnd",
          touchPoints: [],
        });
        await active("about");
      }
      for (const id of ids) {
        await go(id);
        if (id !== "home") await shot(id);
        if (id === "about") {
          await click('[href="#practice"]');
          await shot("practice");
          await count(".credibility", 1);
        }
        if (id === "experience") {
          for (const s of await l("details").all()) {
            if (!(await s.evaluate((e) => e.open)))
              await s.locator("summary").click();
            assert.ok(await s.locator("li").first().isVisible());
          }
        }
        if (id === "projects") {
          const card = async (id) =>
            assert.equal(await l(".showcase").getAttribute("data-project"), id);
          await click(".arrows button:first-child");
          await card("care-circle");
          await click(".arrows button:last-child");
          await card("smarthire");
          await l(".gallery").focus();
          await p.keyboard.press("ArrowRight");
          await card("noshirwan");
          await active("projects");
          for (let i = 0; i < 7; i++) {
            await l(".project-picker button").nth(i).click();
            await card(
              [
                "smarthire",
                "noshirwan",
                "issb",
                "pagb",
                "fpsc",
                "inotech",
                "care-circle",
              ][i],
            );
            const project = primaryProjects[i];
            const expected = [
              ...(project.clientDetails ? [project.clientDetails.liveUrl] : []),
              ...(project.links || []).map((link) => link.href),
            ];
            assert.deepEqual(
              await l(".project-links a").evaluateAll((links) =>
                links.map((a) => a.getAttribute("href")),
              ),
              expected,
              project.id,
            );
            await click(".case-study summary");
            await count(".case-study[open]", 1);
            await click(".case-study summary");
          }
          for (const [i, n] of [
            [1, 5],
            [2, 2],
            [0, 7],
          ]) {
            await l(".filter-button").nth(i).click();
            await count(".project-picker button", n);
          }
          await click(".case-copy .button");
          await p.waitForSelector(".demo");
          const run = ".demo-actions button:first-child",
            reset = ".demo-actions button:last-child";
          await click(run);
          await click(reset);
          await click(run);
          await p.waitForSelector(".fit", { timeout: 18000 });
          await count(".demo li[data-state=complete]", 6);
          assert.equal(await l(".fit strong").innerText(), "67%");
          await shot("demo");
          await click(".transcript summary");
          await count(".transcript p", 6);
          await click(run);
          await click(reset);
          await count(".fit", 0);
        }
        if (id === "research") {
          await click('.subpages [href="#evaluation"]');
          await shot("evaluation");
          for (let i = 0; i < 5; i++) {
            await l(".metric-options button").nth(i).click();
            assert.equal(
              await l(".evaluation b").innerText(),
              ["Recall", "PPV", "Specificity", "AUROC", "AUPRC"][i],
            );
          }
          await click('[href="#thesis"]');
          await shot("thesis");
          await count(".research-item", 1);
          await click('[href="#zero-shot"]');
          await p.waitForSelector(".concept");
          for (let i = 0; i < 4; i++) {
            await l(".pipeline button").nth(i).click();
            assert.equal(
              await l(".explanation strong").innerText(),
              ["Image", "Text", "Similarity", "Ranking"][i],
            );
          }
          await click(".explanation button");
          await shot("pipeline");
        }
        if (id === "manuscripts") await count(".manuscript-card", 2);
        if (id === "skills") {
          await p.fill("#skill-query", "Python");
          await p.keyboard.press("ArrowLeft");
          await active("skills");
          await count(".skill-group span", 2);
          await p.fill("#skill-query", "");
          await count(".skill-group span", 70);
        }
        if (id === "competitions") {
          let certs = 0,
            events = 0;
          for (const panel of ["competitions", "summer", "winter"]) {
            await click('.subpages [href="#' + panel + '"]');
            certs += await l(
              '.activity-links a[target][href^="/certificates/"]',
            ).count();
            events += await l(".activities-grid article").count();
          }
          assert.equal(certs, 6);
          assert.equal(events, 9);
        }
        if (id === "contact") {
          await count('.cv-library,a[href*="Suhama_Mustafa"]', 0);
          await count(".contact-details a", 3);
        }
      }
      assert.deepEqual(errors, []);
      console.log("PASS", width);
    }
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(
    local || production
      ? e.message
      : "Hosted verification stopped. Check sign-in and the last completed step.",
    e.stack.match(/presentation.cjs:\d+:\d+/g),
  );
  process.exitCode = 1;
});
