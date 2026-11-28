import { PortfolioPage } from "@/src/features/portfolio";
import { getDictionary } from "@/src/features/shared/lib/get-dictionary";
import type { Locale } from "@/src/features/shared/lib/get-preferred-locale";

export default async function LocalePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const dictionary = await getDictionary(locale);

  return <PortfolioPage locale={locale as Locale} dictionary={dictionary} />;
}
