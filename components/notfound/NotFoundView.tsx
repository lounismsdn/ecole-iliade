import "./notfound.css";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";

const copy = {
  fr: {
    title: "Cette page n’existe pas.",
    lede: "L’adresse a peut-être changé, ou la page a été retirée. Voici où aller.",
    links: [
      { path: "/formations", label: "Les formations", note: "Les 13 programmes, leur durée et leur diplôme" },
      { path: "/admission", label: "L’inscription", note: "Pré-inscription en ligne, en cinq étapes" },
      { path: "/contact", label: "Nous contacter", note: "Téléphone, WhatsApp et adresse de l’école" },
      { path: "", label: "L’accueil", note: "La page d’accueil de l’École Iliade" },
    ],
  },
  ar: {
    title: "هذه الصفحة غير موجودة.",
    lede: "ربما تغيّر العنوان أو حُذفت الصفحة. إليك أين يمكنك الذهاب.",
    links: [
      { path: "/formations", label: "التكوينات", note: "البرامج الثلاثة عشر ومدتها وشهادتها" },
      { path: "/admission", label: "التسجيل", note: "تسجيل أولي عبر الإنترنت في خمس مراحل" },
      { path: "/contact", label: "اتصل بنا", note: "الهاتف وواتساب وعنوان المدرسة" },
      { path: "", label: "الصفحة الرئيسية", note: "الصفحة الرئيسية لمدرسة إيلياد" },
    ],
  },
} as const;

/** The 404 body: a plain sentence and the four places people usually want. */
export function NotFoundView({ lang }: { lang: Locale }) {
  const c = copy[lang];
  return (
    <section className="nf">
      <div className="wrap nf-grid">
        <div>
          <p className="nf-code" aria-hidden="true">404</p>
          <h1>{c.title}</h1>
          <p className="nf-lede">{c.lede}</p>
        </div>
        <ul className="nf-links">
          {c.links.map((l) => (
            <li key={l.path}>
              <Link href={`/${lang}${l.path}`}>
                <span>
                  <span className="nf-label">{l.label}</span>
                  <span className="nf-note">{l.note}</span>
                </span>
                <svg className="nf-go" aria-hidden="true">
                  <use href="#arrow" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
