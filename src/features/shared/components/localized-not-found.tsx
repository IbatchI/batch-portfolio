"use client";

import { useParams } from "next/navigation";
import {
  DEFAULT_LOCALE,
  isValidLocale,
} from "@/src/features/shared/lib/get-preferred-locale";
import type { Dictionary } from "@/src/features/shared/types/dictionaries";
import { NotFoundClient } from "./not-found-client";

type LocalizedNotFoundProps = {
  copyByLocale: Record<string, Dictionary["notFound"]>;
};

export function LocalizedNotFound({ copyByLocale }: LocalizedNotFoundProps) {
  const params = useParams<{ locale?: string }>();
  const locale =
    params.locale && isValidLocale(params.locale) ? params.locale : DEFAULT_LOCALE;

  return <NotFoundClient notFound={copyByLocale[locale]} />;
}
