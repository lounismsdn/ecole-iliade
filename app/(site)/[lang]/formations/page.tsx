import "./formations.css";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TrackNav } from "@/components/sections/TrackNav";
import { CourseRow } from "@/components/ui/CourseCard";
import { getContact, getFormationsByTrack } from "@/lib/cms";
import { formationsPage as fp } from "@/content/formationsPage";
import { whatsappLink } from "@/content/school";
import { toCourse } from "@/lib/courses";
import { getDictionary } from "@/lib/dictionary";
import { href, isLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/formations">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = await getDictionary(lang);
  return {
    title: d.catalogue.metaTitle,
    description: d.catalogue.metaDescription,
    alternates: { canonical: `/${lang}/formations`, languages: { fr: "/fr/formations", ar: "/ar/formations" } },
  };
}

export default async function FormationsPage({ params }: PageProps<"/[lang]/formations">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const [d, byTrack, contact] = await Promise.all([getDictionary(lang), getFormationsByTrack(), getContact()]);
  const groups = byTrack.filter((g) => g.items.length > 0);

  return (
    <div className="fp">
      <header className="fp-head">
        <div className="wrap">
          <nav className="crumbs" aria-label={fp.crumbs[lang]}>
            <Link href={href(lang)}>{fp.home[lang]}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{d.nav.formations}</span>
          </nav>
          <h1>{d.catalogue.title}</h1>
          <p className="fp-lede">{d.catalogue.lede}</p>
        </div>
      </header>

      <TrackNav
        label={fp.tracksNav[lang]}
        items={groups.map((g) => ({ id: g.track, label: fp.short[g.track][lang], count: g.items.length }))}
      />

      {groups.map((g, gi) => (
        <section key={g.track} id={g.track} className="fp-track" aria-labelledby={`t-${g.track}`}>
          <div className="wrap">
            <div className="fp-track-head">
              <h2 id={`t-${g.track}`}>
                {d.tracksLong[g.track]}
                <span className="fp-count">{d.catalogue.count(g.items.length)}</span>
              </h2>
              <p>{d.catalogue.trackIntro[g.track]}</p>
            </div>
            <CourseRow courses={g.items.map((f) => toCourse(f, lang))} eager={gi === 0 ? 2 : 0} />
          </div>
        </section>
      ))}

      <section className="fp-help" aria-labelledby="help-title">
        <div className="wrap">
          <h2 id="help-title">{fp.help.title[lang]}</h2>
          <p>{fp.help.text[lang]}</p>
          <div className="fp-help-actions">
            <a className="btn-solid" href={whatsappLink(d.whatsapp.general, contact.whatsapp.number)} target="_blank" rel="noopener">
              {d.cta.whatsapp}
            </a>
            <Link className="btn-ghost" href={href(lang, "/admission")}>
              {d.cta.applyLong}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
