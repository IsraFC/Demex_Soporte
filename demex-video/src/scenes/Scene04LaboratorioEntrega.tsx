import React from "react";
import { LiveModuleShowcase } from "../components/LiveModuleShowcase";

export const Scene04LaboratorioEntrega: React.FC = () => {
  return (
    <LiveModuleShowcase
      videoSrc="videos/vid-04-laboratorio-indicadores.webm"
      videoRoute="Soporte/revision_importaciones.php  →  Almacen/indicadores.php"
      videoCallout="Conexión en vivo Almacén ↔ Laboratorio de Lotes e Indicadores"
      videoShare={0.46}
      slides={[
        {
          src: "captures/08_soporte_laboratorio.png",
          route: "Soporte/revision_importaciones.php",
          calloutTitle: "Laboratorio de Lotes (Área Soporte Técnico)",
          calloutDetail:
            "Recepción en taller, calibración mecánica/electrónica y liberación hacia Almacén",
          focusZoom: [55, 35, 1.05],
        },
        {
          src: "captures/12_soporte_maquinas.png",
          route: "Soporte/maquinas.php",
          calloutTitle: "Póliza de Garantía Activada tras Entrega al Cliente",
          calloutDetail:
            "Al entregar una unidad desde Almacén se registra automáticamente su serie y vigencia (1 o 2 años)",
          focusZoom: [55, 50, 1.05],
        },
        {
          src: "captures/07_almacen_indicadores.png",
          route: "Almacen/indicadores.php",
          calloutTitle: "Indicadores de Tiempos de Permanencia",
          calloutDetail:
            "Monitoreo de días promedio en Espera en Caja, Ajustes Almacén, Soporte y Ciclo Total",
          focusZoom: [55, 48, 1.05],
        },
      ]}
    />
  );
};
