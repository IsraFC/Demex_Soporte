import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Video } from "@remotion/media";
import { FONT_FAMILY, clampInterp } from "../theme";

export interface CaptureSlide {
  /** Path inside public/, e.g. "captures/09_soporte_seguimiento.png" */
  src: string;
  /** Route shown in browser bar, e.g. "Soporte/index.php" */
  route: string;
  /** Short callout pill shown on top-left of viewport */
  calloutTitle: string;
  calloutDetail?: string;
  /** Optional subtle zoom target [originX%, originY%, maxScale] */
  focusZoom?: [number, number, number];
}

/**
 * Displays a real recorded .webm live video from https://sistemasdemextor.com
 * followed seamlessly by high-res real .png captures of sub-screens/modals,
 * framed inside a clean browser bar showing the real sistemasdemextor.com URL.
 */
export const LiveModuleShowcase: React.FC<{
  videoSrc?: string;
  videoRoute?: string;
  videoCallout?: string;
  /** Fraction of scene dedicated to the live video clip (0..0.65) */
  videoShare?: number;
  videoPlaybackRate?: number;
  slides: CaptureSlide[];
}> = ({
  videoSrc,
  videoRoute = "inicio.php",
  videoCallout = "Navegación en vivo en el sistema",
  videoShare = 0.45,
  videoPlaybackRate = 1,
  slides,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const hasVideo = Boolean(videoSrc);
  const videoFrames = hasVideo ? Math.round(durationInFrames * videoShare) : 0;
  const inVideoPhase = hasVideo && frame < videoFrames;

  const remainingFrames = Math.max(1, durationInFrames - videoFrames);
  const perSlideFrames = Math.max(1, remainingFrames / Math.max(1, slides.length));

  const slideIndex = inVideoPhase
    ? 0
    : Math.min(
        slides.length - 1,
        Math.floor((frame - videoFrames) / perSlideFrames)
      );
  const activeSlide = slides[slideIndex];
  const slideLocalFrame = inVideoPhase
    ? 0
    : frame - (videoFrames + slideIndex * perSlideFrames);

  const currentRoute = inVideoPhase ? videoRoute : activeSlide.route;
  const currentTitle = inVideoPhase ? videoCallout : activeSlide.calloutTitle;
  const currentDetail = inVideoPhase
    ? "Grabación real en https://sistemasdemextor.com"
    : activeSlide.calloutDetail;

  // Smooth zoom-pan for still screenshots
  const [ox, oy, maxScale] = activeSlide?.focusZoom ?? [50, 48, 1.035];
  const zoomScale = inVideoPhase
    ? 1
    : interpolate(
        slideLocalFrame,
        [0, perSlideFrames],
        [1, maxScale],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.25, 0.1, 0.25, 1),
        }
      );

  const slideFadeIn = inVideoPhase
    ? clampInterp(frame, [0, 12], [0, 1])
    : clampInterp(slideLocalFrame, [0, 12], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0B1120",
        padding: "18px 24px 82px 24px",
        fontFamily: FONT_FAMILY,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Clean Browser Header Bar with real sistemasdemextor.com URL */}
      <div
        style={{
          height: 38,
          backgroundColor: "#1E293B",
          borderTopLeftRadius: 14,
          borderTopRightRadius: 14,
          display: "flex",
          alignItems: "center",
          padding: "0 16px",
          gap: 12,
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", gap: 7 }}>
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
            maxWidth: 740,
            backgroundColor: "#0F172A",
            borderRadius: 8,
            padding: "4px 14px",
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: 12.5,
          }}
        >
          <span style={{ color: "#10B981" }}>🔒</span>
          <span style={{ color: "#94A3B8" }}>https://sistemasdemextor.com/</span>
          <span style={{ color: "#FFFFFF", fontWeight: 600 }}>
            {currentRoute}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "3px 12px",
            borderRadius: 999,
            backgroundColor: inVideoPhase
              ? "rgba(220, 53, 69, 0.22)"
              : "rgba(16, 185, 129, 0.18)",
            border: inVideoPhase
              ? "1px solid rgba(220, 53, 69, 0.55)"
              : "1px solid rgba(16, 185, 129, 0.45)",
            fontSize: 11,
            fontWeight: 700,
            color: inVideoPhase ? "#FCA5A5" : "#6EE7B7",
          }}
        >
          <span>{inVideoPhase ? "● VIDEO EN VIVO" : "📸 CAPTURA REAL"}</span>
        </div>
      </div>

      {/* Real Live Video / Screenshot Viewport */}
      <div
        style={{
          flex: 1,
          position: "relative",
          backgroundColor: "#F8F9FA",
          borderBottomLeftRadius: 14,
          borderBottomRightRadius: 14,
          overflow: "hidden",
          boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
        }}
      >
        {hasVideo && videoSrc && (
          <Sequence from={0} durationInFrames={videoFrames + 6}>
            <Video
              src={staticFile(videoSrc)}
              muted
              loop
              playbackRate={videoPlaybackRate}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "top center",
              }}
            />
          </Sequence>
        )}

        {!inVideoPhase && activeSlide && (
          <div
            style={{
              width: "100%",
              height: "100%",
              opacity: slideFadeIn,
              overflow: "hidden",
            }}
          >
            <Img
              src={staticFile(activeSlide.src)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "top center",
                transform: `scale(${zoomScale})`,
                transformOrigin: `${ox}% ${oy}%`,
              }}
            />
          </div>
        )}

        {/* Clean Bottom-Left Callout Pill over Live Screen */}
        <div
          style={{
            position: "absolute",
            left: 20,
            bottom: 16,
            backgroundColor: "rgba(15, 23, 42, 0.9)",
            borderLeft: "4px solid #DC3545",
            borderRadius: 12,
            padding: "8px 16px",
            boxShadow: "0 10px 28px rgba(0,0,0,0.35)",
            maxWidth: 680,
          }}
        >
          <div style={{ color: "#FFFFFF", fontSize: 13.5, fontWeight: 700 }}>
            {currentTitle}
          </div>
          {currentDetail && (
            <div style={{ color: "#CBD5E1", fontSize: 11.5, marginTop: 1 }}>
              {currentDetail}
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
