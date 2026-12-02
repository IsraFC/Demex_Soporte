import React from "react";
import { LiveModuleShowcase } from "../components/LiveModuleShowcase";

export const Scene11VentasCatalogoMetricas: React.FC = () => {
  return (
    <LiveModuleShowcase
      videoSrc="videos/vid-11-ventas-catalogo-metricas.webm"
      videoRoute="Ventas/catalogo_productos.php  →  lista_maquinas.php  →  dashboard_marketing.php"
      videoCallout="Catálogo Interactivo de 4 Líneas, Ficha Técnica XL y Métricas en vivo"
      videoShare={0.46}
      slides={[
        {
          src: "captures/23_ventas_catalogo_productos.png",
          route: "Ventas/catalogo_productos.php",
          calloutTitle: "Catálogo Central de Productos (4 Divisiones)",
          calloutDetail:
            "Máquinas (8 Eq), Bases para Helado (2 Ins), Saborizantes (13 Sab) y Refacciones",
          focusZoom: [56, 48, 1.05],
        },
        {
          src: "captures/24b_ventas_ficha_tecnica_maquina.png",
          route: "Ventas/lista_maquinas.php#modalDetalleMaquina",
          calloutTitle: "Ficha Técnica Comercial Ilustrada — DEMEX 313T",
          calloutDetail:
            "Render oficial, especificaciones técnicas, stock y comparativa Público vs Distribuidor",
          focusZoom: [50, 50, 1.06],
        },
        {
          src: "captures/24d_ventas_lista_saborizantes.png",
          route: "Ventas/lista_saborizantes.php",
          calloutTitle: "Inventario de Bases y Saborizantes Concentrados",
          calloutDetail:
            "Control de presentaciones, precios diferenciados y disponibilidad comercial",
          focusZoom: [56, 48, 1.05],
        },
        {
          src: "captures/24f_ventas_alta_producto.png",
          route: "Ventas/alta_producto.php",
          calloutTitle: "Alta Inteligente de Productos por Categoría",
          calloutDetail:
            "Generación automática de prefijo SKU (MAQ-, BAS-, SAB-, REF-) y atributos dinámicos",
          focusZoom: [56, 48, 1.05],
        },
        {
          src: "captures/25_ventas_metricas.png",
          route: "Ventas/dashboard_marketing.php",
          calloutTitle: "Tablero Ejecutivo de Métricas de Ventas",
          calloutDetail:
            "Efectividad por canal de atracción, tasa de conversión, Clientes VIP y ventas por modelo",
          focusZoom: [56, 48, 1.05],
        },
      ]}
    />
  );
};
