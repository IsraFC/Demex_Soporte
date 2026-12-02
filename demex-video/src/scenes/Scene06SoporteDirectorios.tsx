import React from "react";
import { LiveModuleShowcase } from "../components/LiveModuleShowcase";

export const Scene06SoporteDirectorios: React.FC = () => {
  return (
    <LiveModuleShowcase
      videoSrc="videos/vid-06-soporte-directorios.webm"
      videoRoute="Soporte/ · Resumen #958 · Mis Tickets · Máquinas · Clientes · Técnicos"
      videoCallout="Recorrido en vivo por Modales Ejecutivos, Directorios y Herramientas"
      videoShare={0.44}
      slides={[
        {
          src: "captures/09c_soporte_modal_resumen.png",
          route: "Soporte/index.php#modalVisualizar",
          calloutTitle: "Resumen Ejecutivo Total del Ticket (#958)",
          calloutDetail:
            "Vista de 2 columnas con observaciones técnicas, estatus de garantía y gestión financiera",
          focusZoom: [50, 48, 1.06],
        },
        {
          src: "captures/11_soporte_mis_tickets.png",
          route: "Soporte/tickets_usuario.php",
          calloutTitle: "Bandeja Personal: Mis Tickets",
          calloutDetail:
            "Filtrado individual automático para los folios creados por el usuario en sesión",
          focusZoom: [55, 40, 1.04],
        },
        {
          src: "captures/12b_soporte_maquinas_ficha_cliente.png",
          route: "Soporte/maquinas.php",
          calloutTitle: "Padrón de Máquinas y Garantías Vigentes",
          calloutDetail:
            "Control de series reales con tarjeta rápida flotante de datos del cliente",
          focusZoom: [55, 52, 1.05],
        },
        {
          src: "captures/13b_soporte_clientes_mapa.png",
          route: "Soporte/clientes.php",
          calloutTitle: "Directorio de Clientes con WhatsApp y Mapa",
          calloutDetail:
            "Contacto directo en un clic a WhatsApp y geolocalización en Google Maps",
          focusZoom: [55, 50, 1.05],
        },
        {
          src: "captures/15_soporte_tecnicos.png",
          route: "Soporte/tecnicos.php",
          calloutTitle: "Directorio Nacional de Técnicos Operativos",
          calloutDetail:
            "Cobertura geográfica por estado/municipio y múltiples líneas de contacto",
          focusZoom: [55, 48, 1.04],
        },
        {
          src: "captures/16b_soporte_importar_tickets.png",
          route: "Soporte/importar_tickets.php",
          calloutTitle: "Herramientas de Carga Masiva CSV y Respaldo Excel",
          calloutDetail:
            "Importación transaccional de clientes e historial de tickets con barra de progreso",
          focusZoom: [55, 48, 1.04],
        },
      ]}
    />
  );
};
