import { ImageResponse } from "next/og";
import { dictionary } from "@/data/dictionary";
import { isLang, langs } from "@/lib/i18n";
import { FLOORS, sliceM } from "@/lib/sculpture";

export const dynamic = "force-static";
export const generateStaticParams = () => langs.map((lang) => ({ lang }));

/** Imagem que aparece ao compartilhar o link. */
export async function GET(_request: Request, { params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = dictionary[isLang(lang) ? lang : "en"].hero;

  const floors = Array.from({ length: FLOORS }, (_, floor) =>
    sliceM(floor / (FLOORS - 1)).map(([start, end]) => ({
      left: 740 + start * 360,
      top: 510 - floor * 11,
      width: (end - start) * 360,
    })),
  ).flat();

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "linear-gradient(110deg, #080d18 45%, #14294f)", color: "#e8f0fc" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px", width: 740 }}>
          <div style={{ fontSize: 104, lineHeight: 1, letterSpacing: -4 }}>Mohamad</div>
          <div style={{ fontSize: 104, lineHeight: 1, letterSpacing: -4 }}>Assaf</div>
          <div style={{ fontSize: 42, marginTop: 36 }}>{t.title.join(" ")}</div>
          <div style={{ fontSize: 21, marginTop: 18, color: "#60a5fa" }}>{t.areas}</div>
        </div>
        {floors.map((floor, index) => (
          <div key={index} style={{ position: "absolute", height: 7, background: "#3b82f6", ...floor }} />
        ))}
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
