import "server-only";
import type { Locale } from "./i18n";
import type { Dictionary } from "@/dictionaries/fr";

const loaders: Record<Locale, () => Promise<Dictionary>> = {
  fr: () => import("@/dictionaries/fr").then((m) => m.default),
  ar: () => import("@/dictionaries/ar").then((m) => m.default),
};

export const getDictionary = (locale: Locale) => loaders[locale]();
export type { Dictionary };
