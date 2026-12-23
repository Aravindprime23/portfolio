import { ImageResponse } from "next/og";
import { profile } from "@/lib/content";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", padding: 76, background: "#e9ebef", color: "#15171f", justifyContent: "space-between" }}>
      <div style={{ display: "flex", fontSize: 40 }}>{profile.role}, {profile.location}</div>
      <div style={{ display: "flex", fontSize: 95, fontWeight: 700, letterSpacing: -5 }}>{profile.name}</div>
      <div style={{ display: "flex", fontSize: 36, background: "#ff4f17", padding: "22px 28px" }}>AI interviews, multi-agent systems and TheLayerUp</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
