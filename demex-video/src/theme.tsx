import React from "react";
import { Easing, interpolate, spring } from "remotion";
import { loadFont } from "@remotion/google-fonts/Poppins";

const loaded = loadFont("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin", "latin-ext"],
});

export const FONT_FAMILY = loaded.fontFamily;

export const DEMEX_COLORS = {
  primary: "#DC3545",
  primaryDark: "#BD2130",
  sidebarBg: "#1E1E1E",
  sidebarInactive: "#B3B3B3",
  bgLight: "#F8F9FA",
  textMain: "#2D3436",
  textMuted: "#6C757D",
  border: "#E5E7EB",
  success: "#198754",
  warning: "#FFC107",
  primaryBlue: "#0D6EFD",
  info: "#0DCAF0",
  purple: "#6F42C1",
  orange: "#D15B00",
  banamex: "#002D72",
  // Soft badges
  softBlueBg: "#E3F2FD",
  softBlueText: "#0D47A1",
  softYellowBg: "#FFFDE7",
  softYellowText: "#F57F17",
  softGreenBg: "#E8F5E9",
  softGreenText: "#2E7D32",
  softOrangeBg: "#FFE082",
  softOrangeText: "#E65100",
};

export const clampInterp = (
  frame: number,
  input: [number, number],
  output: [number, number],
  easing = Easing.bezier(0.16, 1, 0.3, 1)
) =>
  interpolate(frame, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

export const fadeSlideStyle = (
  frame: number,
  startFrame: number,
  durationFrames = 18,
  offsetY = 18
): React.CSSProperties => {
  const opacity = clampInterp(
    frame,
    [startFrame, startFrame + durationFrames],
    [0, 1]
  );
  const y = clampInterp(
    frame,
    [startFrame, startFrame + durationFrames],
    [offsetY, 0]
  );
  return {
    opacity,
    transform: `translateY(${y}px)`,
  };
};

export interface CursorWaypoint {
  frame: number;
  x: number;
  y: number;
  click?: boolean;
}

export const AnimatedCursor: React.FC<{
  frame: number;
  fps: number;
  waypoints: CursorWaypoint[];
}> = ({ frame, fps, waypoints }) => {
  if (waypoints.length === 0) return null;

  let x = waypoints[0].x;
  let y = waypoints[0].y;

  for (let i = 0; i < waypoints.length - 1; i++) {
    const curr = waypoints[i];
    const next = waypoints[i + 1];
    if (frame >= curr.frame && frame <= next.frame) {
      const moveEnd = Math.min(next.frame, curr.frame + Math.round(0.65 * fps));
      x = clampInterp(frame, [curr.frame, moveEnd], [curr.x, next.x]);
      y = clampInterp(frame, [curr.frame, moveEnd], [curr.y, next.y]);
      break;
    } else if (frame > next.frame) {
      x = next.x;
      y = next.y;
    }
  }

  // Click ripple if near a waypoint marked click
  let activeClickFrame: number | null = null;
  for (const wp of waypoints) {
    if (wp.click && frame >= wp.frame && frame <= wp.frame + 20) {
      activeClickFrame = wp.frame;
    }
  }

  const clickScale =
    activeClickFrame !== null
      ? interpolate(
          frame - activeClickFrame,
          [0, 5, 14],
          [1, 0.84, 1],
          { extrapolateRight: "clamp" }
        )
      : 1;

  const rippleProgress =
    activeClickFrame !== null
      ? clampInterp(frame - activeClickFrame, [0, 18], [0, 1])
      : 0;

  const visibleOpacity = clampInterp(
    frame,
    [waypoints[0].frame - 10, waypoints[0].frame],
    [0, 1]
  );

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        zIndex: 90,
        pointerEvents: "none",
        opacity: visibleOpacity,
      }}
    >
      {activeClickFrame !== null && (
        <div
          style={{
            position: "absolute",
            left: -22,
            top: -22,
            width: 44,
            height: 44,
            borderRadius: "50%",
            border: "3px solid #DC3545",
            backgroundColor: "rgba(220,53,69,0.22)",
            transform: `scale(${0.4 + rippleProgress * 1.35})`,
            opacity: 1 - rippleProgress,
          }}
        />
      )}
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        style={{
          transform: `scale(${clickScale})`,
          filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.35))",
        }}
      >
        <path
          d="M4 2L20 10.5L12.5 13L9.5 20.5L4 2Z"
          fill="#111827"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export const useModalSpring = (frame: number, fps: number, openFrame: number, closeFrame?: number) => {
  const enter = spring({
    frame: frame - openFrame,
    fps,
    config: { damping: 18, stiffness: 170 },
  });
  const exit =
    closeFrame !== undefined && frame >= closeFrame
      ? clampInterp(frame, [closeFrame, closeFrame + 12], [1, 0])
      : 1;
  return enter * exit;
};
