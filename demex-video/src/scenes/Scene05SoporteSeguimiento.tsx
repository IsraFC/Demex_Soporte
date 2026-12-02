import React from "react";
import { LiveModuleShowcase } from "../components/LiveModuleShowcase";

export const Scene05SoporteSeguimiento: React.FC = () => {
  return (
    <LiveModuleShowcase
      videoSrc="videos/vid-05-soporte-seguimiento.webm"
      videoRoute="Soporte/index.php  →  Nuevo Ticket (Serie dm250560)"
      videoCallout="Soporte Técnico en vivo: Seguimiento, Búsqueda por Serie y Alta de Ticket"
      videoShare={0.48}
      slides={[
        {
          src: "captures/09_soporte_seguimiento.png",
          route: "Soporte/index.php",
          calloutTitle: "Panel Central de Seguimiento (958 Tickets Reales)",
          calloutDetail:
            "29 abiertos, $11,700.00 por cobrar y alerta activa de 18 tickets críticos mayores a 2 semanas",
          focusZoom: [56, 38, 1.04],
        },
        {
          src: "captures/09b_soporte_modal_nuevo_ticket.png",
          route: "Soporte/index.php#modalNuevoTicket",
          calloutTitle: "Apertura Rápida por Número de Serie (dm250560)",
          calloutDetail:
            "Identificación automática en vivo: Estefani Torres · Modelo DEMEX 313T",
          focusZoom: [50, 50, 1.08],
        },
        {
          src: "captures/10_soporte_formulario_ticket.png",
          route: "Soporte/editar_ticket.php",
          calloutTitle: "Diagnóstico Técnico y Validación de Garantía",
          calloutDetail:
            "Clasificación de llamada, tipo de falla, estatus operativo y asignación de técnico",
          focusZoom: [55, 45, 1.05],
        },
        {
          src: "captures/10b_soporte_formulario_costos.png",
          route: "Soporte/editar_ticket.php#costos",
          calloutTitle: "Desglose Dinámico de Logística, Tiempos y Costos",
          calloutDetail:
            "Cálculo automático de días de acción, costos de refacciones, viáticos, envío y facturación",
          focusZoom: [55, 65, 1.05],
        },
      ]}
    />
  );
};
