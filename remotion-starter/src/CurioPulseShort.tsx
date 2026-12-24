import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate } from "remotion";
import { CupulsPlaceholder } from "./CupulsPlaceholder";

const scenes = [
  { title: "THE QUESTION", subtitle: "Start with one surprising question.", start: 0, duration: 300 },
  { title: "THE CLUE", subtitle: "Show the real-world evidence.", start: 300, duration: 420 },
  { title: "THE EXPLANATION", subtitle: "Make the mechanism easy to see.", start: 720, duration: 480 },
  { title: "THE PAYOFF", subtitle: "End with the detail viewers remember.", start: 1200, duration: 420 },
  { title: "ONE MORE THING", subtitle: "A final visual beat — not a forced CTA.", start: 1620, duration: 180 }
];

const SceneCard: React.FC<{ title: string; subtitle: string; start: number; duration: number }> = ({ title, subtitle, start, duration }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 18, duration - 18, duration], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "center", padding: 92, opacity, color: "#fff", fontFamily: "Arial, sans-serif" }}>
      <div style={{ fontSize: 30, letterSpacing: 7, color: "#8de7d0", fontWeight: 700 }}>{title}</div>
      <div style={{ marginTop: 28, fontSize: 66, lineHeight: 1.12, fontWeight: 800 }}>{subtitle}</div>
    </AbsoluteFill>
  );
};

export const CurioPulseShort: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame / 38) * 18;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(155deg, #101d2d 0%, #172e43 52%, #09121d 100%)" }}>
      <div style={{ position: "absolute", inset: 0, opacity: .25, backgroundImage: "radial-gradient(circle at 20% 25%, #8de7d0 1px, transparent 2px)", backgroundSize: "48px 48px" }} />
      <div style={{ position: "absolute", left: -100 + drift, top: 520, width: 760, height: 760, border: "2px solid rgba(141,231,208,.24)", borderRadius: "50%" }} />
      {scenes.map((scene) => (
        <Sequence key={scene.title} from={scene.start} durationInFrames={scene.duration}>
          <SceneCard {...scene} />
        </Sequence>
      ))}
      <CupulsPlaceholder />
    </AbsoluteFill>
  );
};
