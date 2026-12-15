import { ImageResponse } from "next/og";
import { seoPages } from "@/lib/seo";

export function GET(request: Request) {
  const path = new URL(request.url).searchParams.get("path") || "/";
  const page = seoPages.find(p => p.path === path);
  if (!page) return new Response("Not found", { status: 404 });
  return new ImageResponse(<div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", background: "#071f3f", color: "white", padding: "64px 72px", borderBottom: "16px solid #1a8cff" }}><div style={{ display: "flex", fontSize: 36 }}>Ccentrik</div><div style={{ display: "flex", fontSize: page.title.length > 65 ? 50 : 62, lineHeight: 1.12, fontWeight: 700 }}>{page.title}</div><div style={{ display: "flex", fontSize: 25, color: "#b5d8ff" }}>Ideas. Action. Outcome.</div></div>, { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=86400" } });
}
