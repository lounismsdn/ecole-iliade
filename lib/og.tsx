import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { LOGO_PATHS, LOGO_VIEWBOX, TORCH } from "@/components/brand/paths";

export const OG_SIZE = { width: 1200, height: 630 };

async function fonts() {
  const dir = join(process.cwd(), "assets", "fonts");
  const [head, text, ar] = await Promise.all([
    readFile(join(dir, "StackSansHeadline-Bold.ttf")),
    readFile(join(dir, "StackSansText-Medium.ttf")),
    readFile(join(dir, "Alexandria-Bold.ttf")),
  ]);
  return [
    { name: "Head", data: head, weight: 700 as const, style: "normal" as const },
    { name: "Text", data: text, weight: 500 as const, style: "normal" as const },
    { name: "Ar", data: ar, weight: 700 as const, style: "normal" as const },
  ];
}

/**
 * Satori shapes Arabic letters but has no bidi: it lays words out left to right.
 * For RTL we flow word boxes with row-reverse + wrap, and move trailing
 * punctuation to the word's visual start (its left edge in RTL).
 */
function Words({ text, rtl, gap }: { text: string; rtl: boolean; gap: number }) {
  if (!rtl) return <>{text}</>;
  const words = text.split(/\s+/).filter(Boolean).map((w) => {
    const m = w.match(/^(.*?)([.:،,؛!?]+)$/);
    return m ? m[2] + m[1] : w;
  });
  return (
    <div style={{ display: "flex", flexDirection: "row-reverse", flexWrap: "wrap", columnGap: gap }}>
      {words.map((w, i) => (
        <span key={i}>{w}</span>
      ))}
    </div>
  );
}

/** Brand share card: indigo field, orange logo, one title, facts, the torch. */
export async function brandCard({
  title,
  kicker,
  facts,
  rtl = false,
}: {
  title: string;
  kicker: string;
  facts: string[];
  rtl?: boolean;
}) {
  const [r1, r2] = TORCH.rects;
  const family = rtl ? "Ar" : "Head";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: rtl ? "row-reverse" : "row",
          background: "#0B1240",
          color: "#F5F6FA",
          padding: "64px 72px",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 900, alignItems: rtl ? "flex-end" : "flex-start" }}>
          <svg width="230" height="88" viewBox={LOGO_VIEWBOX}>
            {LOGO_PATHS.map((d, i) => (
              <path key={i} d={d} fill="#F98613" />
            ))}
          </svg>
          <div style={{ display: "flex", flexDirection: "column", alignItems: rtl ? "flex-end" : "flex-start" }}>
            <div style={{ display: "flex", justifyContent: rtl ? "flex-end" : "flex-start", fontFamily: rtl ? "Ar" : "Text", fontSize: 28, color: "#AEB4D6", marginBottom: 18 }}><Words text={kicker} rtl={rtl} gap={10} /></div>
            <div
              style={{
                fontFamily: family,
                fontSize: title.length > 26 ? 72 : 92,
                lineHeight: rtl ? 1.3 : 1,
                letterSpacing: rtl ? 0 : -3,
                textAlign: rtl ? "right" : "left",
                maxWidth: 880,
                display: "flex",
                justifyContent: rtl ? "flex-end" : "flex-start",
              }}
            >
              <Words text={title} rtl={rtl} gap={24} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 28, fontFamily: rtl ? "Ar" : "Text", fontSize: 28, color: "#F5F6FA", flexDirection: rtl ? "row-reverse" : "row" }}>
            {facts.map((f, i) => (
              <div key={i} style={{ display: "flex", borderTop: "3px solid #F98613", paddingTop: 12 }}>
                <Words text={f} rtl={rtl} gap={10} />
              </div>
            ))}
          </div>
        </div>
        <svg width="150" height="338" viewBox="0 0 32 72" style={{ alignSelf: "flex-end" }}>
          <path d={TORCH.flame} fill="#F98613" />
          <path d={TORCH.core} fill="#2D46E0" />
          <rect x={r1.x} y={r1.y} width={r1.width} height={r1.height} rx={r1.rx} fill="#AEB4D6" />
          <path d={TORCH.bowl} fill="#AEB4D6" />
          <rect x={r2.x} y={r2.y} width={r2.width} height={r2.height} rx={r2.rx} fill="#AEB4D6" />
          <path d={TORCH.handle} fill="#AEB4D6" />
        </svg>
      </div>
    ),
    { ...OG_SIZE, fonts: await fonts() },
  );
}
