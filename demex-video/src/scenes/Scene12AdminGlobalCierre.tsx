import React from "react";
import { Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { LiveModuleShowcase } from "../components/LiveModuleShowcase";
import { FONT_FAMILY, fadeSlideStyle } from "../theme";

export const Scene12AdminGlobalCierre: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const outroStart = Math.round(durationInFrames * 0.78);

  if (frame < outroStart) {
    return (
      <LiveModuleShowcase
        videoSrc="videos/vid-12-admin-global.webm"
        videoRoute="usuarios.php  →  control_feedback.php  →  perfil.php  →  preferencias.php"
        videoCallout="Administración Global RBAC, Control de Calidad, Perfil y Preferencias en vivo"
        videoShare={0.44}
        slides={[
          {
            src: "captures/26b_global_modal_usuario.png",
            route: "usuarios.php#modalNuevoUsuario",
            calloutTitle: "Gestión de Personal Staff y Permisos RBAC",
            calloutDetail:
              "Asignación granular de roles: Administrador, Soporte, Ventas y Almacén",
            focusZoom: [52, 48, 1.05],
          },
          {
            src: "captures/27_global_control_feedback.png",
            route: "control_feedback.php",
            calloutTitle: "Bitácora Global de Incidencias y Control de Calidad",
            calloutDetail:
              "Seguimiento interno de reportes técnicos y mejoras continuas por pantalla origen",
            focusZoom: [56, 45, 1.05],
          },
          {
            src: "captures/28_perfil.png",
            route: "perfil.php",
            calloutTitle: "Gestión de Mi Perfil y Seguridad de Cuenta",
            calloutDetail:
              "Fotografía con compresión automática, datos personales y cambio seguro de contraseña",
            focusZoom: [56, 48, 1.05],
          },
          {
            src: "captures/29b_preferencias_oscuro.png",
            route: "preferencias.php",
            calloutTitle: "Preferencias Reactivas del Portal",
            calloutDetail:
              "Configuración de esquema visual (Claro / Oscuro), densidad de lectura y alertas sonoras",
            focusZoom: [56, 48, 1.05],
          },
        ]}
      />
    );
  }

  // Final Executive Mosaic with Real Live Captures from sistemasdemextor.com
  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        background:
          "radial-gradient(circle at 50% 35%, #1E293B 0%, #0F172A 70%, #070B14 100%)",
        fontFamily: FONT_FAMILY,
        padding: "34px 50px 92px 50px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        ...fadeSlideStyle(frame, outroStart, 16, 18),
      }}
    >
      <div style={{ textAlign: "center" }}>
        <Img
          src={staticFile("img/logo_demex.png")}
          style={{ height: 64, objectFit: "contain", marginBottom: 12 }}
        />
        <div style={{ fontSize: 34, fontWeight: 700, color: "#FFFFFF" }}>
          Portal Corporativo Central{" "}
          <span style={{ color: "#DC3545" }}>sistemasdemextor.com</span>
        </div>
        <div style={{ fontSize: 16, color: "#CBD5E1", marginTop: 4 }}>
          Almacén · Laboratorio y Soporte Técnico · Ventas &amp; CRM ·
          Administración Global
        </div>
      </div>

      {/* 4 Real Live Screens Mosaic */}
      <div style={{ display: "flex", gap: 18, width: "100%" }}>
        {[
          ["Almacén y Lotes", "captures/06b_almacen_registro_lote_lleno.png"],
          ["Soporte Técnico (958 Tickets)", "captures/09_soporte_seguimiento.png"],
          ["Cotizador y PDF Oficial #9", "captures/20_ventas_pdf_cotizacion.png"],
          ["Catálogo y Ventas CRM", "captures/23_ventas_catalogo_productos.png"],
        ].map(([lbl, img]) => (
          <div
            key={lbl}
            style={{
              flex: 1,
              backgroundColor: "#0F172A",
              borderRadius: 14,
              overflow: "hidden",
              border: "2px solid rgba(220,53,69,0.55)",
              boxShadow: "0 16px 36px rgba(0,0,0,0.45)",
            }}
          >
            <div style={{ height: 225, overflow: "hidden" }}>
              <Img
                src={staticFile(img)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "top center",
                }}
              />
            </div>
            <div
              style={{
                padding: "10px 14px",
                color: "#FFFFFF",
                fontWeight: 700,
                fontSize: 13.5,
                textAlign: "center",
                backgroundColor: "#1E1E1E",
              }}
            >
              {lbl}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          color: "#94A3B8",
          fontSize: 13.5,
          fontWeight: 500,
        }}
      >
        © 2026 Desarrollo Mexicano S.A. de C.V. · San Andrés Cholula, Puebla,
        México
      </div>
    </div>
  );
};
