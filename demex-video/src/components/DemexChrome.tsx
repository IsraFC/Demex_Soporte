import React from "react";
import { Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { DEMEX_COLORS, FONT_FAMILY, clampInterp } from "../theme";

export type ActiveSidebarKey =
  | "inicio"
  | "soporte_seguimiento"
  | "soporte_laboratorio"
  | "soporte_mis_tickets"
  | "soporte_maquinas"
  | "soporte_clientes"
  | "soporte_estadisticas"
  | "soporte_tecnicos"
  | "soporte_imp_clientes"
  | "ventas_prospectos"
  | "ventas_recompras"
  | "ventas_clientes"
  | "ventas_productos"
  | "ventas_metricas"
  | "almacen_lotes"
  | "almacen_indicadores"
  | "global_usuarios"
  | "global_feedback";

interface SidebarItem {
  key: ActiveSidebarKey;
  label: string;
  icon: string;
}

const SIDEBAR_SECTIONS: { header: string; items: SidebarItem[] }[] = [
  {
    header: "NAVEGACIÓN",
    items: [{ key: "inicio", label: "Inicio", icon: "⌂" }],
  },
  {
    header: "SOPORTE",
    items: [
      { key: "soporte_seguimiento", label: "Seguimiento", icon: "📋" },
      { key: "soporte_laboratorio", label: "Laboratorio de Lotes", icon: "🔬" },
      { key: "soporte_mis_tickets", label: "Mis Tickets", icon: "🎫" },
      { key: "soporte_maquinas", label: "Máquinas", icon: "⚙️" },
      { key: "soporte_clientes", label: "Clientes", icon: "👥" },
      { key: "soporte_estadisticas", label: "Estadísticas", icon: "📊" },
      { key: "soporte_tecnicos", label: "Técnicos", icon: "🛠️" },
    ],
  },
  {
    header: "VENTAS & CRM",
    items: [
      { key: "ventas_prospectos", label: "Prospectos", icon: "🔻" },
      { key: "ventas_recompras", label: "Recompras", icon: "🔄" },
      { key: "ventas_clientes", label: "Clientes", icon: "🏢" },
      { key: "ventas_productos", label: "Productos", icon: "📦" },
      { key: "ventas_metricas", label: "Métricas de Ventas", icon: "📈" },
    ],
  },
  {
    header: "ALMACÉN",
    items: [
      { key: "almacen_lotes", label: "Control Lotes", icon: "🏗️" },
      { key: "almacen_indicadores", label: "Indicadores", icon: "⏱️" },
    ],
  },
  {
    header: "GLOBAL",
    items: [
      { key: "global_usuarios", label: "Personal Staff", icon: "🛡️" },
      { key: "global_feedback", label: "Control de Calidad", icon: "✅" },
    ],
  },
];

export const DemexPortalChrome: React.FC<{
  activeKey: ActiveSidebarKey;
  routePath: string;
  showNuevoTicketButton?: boolean;
  highlightNuevoTicket?: boolean;
  darkMode?: boolean;
  children: React.ReactNode;
}> = ({
  activeKey,
  routePath,
  showNuevoTicketButton = false,
  highlightNuevoTicket = false,
  darkMode = false,
  children,
}) => {
  const bgPage = darkMode ? "#121417" : DEMEX_COLORS.bgLight;
  const textPage = darkMode ? "#F3F4F6" : DEMEX_COLORS.textMain;

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: "#0F172A",
        padding: "22px 28px 86px 28px",
        boxSizing: "border-box",
        fontFamily: FONT_FAMILY,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Browser Top Frame */}
      <div
        style={{
          height: 40,
          backgroundColor: "#1E293B",
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
          display: "flex",
          alignItems: "center",
          padding: "0 18px",
          gap: 14,
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div style={{ display: "flex", gap: 8 }}>
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              backgroundColor: "#EF4444",
            }}
          />
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              backgroundColor: "#F59E0B",
            }}
          />
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              backgroundColor: "#10B981",
            }}
          />
        </div>
        <div
          style={{
            flex: 1,
            maxWidth: 720,
            backgroundColor: "#0F172A",
            borderRadius: 8,
            padding: "4px 14px",
            display: "flex",
            alignItems: "center",
            gap: 8,
            color: "#94A3B8",
            fontSize: 13,
            fontWeight: 500,
          }}
        >
          <span style={{ color: "#10B981" }}>🔒</span>
          <span style={{ color: "#64748B" }}>https://portal.demex.com.mx/</span>
          <span style={{ color: "#F8FAFC", fontWeight: 600 }}>{routePath}</span>
        </div>
        <div
          style={{
            marginLeft: "auto",
            fontSize: 12,
            color: "#CBD5E1",
            fontWeight: 600,
            letterSpacing: 0.5,
          }}
        >
          PORTAL CORPORATIVO DEMEX · v2026
        </div>
      </div>

      {/* Main App Viewport */}
      <div
        style={{
          flex: 1,
          display: "flex",
          backgroundColor: bgPage,
          borderBottomLeftRadius: 16,
          borderBottomRightRadius: 16,
          overflow: "hidden",
          boxShadow: "0 25px 60px rgba(0,0,0,0.45)",
          position: "relative",
        }}
      >
        {/* Left Sidebar (#sidebar-wrapper) */}
        <div
          style={{
            width: 248,
            backgroundColor: DEMEX_COLORS.sidebarBg,
            display: "flex",
            flexDirection: "column",
            flexShrink: 0,
            borderRight: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {/* Sidebar Header */}
          <div
            style={{
              height: 64,
              padding: "0 18px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <Img
              src={staticFile("img/logo_demex.png")}
              style={{ height: 34, objectFit: "contain" }}
            />
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 8,
                backgroundColor: "rgba(255,255,255,0.06)",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 16,
              }}
            >
              ☰
            </div>
          </div>

          {/* Sidebar Sections */}
          <div
            style={{
              flex: 1,
              padding: "10px 12px",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              gap: 6,
            }}
          >
            {SIDEBAR_SECTIONS.map((sec) => (
              <div key={sec.header}>
                <div
                  style={{
                    fontSize: 9.5,
                    fontWeight: 700,
                    color: "#737373",
                    letterSpacing: 1.1,
                    padding: "4px 10px 3px 10px",
                  }}
                >
                  {sec.header}
                </div>
                {sec.items.map((item) => {
                  const isActive = item.key === activeKey;
                  return (
                    <div
                      key={item.key}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 9,
                        padding: "5.5px 11px",
                        borderRadius: 9,
                        backgroundColor: isActive
                          ? DEMEX_COLORS.primary
                          : "transparent",
                        color: isActive ? "#FFFFFF" : DEMEX_COLORS.sidebarInactive,
                        fontWeight: isActive ? 600 : 400,
                        fontSize: 12.5,
                        marginBottom: 2,
                        boxShadow: isActive
                          ? "0 4px 12px rgba(220,53,69,0.35)"
                          : "none",
                      }}
                    >
                      <span style={{ fontSize: 13, width: 18, textAlign: "center" }}>
                        {item.icon}
                      </span>
                      <span
                        style={{
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Right Content Area */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            color: textPage,
            overflow: "hidden",
          }}
        >
          {/* Top Red Navbar (.top-navbar) */}
          <div
            style={{
              height: 64,
              backgroundColor: DEMEX_COLORS.primary,
              borderBottom: `4px solid ${DEMEX_COLORS.primaryDark}`,
              padding: "0 28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                color: "rgba(255,255,255,0.92)",
                fontSize: 13.5,
                fontWeight: 500,
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <span
                style={{
                  backgroundColor: "rgba(0,0,0,0.18)",
                  padding: "3px 10px",
                  borderRadius: 999,
                  fontSize: 11.5,
                  fontWeight: 600,
                }}
              >
                Desarrollo Mexicano S.A. de C.V.
              </span>
              <span style={{ opacity: 0.75 }}>|</span>
              <span>San Andrés Cholula, Puebla</span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              {showNuevoTicketButton && (
                <div
                  style={{
                    background: highlightNuevoTicket
                      ? "#FFFFFF"
                      : "linear-gradient(180deg, #DC3545 0%, #BD2130 100%)",
                    color: highlightNuevoTicket ? "#DC3545" : "#FFFFFF",
                    border: "2px solid rgba(255,255,255,0.85)",
                    borderRadius: 999,
                    padding: "6px 18px",
                    fontSize: 12.5,
                    fontWeight: 700,
                    letterSpacing: 0.4,
                    boxShadow: highlightNuevoTicket
                      ? "0 0 0 6px rgba(255,255,255,0.35)"
                      : "0 4px 12px rgba(0,0,0,0.2)",
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <span>＋</span>
                  <span>NUEVO TICKET</span>
                </div>
              )}

              <div
                style={{
                  width: 1,
                  height: 26,
                  backgroundColor: "rgba(255,255,255,0.35)",
                }}
              />

              {/* User Profile Pill */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  color: "#FFFFFF",
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    backgroundColor: "#FFFFFF",
                    color: DEMEX_COLORS.primary,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                    fontSize: 15,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                  }}
                >
                  IC
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.1 }}>
                    Ing. Carlos
                  </div>
                  <div
                    style={{
                      fontSize: 10.5,
                      opacity: 0.88,
                      fontWeight: 500,
                    }}
                  >
                    ADMINISTRADOR · MULTIMÓDULO
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Page Body */}
          <div
            style={{
              flex: 1,
              padding: "20px 26px 14px 26px",
              position: "relative",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {children}

            {/* Authentic DEMEX Footer */}
            <div
              style={{
                marginTop: "auto",
                paddingTop: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontSize: 11,
                color: darkMode ? "#6B7280" : "#9CA3AF",
                borderTop: darkMode
                  ? "1px solid rgba(255,255,255,0.06)"
                  : "1px solid #ECEEEF",
              }}
            >
              <span>
                © 2026 Desarrollo Mexicano S.A. de C.V. | Departamento de Sistemas
              </span>
              <Img
                src={staticFile("img/logo_demex_rj.png")}
                style={{ height: 18, opacity: 0.35, filter: "grayscale(100%)" }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const KpiCard: React.FC<{
  label: string;
  value: string;
  accentColor: string;
  subtext?: string;
  darkMode?: boolean;
  pulse?: boolean;
}> = ({ label, value, accentColor, subtext, darkMode = false, pulse = false }) => {
  const frame = useCurrentFrame();
  const scale = pulse ? 1 + Math.sin(frame / 4) * 0.025 : 1;

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: darkMode ? "#1E2228" : "#FFFFFF",
        borderRadius: 14,
        padding: "13px 18px",
        borderLeft: `5px solid ${accentColor}`,
        boxShadow: "0 6px 20px rgba(0,0,0,0.05)",
        transform: `scale(${scale})`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          fontSize: 11,
          fontWeight: 700,
          color: darkMode ? "#9CA3AF" : "#6C757D",
          letterSpacing: 0.7,
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 25,
          fontWeight: 700,
          color: pulse ? accentColor : darkMode ? "#F9FAFB" : "#1F2937",
          lineHeight: 1.2,
          marginTop: 2,
        }}
      >
        {value}
      </div>
      {subtext && (
        <div
          style={{
            fontSize: 11,
            color: accentColor,
            fontWeight: 600,
            marginTop: 2,
          }}
        >
          {subtext}
        </div>
      )}
    </div>
  );
};

export const StatusBadge: React.FC<{
  text: string;
  variant:
    | "danger"
    | "warning"
    | "success"
    | "primary"
    | "info"
    | "secondary"
    | "purple"
    | "softBlue"
    | "softYellow"
    | "softGreen"
    | "softOrange";
}> = ({ text, variant }) => {
  const map: Record<
    typeof variant,
    { bg: string; color: string; border?: string }
  > = {
    danger: { bg: "#DC3545", color: "#FFFFFF" },
    warning: { bg: "#FFC107", color: "#1F2937" },
    success: { bg: "#198754", color: "#FFFFFF" },
    primary: { bg: "#0D6EFD", color: "#FFFFFF" },
    info: { bg: "#0DCAF0", color: "#111827" },
    secondary: { bg: "#6C757D", color: "#FFFFFF" },
    purple: { bg: "#6F42C1", color: "#FFFFFF" },
    softBlue: {
      bg: DEMEX_COLORS.softBlueBg,
      color: DEMEX_COLORS.softBlueText,
      border: "#90CAF9",
    },
    softYellow: {
      bg: DEMEX_COLORS.softYellowBg,
      color: DEMEX_COLORS.softYellowText,
      border: "#FFE082",
    },
    softGreen: {
      bg: DEMEX_COLORS.softGreenBg,
      color: DEMEX_COLORS.softGreenText,
      border: "#A5D6A7",
    },
    softOrange: {
      bg: DEMEX_COLORS.softOrangeBg,
      color: DEMEX_COLORS.softOrangeText,
      border: "#FFB74D",
    },
  };
  const s = map[variant];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "3.5px 10px",
        borderRadius: 999,
        fontSize: 11,
        fontWeight: 700,
        backgroundColor: s.bg,
        color: s.color,
        border: s.border ? `1px solid ${s.border}` : "none",
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </span>
  );
};

export const SceneHudOverlay: React.FC<{
  moduleTag: string;
  stepLabel: string;
  subtitle: string;
  accent: string;
  sceneIndex: number;
  totalScenes: number;
}> = ({ moduleTag, stepLabel, subtitle, accent, sceneIndex, totalScenes }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const barFade = clampInterp(frame, [0, 15], [0, 1]);
  const sceneProgress = clampInterp(frame, [0, durationInFrames], [0, 1]);
  const overallProgress = (sceneIndex + sceneProgress) / totalScenes;

  return (
    <>
      {/* Top-Right Floating Module Badge */}
      <div
        style={{
          position: "absolute",
          top: 26,
          right: 38,
          zIndex: 120,
          display: "flex",
          alignItems: "center",
          gap: 10,
          backgroundColor: "rgba(15, 23, 42, 0.92)",
          border: `1.5px solid ${accent}`,
          borderRadius: 999,
          padding: "5px 16px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.35)",
          fontFamily: FONT_FAMILY,
          opacity: barFade,
        }}
      >
        <span
          style={{
            width: 9,
            height: 9,
            borderRadius: "50%",
            backgroundColor: accent,
            boxShadow: `0 0 10px ${accent}`,
          }}
        />
        <span
          style={{
            color: "#FFFFFF",
            fontSize: 11.5,
            fontWeight: 700,
            letterSpacing: 0.7,
          }}
        >
          {moduleTag}
        </span>
        <span style={{ color: "#64748B", fontSize: 12 }}>|</span>
        <span style={{ color: "#CBD5E1", fontSize: 11.5, fontWeight: 500 }}>
          {stepLabel}
        </span>
      </div>

      {/* Bottom Subtitle & Global Flow Progress Bar */}
      <div
        style={{
          position: "absolute",
          bottom: 14,
          left: 28,
          right: 28,
          height: 60,
          backgroundColor: "rgba(15, 23, 42, 0.94)",
          borderRadius: 14,
          border: "1px solid rgba(255,255,255,0.12)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 24px",
          boxSizing: "border-box",
          zIndex: 120,
          fontFamily: FONT_FAMILY,
          opacity: barFade,
          overflow: "hidden",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span
            style={{
              backgroundColor: accent,
              color: accent === "#FFC107" || accent === "#0DCAF0" ? "#111827" : "#FFFFFF",
              fontWeight: 700,
              fontSize: 11,
              padding: "4px 11px",
              borderRadius: 8,
              letterSpacing: 0.6,
              whiteSpace: "nowrap",
            }}
          >
            GUÍA EN VOZ
          </span>
          <span
            style={{
              color: "#F8FAFC",
              fontSize: 16.5,
              fontWeight: 500,
              letterSpacing: 0.1,
            }}
          >
            {subtitle}
          </span>
        </div>

        {/* Mini Module Flow Pills */}
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          {[
            { label: "Acceso", range: [0, 1] },
            { label: "Almacén", range: [2, 3] },
            { label: "Soporte", range: [4, 6] },
            { label: "Ventas CRM", range: [7, 10] },
            { label: "Global", range: [11, 11] },
          ].map((pill) => {
            const active =
              sceneIndex >= pill.range[0] && sceneIndex <= pill.range[1];
            const passed = sceneIndex > pill.range[1];
            return (
              <span
                key={pill.label}
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  padding: "3px 10px",
                  borderRadius: 999,
                  backgroundColor: active
                    ? "#DC3545"
                    : passed
                      ? "rgba(16,185,129,0.22)"
                      : "rgba(255,255,255,0.06)",
                  color: active
                    ? "#FFFFFF"
                    : passed
                      ? "#34D399"
                      : "#94A3B8",
                }}
              >
                {passed ? "✓ " : ""}
                {pill.label}
              </span>
            );
          })}
        </div>

        {/* Bottom Progress Line */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            height: 3.5,
            width: `${overallProgress * 100}%`,
            background: "linear-gradient(90deg, #DC3545 0%, #F59E0B 50%, #10B981 100%)",
          }}
        />
      </div>
    </>
  );
};
