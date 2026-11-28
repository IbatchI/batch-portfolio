import type { Metadata } from 'next'
import { getDictionary } from '@/src/features/shared/lib/get-dictionary'
import { DictionaryProvider } from '@/src/features/shared/components/dictionary-provider'
import { LocaleHtmlLang } from '@/src/features/shared/components/locale-html-lang'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dictionary = await getDictionary(locale);

  return {
    title: dictionary.meta.title,
    description: dictionary.meta.description,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dictionary = await getDictionary(locale);

  return (
    <DictionaryProvider dictionary={dictionary}>
      <LocaleHtmlLang locale={locale} />
      {children}
    </DictionaryProvider>
  );
}
