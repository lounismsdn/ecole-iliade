"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { otherLocale, switchLocalePath, type Locale } from "@/lib/i18n";

export function LangSwitch({ locale, label, title }: { locale: Locale; label: string; title: string }) {
  const pathname = usePathname() || `/${locale}`;
  const next = otherLocale(locale);
  return (
    <Link className="lang-switch" href={switchLocalePath(pathname, next)} hrefLang={next} lang={next} title={title} prefetch={false}>
      {label}
    </Link>
  );
}
