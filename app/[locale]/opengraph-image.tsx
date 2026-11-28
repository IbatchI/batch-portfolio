import { ImageResponse } from "next/og";
import { getDictionary } from "@/src/features/shared/lib/get-dictionary";
import { LOCALES } from "@/src/features/shared/lib/get-preferred-locale";
import { portfolioData } from "@/src/features/shared/lib/portfolio-data";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${portfolioData.name} ${portfolioData.lastName} - ${portfolioData.title}`;

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dictionary = await getDictionary(locale);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: 64,
          background: "#1e1e2e",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            borderRadius: 24,
            border: "2px solid #41493f",
            background: "#292839",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              height: 64,
              padding: "0 28px",
              background: "#121221",
              borderBottom: "2px solid #41493f",
            }}
          >
            <div style={{ width: 18, height: 18, borderRadius: 9, background: "#ffb4ab" }} />
            <div style={{ width: 18, height: 18, borderRadius: 9, background: "#ffc5d2" }} />
            <div style={{ width: 18, height: 18, borderRadius: 9, background: "#c5ffbf" }} />
            <div style={{ marginLeft: 24, fontSize: 24, color: "#c1c9bc" }}>
              {dictionary.hero.session}
            </div>
          </div>

          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "0 56px",
              gap: 20,
            }}
          >
            <div style={{ display: "flex", gap: 16, fontSize: 32 }}>
              <span style={{ color: "#c5ffbf", fontWeight: 700 }}>
                {portfolioData.handle}
              </span>
              <span style={{ color: "#ffb1c4" }}>❯</span>
              <span style={{ color: "#87d5c8" }}>{dictionary.hero.whoami}</span>
            </div>
            <div
              style={{
                fontSize: 84,
                fontWeight: 700,
                color: "#e3e0f7",
                letterSpacing: -2,
              }}
            >
              {dictionary.hero.headline}
            </div>
            <div style={{ fontSize: 44, fontWeight: 600, color: "#87d5c8" }}>
              {dictionary.hero.subheadline}
            </div>
            <div style={{ marginTop: 16, fontSize: 28, color: "#c1c9bc" }}>
              {`${portfolioData.name} ${portfolioData.lastName} · ${portfolioData.title}`}
            </div>
          </div>
        </div>
      </div>
    ),
    size
  );
}
