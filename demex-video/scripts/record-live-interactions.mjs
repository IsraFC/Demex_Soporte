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
const tmpVidDir = "c:/Users/bofo2/Desktop/videoCampos/demex-video/public/videos/_tmp";
fs.mkdirSync(capDir, { recursive: true });
fs.mkdirSync(vidDir, { recursive: true });
fs.mkdirSync(tmpVidDir, { recursive: true });

// Visual cursor overlay injected into pages so recorded videos show smooth cursor movement & clicks
const CURSOR_INIT_SCRIPT = `
(() => {
  window.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('__demo_cursor')) return;
    const c = document.createElement('div');
    c.id = '__demo_cursor';
    Object.assign(c.style, {
      position: 'fixed',
      width: '22px',
      height: '22px',
      borderRadius: '50%',
      background: 'rgba(220, 53, 69, 0.35)',
      border: '2.5px solid #DC3545',
      boxShadow: '0 0 12px rgba(220,53,69,0.55)',
      pointerEvents: 'none',
      zIndex: '2147483647',
      transform: 'translate(-50%, -50%)',
      transition: 'transform 0.12s ease, background 0.12s ease',
      left: '960px',
      top: '540px',
    });
    document.body.appendChild(c);
    document.addEventListener('mousemove', (e) => {
      c.style.left = e.clientX + 'px';
      c.style.top = e.clientY + 'px';
    });
    document.addEventListener('mousedown', () => {
      c.style.transform = 'translate(-50%, -50%) scale(0.7)';
      c.style.background = 'rgba(220, 53, 69, 0.75)';
    });
    document.addEventListener('mouseup', () => {
      c.style.transform = 'translate(-50%, -50%) scale(1)';
      c.style.background = 'rgba(220, 53, 69, 0.35)';
    });
  });
})();
`;

const browser = await chromium.launch({
  executablePath: "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  headless: true,
});

async function smoothMoveAndClick(page, selector, waitAfter = 1200) {
  const loc = page.locator(selector).first();
  if ((await loc.count()) === 0 || !(await loc.isVisible().catch(() => false))) {
    return false;
  }
  const box = await loc.boundingBox();
  if (box) {
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 18 });
    await page.waitForTimeout(200);
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  } else {
    await loc.click({ force: true }).catch(() => {});
  }
  await page.waitForTimeout(waitAfter);
  return true;
}

async function recordClip(clipName, storageState, fn) {
  console.log(`\n=== Recording ${clipName} ===`);
  const ctx = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    storageState: storageState || undefined,
    recordVideo: {
      dir: tmpVidDir,
      size: { width: 1920, height: 1080 },
    },
  });
  await ctx.addInitScript(CURSOR_INIT_SCRIPT);
  const page = await ctx.newPage();
  const video = page.video();
  try {
    await fn(page, ctx);
  } catch (err) {
    console.warn(`Warning in ${clipName}:`, err.message);
  }
  const savedState = await ctx.storageState();
  await ctx.close();
  if (video) {
    const rawPath = await video.path();
    const finalPath = path.join(vidDir, `${clipName}.webm`);
    fs.copyFileSync(rawPath, finalPath);
    console.log(`Saved video: ${finalPath} (${(fs.statSync(finalPath).size / 1024).toFixed(0)} KB)`);
  }
  return savedState;
}

