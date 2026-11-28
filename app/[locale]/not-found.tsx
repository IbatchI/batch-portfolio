import { getDictionary } from "@/src/features/shared/lib/get-dictionary";
import { LOCALES } from "@/src/features/shared/lib/get-preferred-locale";
import { LocalizedNotFound } from "@/src/features/shared/components/localized-not-found";

export default async function NotFound() {
  const dictionaries = await Promise.all(LOCALES.map((locale) => getDictionary(locale)));
  const copyByLocale = Object.fromEntries(
    LOCALES.map((locale, index) => [locale, dictionaries[index].notFound])
  );

  return <LocalizedNotFound copyByLocale={copyByLocale} />;
}
