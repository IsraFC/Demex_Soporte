import React from "react";
import { LiveModuleShowcase } from "../components/LiveModuleShowcase";

export const Scene03AlmacenLotes: React.FC = () => {
  return (
    <LiveModuleShowcase
      videoSrc="videos/vid-03-almacen.webm"
      videoRoute="Almacen/index.php  →  Almacen/registro_lote.php"
      videoCallout="Módulo Almacén en vivo: Gestión de Lotes y Registro de Contenedor"
      videoShare={0.52}
      slides={[
        {
          src: "captures/05_almacen_lotes.png",
          route: "Almacen/index.php",
          calloutTitle: "Gestión de Lotes de Importación",
          calloutDetail:
            "KPIs en vivo de Lotes, Total de Unidades, Sin Revisar en caja y Disponibles para Venta",
          focusZoom: [55, 32, 1.05],
        },
        {
          src: "captures/06_almacen_registro_lote.png",
          route: "Almacen/registro_lote.php",
          calloutTitle: "Alta de Nuevo Contenedor / Embarque",
          calloutDetail:
            "Captura de identificador de contenedor, tipo de stock (Original o Demo) y fecha de arribo",
          focusZoom: [50, 42, 1.04],
        },
        {
          src: "captures/06b_almacen_registro_lote_lleno.png",
          route: "Almacen/registro_lote.php",
          calloutTitle: "Desglose Dinámico de Maquinaria por Modelo",
          calloutDetail:
            "Genera unidades individuales para asignación de serie física única y chat colaborativo por lote",
          focusZoom: [55, 62, 1.06],
        },
      ]}
    />
  );
};
