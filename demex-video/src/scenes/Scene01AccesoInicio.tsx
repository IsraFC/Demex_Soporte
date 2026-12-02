import React from "react";
import { LiveModuleShowcase } from "../components/LiveModuleShowcase";

export const Scene01AccesoInicio: React.FC = () => {
  return (
    <LiveModuleShowcase
      videoSrc="videos/vid-01-acceso.webm"
      videoRoute="login.php  →  inicio.php"
      videoCallout="Ingreso real en vivo al Portal Corporativo DEMEX"
      videoShare={0.5}
      slides={[
        {
          src: "captures/03b_login_filled.png",
          route: "login.php",
          calloutTitle: "Control de Acceso Corporativo",
          calloutDetail:
            "Autenticación con bloqueo preventivo de seguridad e inicio de sesión cifrado",
          focusZoom: [50, 50, 1.05],
        },
        {
          src: "captures/02_recuperar.png",
          route: "recuperar.php",
          calloutTitle: "Recuperación Segura de Contraseña",
          calloutDetail:
            "Envío automatizado de enlace con token temporal vía correo institucional",
          focusZoom: [50, 50, 1.05],
        },
        {
          src: "captures/04_inicio.png",
          route: "inicio.php",
          calloutTitle: "Pantalla Ejecutiva de Inicio",
          calloutDetail:
            "Indicador de Sesión Activa, rol asignado y reloj del servidor en tiempo real",
          focusZoom: [55, 50, 1.04],
        },
        {
          src: "captures/04b_inicio_perfil_menu.png",
          route: "inicio.php#profileDropdown",
          calloutTitle: "Menú Rápido de Cuenta y Roles RBAC",
          calloutDetail:
            "Acceso directo a Mi Perfil, Preferencias del Portal y Reporte de Feedback",
          focusZoom: [88, 22, 1.07],
        },
      ]}
    />
  );
};
