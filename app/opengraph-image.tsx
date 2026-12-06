import { ImageResponse } from "next/og";

export const alt = "Setu — Open-Source Gmail MCP Server for AI Assistants";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #070b14 0%, #0f172a 55%, #172554 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "16px",
                background: "rgba(59, 130, 246, 0.2)",
                border: "1px solid rgba(96, 165, 250, 0.45)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                fontWeight: 700,
                color: "#60a5fa",
              }}
            >
              S
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "-0.02em" }}>
                Setu (सेतु)
              </span>
              <span style={{ fontSize: "14px", color: "#94a3b8", letterSpacing: "0.14em" }}>
                SETU.MIMANASA.ONLINE
              </span>
            </div>
          </div>

          <div
            style={{
              padding: "10px 20px",
              borderRadius: "999px",
              background: "rgba(16, 185, 129, 0.14)",
              border: "1px solid rgba(52, 211, 153, 0.4)",
              color: "#6ee7b7",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            Send-Only · Cannot Read Inbox
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Bridge AI to Opportunity.
          </div>
          <div style={{ fontSize: "28px", color: "#cbd5e1", lineHeight: 1.4 }}>
            Open-source Gmail MCP server for Claude, ChatGPT, and Cursor. Send personalized
            job applications, outreach, and same-thread follow-ups directly from your Gmail.
          </div>
        </div>

        <div style={{ display: "flex", gap: "16px", fontSize: "18px", color: "#93c5fd" }}>
          <span>Claude &amp; ChatGPT MCP</span>
          <span>|</span>
          <span>Open-Signal Tracking</span>
          <span>|</span>
          <span>Same-Thread Follow-ups</span>
          <span>|</span>
          <span>Free Open Source</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