// 1. Record Clip 01: Login -> Recuperar -> Login -> Inicio + Profile Menu (also captures auth storageState)
const authState = await recordClip("vid-01-acceso", null, async (page) => {
  await page.goto(`${BASE}/recuperar.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1400);
  await page.goto(`${BASE}/login.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(900);

  const email = page.locator('input[type="email"], input[name="correo"]').first();
  const pass = page.locator('input[type="password"]').first();
  await smoothMoveAndClick(page, 'input[type="email"], input[name="correo"]', 300);
  await email.pressSequentially(process.env.DEMEX_USER || "", { delay: 65 });
  await smoothMoveAndClick(page, 'input[type="password"]', 300);
  await pass.pressSequentially(process.env.DEMEX_PASS || "", { delay: 75 });
  await page.waitForTimeout(500);

  await Promise.all([
    page.waitForNavigation({ waitUntil: "networkidle" }).catch(() => {}),
    smoothMoveAndClick(page, 'button[type="submit"]', 400),
  ]);
  await page.waitForTimeout(2200);
  await smoothMoveAndClick(page, "#profileDropdown", 1600);
});

// 2. Record Clip 03: Módulo Almacén (Gestión de Lotes + Registro de Lote interactivo sin guardar)
await recordClip("vid-03-almacen", authState, async (page) => {
  await page.goto(`${BASE}/Almacen/index.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(2200);
  await smoothMoveAndClick(page, 'a[href*="registro_lote.php"]', 1600);
  if (!page.url().includes("registro_lote")) {
    await page.goto(`${BASE}/Almacen/registro_lote.php`, { waitUntil: "networkidle" });
    await page.waitForTimeout(1200);
  }
  // Fill sample fields WITHOUT submitting
  const loteInput = page.locator('input[type="text"]').first();
  if (await loteInput.count()) {
    await loteInput.click();
    await loteInput.pressSequentially("CONT-2026-04-SHANGHAI", { delay: 45 });
  }
  // Select first machine model if select exists
  const selects = page.locator("select");
  const sCount = await selects.count();
  for (let i = 0; i < sCount; i++) {
    const opts = await selects.nth(i).locator("option").count();
    if (opts > 1) {
      await selects.nth(i).selectOption({ index: 1 }).catch(() => {});
    }
  }
  // Click "+ Agregar Modelo" button if present
  await smoothMoveAndClick(page, 'button:has-text("Agregar")', 1200);
  const allSelects = page.locator("select");
  if ((await allSelects.count()) > 2) {
    await allSelects.last().selectOption({ index: 2 }).catch(() => {});
  }
  await page.screenshot({ path: path.join(capDir, "06b_almacen_registro_lote_lleno.png") });
  await page.waitForTimeout(1800);
});

// 3. Record Clip 04: Laboratorio de Lotes (Soporte) + Indicadores de Almacén
await recordClip("vid-04-laboratorio-indicadores", authState, async (page) => {
  await page.goto(`${BASE}/Soporte/revision_importaciones.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(2600);
  await page.goto(`${BASE}/Almacen/indicadores.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(3000);
});

// 4. Record Clip 05: Soporte Técnico - Seguimiento, Modal Nuevo Ticket (dm250560) & Formulario Ticket
await recordClip("vid-05-soporte-seguimiento", authState, async (page) => {
  await page.goto(`${BASE}/Soporte/index.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(2000);

  // Open #modalNuevoTicket
  await smoothMoveAndClick(page, '[data-bs-target="#modalNuevoTicket"], button:has-text("NUEVO TICKET")', 1200);
  const serieInput = page.locator('#modalNuevoTicket input[type="text"]').first();
  if ((await serieInput.count()) && (await serieInput.isVisible())) {
    await serieInput.click();
    await serieInput.pressSequentially("dm250560", { delay: 80 });
    await serieInput.dispatchEvent("input");
    await serieInput.dispatchEvent("keyup");
    await page.waitForTimeout(1600);
    await page.screenshot({ path: path.join(capDir, "09b_soporte_modal_nuevo_ticket.png") });
  }

  // Click Continuar al Registro or open editar_ticket / registro_ticket read-only
  const contBtn = page.locator('#modalNuevoTicket button:has-text("Continuar"), #modalNuevoTicket a:has-text("Continuar")').first();
  if ((await contBtn.count()) && (await contBtn.isVisible()) && !(await contBtn.isDisabled().catch(() => true))) {
    await Promise.all([
      page.waitForNavigation({ waitUntil: "networkidle" }).catch(() => {}),
      contBtn.click(),
    ]);
    await page.waitForTimeout(1400);
  } else {
    // Open an existing open ticket's edit view read-only to show the real ticket form + Logística y Costos
    await page.keyboard.press("Escape");
    await page.waitForTimeout(500);
    const editLink = page.locator('a[href*="editar_ticket.php"], a[href*="registro_ticket.php"]').first();
    if (await editLink.count()) {
      const href = await editLink.getAttribute("href");
      await page.goto(`${BASE}/Soporte/${href.replace(/^(\.\/|Soporte\/)/, "")}`, { waitUntil: "networkidle" });
      await page.waitForTimeout(1400);
    }
  }
  // Ensure Logística y Costos is visible by selecting an action if needed (without saving!)
  const accionSel = page.locator('select[name*="accion"]').first();
  if (await accionSel.count()) {
    await accionSel.selectOption({ index: 2 }).catch(() => {});
    await page.waitForTimeout(900);
  }
  await page.screenshot({ path: path.join(capDir, "10_soporte_formulario_ticket.png") });
  await page.mouse.wheel(0, 380);
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(capDir, "10b_soporte_formulario_costos.png") });
});

// 5. Record Clip 06: Soporte Resumen Ejecutivo, Mis Tickets, Máquinas, Clientes (Mapa) y Técnicos
await recordClip("vid-06-soporte-directorios", authState, async (page) => {
  await page.goto(`${BASE}/Soporte/index.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);
  // Click Eye icon to open #modalVisualizar
  const eyeBtn = page.locator('button[onclick*="verDetalles"], button:has(.bi-eye), a:has(.bi-eye), .bi-eye-fill, .bi-eye').first();
  if (await eyeBtn.count()) {
    await eyeBtn.click({ force: true }).catch(() => {});
    await page.waitForTimeout(1600);
    await page.screenshot({ path: path.join(capDir, "09c_soporte_modal_resumen.png") });
    await page.keyboard.press("Escape");
    await page.waitForTimeout(600);
  }

  await page.goto(`${BASE}/Soporte/tickets_usuario.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1300);

  await page.goto(`${BASE}/Soporte/maquinas.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  // Click client link to open floating client card
  const cliLink = page.locator("#tablaMaquinas tbody tr a, #tablaMaquinas tbody tr span[onclick], #tablaMaquinas tbody td:nth-child(3) a").first();
  if (await cliLink.count()) {
    await cliLink.click({ force: true }).catch(() => {});
    await page.waitForTimeout(1200);
    await page.screenshot({ path: path.join(capDir, "12b_soporte_maquinas_ficha_cliente.png") });
  }

  await page.goto(`${BASE}/Soporte/clientes.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  const mapBtn = page.locator('[onclick*="abrirMapa"], [data-bs-target="#mapModal"], button:has(.bi-geo-alt), a:has(.bi-geo-alt), .bi-geo-alt-fill').first();
  if (await mapBtn.count()) {
    await mapBtn.click({ force: true }).catch(() => {});
    await page.waitForTimeout(1800);
    await page.screenshot({ path: path.join(capDir, "13b_soporte_clientes_mapa.png") });
    await page.keyboard.press("Escape");
    await page.waitForTimeout(500);
  }

  await page.goto(`${BASE}/Soporte/tecnicos.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1400);
});

// 6. Record Clip 07: Estadísticas de Soporte (Gráficas + Scroll a Tablas de Costos/Tiempos y PDF)
await recordClip("vid-07-soporte-estadisticas", authState, async (page) => {
  await page.goto(`${BASE}/Soporte/estadisticas.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(2400);
  await page.evaluate(() => window.scrollTo({ top: 520, behavior: "smooth" }));
  await page.waitForTimeout(2000);
  await page.screenshot({ path: path.join(capDir, "14b_soporte_estadisticas_tablas.png") });
  await page.evaluate(() => window.scrollTo({ top: 980, behavior: "smooth" }));
  await page.waitForTimeout(1800);
  await page.screenshot({ path: path.join(capDir, "14c_soporte_estadisticas_pdf_btn.png") });
});

// 7. Record Clip 08: Formulario Público + Prospectos CRM (Semáforo & Desglose de Cotizaciones)
let detectedQuoteId = null;
await recordClip("vid-08-ventas-prospectos", authState, async (page) => {
  await page.goto(`${BASE}/formulario.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  await page.evaluate(() => window.scrollTo({ top: 260, behavior: "smooth" }));
  await page.waitForTimeout(1400);

  await page.goto(`${BASE}/Ventas/leads_crm.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1600);
  // Dismiss swal if open
  const swalBtn = page.locator(".swal2-confirm, .swal2-close");
  if ((await swalBtn.count()) && (await swalBtn.first().isVisible())) {
    await swalBtn.first().click().catch(() => {});
    await page.waitForTimeout(600);
  }
  // Expand first prospect row [+]
  await smoothMoveAndClick(page, "#tablaLeads tbody tr td.dt-control, #tablaLeads tbody tr .bi-plus-circle-fill, #tablaLeads tbody tr td:first-child", 1500);
  await page.screenshot({ path: path.join(capDir, "17b_ventas_prospectos_expandido.png") });

  // Extract quote ID if any link/button has id_cotizacion or #number
  detectedQuoteId = await page.evaluate(() => {
    const html = document.body.innerHTML;
    const m = html.match(/generar_pdf_cotizacion\.php\?id=(\d+)/) || html.match(/editar_cotizacion\.php\?id=(\d+)/) || html.match(/verDetalleCotizacion\((\d+)\)/);
    return m ? m[1] : "1";
  });
  console.log("Detected Quote ID:", detectedQuoteId);

  // Open quote detail modal if eye button exists
  const detailBtn = page.locator('[onclick*="verDetalle"], button:has(.bi-eye)').first();
  if ((await detailBtn.count()) && (await detailBtn.isVisible())) {
    await detailBtn.click({ force: true }).catch(() => {});
    await page.waitForTimeout(1400);
    await page.screenshot({ path: path.join(capDir, "17c_ventas_modal_cotizacion.png") });
  }
});

// 8. Record Clip 09: Generador de Cotizaciones Dual (Maquinaria + Materia Prima) + PDF Oficial
await recordClip("vid-09-ventas-cotizador", authState, async (page) => {
  await page.goto(`${BASE}/Ventas/leads_crm.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  const swalBtn = page.locator(".swal2-confirm, .swal2-close");
  if ((await swalBtn.count()) && (await swalBtn.first().isVisible())) {
    await swalBtn.first().click().catch(() => {});
  }
  // Click red quote link on prospect
  const cotLink = page.locator('a[href*="cotizaciones.php"]').first();
  if (await cotLink.count()) {
    const href = await cotLink.getAttribute("href");
    await page.goto(`${BASE}/Ventas/${href.replace(/^(\.\/|Ventas\/)/, "")}`, { waitUntil: "networkidle" });
  } else {
    await page.goto(`${BASE}/Ventas/cotizaciones.php?prospecto=1`, { waitUntil: "networkidle" });
  }
  await page.waitForTimeout(1600);
  // Select a machine in Mode 1 to show live price & specs
  const maqSelect = page.locator("select").nth(1);
  if (await maqSelect.count()) {
    await maqSelect.selectOption({ index: 1 }).catch(() => {});
    await page.waitForTimeout(900);
  }
  await page.screenshot({ path: path.join(capDir, "19a_ventas_cotizador_maquinaria.png") });

  // Switch to Mode 2: Materia Prima
  const mpToggle = page.locator('label:has-text("Materia Prima"), button:has-text("Materia Prima"), [id*="materia"], input[value*="Materia"]').first();
  if (await mpToggle.count()) {
    await mpToggle.click({ force: true }).catch(() => {});
    await page.waitForTimeout(1200);
    await page.screenshot({ path: path.join(capDir, "19b_ventas_cotizador_materia_prima.png") });
  }
  await page.evaluate(() => window.scrollTo({ top: 520, behavior: "smooth" }));
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(capDir, "19c_ventas_cotizador_totales.png") });

  // Open real PDF quote preview
  const qid = detectedQuoteId || "1";
  await page.goto(`${BASE}/Ventas/generar_pdf_cotizacion.php?id=${qid}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1800);
  await page.screenshot({ path: path.join(capDir, "20_ventas_pdf_cotizacion.png") });
  await page.evaluate(() => window.scrollTo({ top: 380, behavior: "smooth" }));
  await page.waitForTimeout(1400);
  await page.screenshot({ path: path.join(capDir, "20b_ventas_pdf_cotizacion_abajo.png") });
});

// 9. Record Clip 10: Clientes Cartera CLV, Recompras CRM e Historial de Compras
await recordClip("vid-10-ventas-recompras-clientes", authState, async (page) => {
  await page.goto(`${BASE}/Ventas/clientes.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1800);

  // Open Historial de Compras of first client
  const histLink = page.locator('a[href*="historial_compras.php"]').first();
  if (await histLink.count()) {
    const href = await histLink.getAttribute("href");
    await page.goto(`${BASE}/Ventas/${href.replace(/^(\.\/|Ventas\/)/, "")}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(1600);
    await page.screenshot({ path: path.join(capDir, "22b_ventas_historial_compras.png") });
  }

  await page.goto(`${BASE}/Ventas/recompras_crm.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  const swalBtn = page.locator(".swal2-confirm, .swal2-close");
  if ((await swalBtn.count()) && (await swalBtn.first().isVisible())) {
    await swalBtn.first().click().catch(() => {});
  }
  await smoothMoveAndClick(page, "#tablaRecompras tbody tr td:first-child", 1500);
  await page.screenshot({ path: path.join(capDir, "21b_ventas_recompras_expandido.png") });
});

// 10. Record Clip 11: Catálogo de Productos (4 líneas + Ficha Técnica Modal XL + Métricas de Ventas)
await recordClip("vid-11-ventas-catalogo-metricas", authState, async (page) => {
  await page.goto(`${BASE}/Ventas/catalogo_productos.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1600);

  await page.goto(`${BASE}/Ventas/lista_maquinas.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1300);
  // Open XL Ficha Técnica Modal
  const eyeMaq = page.locator('button:has(.bi-eye), a:has(.bi-eye), [onclick*="verFicha"], [data-bs-toggle="modal"]').first();
  if (await eyeMaq.count()) {
    await eyeMaq.click({ force: true }).catch(() => {});
    await page.waitForTimeout(1600);
    await page.screenshot({ path: path.join(capDir, "24b_ventas_ficha_tecnica_maquina.png") });
    await page.keyboard.press("Escape");
    await page.waitForTimeout(500);
  }

  await page.goto(`${BASE}/Ventas/lista_saborizantes.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);

  await page.goto(`${BASE}/Ventas/dashboard_marketing.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(2000);
});

// 11. Record Clip 12: Administración Global (Personal Staff RBAC, Control Feedback, Perfil y Preferencias Oscuro)
await recordClip("vid-12-admin-global", authState, async (page) => {
  await page.goto(`${BASE}/usuarios.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1400);
  await smoothMoveAndClick(page, '[data-bs-target="#modalNuevoUsuario"], button:has-text("Registrar Personal")', 1400);
  await page.screenshot({ path: path.join(capDir, "26b_global_modal_usuario.png") });
  await page.keyboard.press("Escape");
  await page.waitForTimeout(500);

  await page.goto(`${BASE}/control_feedback.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1400);

  await page.goto(`${BASE}/perfil.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);

  await page.goto(`${BASE}/preferencias.php`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);
  // Toggle Dark Mode
  const darkOpt = page.locator('label:has-text("Oscuro"), button:has-text("Oscuro"), [value="dark"], [data-theme-value="dark"]').first();
  if (await darkOpt.count()) {
    await darkOpt.click({ force: true }).catch(() => {});
    await page.waitForTimeout(1400);
    await page.screenshot({ path: path.join(capDir, "29b_preferencias_oscuro.png") });
    // Restore Claro
    const lightOpt = page.locator('label:has-text("Claro"), button:has-text("Claro"), [value="light"]').first();
    if (await lightOpt.count()) {
      await lightOpt.click({ force: true }).catch(() => {});
      await page.waitForTimeout(600);
    }
  }
});

await browser.close();
fs.rmSync(tmpVidDir, { recursive: true, force: true });
console.log("\nALL LIVE VIDEOS AND INTERACTIVE SCREENSHOTS COMPLETED!");
