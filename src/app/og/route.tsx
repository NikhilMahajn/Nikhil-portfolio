import { ImageResponse } from "next/og";
import { DATA } from "@/data/resume";

export const revalidate = 86400;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawTitle = searchParams.get("title")?.trim() || DATA.name;
  const title =
    rawTitle.length > 110 ? `${rawTitle.slice(0, 107)}...` : rawTitle;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0a0a0a",
          color: "#fafafa",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 28,
            color: "#a3a3a3",
          }}
        >
          <div
            style={{
              width: "16px",
              height: "16px",
              borderRadius: "9999px",
              backgroundColor: "#22c55e",
            }}
          />
          {DATA.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: 28, color: "#a3a3a3", lineHeight: 1.4 }}>
            {DATA.description}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            color: "#737373",
          }}
        >
          <span>{DATA.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
          <span>Portfolio</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
