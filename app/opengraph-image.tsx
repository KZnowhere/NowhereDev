import { ImageResponse } from "next/og";

export const alt = "NowhereDev — Product Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", background: "#08090b",
      color: "#f9fafc", padding: "65px 76px", alignItems: "center",
    }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 34, fontWeight: 700, letterSpacing: "-.04em" }}>
          <svg viewBox="0 0 42 32" width="46" height="36" style={{ marginRight: 14 }}>
            <path fill="#4584ff" d="M0 30 10 2h8L8 30zm12 0 10-28h8L20 30zm12 0 10-28h8L32 30z" />
          </svg>
          NowhereDev
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontWeight: 700, letterSpacing: "-.06em", fontSize: 124, lineHeight: 1 }}>
          <div style={{ display: "flex" }}>Product</div>
          <div style={{ display: "flex" }}>Engineer<span style={{ color: "#4584ff" }}>.</span></div>
        </div>
        <div style={{ color: "#b9bfcc", fontSize: 27 }}>Web · Mobile · Data &amp; AI</div>
      </div>
      <svg width={540} height={540} viewBox="-270 -270 540 540" style={{ position: "absolute", right: 42 }}>
        {Array.from({ length: 45 }, (_, i) => (
          <ellipse key={i} cx="0" cy="0" rx={248 - i * .65} ry={75 + i * 2.7}
            stroke={i % 5 ? "#4584ff" : "#c5ecff"} strokeWidth="1.8" fill="none"
            transform={`rotate(${i * 4})`} />
        ))}
      </svg>
    </div>,
    size,
  );
}
