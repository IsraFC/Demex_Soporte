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

const BASE = "https://sistemasdemextor.com";
const capDir = "c:/Users/bofo2/Desktop/videoCampos/demex-video/public/captures";
const vidDir = "c:/Users/bofo2/Desktop/videoCampos/demex-video/public/videos";
const tmpVidDir = "c:/Users/bofo2/Desktop/videoCampos/demex-video/public/videos/_tmp2";
fs.mkdirSync(tmpVidDir, { recursive: true });

const CURSOR_INIT_SCRIPT = `
(() => {
  window.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('__demo_cursor')) return;
    const c = document.createElement('div');
    c.id = '__demo_cursor';
    Object.assign(c.style, {
      position: 'fixed', width: '22px', height: '22px', borderRadius: '50%',
      background: 'rgba(220, 53, 69, 0.35)', border: '2.5px solid #DC3545',
      boxShadow: '0 0 12px rgba(220,53,69,0.55)', pointerEvents: 'none',
      zIndex: '2147483647', transform: 'translate(-50%, -50%)', left: '960px', top: '540px',
    });
    document.body.appendChild(c);
    document.addEventListener('mousemove', (e) => { c.style.left = e.clientX + 'px'; c.style.top = e.clientY + 'px'; });
  });
})();
`;

const browser = await chromium.launch({
  executablePath: "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  headless: true,
});

// Login once to get storageState
const authCtx = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
const authPage = await authCtx.newPage();
await authPage.goto(`${BASE}/login.php`, { waitUntil: "networkidle" });
await authPage.locator('input[type="email"], input[name="correo"]').first().fill(process.env.DEMEX_USER || "");
await authPage.locator('input[type="password"]').first().fill(process.env.DEMEX_PASS || "");
await Promise.all([
  authPage.waitForNavigation({ waitUntil: "networkidle" }).catch(() => {}),
  authPage.locator('button[type="submit"]').first().click(),
]);
const authState = await authCtx.storageState();
await authCtx.close();

async function recordClip(clipName, fn) {
  const ctx = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    storageState: authState,
    recordVideo: { dir: tmpVidDir, size: { width: 1920, height: 1080 } },
  });
  await ctx.addInitScript(CURSOR_INIT_SCRIPT);
  const page = await ctx.newPage();
  const video = page.video();
  await fn(page);
  await ctx.close();
  const rawPath = await video.path();
  const finalPath = path.join(vidDir, `${clipName}.webm`);
  fs.copyFileSync(rawPath, finalPath);
  console.log(`Updated ${clipName}.webm (${(fs.statSync(finalPath).size / 1024).toFixed(0)} KB)`);
}

// 1. Re-record vid-09-ventas-cotizador (Modo Maquinaria + Modo Materia Prima + Real PDF #9)
await recordClip("vid-09-ventas-cotizador", async (page) => {
  await page.goto(`${BASE}/Ventas/leads_crm.php`, { waitUntil: "networkidle" });
  const swal = page.locator(".swal2-confirm, .swal2-close");
  if ((await swal.count()) && (await swal.first().isVisible())) await swal.first().click().catch(() => {});
  const cotHref = await page.locator('a[href*="cotizaciones.php"]').first().getAttribute("href");
  await page.goto(`${BASE}/Ventas/${cotHref.replace(/^(\.\/|Ventas\/)/, "")}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);

  // Switch to Maquinaria mode first
  const maqLabel = page.locator('label:has-text("Maquinaria"), button:has-text("Maquinaria")').first();
  if (await maqLabel.count()) {
    await maqLabel.click({ force: true });
    await page.waitForTimeout(900);
    // Select a machine model
    const maqSel = page.locator('select[name*="producto"], #select_maquina, select').nth(1);
    if (await maqSel.count()) await maqSel.selectOption({ index: 1 }).catch(() => {});
    await page.waitForTimeout(900);
    await page.screenshot({ path: path.join(capDir, "19a_ventas_cotizador_maquinaria.png") });
  }

  // Switch to Materia Prima mode
  const mpLabel = page.locator('label:has-text("Materia Prima"), button:has-text("Materia Prima")').first();
  if (await mpLabel.count()) {
    await mpLabel.click({ force: true });
    await page.waitForTimeout(1100);
    await page.screenshot({ path: path.join(capDir, "19b_ventas_cotizador_materia_prima.png") });
  }

  // Open Real Printable Quote PDF #9
  await page.goto(`${BASE}/Ventas/generar_pdf_cotizacion.php?id_cotizacion=9`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1800);
  await page.screenshot({ path: path.join(capDir, "20_ventas_pdf_cotizacion.png") });
  await page.evaluate(() => window.scrollTo({ top: 420, behavior: "smooth" }));
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(capDir, "20b_ventas_pdf_cotizacion_abajo.png") });
});

// 2. Re-record vid-11-ventas-catalogo-metricas (with XL Modal Ficha Técnica .btn-ver-detalle)
await recordClip("vid-11-ventas-catalogo-metricas", async (page) => {
  await page.goto(`${BASE}/Ventas/catalogo_productos.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);

  await page.goto(`${BASE}/Ventas/lista_maquinas.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1100);
  const verBtn = page.locator(".btn-ver-detalle").first();
  if (await verBtn.count()) {
    const box = await verBtn.boundingBox();
    if (box) await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 12 });
    await verBtn.click();
    await page.waitForTimeout(1800);
    await page.screenshot({ path: path.join(capDir, "24b_ventas_ficha_tecnica_maquina.png") });
    await page.locator('#modalDetalleMaquina .btn-close').click().catch(() => page.keyboard.press("Escape"));
    await page.waitForTimeout(600);
  }

  await page.goto(`${BASE}/Ventas/lista_saborizantes.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);

  await page.goto(`${BASE}/Ventas/dashboard_marketing.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1800);
});

// 3. Re-record vid-12-admin-global (with #prefTemaVisual -> oscuro)
await recordClip("vid-12-admin-global", async (page) => {
  await page.goto(`${BASE}/usuarios.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  const regBtn = page.locator('[data-bs-target="#modalNuevoUsuario"], button:has-text("Registrar Personal")').first();
  if (await regBtn.count()) {
    await regBtn.click();
    await page.waitForTimeout(1300);
    await page.screenshot({ path: path.join(capDir, "26b_global_modal_usuario.png") });
    await page.keyboard.press("Escape");
    await page.waitForTimeout(500);
  }

  await page.goto(`${BASE}/control_feedback.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1300);

  await page.goto(`${BASE}/perfil.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);

  await page.goto(`${BASE}/preferencias.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);
  await page.locator("#prefTemaVisual").selectOption("oscuro");
  await page.waitForTimeout(1600);
  await page.screenshot({ path: path.join(capDir, "29b_preferencias_oscuro.png") });
  // Restore claro
  await page.locator("#prefTemaVisual").selectOption("claro");
  await page.waitForTimeout(500);
});

await browser.close();
fs.rmSync(tmpVidDir, { recursive: true, force: true });
console.log("Polish captures and videos complete!");
