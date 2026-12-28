import { PortfolioPage } from "@/src/features/portfolio";
import { getDictionary } from "@/src/features/shared/lib/get-dictionary";
import type { Locale } from "@/src/features/shared/lib/get-preferred-locale";
import { portfolioData } from "@/src/features/shared/lib/portfolio-data";
import { getSiteUrl } from "@/src/features/shared/lib/site-url";

export default async function LocalePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const dictionary = await getDictionary(locale);
  const siteUrl = getSiteUrl();

  // Tells search engines which Lucas Hernandez this is (not the footballer).
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: new URL(`/${locale}`, siteUrl).href,
    inLanguage: locale,
    mainEntity: {
      "@type": "Person",
      "@id": new URL("/#person", siteUrl).href,
      name: `${portfolioData.name} ${portfolioData.lastName}`,
      alternateName: portfolioData.fullName,
      jobTitle: portfolioData.title,
      description: dictionary.meta.description,
      url: siteUrl.href,
      image: new URL("/images/portrait.jpg", siteUrl).href,
      sameAs: [portfolioData.contact.linkedinUrl],
      knowsAbout: portfolioData.skillsCatalog.map((skill) => skill.name),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PortfolioPage locale={locale as Locale} dictionary={dictionary} />
    </>
  );
}
