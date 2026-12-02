import React from "react";
import { LiveModuleShowcase } from "../components/LiveModuleShowcase";

export const Scene07SoporteEstadisticas: React.FC = () => {
  return (
    <LiveModuleShowcase
      videoSrc="videos/vid-07-soporte-estadisticas.webm"
      videoRoute="Soporte/estadisticas.php"
      videoCallout="Estadísticas Ejecutivas de Soporte en vivo (958 Tickets)"
      videoShare={0.48}
      slides={[
        {
          src: "captures/14a_soporte_estadisticas_graficas.png",
          route: "Soporte/estadisticas.php",
          calloutTitle: "Gráficas Dinámicas de Garantías, Equipos y Fallas",
          calloutDetail:
            "Distribución real de 958 tickets: 789 equipos funcionando, 925 cerrados y análisis por falla",
          focusZoom: [56, 48, 1.05],
        },
        {
          src: "captures/14b_soporte_estadisticas_tablas.png",
          route: "Soporte/estadisticas.php#costos-tiempos",
          calloutTitle: "Análisis Financiero Acumulado y Tiempo de Solución",
          calloutDetail:
            "Concentrado monetario por concepto y promedio de días de respuesta por tipo de acción",
          focusZoom: [56, 55, 1.05],
        },
        {
          src: "captures/14c_soporte_estadisticas_pdf_btn.png",
          route: "Soporte/estadisticas.php#reporte-pdf",
          calloutTitle: "Exportación Directa de Reporte Ejecutivo en PDF",
          calloutDetail:
            "Genera el informe gerencial multipágina listo para dirección e impresión",
          focusZoom: [56, 75, 1.06],
        },
      ]}
    />
  );
};
