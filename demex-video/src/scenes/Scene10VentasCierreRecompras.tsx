import React from "react";
import { LiveModuleShowcase } from "../components/LiveModuleShowcase";

export const Scene10VentasCierreRecompras: React.FC = () => {
  return (
    <LiveModuleShowcase
      videoSrc="videos/vid-10-ventas-recompras-clientes.webm"
      videoRoute="Ventas/clientes.php  →  historial_compras.php  →  recompras_crm.php"
      videoCallout="Cartera Activa CLV, Historial de Compras y Panel de Recompras en vivo"
      videoShare={0.46}
      slides={[
        {
          src: "captures/17c_ventas_modal_cotizacion.png",
          route: "Ventas/leads_crm.php#modalDetallesCotizacion",
          calloutTitle: "Validación Ejecutiva y Cierre de Venta (#9)",
          calloutDetail:
            "Al liberar la venta, el prospecto migra automáticamente al padrón activo de clientes",
          focusZoom: [50, 50, 1.06],
        },
        {
          src: "captures/22_ventas_clientes.png",
          route: "Ventas/clientes.php",
          calloutTitle: "Catálogo Consolidado de Clientes y CLV",
          calloutDetail:
            "Monitoreo de Valor Comercial acumulado, compradores frecuentes e inactivos > 6 meses",
          focusZoom: [56, 45, 1.05],
        },
        {
          src: "captures/21b_ventas_recompras_expandido.png",
          route: "Ventas/recompras_crm.php",
          calloutTitle: "Panel de Recompras de Cartera Activa",
          calloutDetail:
            "Seguimiento de nuevas cotizaciones para clientes recurrentes y distribuidores",
          focusZoom: [56, 48, 1.06],
        },
        {
          src: "captures/22b_ventas_historial_compras.png",
          route: "Ventas/historial_compras.php",
          calloutTitle: "Expediente e Historial de Órdenes por Cliente",
          calloutDetail:
            "Consulta histórica de artículos adquiridos, inversión acumulada y acceso al PDF",
          focusZoom: [56, 45, 1.05],
        },
      ]}
    />
  );
};
