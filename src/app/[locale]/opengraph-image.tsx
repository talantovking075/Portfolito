import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { personalInfo } from "@/config/site";
import { getDictionary } from "@/i18n";
import { defaultLocale, isLocale, locales } from "@/i18n/config";
import { ONE_PATH } from "@/lib/one-shape";

export const alt = personalInfo.brand;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

const font = (file: string) => readFile(join(process.cwd(), "src/assets/fonts", file));

export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { hero, meta } = getDictionary(isLocale(locale) ? locale : defaultLocale);
  const [display, body] = await Promise.all([font("SofiaSansExtraCondensed-800.ttf"), font("SofiaSans-500.ttf")]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#090b0a", color: "#fff", padding: "56px 64px", fontFamily: "Body" }}>
        <div style={{ display: "flex", alignItems: "flex-start", fontFamily: "Display", fontSize: 340, lineHeight: 0.8, letterSpacing: -5 }}>
          <span>T</span>
          <svg width="146" height="330" viewBox="0 -6 54 106" style={{ margin: "8px 8px 0 14px" }}>
            <path d={ONE_PATH} fill="#087f5b" transform="translate(9 -5)" />
            <path d={ONE_PATH} fill="#d4af62" />
          </svg>
          <span>LANTOV</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 34 }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span>{hero.greeting}</span>
            <span style={{ color: "#d4af62" }}>{hero.role}</span>
          </div>
          <span style={{ color: "#a4ada8" }}>{meta.ogTagline}</span>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Display", data: display, weight: 800 }, { name: "Body", data: body, weight: 500 }] },
  );
}
