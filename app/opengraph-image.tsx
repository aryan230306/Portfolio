import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name} — ${SITE.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Generated at build time — no binary asset needed.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background: "#07070b",
          backgroundImage:
            "radial-gradient(900px circle at 0% 0%, rgba(124,92,255,0.45), transparent 55%), radial-gradient(900px circle at 100% 100%, rgba(0,224,198,0.4), transparent 55%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 70,
              height: 70,
              borderRadius: 18,
              background: "linear-gradient(120deg,#7c5cff,#00e0c6,#ff5d8f)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 34,
              fontWeight: 800,
              color: "#0a0a0f",
            }}
          >
            AG
          </div>
          <div style={{ color: "#9a9ab0", fontSize: 28 }}>{SITE.url.replace("https://", "")}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ color: "#9a9ab0", fontSize: 30, marginBottom: 18 }}>
            {`${SITE.name} · ${SITE.role}`}
          </div>
          <div
            style={{
              color: "#f4f4f8",
              fontSize: 86,
              fontWeight: 800,
              lineHeight: 1.05,
              maxWidth: 980,
            }}
          >
            I design &amp; build websites that convert.
          </div>
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          {["Web Design", "Development", "Branding", "SEO"].map((t) => (
            <div
              key={t}
              style={{
                padding: "12px 24px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.15)",
                color: "#f4f4f8",
                fontSize: 26,
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
