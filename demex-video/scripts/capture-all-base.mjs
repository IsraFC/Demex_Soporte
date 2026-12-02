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
const outDir = "c:/Users/bofo2/Desktop/videoCampos/demex-video/public/captures";
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({
  executablePath: "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  headless: true,
});

const context = await browser.newContext({
  viewport: { width: 1920, height: 1080 },
});
const page = await context.newPage();

// 1. Public pages before login
for (const [slug, file] of [
  ["formulario.php", "01_formulario_publico.png"],
  ["recuperar.php", "02_recuperar.png"],
  ["login.php", "03_login.png"],
]) {
  await page.goto(`${BASE}/${slug}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(outDir, file) });
  console.log("Captured:", file);
}

// Login
await page.locator('input[type="email"], input[name="correo"]').first().fill(process.env.DEMEX_USER || "");
await page.locator('input[type="password"]').first().fill(process.env.DEMEX_PASS || "");
await page.screenshot({ path: path.join(outDir, "03b_login_filled.png") });
await Promise.all([
  page.waitForNavigation({ waitUntil: "networkidle" }).catch(() => {}),
  page.locator('button[type="submit"]').first().click(),
]);
await page.waitForTimeout(1200);
await page.screenshot({ path: path.join(outDir, "04_inicio.png") });

// Open profile dropdown on inicio
const profBtn = page.locator("#profileDropdown");
if (await profBtn.count()) {
  await profBtn.click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(outDir, "04b_inicio_perfil_menu.png") });
}

// Authenticated pages inventory
const pagesToVisit = [
  ["Almacen/index.php", "05_almacen_lotes.png"],
  ["Almacen/registro_lote.php", "06_almacen_registro_lote.png"],
  ["Almacen/indicadores.php", "07_almacen_indicadores.png"],
  ["Soporte/revision_importaciones.php", "08_soporte_laboratorio.png"],
  ["Soporte/index.php", "09_soporte_seguimiento.png"],
  ["Soporte/tickets_usuario.php", "11_soporte_mis_tickets.png"],
  ["Soporte/maquinas.php", "12_soporte_maquinas.png"],
  ["Soporte/clientes.php", "13_soporte_clientes.png"],
  ["Soporte/estadisticas.php", "14a_soporte_estadisticas_graficas.png"],
  ["Soporte/tecnicos.php", "15_soporte_tecnicos.png"],
  ["Soporte/importar_clientes.php", "16a_soporte_importar_clientes.png"],
  ["Soporte/importar_tickets.php", "16b_soporte_importar_tickets.png"],
  ["Ventas/leads_crm.php", "17_ventas_prospectos.png"],
  ["Ventas/registrar_prospecto.php", "18_ventas_registrar_prospecto.png"],
  ["Ventas/recompras_crm.php", "21_ventas_recompras.png"],
  ["Ventas/clientes.php", "22_ventas_clientes.png"],
  ["Ventas/catalogo_productos.php", "23_ventas_catalogo_productos.png"],
  ["Ventas/lista_maquinas.php", "24a_ventas_lista_maquinas.png"],
  ["Ventas/lista_bases.php", "24c_ventas_lista_bases.png"],
  ["Ventas/lista_saborizantes.php", "24d_ventas_lista_saborizantes.png"],
  ["Ventas/lista_refacciones.php", "24e_ventas_lista_refacciones.png"],
  ["Ventas/alta_producto.php", "24f_ventas_alta_producto.png"],
  ["Ventas/dashboard_marketing.php", "25_ventas_metricas.png"],
  ["usuarios.php", "26_global_usuarios.png"],
  ["control_feedback.php", "27_global_control_feedback.png"],
  ["perfil.php", "28_perfil.png"],
  ["preferencias.php", "29a_preferencias_claro.png"],
];

for (const [slug, file] of pagesToVisit) {
  await page.goto(`${BASE}/${slug}`, { waitUntil: "networkidle", timeout: 30000 });
  await page.waitForTimeout(1200);
  // Dismiss any auto SweetAlert2 reminder popup AFTER taking a toast screenshot if on leads_crm
  const swal = page.locator(".swal2-container");
  if ((await swal.count()) > 0 && (await swal.first().isVisible())) {
    await page.screenshot({ path: path.join(outDir, `swal_${file}`) });
    const confirmBtn = page.locator(".swal2-confirm, .swal2-close");
    if ((await confirmBtn.count()) > 0 && (await confirmBtn.first().isVisible())) {
      await confirmBtn.first().click().catch(() => {});
      await page.waitForTimeout(500);
    }
  }
  await page.screenshot({ path: path.join(outDir, file) });
  const rowCount = await page.locator("table tbody tr").count();
  console.log(`Captured: ${file} | url=${page.url()} | tableRows=${rowCount}`);
}

await browser.close();
console.log("All base screenshots captured!");
