import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const workspaceRoot = path.resolve(projectRoot, "..");

const envPath = path.join(workspaceRoot, ".env");
const envContent = fs.readFileSync(envPath, "utf8");
const apiKeyMatch = envContent.match(/ELEVENLABS_API_KEY=(\S+)/);
if (!apiKeyMatch) {
  throw new Error("ELEVENLABS_API_KEY not found in .env");
}
const API_KEY = apiKeyMatch[1].trim();

// Native Mexican Spanish professional voice from user's ElevenLabs account
const VOICE_ID = "MMg50Rq1jyJ5ngEK4Yvg"; // Asistente Caja Viva (MX)

export const SCENES = [
  {
    id: "scene-01-acceso-inicio",
    moduleTag: "ACCESO Y PORTAL CENTRAL",
    stepLabel: "01 / 12 · Login, Seguridad e Inicio",
    accent: "#DC3545",
    ttsText:
      "Bienvenido al Portal Corporativo DEMEX, la plataforma integral de Desarrollo Mexicano que conecta Almacén, Soporte Técnico y Ventas en un solo ecosistema. El acceso cuenta con validación segura, recuperación por correo y bloqueo automático ante intentos fallidos. Al ingresar, la pantalla de inicio presenta el estado de sesión activa, los roles asignados y el reloj ejecutivo en tiempo real.",
    subtitle:
      "Portal Corporativo DEMEX: Control de Acceso seguro, recuperación de cuenta y pantalla ejecutiva de Inicio.",
  },
  {
    id: "scene-02-flujo-integral",
    moduleTag: "ARQUITECTURA DE PROCESOS",
    stepLabel: "02 / 12 · Flujo Integral del Sistema",
    accent: "#DC3545",
    ttsText:
      "El flujo operativo articula dos cadenas sincronizadas sobre una misma base de datos. En la cadena técnica, Almacén recibe contenedores, asigna números de serie, envía equipos al Laboratorio de Soporte para calibración y activa automáticamente la garantía al entregar al cliente. En paralelo, la cadena comercial capta prospectos desde el formulario público, genera cotizaciones en Ventas y consolida la cartera activa.",
    subtitle:
      "Flujo integral del proceso: trazabilidad continua entre Almacén, Laboratorio de Soporte y Ventas CRM.",
  },
  {
    id: "scene-03-almacen-lotes",
    moduleTag: "MÓDULO ALMACÉN",
    stepLabel: "03 / 12 · Recepción de Lotes y Apertura de Caja",
    accent: "#0D6EFD",
    ttsText:
      "Comenzamos en el módulo de Almacén. En Nuevo Lote de Importación registramos la llegada de cada contenedor y el desglose de unidades por modelo. En Gestión de Lotes monitoreamos indicadores clave y desplegamos la maquinaria en caja. Al abrir una unidad, asignamos su número de serie físico único, firmamos el avance hacia Disponible para Soporte y colaboramos en vivo mediante el chat flotante del lote.",
    subtitle:
      "Módulo Almacén: Registro de contenedores, apertura de caja con serie física única y chat colaborativo en vivo.",
  },
  {
    id: "scene-04-laboratorio-entrega",
    moduleTag: "ALMACÉN ↔ LABORATORIO SOPORTE",
    stepLabel: "04 / 12 · Calibración, Entrega con Garantía e Indicadores",
    accent: "#198754",
    ttsText:
      "En Laboratorio de Lotes, el área de Soporte recibe los equipos en taller, calibra refrigeración y electrónica, y los libera de vuelta a Almacén como Disponibles para Venta, Comodato o Cambio. Al concretarse la compra, Almacén asigna el cliente y activa automáticamente su póliza de garantía por uno o dos años. Además, la vista de Indicadores mide los días promedio y cuellos de botella por etapa.",
    subtitle:
      "Calibración en Laboratorio de Soporte, entrega con activación automática de garantía e Indicadores de permanencia.",
  },
  {
    id: "scene-05-soporte-seguimiento",
    moduleTag: "MÓDULO SOPORTE TÉCNICO",
    stepLabel: "05 / 12 · Panel de Seguimiento y Nuevo Ticket",
    accent: "#DC3545",
    ttsText:
      "Cuando un cliente requiere atención postventa, entramos al módulo de Soporte Técnico. El Panel de Seguimiento muestra tickets abiertos, saldos por cobrar y alertas críticas mayores a catorce días. Con el botón Nuevo Ticket buscamos por número de serie, validando al instante si la garantía está vigente. Registramos el diagnóstico, asignamos técnico operativo y calculamos tiempos, costos de refacciones y envío.",
    subtitle:
      "Soporte Técnico: Panel de Seguimiento, alerta de críticos, validación automática de garantía y alta de tickets.",
  },
  {
    id: "scene-06-soporte-directorios",
    moduleTag: "MÓDULO SOPORTE TÉCNICO",
    stepLabel: "06 / 12 · Resumen, Máquinas, Clientes y Técnicos",
    accent: "#0DCAF0",
    ttsText:
      "Cada folio despliega su Resumen Ejecutivo con historial técnico y desglose financiero, además de la vista personal Mis Tickets. El módulo integra también el padrón de Máquinas y Garantía con ficha rápida del cliente, el Directorio de Clientes con enlace directo a WhatsApp y mapa geográfico, el catálogo nacional de Técnicos por zona, así como herramientas de importación masiva y respaldo en Excel.",
    subtitle:
      "Resumen ejecutivo de ticket, Mis Tickets, Máquinas y Garantía, Directorio con WhatsApp y Mapa, Técnicos y Respaldos.",
  },
  {
    id: "scene-07-soporte-estadisticas",
    moduleTag: "MÓDULO SOPORTE TÉCNICO",
    stepLabel: "07 / 12 · Estadísticas y Reporte Ejecutivo PDF",
    accent: "#6F42C1",
    ttsText:
      "Para la toma de decisiones técnicas, la pantalla de Estadísticas de Soporte consolida gráficas dinámicas de garantías vigentes, operatividad de equipos, tipos de falla recurrentes y acciones ejecutadas. Incluye además el análisis financiero acumulado por concepto, los tiempos promedio de solución en días y exportación directa de todo el informe ejecutivo en formato P D F.",
    subtitle:
      "Estadísticas de Soporte: gráficas de fallas y garantías, análisis de costos, tiempos de solución y reporte en PDF.",
  },
  {
    id: "scene-08-ventas-prospectos",
    moduleTag: "MÓDULO VENTAS & CRM",
    stepLabel: "08 / 12 · Formulario Público y Embudo con Semáforo",
    accent: "#FFC107",
    ttsText:
      "Pasamos ahora al módulo de Ventas y C R M. La captación inicia en el Formulario Público web o mediante registro interno, capturando canal de origen, WhatsApp y equipo de interés. El prospecto ingresa de inmediato al panel de Control de Prospectos, donde un semáforo inteligente clasifica cada oportunidad en En Curso, Atención o Urgente, notificando los seguimientos programados del día.",
    subtitle:
      "Ventas y CRM: Formulario público de captación y embudo de Prospectos con semáforo inteligente de seguimiento.",
  },
  {
    id: "scene-09-ventas-cotizador",
    moduleTag: "MÓDULO VENTAS & CRM",
    stepLabel: "09 / 12 · Cotizador Dual y Documento PDF Oficial",
    accent: "#DC3545",
    ttsText:
      "Desde el embudo abrimos el Generador de Cotizaciones, que opera en dos modalidades: Maquinaria, cargando precios de Público General o Distribuidor junto con su ficha técnica; y Materia Prima, permitiendo agregar múltiples partidas de bases y saborizantes con descuentos individuales, flete e I V A. Al guardar, el sistema emite la cotización formal en P D F con cuentas bancarias y condiciones de garantía.",
    subtitle:
      "Generador de Cotizaciones dual (Maquinaria y Materia Prima multi-partida) y documento PDF corporativo oficial.",
  },
  {
    id: "scene-10-ventas-cierre-recompras",
    moduleTag: "MÓDULO VENTAS & CRM",
    stepLabel: "10 / 12 · Cierre de Venta, Cartera CLV y Recompras",
    accent: "#198754",
    ttsText:
      "Cuando el prospecto aprueba la propuesta, el asesor libera la venta con un clic, migrando automáticamente el expediente al Catálogo de Clientes activos y registrando su primera orden. Desde la cartera monitoreamos el valor comercial acumulado, compradores frecuentes e inactivos, gestionamos nuevas cotizaciones en el Panel de Recompras y consultamos el Historial detallado de compras por cliente.",
    subtitle:
      "Cierre de venta con migración automática a Clientes, Valor Comercial (CLV), Panel de Recompras e Historial de órdenes.",
  },
  {
    id: "scene-11-ventas-catalogo-metricas",
    moduleTag: "MÓDULO VENTAS & CRM",
    stepLabel: "11 / 12 · Catálogo de Productos y Métricas de Ventas",
    accent: "#0D6EFD",
    ttsText:
      "El área comercial cuenta también con un Catálogo interactivo dividido en Máquinas, Bases para Helado, Saborizantes y Refacciones, con fichas técnicas ilustradas, control de stock y alta inteligente por código. Finalmente, el tablero de Métricas de Ventas evalúa la tasa de conversión por canal de atracción, el ticket promedio, el ranking de Clientes V I P y los ingresos por modelo.",
    subtitle:
      "Catálogo interactivo de 4 líneas de producto con Ficha Técnica ilustrada y tablero ejecutivo de Métricas de Ventas.",
  },
  {
    id: "scene-12-admin-global-cierre",
    moduleTag: "ADMINISTRACIÓN GLOBAL",
    stepLabel: "12 / 12 · Personal RBAC, Preferencias y Calidad",
    accent: "#DC3545",
    ttsText:
      "Para cerrar el ecosistema, los módulos globales permiten administrar al Personal Staff con permisos por rol, personalizar Mi Perfil y las Preferencias visuales incluyendo modo oscuro y densidad de lectura, además de auditar incidencias internas en la Bitácora de Control de Calidad. Portal Corporativo DEMEX: control total, trazabilidad y eficiencia en cada etapa de tu operación.",
    subtitle:
      "Administración de Personal RBAC, Perfil, Preferencias (Modo Oscuro), Control de Calidad y ecosistema unificado DEMEX.",
  },
];

