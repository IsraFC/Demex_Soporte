import React from "react";
import { Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_FAMILY, clampInterp, fadeSlideStyle } from "../theme";

export const Scene02FlujoIntegral: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const flowAProgress = clampInterp(
    frame,
    [10, Math.round(durationInFrames * 0.5)],
    [0, 5]
  );
  const flowBProgress = clampInterp(
    frame,
    [Math.round(durationInFrames * 0.44), Math.round(durationInFrames * 0.92)],
    [0, 5]
  );

  const flowA = [
    {
      tag: "1 · ALMACÉN",
      color: "#0D6EFD",
      title: "Registro de Contenedor",
      img: "captures/06b_almacen_registro_lote_lleno.png",
    },
    {
      tag: "2 · ALMACÉN",
      color: "#0D6EFD",
      title: "Gestión de Lotes y Series",
      img: "captures/05_almacen_lotes.png",
    },
    {
      tag: "3 · SOPORTE LAB",
      color: "#0DCAF0",
      title: "Laboratorio de Calibración",
      img: "captures/08_soporte_laboratorio.png",
    },
    {
      tag: "4 · GARANTÍAS",
      color: "#198754",
      title: "Entrega y Póliza Vigente",
      img: "captures/12_soporte_maquinas.png",
    },
    {
      tag: "5 · POST-VENTA",
      color: "#DC3545",
      title: "Tickets y Analítica (958)",
      img: "captures/09_soporte_seguimiento.png",
    },
  ];

  const flowB = [
    {
      tag: "1 · WEB PÚBLICA",
      color: "#FFC107",
      title: "Formulario de Interés",
      img: "captures/01_formulario_publico.png",
    },
    {
      tag: "2 · VENTAS CRM",
      color: "#FD7E14",
      title: "Prospectos y Semáforo",
      img: "captures/17_ventas_prospectos.png",
    },
    {
      tag: "3 · COTIZADOR",
      color: "#DC3545",
      title: "Cotización Dual y PDF #9",
      img: "captures/20_ventas_pdf_cotizacion.png",
    },
    {
      tag: "4 · CARTERA CLV",
      color: "#198754",
      title: "Clientes Consolidados",
      img: "captures/22_ventas_clientes.png",
    },
    {
      tag: "5 · RETENCIÓN",
      color: "#0D6EFD",
      title: "Recompras y Catálogo",
      img: "captures/21b_ventas_recompras_expandido.png",
    },
  ];

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        background:
          "linear-gradient(145deg, #0B1120 0%, #131C31 55%, #1A162B 100%)",
        fontFamily: FONT_FAMILY,
        padding: "26px 38px 90px 38px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          ...fadeSlideStyle(frame, 0, 16, 14),
        }}
      >
        <Img
          src={staticFile("img/logo_demex.png")}
          style={{ height: 42, objectFit: "contain" }}
        />
        <div>
          <div style={{ color: "#FFFFFF", fontSize: 24, fontWeight: 700 }}>
            Flujo Operativo End-to-End en sistemasdemextor.com
          </div>
          <div style={{ color: "#94A3B8", fontSize: 13 }}>
            Pantallas reales interconectadas sobre la base de datos central{" "}
            <strong style={{ color: "#F87171" }}>DEMEX</strong>
          </div>
        </div>
      </div>

      {/* Cadena A */}
      <div
        style={{
          backgroundColor: "rgba(30, 41, 59, 0.72)",
          borderRadius: 18,
          border: "1px solid rgba(59, 130, 246, 0.32)",
          padding: "14px 18px",
        }}
      >
        <div
          style={{
            color: "#60A5FA",
            fontWeight: 700,
            fontSize: 13.5,
            marginBottom: 10,
          }}
        >
          ⚙️ CADENA TÉCNICA · ALMACÉN ↔ LABORATORIO DE LOTES ↔ GARANTÍA Y
          SOPORTE TÉCNICO
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {flowA.map((item, idx) => {
            const active = flowAProgress >= idx + 0.15;
            const current =
              flowAProgress >= idx && flowAProgress < idx + 1.1;
            return (
              <React.Fragment key={item.title}>
                <div
                  style={{
                    flex: 1,
                    backgroundColor: "#0F172A",
                    borderRadius: 12,
                    overflow: "hidden",
                    border: `2px solid ${current ? item.color : active ? "#334155" : "#1E293B"}`,
                    opacity: active ? 1 : 0.45,
                    transform: `scale(${current ? 1.03 : 1})`,
                    boxShadow: current
                      ? `0 0 22px ${item.color}66`
                      : "0 6px 16px rgba(0,0,0,0.3)",
                  }}
                >
                  <div style={{ height: 148, overflow: "hidden" }}>
                    <Img
                      src={staticFile(item.img)}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "top center",
                      }}
                    />
                  </div>
                  <div style={{ padding: "8px 10px" }}>
                    <span
                      style={{
                        backgroundColor: item.color,
                        color: item.color === "#0DCAF0" ? "#0F172A" : "#FFF",
                        fontSize: 9.5,
                        fontWeight: 700,
                        padding: "2px 7px",
                        borderRadius: 999,
                      }}
                    >
                      {item.tag}
                    </span>
                    <div
                      style={{
                        color: "#F8FAFC",
                        fontSize: 12.5,
                        fontWeight: 700,
                        marginTop: 4,
                      }}
                    >
                      {item.title}
                    </div>
                  </div>
                </div>
                {idx < flowA.length - 1 && (
                  <span style={{ color: "#60A5FA", fontWeight: 700, fontSize: 18 }}>
                    ➔
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Cadena B */}
      <div
        style={{
          backgroundColor: "rgba(30, 41, 59, 0.72)",
          borderRadius: 18,
          border: "1px solid rgba(16, 185, 129, 0.32)",
          padding: "14px 18px",
        }}
      >
        <div
          style={{
            color: "#34D399",
            fontWeight: 700,
            fontSize: 13.5,
            marginBottom: 10,
          }}
        >
          💼 CADENA COMERCIAL · FORMULARIO WEB ➔ EMBUDO CRM ➔ COTIZACIÓN PDF ➔
          CARTERA Y RECOMPRAS
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {flowB.map((item, idx) => {
            const active = flowBProgress >= idx + 0.15;
            const current =
              flowBProgress >= idx && flowBProgress < idx + 1.1;
            return (
              <React.Fragment key={item.title}>
                <div
                  style={{
                    flex: 1,
                    backgroundColor: "#0F172A",
                    borderRadius: 12,
                    overflow: "hidden",
                    border: `2px solid ${current ? item.color : active ? "#334155" : "#1E293B"}`,
                    opacity: active ? 1 : 0.45,
                    transform: `scale(${current ? 1.03 : 1})`,
                    boxShadow: current
                      ? `0 0 22px ${item.color}66`
                      : "0 6px 16px rgba(0,0,0,0.3)",
                  }}
                >
                  <div style={{ height: 148, overflow: "hidden" }}>
                    <Img
                      src={staticFile(item.img)}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "top center",
                      }}
                    />
                  </div>
                  <div style={{ padding: "8px 10px" }}>
                    <span
                      style={{
                        backgroundColor: item.color,
                        color: item.color === "#FFC107" ? "#0F172A" : "#FFF",
                        fontSize: 9.5,
                        fontWeight: 700,
                        padding: "2px 7px",
                        borderRadius: 999,
                      }}
                    >
                      {item.tag}
                    </span>
                    <div
                      style={{
                        color: "#F8FAFC",
                        fontSize: 12.5,
                        fontWeight: 700,
                        marginTop: 4,
                      }}
                    >
                      {item.title}
                    </div>
                  </div>
                </div>
                {idx < flowB.length - 1 && (
                  <span style={{ color: "#34D399", fontWeight: 700, fontSize: 18 }}>
                    ➔
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};
