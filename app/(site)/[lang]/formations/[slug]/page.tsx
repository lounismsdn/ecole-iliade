import "../formations.css";
import "./formation.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CourseRow } from "@/components/ui/CourseCard";
import { figureOf } from "@/content/formations";
import { getContact, getFormation, getFormations } from "@/lib/cms";
import { formationsPage as fp } from "@/content/formationsPage";
import { school, whatsappLink } from "@/content/school";
import { toCourse } from "@/lib/courses";
import { href, isLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";

// Formations added in the admin after a deploy get their page on first visit.
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getFormations()).map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/formations/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const f = await getFormation(slug);
  if (!isLocale(lang) || !f) return {};
  return {
    title: f.title[lang],
    description: `${f.summary[lang]} ${f.duration[lang]} · ${f.certification[lang]}.`,
    alternates: {
      canonical: `/${lang}/formations/${slug}`,
      languages: { fr: `/fr/formations/${slug}`, ar: `/ar/formations/${slug}` },
    },
  };
}

export default async function FormationPage({ params }: PageProps<"/[lang]/formations/[slug]">) {
  const { lang, slug } = await params;
  const f = await getFormation(slug);
  if (!isLocale(lang) || !f) notFound();
  const [d, all, contact] = await Promise.all([getDictionary(lang), getFormations(), getContact()]);
  const related = all.filter((x) => x.track === f.track && x.slug !== f.slug);
  const applyHref = `${href(lang, "/admission")}?formation=${f.slug}`;
  const wa = whatsappLink(d.whatsapp.formation(f.title[lang]), contact.whatsapp.number);
  const modules = f.modules[lang];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: f.title[lang],
    description: f.summary[lang],
    inLanguage: lang,
    educationalCredentialAwarded: f.certification[lang],
    provider: {
      "@type": "EducationalOrganization",
      name: school.name[lang],
      url: `https://${school.domain}/${lang}`,
      address: { "@type": "PostalAddress", streetAddress: contact.address[lang], addressLocality: school.city[lang], addressCountry: "DZ" },
    },
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "onsite", location: school.city[lang] },
  };

  const figure = figureOf(f, lang);
  const two = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="fp fd">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      {/* Head: where you are, what it is, the two ways forward */}
      <header className="fp-head fd-head">
        <div className="wrap">
          <nav className="crumbs" aria-label={fp.crumbs[lang]}>
            <Link href={href(lang, "/formations")}>{d.nav.formations}</Link>
            <span aria-hidden="true">/</span>
            <Link href={`${href(lang, "/formations")}#${f.track}`}>{d.tracksLong[f.track]}</Link>
          </nav>
          <div className="fd-intro">
            <div>
              <p className="fd-cert">{f.certification[lang]}</p>
              <h1>{f.title[lang]}</h1>
              <p className="fp-lede">{f.summary[lang]}</p>
            </div>
            <div className="fd-actions">
              <Link className="btn-solid" href={applyHref}>
                {d.cta.applyTo}
              </Link>
              <a className="btn-ghost" href={wa} target="_blank" rel="noopener">
                {d.cta.whatsapp}
              </a>
            </div>
          </div>

          <figure className="fd-photo">
            <span className="fd-img">
              <Image src={f.image.src} alt="" fill priority sizes="(max-width: 1240px) 100vw, 1144px" />
            </span>
            <figcaption>{fp.illustration[lang]}</figcaption>
          </figure>

          {/* The facts, with the length set large as on the cards */}
          <dl className="fd-facts">
            <div className="fd-fact-dur">
              <dt>{d.facts.duration}</dt>
              <dd aria-label={f.duration[lang]}>
                <span className="dur-n" dir="ltr" aria-hidden="true">
                  {figure.n}
                </span>
                <span className="dur-u" aria-hidden="true">
                  {figure.unit}
                </span>
              </dd>
            </div>
            <div>
              <dt>{d.facts.diploma}</dt>
              <dd>{f.certification[lang]}</dd>
            </div>
            <div>
              <dt>{d.facts.fee}</dt>
              <dd>{d.formation.feeValue}</dd>
            </div>
            <div>
              <dt>{d.facts.place}</dt>
              <dd>{d.formation.place}</dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="wrap fd-body">
        <article className="fd-main">
          <section aria-labelledby="presentation">
            <h2 id="presentation">{d.formation.overview}</h2>
            <p className="fd-overview">{f.overview[lang]}</p>
          </section>

          <section aria-labelledby="objectifs">
            <h2 id="objectifs">{d.formation.objectives}</h2>
            <ul className="fd-checks">
              {f.objectives[lang].map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="programme">
            <h2 id="programme">{d.formation.path}</h2>
            <ol className="fd-steps">
              {modules.map((m, i) => (
                <li key={m}>
                  <span className="fd-step-n" aria-hidden="true">
                    {two(i + 1)}
                  </span>
                  <span>{m}</span>
                </li>
              ))}
              <li className="fd-step-final">
                <span className="fd-step-n" aria-hidden="true">
                  ✓
                </span>
                <span>
                  <strong>{d.formation.pathFinal}</strong> · {f.certification[lang]}
                </span>
              </li>
            </ol>
          </section>

          <section aria-labelledby="debouches">
            <h2 id="debouches">{d.formation.careers}</h2>
            <ul className="fd-tags">
              {f.careers[lang].map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="acces" className="fd-two">
            <div>
              <h2 id="acces">{d.formation.requirements}</h2>
              <ul className="fd-list">
                {f.requirements[lang].map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 id="dossier">{d.formation.documents}</h2>
              <ul className="fd-list">
                {d.formation.documentsList.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </section>
        </article>

        {/* On a wide screen the way in stays beside the reading; on a phone the bottom dock does this job */}
        <aside className="fd-aside" aria-label={d.cta.applyTo}>
          <p className="fd-aside-title">{f.shortTitle[lang]}</p>
          <p className="fd-aside-dur">
            <span className="dur-n" dir="ltr">
              {figure.n}
            </span>
            <span className="dur-u">{figure.unit}</span>
          </p>
          <p className="fd-aside-note">{d.formation.applyBox}</p>
          <Link className="btn-solid" href={applyHref}>
            {d.cta.apply}
          </Link>
          <a className="btn-ghost" href={wa} target="_blank" rel="noopener">
            {d.cta.whatsapp}
          </a>
        </aside>
      </div>

      {related.length ? (
        <section className="fp-track fd-related" aria-labelledby="related-title">
          <div className="wrap">
            <div className="fp-track-head">
              <h2 id="related-title">{d.formation.related}</h2>
              <Link className="text-link" href={href(lang, "/formations")}>
                {d.cta.allFormations}
              </Link>
            </div>
            <CourseRow courses={related.map((x) => toCourse(x, lang))} />
          </div>
        </section>
      ) : null}
    </div>
  );
}
