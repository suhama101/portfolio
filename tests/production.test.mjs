import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { spawn } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "dotenv";

// Run after npm run build. The local fallback must never contact a live model.
let base;
let server;
before(async () => {
  server = spawn(process.execPath, ["build/server.cjs", "--production"], {
    env: { ...process.env, GEMINI_API_KEY: "", HOST: "127.0.0.1", PORT: "0" },
    windowsHide: true,
  });
  await new Promise((resolve, reject) => {
    const timer = setTimeout(
      () => reject(new Error("Server startup timed out")),
      12000,
    );
    server.once("error", reject);
    server.once("exit", () => {
      clearTimeout(timer);
      reject(new Error("Server exited"));
    });
    server.stdout.on("data", (data) => {
      const port = String(data).match(/localhost:(\d+)/)?.[1];
      if (!port) return;
      clearTimeout(timer);
      base = "http://127.0.0.1:" + port;
      resolve();
    });
  });
});
after(() => server?.kill());

test("Vercel serves the static client with private paths closed and indexing enabled", () => {
  const config = JSON.parse(readFileSync("vercel.json", "utf8"));
  assert.equal(config.outputDirectory, "dist");
  assert.equal(config.buildCommand, "npm run build:static");
  assert.equal(
    JSON.parse(readFileSync("package.json", "utf8")).scripts["build:static"],
    "vite build",
  );
  const route = (path) =>
    config.routes.find(
      (r) =>
        r.src && !r.continue && new RegExp("^(?:" + r.src + ")$").test(path),
    );
  for (const path of [
    "/api",
    "/api/chat-recruiter",
    "/api/match-jd",
    "/Suhama_Mustafa_AI_Engineer.pdf",
    "/Suhama_Mustafa_Full_Stack_CV.pdf",
    "/private/Suhama_Mustafa_AI_Engineer.pdf",
    "/private/Suhama_Mustafa_Full_Stack_CV.pdf",
  ]) {
    assert.equal(route(path)?.status, 404, path);
  }
  for (const path of [
    "/",
    "/robots.txt",
    "/sitemap.xml",
    "/social-preview.jpg",
  ])
    assert.equal(route(path), undefined, path);
  assert.equal(config.routes.at(-1).handle, "filesystem");
  assert.doesNotMatch(
    JSON.stringify(config) + readFileSync("dist/index.html", "utf8"),
    /noindex|nofollow/i,
  );
});

test("server code, source maps and Gemini credentials stay outside dist", () => {
  const keys = [process.env.GEMINI_API_KEY];
  for (const file of readdirSync(".").filter((name) =>
    /^\.env(?:\.|$)/.test(name),
  )) {
    keys.push(parse(readFileSync(file)).GEMINI_API_KEY);
  }
  for (const file of readdirSync("dist", {
    recursive: true,
    withFileTypes: true,
  })) {
    if (!file.isFile()) continue;
    assert.doesNotMatch(file.name, /\.cjs$|\.map$|^\.env/);
    const content = readFileSync(join(file.parentPath, file.name));
    assert.ok(
      !/GEMINI_API_KEY|AIza[\w-]{35}|SUHAMA_RESUME_INFO/.test(
        content.toString("latin1"),
      ),
      file.name,
    );
    for (const key of keys.filter(Boolean))
      assert.ok(!content.includes(key), "Credential in " + file.name);
  }
});

test("all public resources are served byte-for-byte, including certificates", async () => {
  for (const file of readdirSync("public", {
    recursive: true,
    withFileTypes: true,
  })) {
    if (!file.isFile()) continue;
    const path = join(file.parentPath, file.name);
    const response = await fetch(
      base + "/" + path.slice(7).replaceAll("\\", "/"),
    );
    assert.equal(response.status, 200, path);
    assert.ok(
      Buffer.from(await response.arrayBuffer()).equals(readFileSync(path)),
      path,
    );
  }
});

test("canonical URL, Person data and crawler responses agree", async () => {
  const html = await (await fetch(base)).text();
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)[1];
  const person = JSON.parse(
    html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1],
  );
  assert.equal(person["@type"], "Person");
  assert.equal(person.url, canonical);
  assert.ok(html.includes('property="og:url" content="' + canonical + '"'));
  assert.ok(!html.includes("/node_modules/"));
  const robots = await fetch(base + "/robots.txt");
  assert.match(robots.headers.get("content-type"), /text\/plain/);
  assert.ok(
    (await robots.text()).includes("Sitemap: " + canonical + "sitemap.xml"),
  );
  const sitemap = await fetch(base + "/sitemap.xml");
  assert.match(sitemap.headers.get("content-type"), /xml/);
  assert.ok((await sitemap.text()).includes("<loc>" + canonical + "</loc>"));
});

for (const [route, body] of [
  ["match-jd", { jd: "React developer" }],
  ["chat-recruiter", { message: "skills" }],
]) {
  test(route + " validates input and works with no Gemini key", async () => {
    const post = (payload) =>
      fetch(base + "/api/" + route, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
    assert.equal((await post({})).status, 400);
    const response = await post(body);
    assert.equal(response.status, 200);
    assert.equal((await response.json()).usingFallback, true);
  });
}
test("unknown API routes do not return the homepage", async () => {
  const response = await fetch(base + "/api/unknown");
  assert.equal(response.status, 404);
  assert.match(response.headers.get("content-type"), /json/);
});

test("CVs remain private and outside the entire static output", () => {
  // Check for renamed copies without keeping the original documents in public source.
  const excluded = new Set([
    "c2051dd2e085152332a7bd66132aae03f344fb9fbf4a793d7c8b8a1d3b8ca445",
    "2a2856801f991791f40d738f10b79cba111c550b8f932db3313316730bc70875",
  ]);
  for (const file of readdirSync("dist", {
    recursive: true,
    withFileTypes: true,
  })) {
    if (!file.isFile()) continue;
    const data = readFileSync(join(file.parentPath, file.name));
    assert.ok(!excluded.has(createHash("sha256").update(data).digest("hex")));
    for (const name of ["Suhama_Mustafa_AI_Engineer.pdf", "Suhama_Mustafa_Full_Stack_CV.pdf"])
      assert.ok(file.name !== name && !data.includes(name));
  }
});
