import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Alexandria, EB_Garamond, Noto_Naskh_Arabic, Stack_Sans_Headline, Stack_Sans_Text } from "next/font/google";
import "../../globals.css";
import { Sprite } from "@/components/brand/Sprite";
import { SiteFooter, SiteHeader } from "@/components/layout/SiteChrome";
import { MobileDock } from "@/components/layout/MobileDock";
import { whatsappLink } from "@/content/school";
import { getContact } from "@/lib/cms";
import { dirOf, isLocale, locales } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";

const headline = Stack_Sans_Headline({ subsets: ["latin", "latin-ext"], variable: "--font-stack-headline", display: "swap", adjustFontFallback: false, fallback: ["system-ui", "Segoe UI", "sans-serif"] });
const text = Stack_Sans_Text({ subsets: ["latin", "latin-ext"], variable: "--font-stack-text", display: "swap", adjustFontFallback: false, fallback: ["system-ui", "Segoe UI", "sans-serif"] });
const arabic = Alexandria({ subsets: ["arabic"], variable: "--font-alexandria", display: "swap", preload: false });
// Homepage display faces: a Garamond (classic book serif) and a Naskh for Arabic headings.
const serif = EB_Garamond({ subsets: ["latin", "latin-ext"], variable: "--font-garamond", display: "swap", fallback: ["Garamond", "Georgia", "serif"] });
const serifAr = Noto_Naskh_Arabic({ subsets: ["arabic"], variable: "--font-naskh", display: "swap", preload: false });

// No dynamicParams = false here: it would also block formation pages added in the admin.
// An unknown language is turned away by the isLocale check below (and by proxy.ts first).

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#0B1240",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = await getDictionary(lang);
  return {
    metadataBase: new URL("https://ecoleiliade.com"),
    title: { default: d.meta.defaultTitle, template: `%s — ${d.meta.siteName}` },
    description: d.meta.defaultDescription,
    alternates: { canonical: `/${lang}`, languages: { fr: "/fr", ar: "/ar" } },
    openGraph: { siteName: d.meta.siteName, locale: lang === "ar" ? "ar_DZ" : "fr_DZ", type: "website" },
  };
}

export default async function SiteLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = await getDictionary(lang);
  return (
    <html
      lang={lang}
      dir={dirOf(lang)}
      data-scroll-behavior="smooth"
      className={`${headline.variable} ${text.variable} ${arabic.variable} ${serif.variable} ${serifAr.variable}`}
    >
      <body>
        <a className="skip-link" href="#contenu">
          {d.a11y.skip}
        </a>
        <Sprite />
        <SiteHeader locale={lang} d={d} />
        <main id="contenu">{children}</main>
        <SiteFooter locale={lang} d={d} />
        <MobileDock locale={lang} applyLabel={d.cta.apply} whatsappLabel={d.a11y.whatsapp} whatsappHref={whatsappLink(d.whatsapp.general, (await getContact()).whatsapp.number)} />
      </body>
    </html>
  );
}
