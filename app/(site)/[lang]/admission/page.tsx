import "../formations/formations.css";
import "./admission.css";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdmissionFlow, type FormationOption } from "@/components/admission/AdmissionFlow";
import { getContact, getFormations } from "@/lib/cms";
import { formationsPage as fp } from "@/content/formationsPage";
import { home } from "@/content/home";
import { whatsappLink } from "@/content/school";
import { href, isLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";

export async function generateMetadata({ params }: PageProps<"/[lang]/admission">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = await getDictionary(lang);
  return {
    title: d.admission.metaTitle,
    description: d.admission.metaDescription,
    alternates: { canonical: `/${lang}/admission`, languages: { fr: "/fr/admission", ar: "/ar/admission" } },
  };
}

export default async function AdmissionPage({ params, searchParams }: PageProps<"/[lang]/admission">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const sp = await searchParams;
  const initial = typeof sp.formation === "string" ? sp.formation : undefined;
  const [d, formations, contact] = await Promise.all([getDictionary(lang), getFormations(), getContact()]);
  const options: FormationOption[] = formations.map((f) => ({
    slug: f.slug,
    title: f.title[lang],
    track: f.track,
    duration: f.duration[lang],
    certification: f.certification[lang],
    image: f.image.src,
  }));
  return (
    <div className="fp adp">
      <header className="fp-head adp-head">
        <div className="wrap">
          <nav className="crumbs" aria-label={fp.crumbs[lang]}>
            <Link href={href(lang)}>{fp.home[lang]}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{d.nav.admission}</span>
          </nav>
          <h1>{d.admission.title}</h1>
          <p className="fp-lede">{d.admission.lede}</p>
        </div>
      </header>

      <div className="wrap adp-body">
        <div className="adp-card">
          <AdmissionFlow locale={lang} formations={options} initialFormation={initial} />
        </div>

        {/* What to bring and how to ask: beside the form on a wide screen, under it on a phone */}
        <aside className="adp-aside" aria-labelledby="dossier-title">
          <h2 id="dossier-title">{d.formation.documents}</h2>
          <ul>
            {d.formation.documentsList.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <dl>
            <div>
              <dt>{d.facts.fee}</dt>
              <dd>{d.formation.feeValue}</dd>
            </div>
            <div>
              <dt>{home.visit.hours[lang]}</dt>
              <dd>{contact.hours[lang]}</dd>
            </div>
          </dl>
          <a className="btn-ghost" href={whatsappLink(d.whatsapp.general, contact.whatsapp.number)} target="_blank" rel="noopener">
            {d.cta.whatsapp}
          </a>
        </aside>
      </div>
    </div>
  );
}
