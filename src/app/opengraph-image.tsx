import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — Juntos construimos un futuro próspero y solidario`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Share card in the site's red neobank style. Rendered once at build time. */
export default async function OpengraphImage() {
  const [logo, black, semibold] = await Promise.all([
    readFile(join(process.cwd(), "public/brand/las-americas-lockup.svg"), "base64"),
    readFile(join(process.cwd(), "src/app/fonts/schibsted-grotesk-latin-900-normal.woff")),
    readFile(join(process.cwd(), "src/app/fonts/onest-latin-600-normal.woff")),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", overflow: "hidden", background: "#ffffff", color: "#111113", fontFamily: "Onest" }}>
        <div style={{ position: "absolute", left: 960, top: -120, width: 560, height: 900, borderRadius: 90, background: "#111113", transform: "rotate(14deg)" }} />
        <div style={{ position: "absolute", left: 1010, top: -120, width: 560, height: 900, borderRadius: 90, background: "#e3262e", transform: "rotate(14deg)" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "56px 64px", width: 940 }}>
          <img src={`data:image/svg+xml;base64,${logo}`} width={284} height={120} alt="" />
          <div style={{ display: "flex", flexDirection: "column", fontFamily: "Schibsted", fontSize: 80, lineHeight: 0.98, letterSpacing: -4 }}>
            <span>Juntos construimos</span>
            <span>un futuro</span>
            <span style={{ color: "#e3262e" }}>próspero y solidario.</span>
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#48484f" }}>{`Aporte y crédito desde ${site.foundedYear} · ${site.address.city}`}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Schibsted", data: black, weight: 900 },
        { name: "Onest", data: semibold, weight: 600 },
      ],
    },
  );
}
