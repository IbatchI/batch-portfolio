import type { MetadataRoute } from "next";
import { LOCALES } from "@/src/features/shared/lib/get-preferred-locale";
import { getSiteUrl } from "@/src/features/shared/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const urlFor = (locale: string) => new URL(`/${locale}`, getSiteUrl()).href;
  const languages = Object.fromEntries(
    LOCALES.map((locale) => [locale, urlFor(locale)])
  );

  return LOCALES.map((locale) => ({
    url: urlFor(locale),
    alternates: { languages },
  }));
}
