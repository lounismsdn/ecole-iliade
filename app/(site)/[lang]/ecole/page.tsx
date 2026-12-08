import "../formations/formations.css";
import "./ecole.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LabSwitch } from "@/components/ecole/LabSwitch";
import { MapFacade } from "@/components/sections/ContactBits";
import { ecole } from "@/content/ecole";
import { formationsPage as fp } from "@/content/formationsPage";
import { home } from "@/content/home";
import { proof, school, whatsappLink } from "@/content/school";
import { getContact } from "@/lib/cms";
import { href, isLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";

export async function generateMetadata({ params }: PageProps<"/[lang]/ecole">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: lang === "ar" ? "المدرسة" : "L'école",
    description: ecole.lede[lang],
    alternates: { canonical: `/${lang}/ecole`, languages: { fr: "/fr/ecole", ar: "/ar/ecole" } },
  };
}

export default async function EcolePage({ params }: PageProps<"/[lang]/ecole">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const [d, contact] = await Promise.all([getDictionary(lang), getContact()]);
  const figures = proof.filter((p) => p.confirmed);

  return (
    <div className="fp ek">
      {/* Opening: one photo across the screen, the title set on it */}
      <header className="ek-hero">
        <Image className="ek-hero-img" src="/images/home/hero-service.png" alt="" fill priority sizes="100vw" />
        <div className="wrap ek-hero-text">
          <nav className="crumbs" aria-label={fp.crumbs[lang]}>
            <Link href={href(lang)}>{fp.home[lang]}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{d.nav.ecole}</span>
          </nav>
          <h1>{ecole.title[lang]}</h1>
          <p className="ek-lede">{ecole.lede[lang]}</p>
        </div>
      </header>

      {/* Figures: three numbers set large, no boxes */}
      <section className="ek-figures" aria-label={d.footer.approved}>
        <div className="wrap">
          <dl>
            {figures.map((p) => (
              <div key={p.id} className="ek-reveal">
                <dt>{p.label[lang]}</dt>
                <dd dir="ltr">{p.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* The labs: a big list of names, the photo follows the one you pick */}
      <section className="ek-sec" aria-labelledby="labs-title">
        <div className="wrap">
          <h2 id="labs-title" className="ek-title">
            {ecole.labsTitle[lang]}
          </h2>
          <LabSwitch labs={ecole.labs.map((l) => ({ id: l.id, title: l.title[lang], text: l.text[lang], image: l.image }))} />
          <p className="ek-credit">{home.hero.credit[lang]}</p>
        </div>
      </section>

      {/* How teaching works: a photo that stays while the three points scroll past */}
      <section className="ek-sec ek-how" aria-labelledby="how-title">
        <div className="wrap ek-how-grid">
          <div className="ek-how-photo">
            <span>
              <Image src="/images/formations/viennoiserie.png" alt="" fill sizes="(max-width: 900px) 100vw, 44vw" />
            </span>
          </div>
          <div>
            <h2 id="how-title" className="ek-title">
              {ecole.approachTitle[lang]}
            </h2>
            <div className="ek-how-list">
              {ecole.approach.map((a) => (
                <article key={a.title.fr} className="ek-reveal">
                  <h3>{a.title[lang]}</h3>
                  <p>{a.text[lang]}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values: five words set very large; each one darkens as it reaches the middle of the screen */}
      <section className="ek-sec ek-values" aria-labelledby="values-title">
        <div className="wrap">
          <h2 id="values-title" className="ek-title">
            {ecole.valuesTitle[lang]}
          </h2>
          <dl className="ek-value-list">
            {ecole.values.map((v) => (
              <div key={v.title.fr}>
                <dt>{v.title[lang]}</dt>
                <dd>{v.text[lang]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Commitments: four promises on one tinted panel */}
      <section className="ek-sec ek-promise-sec" aria-labelledby="commit-title">
        <div className="wrap">
          <div className="ek-promise">
            <h2 id="commit-title" className="ek-title">
              {ecole.commitmentsTitle[lang]}
            </h2>
            <ul>
              {ecole.commitments.map((c) => (
                <li key={c.fr} className="ek-reveal">
                  {c[lang]}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Visit: the invitation, the facts, the map */}
      <section className="ek-sec ek-visit" aria-labelledby="visit-title">
        <div className="wrap ek-visit-grid">
          <div>
            <h2 id="visit-title" className="ek-title">
              {ecole.ctaTitle[lang]}
            </h2>
            <p className="ek-visit-text">{ecole.ctaText[lang]}</p>
            <dl className="ek-visit-facts">
              <div>
                <dt>{home.visit.address[lang]}</dt>
                <dd>{contact.address[lang]}</dd>
              </div>
              <div>
                <dt>{home.visit.hours[lang]}</dt>
                <dd>{contact.hours[lang]}</dd>
              </div>
            </dl>
            <div className="ek-actions">
              <Link className="btn-solid" href={href(lang, "/admission")}>
                {d.cta.apply}
              </Link>
              <a className="btn-ghost" href={whatsappLink(d.whatsapp.general, contact.whatsapp.number)} target="_blank" rel="noopener">
                {d.cta.whatsapp}
              </a>
            </div>
          </div>
          <MapFacade
            embed={school.map.embed}
            link={school.map.link}
            labels={{ show: home.visit.map.show[lang], open: home.visit.map.open[lang], title: home.visit.map.title[lang] }}
          />
        </div>
      </section>
    </div>
  );
}
