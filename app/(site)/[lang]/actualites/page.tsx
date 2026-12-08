import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/brand/Sprite";
import { getNews } from "@/lib/cms";
import { href, isLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";

const copy = {
  fr: { title: "Actualités et sessions.", lede: "Nouvelles sessions, ateliers et informations pratiques de l'école.", meta: "Actualités" },
  ar: { title: "الأخبار والدورات.", lede: "دورات جديدة، ورشات ومعلومات عملية من المدرسة.", meta: "الأخبار" },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/actualites">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: copy[lang].meta,
    description: copy[lang].lede,
    alternates: { canonical: `/${lang}/actualites`, languages: { fr: "/fr/actualites", ar: "/ar/actualites" } },
  };
}

export default async function NewsPage({ params }: PageProps<"/[lang]/actualites">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = await getDictionary(lang);
  const fmtDay = new Intl.DateTimeFormat(lang === "ar" ? "ar-DZ" : "fr-DZ", { day: "numeric" });
  const fmtMonth = new Intl.DateTimeFormat(lang === "ar" ? "ar-DZ" : "fr-DZ", { month: "long", year: "numeric" });
  const items = await getNews();
  return (
    <>
      <section className="page-hero on-ink">
        <div className="wrap">
          <h1 className="h-display">{copy[lang].title}</h1>
          <p className="lede" style={{ marginTop: 22 }}>{copy[lang].lede}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <ol className="notices">
            {items.map((n) => {
              const date = new Date(n.date + "T12:00:00");
              return (
                <li key={n.id} className="notice">
                  <time dateTime={n.date} className="notice-date">
                    <span className="day num">{fmtDay.format(date)}</span>
                    <span className="month">{fmtMonth.format(date)}</span>
                  </time>
                  <div className="notice-body">
                    <p className="notice-cat">{n.category[lang]}</p>
                    <h2 className="h-sub">{n.title[lang]}</h2>
                    <p>{n.content[lang]}</p>
                    <Link className="link-arrow" href={href(lang, "/admission")}>
                      {d.cta.apply}
                      <Icon name="arrow" className="arrow" />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </>
  );
}
