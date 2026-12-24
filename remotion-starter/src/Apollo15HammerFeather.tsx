import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, interpolate } from "remotion";

const scenes = [
  { from: 0, duration: 150, kicker: "APOLLO 15 · 1971", title: "A HAMMER.\nA FEATHER.\nONE MOON.", note: "Would they fall at the same speed?" },
  { from: 150, duration: 270, kicker: "THE EXPERIMENT", title: "DAVID SCOTT\nHAD BOTH.", note: "A feather in his left hand. A hammer in his right." },
  { from: 420, duration: 420, kicker: "GALILEO'S QUESTION", title: "DO HEAVY AND\nLIGHT OBJECTS\nFALL THE SAME?", note: "On Earth, air resistance can fool your eyes." },
  { from: 840, duration: 330, kicker: "WATCH CLOSELY", title: "RELEASED\nTOGETHER.", note: "The Moon gives us a near-vacuum test." },
  { from: 1170, duration: 210, kicker: "THE RESULT", title: "SAME TIME.\nSAME LANDING.", note: "The hammer and feather reached the surface together." },
  { from: 1380, duration: 420, kicker: "THE SCIENCE", title: "THE MOON HAS\nGRAVITY —\nALMOST NO AIR.", note: "Without air resistance, both accelerate equally." },
];

const Overlay: React.FC<{ kicker: string; title: string; note: string; duration: number }> = ({ kicker, title, note, duration }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 16, duration - 18, duration], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const lift = interpolate(frame, [0, 22], [28, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ opacity, justifyContent: "flex-start", alignItems: "center", padding: "150px 76px 0", color: "#f7f8f5", fontFamily: "Arial, sans-serif", transform: `translateY(${lift}px)` }}>
      <div style={{ color: "#8de7d0", fontSize: 26, fontWeight: 800, letterSpacing: 7, textAlign: "center" }}>{kicker}</div>
      <div style={{ marginTop: 26, fontSize: 76, lineHeight: 1.02, fontWeight: 900, letterSpacing: -2, textAlign: "center", whiteSpace: "pre-line", textShadow: "0 4px 24px rgba(0,0,0,.55)" }}>{title}</div>
      <div style={{ marginTop: 26, fontSize: 30, lineHeight: 1.25, color: "#e1e8eb", textAlign: "center", maxWidth: 850, textShadow: "0 2px 14px rgba(0,0,0,.8)" }}>{note}</div>
    </AbsoluteFill>
  );
};

const ComparisonGraphic: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const rise = interpolate(frame, [0, 18], [34, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const card: React.CSSProperties = { flex: 1, minHeight: 240, padding: "26px 24px", borderRadius: 24, background: "rgba(15,31,47,.94)", border: "1px solid rgba(141,231,208,.45)", boxShadow: "0 16px 36px rgba(0,0,0,.28)" };
  return (
    <div style={{ position: "absolute", top: 1450, left: 72, right: 72, display: "flex", gap: 22, opacity, transform: `translateY(${rise}px)`, fontFamily: "Arial, sans-serif", color: "#f7f8f5" }}>
      <div style={card}>
        <div style={{ color: "#8de7d0", fontSize: 22, fontWeight: 800, letterSpacing: 4 }}>EARTH</div>
        <div style={{ marginTop: 18, fontSize: 31, fontWeight: 900 }}>AIR DRAG</div>
        <div style={{ marginTop: 12, fontSize: 23, lineHeight: 1.2, color: "#d6e1e8" }}>Air pushes against the feather and slows its fall.</div>
      </div>
      <div style={card}>
        <div style={{ color: "#8de7d0", fontSize: 22, fontWeight: 800, letterSpacing: 4 }}>MOON</div>
        <div style={{ marginTop: 18, fontSize: 31, fontWeight: 900 }}>NO AIR DRAG</div>
        <div style={{ marginTop: 12, fontSize: 23, lineHeight: 1.2, color: "#d6e1e8" }}>Both objects accelerate equally under gravity.</div>
      </div>
    </div>
  );
};

export const Apollo15HammerFeather: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#07111d", color: "white", fontFamily: "Arial, sans-serif" }}>
    <OffthreadVideo src={staticFile("apollo15-hammer-feather.mp4")} startFrom={600} endAt={2400} volume={0.35} style={{ position: "absolute", width: "100%", height: 810, top: 520, objectFit: "contain", backgroundColor: "#02070c" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,10,18,.92) 0%, rgba(4,10,18,.18) 32%, rgba(4,10,18,.10) 66%, rgba(4,10,18,.94) 100%)" }} />
    <div style={{ position: "absolute", left: 70, right: 70, top: 470, height: 2, background: "rgba(141,231,208,.6)" }} />
    <div style={{ position: "absolute", left: 70, right: 70, top: 1370, height: 2, background: "rgba(141,231,208,.6)" }} />
    {scenes.map((scene) => <Sequence key={scene.from} from={scene.from} durationInFrames={scene.duration}><Overlay kicker={scene.kicker} title={scene.title} note={scene.note} duration={scene.duration} /></Sequence>)}
    <Sequence from={1380} durationInFrames={420}><ComparisonGraphic /></Sequence>
    <div style={{ position: "absolute", bottom: 54, left: 0, right: 0, textAlign: "center", fontSize: 20, color: "rgba(231,240,244,.65)", letterSpacing: 4 }}>CURIOSITY, IN MOTION</div>
  </AbsoluteFill>
);
