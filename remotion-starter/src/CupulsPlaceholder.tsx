import React from "react";
import { AbsoluteFill } from "remotion";

/**
 * Technical placeholder only.
 * Replace with the approved CUPULS master artwork before publication.
 */
export const CupulsPlaceholder: React.FC = () => (
  <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "flex-end", padding: 110, pointerEvents: "none" }}>
    <div style={{
      width: 92, height: 112, borderRadius: "48% 48% 42% 42%",
      background: "#f7f7f2", border: "5px solid #202020",
      position: "relative", boxShadow: "0 10px 0 rgba(0,0,0,.12)"
    }}>
      <div style={{ position: "absolute", top: 38, left: 23, width: 9, height: 12, borderRadius: 8, background: "#202020" }} />
      <div style={{ position: "absolute", top: 38, right: 23, width: 9, height: 12, borderRadius: 8, background: "#202020" }} />
      <div style={{ position: "absolute", top: 61, left: 37, width: 18, height: 8, borderBottom: "3px solid #202020", borderRadius: "0 0 16px 16px" }} />
    </div>
  </AbsoluteFill>
);