// Accurate MPEG Layer III audio duration parser (supports ID3v2 skip + CBR/VBR frames)
function parseMp3DurationSeconds(buffer) {
  let offset = 0;
  // Skip ID3v2 tag if present
  if (
    buffer.length >= 10 &&
    buffer[0] === 0x49 &&
    buffer[1] === 0x44 &&
    buffer[2] === 0x33
  ) {
    const size =
      ((buffer[6] & 0x7f) << 21) |
      ((buffer[7] & 0x7f) << 14) |
      ((buffer[8] & 0x7f) << 7) |
      (buffer[9] & 0x7f);
    offset = 10 + size;
  }

  const bitratesV1L3 = [
    0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 0,
  ];
  const bitratesV2L3 = [
    0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, 0,
  ];
  const sampleRatesV1 = [44100, 48000, 32000, 0];
  const sampleRatesV2 = [22050, 24000, 16000, 0];
  const sampleRatesV25 = [11025, 12000, 8000, 0];

  let totalSamples = 0;
  let sampleRateUsed = 44100;

  while (offset + 4 <= buffer.length) {
    if (buffer[offset] === 0xff && (buffer[offset + 1] & 0xe0) === 0xe0) {
      const b1 = buffer[offset + 1];
      const b2 = buffer[offset + 2];
      const versionBits = (b1 >> 3) & 0x03; // 3 = V1, 2 = V2, 0 = V2.5
      const layerBits = (b1 >> 1) & 0x03; // 1 = Layer III
      const bitrateIdx = (b2 >> 4) & 0x0f;
      const srIdx = (b2 >> 2) & 0x03;
      const padding = (b2 >> 1) & 0x01;

      if (
        versionBits !== 1 &&
        layerBits === 1 &&
        bitrateIdx > 0 &&
        bitrateIdx < 15 &&
        srIdx < 3
      ) {
        const isV1 = versionBits === 3;
        const bitrate =
          (isV1 ? bitratesV1L3[bitrateIdx] : bitratesV2L3[bitrateIdx]) * 1000;
        const sr =
          versionBits === 3
            ? sampleRatesV1[srIdx]
            : versionBits === 2
              ? sampleRatesV2[srIdx]
              : sampleRatesV25[srIdx];
        const samplesPerFrame = isV1 ? 1152 : 576;
        const frameSize = Math.floor(
          ((isV1 ? 144 : 72) * bitrate) / sr + padding
        );
        if (frameSize > 0) {
          totalSamples += samplesPerFrame;
          sampleRateUsed = sr;
          offset += frameSize;
          continue;
        }
      }
    }
    offset++;
  }

  if (totalSamples > 0) {
    return totalSamples / sampleRateUsed;
  }
  // Fallback for 128kbps CBR
  return buffer.length / 16000;
}

