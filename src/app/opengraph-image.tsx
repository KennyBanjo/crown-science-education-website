import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { brand } from "@/lib/brand";
import { ImageResponse } from "next/og";

export const alt = "Crown Science Education: GCSE and IGCSE Science and Maths tuition, live online";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The card shown when any page is shared on social media or in messages. */
export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/images/crown-logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: brand.cream,
          padding: "64px 72px",
          color: brand.ink,
        }}
      >
        <img src={logoSrc} width={183} height={92} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 30, fontWeight: 600, letterSpacing: 1 }}>
            Years 7–11 · GCSE & IGCSE
          </div>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1, maxWidth: 980 }}>
            GCSE Science and Maths. Building independent learners.
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 28, color: brand.muted }}>
          <div style={{ width: 56, height: 8, borderRadius: 4, background: brand.gold }} />
          crowneducation.co.uk
        </div>
      </div>
    ),
    size
  );
}
