import { createRequire } from "node:module";
import path from "node:path";
import fs from "node:fs";

const require = createRequire(import.meta.url);
const pwPath = path.join(
  process.env.LOCALAPPDATA,
  "npm-cache",
  "_npx",
  "e058441c325e062a",
  "node_modules",
  "playwright-core"
);
const { chromium } = require(pwPath);

const outDir = "c:/Users/bofo2/Desktop/videoCampos/demex-video/public/captures";
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({
  executablePath: "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  headless: true,
});

const context = await browser.newContext({
  viewport: { width: 1920, height: 1080 },
  deviceScaleFactor: 1,
});

const page = await context.newPage();

console.log("1. Opening login page...");
await page.goto("https://sistemasdemextor.com/inicio.php", {
  waitUntil: "networkidle",
  timeout: 30000,
});
console.log("Current URL:", page.url(), "| Title:", await page.title());
await page.screenshot({ path: path.join(outDir, "test_login.png") });

// Fill credentials provided by user
const emailInput = page.locator('input[type="email"], input[name="correo"], input[name="email"]').first();
const passInput = page.locator('input[type="password"], input[name="password"], input[name="contrasena"]').first();

await emailInput.fill(process.env.DEMEX_USER || "");
await passInput.fill(process.env.DEMEX_PASS || "");
await page.screenshot({ path: path.join(outDir, "test_login_filled.png") });

await Promise.all([
  page.waitForNavigation({ waitUntil: "networkidle", timeout: 30000 }).catch(() => {}),
  page.locator('button[type="submit"]').first().click(),
]);

await page.waitForTimeout(2000);
console.log("After login URL:", page.url(), "| Title:", await page.title());
await page.screenshot({ path: path.join(outDir, "test_inicio.png") });

// Print sidebar links so we know exact live URLs
const links = await page.$$eval("#sidebar-wrapper a, nav a, a.sidebar-link", (els) =>
  els.map((a) => ({ text: a.textContent?.trim(), href: a.getAttribute("href") }))
);
console.log("Sidebar links:", JSON.stringify(links, null, 2));

await browser.close();
