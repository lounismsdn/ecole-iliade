import { proof, school } from "@/content/school";
import type { Locale } from "@/lib/i18n";

/** Proof is written as a sentence, never as a row of giant counters. Only confirmed figures render. */
export function ProofLine({ locale }: { locale: Locale }) {
  const shown = proof.filter((p) => p.confirmed);
  const figures = shown.map((p, i) => (
    <span key={p.id}>
      <em className="num">{p.value}</em>&nbsp;{p.label[locale]}
      {i < shown.length - 1 ? (locale === "ar" ? "، " : ", ") : null}
    </span>
  ));
  return (
    <p className="proof-line">
      {locale === "ar" ? (
        <>
          مؤسسة <em>معتمدة من الدولة</em> في {school.city.ar}. {figures}.
        </>
      ) : (
        <>
          Établissement <em>agréé par l&apos;État</em>, à {school.city.fr}. {figures}.
        </>
      )}
    </p>
  );
}
