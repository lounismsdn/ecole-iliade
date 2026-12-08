"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import fr from "@/dictionaries/fr";
import ar from "@/dictionaries/ar";
import { Icon, Logo, TorchMark } from "@/components/brand/Sprite";
import { DOSSIER_KEY, whatsappDossierText, type Dossier } from "@/lib/admission";
import { school, whatsappLink } from "@/content/school";
import type { Contact } from "@/lib/cms";

export function Receipt({ locale, contact }: { locale: "fr" | "ar"; contact: Contact }) {
  const d = locale === "ar" ? ar : fr;
  const t = d.receipt;
  const [dossier, setDossier] = useState<Dossier | null | undefined>(undefined);
  const [qr, setQr] = useState<string>("");

  useEffect(() => {
    let parsed: Dossier | null = null;
    try {
      const raw = sessionStorage.getItem(DOSSIER_KEY);
      parsed = raw ? (JSON.parse(raw) as Dossier) : null;
    } catch {
      parsed = null;
    }
    // Reading a browser-only store once on mount; there is no external system to subscribe to.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDossier(parsed);
    if (parsed) {
      const link = whatsappLink(whatsappDossierText(locale, parsed), contact.whatsapp.number);
      import("qrcode")
        .then((m) => m.toString(link, { type: "svg", margin: 0, color: { dark: "#0B1240", light: "#FFFFFF" } }))
        .then(setQr)
        .catch(() => setQr(""));
    }
  }, [locale, contact.whatsapp.number]);

  if (dossier === undefined) return <div className="receipt-wrap" aria-busy="true" />;
  if (!dossier) {
    return (
      <div className="receipt-wrap">
        <h1 className="sr-only">{t.metaTitle}</h1>
        <p className="lede">{t.missing}</p>
        <Link className="btn btn-tab" href={`/${locale}/admission`} style={{ marginTop: 24 }}>
          {t.start}
          <Icon name="arrow" className="arrow" />
        </Link>
      </div>
    );
  }

  const wa = whatsappLink(whatsappDossierText(locale, dossier), contact.whatsapp.number);
  const date = new Intl.DateTimeFormat(locale === "ar" ? "ar-DZ" : "fr-DZ", { dateStyle: "long" }).format(new Date(dossier.createdAt));
  const level = dossier.data.level ? d.admission.levels[dossier.data.level] : "—";

  return (
    <div className="receipt-wrap">
      <div className="receipt-intro no-print">
        <h1 className="h-display">{dossier.saved ? t.title : t.titleOffline}</h1>
        <p className="lede">{dossier.saved ? t.ledeSaved : t.ledeOffline}</p>
        <div className="hero-actions" style={{ display: "flex" }}>
          {dossier.saved ? (
            <button type="button" className="btn btn-tab" onClick={() => window.print()}>
              {t.print}
            </button>
          ) : (
            <a className="btn btn-tab" href={wa} target="_blank" rel="noopener">
              {t.sendWhatsapp}
              <Icon name="arrow" className="arrow" />
            </a>
          )}
          {dossier.saved ? (
            <a className="btn btn-line" href={wa} target="_blank" rel="noopener">
              <Icon name="wa" className="wa-ico" />
              {t.sendWhatsapp}
            </a>
          ) : (
            <button type="button" className="btn btn-line" onClick={() => window.print()}>
              {t.print}
            </button>
          )}
        </div>
      </div>

      <article className="receipt" aria-label={d.receipt.metaTitle}>
        <header className="receipt-head">
          <Logo title={d.a11y.logo} />
          <div>
            <p className="receipt-label">{d.receipt.metaTitle}</p>
            <p className="receipt-id num" dir="ltr">{dossier.id}</p>
          </div>
        </header>
        <dl className="receipt-grid">
          <div><dt>{t.name}</dt><dd>{dossier.data.fullName}</dd></div>
          <div><dt>{t.phone}</dt><dd dir="ltr" className="num">{dossier.data.phone}</dd></div>
          <div><dt>{t.formation}</dt><dd>{dossier.formationTitle}</dd></div>
          <div><dt>{t.level}</dt><dd>{level}</dd></div>
          <div><dt>{t.date}</dt><dd>{date}</dd></div>
          <div><dt>{d.facts.fee}</dt><dd className="num">{d.formation.feeValue}</dd></div>
        </dl>
        <div className="receipt-cols">
          <section>
            <h2>{t.next}</h2>
            <ol className="receipt-steps">
              {t.nextSteps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </section>
          <section>
            <h2>{t.bring}</h2>
            {dossier.uploaded?.length ? (
              <p className="receipt-received">
                {t.receivedOnline} {dossier.uploaded.map((k) => d.admission.documents[k]).join(", ")}
              </p>
            ) : null}
            <ul className="receipt-docs">
              {d.formation.documentsList.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>
        </div>
        <footer className="receipt-foot">
          <div className="receipt-qr">
            {qr ? <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: qr }} /> : <TorchMark />}
            <p className="note">{t.qr}</p>
          </div>
          <address>
            {school.name[locale]} — {contact.address[locale]}
            <br />
            <span dir="ltr">{contact.phones.map((p) => p.display).join(" · ")}</span> · {contact.email}
            <br />
            {contact.hours[locale]}
          </address>
        </footer>
      </article>
    </div>
  );
}
