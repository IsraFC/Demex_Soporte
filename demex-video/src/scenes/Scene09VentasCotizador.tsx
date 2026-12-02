import React from "react";
import { LiveModuleShowcase } from "../components/LiveModuleShowcase";

export const Scene09VentasCotizador: React.FC = () => {
  return (
    <LiveModuleShowcase
      videoSrc="videos/vid-09-ventas-cotizador.webm"
      videoRoute="Ventas/cotizaciones.php  →  generar_pdf_cotizacion.php?id_cotizacion=9"
      videoCallout="Generador de Cotizaciones Dual y PDF Oficial #9 en vivo"
      videoShare={0.46}
      slides={[
        {
          src: "captures/19a_ventas_cotizador_maquinaria.png",
          route: "Ventas/cotizaciones.php (Modo Maquinaria)",
          calloutTitle: "Modo 1: Cotización de Maquinaria Individual",
          calloutDetail:
            "Precios automáticos Público General / Distribuidor, descuentos y ficha técnica integrada",
          focusZoom: [56, 46, 1.05],
        },
        {
          src: "captures/19b_ventas_cotizador_materia_prima.png",
          route: "Ventas/cotizaciones.php (Modo Materia Prima)",
          calloutTitle: "Modo 2: Materia Prima Multi-Partida",
          calloutDetail:
            "Partidas dinámicas de Bases en bulto y Saborizantes por kilo con cálculo instantáneo",
          focusZoom: [56, 48, 1.05],
        },
        {
          src: "captures/20_ventas_pdf_cotizacion.png",
          route: "Ventas/generar_pdf_cotizacion.php?id_cotizacion=9",
          calloutTitle: "Documento Oficial Imprimible — COTIZACIÓN #9",
          calloutDetail:
            "Formato corporativo DEMEXTOR SA DE CV con desglose de SKUs, precios e importe neto",
          focusZoom: [56, 44, 1.06],
        },
        {
          src: "captures/20b_ventas_pdf_cotizacion_abajo.png",
          route: "Ventas/generar_pdf_cotizacion.php#cuentas-garantia",
          calloutTitle: "Condiciones de Garantía y Cuentas Bancarias Oficiales",
          calloutDetail:
            "Incluye póliza integral de 1 y 2 años y cuentas de liquidación Banorte y Banamex",
          focusZoom: [56, 68, 1.06],
        },
      ]}
    />
  );
};