async function main() {
  const outDir = path.join(projectRoot, "public", "voiceover");
  fs.mkdirSync(outDir, { recursive: true });

  const manifest = [];
  const FPS = 30;
  const TRANSITION_FRAMES = 15;
  const SCENE_PADDING_SECONDS = 1.1; // breathing room before/after voiceover

  for (const scene of SCENES) {
    const filePath = path.join(outDir, `${scene.id}.mp3`);
    let audioBuffer;

    if (fs.existsSync(filePath) && fs.statSync(filePath).size > 5000) {
      console.log(`[cached] ${scene.id}.mp3`);
      audioBuffer = fs.readFileSync(filePath);
    } else {
      console.log(`[generating] ${scene.id} (${scene.ttsText.length} chars)...`);
      const res = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}?output_format=mp3_44100_128`,
        {
          method: "POST",
          headers: {
            "xi-api-key": API_KEY,
            "Content-Type": "application/json",
            Accept: "audio/mpeg",
          },
          body: JSON.stringify({
            text: scene.ttsText,
            model_id: "eleven_multilingual_v2",
            voice_settings: {
              stability: 0.55,
              similarity_boost: 0.78,
              style: 0.25,
              use_speaker_boost: true,
            },
          }),
        }
      );

      if (!res.ok) {
        const errBody = await res.text();
        throw new Error(
          `ElevenLabs API failed for ${scene.id}: ${res.status} ${errBody}`
        );
      }

      audioBuffer = Buffer.from(await res.arrayBuffer());
      fs.writeFileSync(filePath, audioBuffer);
      console.log(
        `[saved] ${scene.id}.mp3 (${(audioBuffer.length / 1024).toFixed(1)} KB)`
      );
    }

    const audioDurationSec = Number(
      parseMp3DurationSeconds(audioBuffer).toFixed(3)
    );
    const durationInFrames = Math.ceil(
      (audioDurationSec + SCENE_PADDING_SECONDS) * FPS
    );

    manifest.push({
      ...scene,
      audioFile: `voiceover/${scene.id}.mp3`,
      audioDurationSec,
      durationInFrames,
    });
  }

  const totalSequenceFrames = manifest.reduce(
    (sum, s) => sum + s.durationInFrames,
    0
  );
  const totalTransitions = (manifest.length - 1) * TRANSITION_FRAMES;
  const totalCompositionFrames = totalSequenceFrames - totalTransitions;

  const dataDir = path.join(projectRoot, "src", "data");
  fs.mkdirSync(dataDir, { recursive: true });
  const tsOut = `// Auto-generated by scripts/generate-voiceover.mjs
export interface SceneManifestItem {
  id: string;
  moduleTag: string;
  stepLabel: string;
  accent: string;
  ttsText: string;
  subtitle: string;
  audioFile: string;
  audioDurationSec: number;
  durationInFrames: number;
}

export const FPS = ${FPS};
export const TRANSITION_FRAMES = ${TRANSITION_FRAMES};
export const TOTAL_DURATION_IN_FRAMES = ${totalCompositionFrames};

export const SCENE_MANIFEST: SceneManifestItem[] = ${JSON.stringify(manifest, null, 2)};
`;

  fs.writeFileSync(path.join(dataDir, "scenes.ts"), tsOut, "utf8");
  console.log(
    `\nDone! Total duration: ${(totalCompositionFrames / FPS).toFixed(1)}s (${totalCompositionFrames} frames @ ${FPS}fps)`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
