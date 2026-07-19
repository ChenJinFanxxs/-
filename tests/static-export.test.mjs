import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { join } from "node:path";

const outDir = join(process.cwd(), "out");
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const requiredFiles = [
  "index.html",
  "404.html",
  "about/index.html",
  "projects/index.html",
  "projects/xianyu/index.html",
  "projects/shenzhou/index.html",
  "projects/campus/index.html",
  "reading/index.html",
  "life/index.html",
  "journal/index.html",
  "privacy/index.html",
  "robots.txt",
  "sitemap.xml",
];

const forbiddenHosts = [
  "fonts.googleapis.com",
  "fonts.gstatic.com",
  "google-analytics.com",
  "googletagmanager.com",
  "youtube.com",
  "youtu.be",
  "unpkg.com",
  "jsdelivr.net",
  "raw.githubusercontent.com",
  "user-images.githubusercontent.com",
];

test("static export contains every V2 public route", () => {
  for (const file of requiredFiles) {
    assert.doesNotThrow(() => readFileSync(join(outDir, file)), `Missing static export file: out/${file}`);
  }
});

test("home page uses the configured GitHub Pages subpath", () => {
  const html = readFileSync(join(outDir, "index.html"), "utf8");
  assert.match(html, /小丑鱼/);
  assert.ok(html.includes(`${basePath}/_next/`), `Expected Next.js assets to use ${basePath || "/"} as their base path`);
  assert.ok(html.includes(`${basePath}/media/`), `Expected local media to use ${basePath || "/"} as their base path`);
});

test("exported HTML has no forbidden remote runtime dependency", () => {
  const html = requiredFiles.filter((file) => file.endsWith(".html")).map((file) => readFileSync(join(outDir, file), "utf8")).join("\n").toLowerCase();
  for (const host of forbiddenHosts) assert.equal(html.includes(host), false, `Forbidden remote host found: ${host}`);
});