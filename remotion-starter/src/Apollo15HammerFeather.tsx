import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, interpolate } from "remotion";

const scenes = [
  { from: 0, duration: 150, kicker: "APOLLO 15 · 1971", title: "A HAMMER.\nA FEATHER.\nONE MOON.", note: "What happens when you drop both?" },
  { from: 150, duration: 300, kicker: "THE EXPERIMENT", title: "DAVID SCOTT\nPUT IT TO THE TEST.", note: "Apollo 15 commander · August 2, 1971" },
  { from: 450, duration: 330, kicker: "WATCH CLOSELY", title: "RELEASED\nAT THE SAME TIME.", note: "Two objects. Very different masses." },
  { from: 780, duration: 360, kicker: "THE RESULT", title: "THEY HIT\nTOGETHER.", note: "Just as Galileo's idea predicted." },
  { from: 1140, duration: 390, kicker: "THE SCIENCE", title: "THE MOON HAS\nGRAVITY —\nNOT MUCH AIR.", note: "No meaningful air resistance to slow the feather." },
  { from: 1530, duration: 270, kicker: "THE TAKEAWAY", title: "IN A VACUUM,\nMASS DOESN'T\nSET THE FALLING SPEED.", note: "Earth's air is what makes the difference." },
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

export const Apollo15HammerFeather: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#07111d", color: "white", fontFamily: "Arial, sans-serif" }}>
    <OffthreadVideo src={staticFile("apollo15-hammer-feather.mp4")} startFrom={0} endAt={1800} volume={0.35} style={{ position: "absolute", width: "100%", height: 810, top: 520, objectFit: "contain", backgroundColor: "#02070c" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,10,18,.92) 0%, rgba(4,10,18,.18) 32%, rgba(4,10,18,.10) 66%, rgba(4,10,18,.94) 100%)" }} />
    <div style={{ position: "absolute", left: 70, right: 70, top: 470, height: 2, background: "rgba(141,231,208,.6)" }} />
    <div style={{ position: "absolute", left: 70, right: 70, top: 1370, height: 2, background: "rgba(141,231,208,.6)" }} />
    {scenes.map((scene) => <Sequence key={scene.from} from={scene.from} durationInFrames={scene.duration}><Overlay kicker={scene.kicker} title={scene.title} note={scene.note} duration={scene.duration} /></Sequence>)}
    <div style={{ position: "absolute", bottom: 54, left: 0, right: 0, textAlign: "center", fontSize: 20, color: "rgba(231,240,244,.65)", letterSpacing: 4 }}>CURIOSITY, IN MOTION</div>
  </AbsoluteFill>
);
