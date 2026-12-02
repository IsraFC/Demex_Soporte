import React from "react";
import { LiveModuleShowcase } from "../components/LiveModuleShowcase";

export const Scene08VentasProspectos: React.FC = () => {
  return (
    <LiveModuleShowcase
      videoSrc="videos/vid-08-ventas-prospectos.webm"
      videoRoute="formulario.php  →  Ventas/leads_crm.php"
      videoCallout="Captación Pública y Embudo de Prospectos CRM en vivo"
      videoShare={0.46}
      slides={[
        {
          src: "captures/01_formulario_publico.png",
          route: "formulario.php",
          calloutTitle: "Formulario Público Web de Captación de Interés",
          calloutDetail:
            "Captura prospecto, WhatsApp, estado, canal de origen y máquina de interés hacia el CRM",
          focusZoom: [50, 48, 1.05],
        },
        {
          src: "captures/18_ventas_registrar_prospecto.png",
          route: "Ventas/registrar_prospecto.php",
          calloutTitle: "Registro Interno de Prospectos Comerciales",
          calloutDetail:
            "Alta directa por asesores para atención telefónica, exposiciones o WhatsApp",
          focusZoom: [55, 45, 1.04],
        },
        {
          src: "captures/17_ventas_prospectos.png",
          route: "Ventas/leads_crm.php",
          calloutTitle: "Control de Prospectos con Semáforo Inteligente",
          calloutDetail:
            "Clasificación visual de urgencia, canal de origen (Facebook) e interés comercial",
          focusZoom: [55, 44, 1.05],
        },
        {
          src: "captures/17b_ventas_prospectos_expandido.png",
          route: "Ventas/leads_crm.php#historial-cotizaciones",
          calloutTitle: "Desglose Jerárquico de Cotizaciones por Prospecto",
          calloutDetail:
            "Consulta inmediata de Folio #9, vigencia, importe ($9,020.00) y acciones de cierre",
          focusZoom: [56, 52, 1.06],
        },
      ]}
    />
  );
};
