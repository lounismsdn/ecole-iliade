"use client";

import { cloneElement, useEffect, useMemo, useReducer, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import fr from "@/dictionaries/fr";
import ar from "@/dictionaries/ar";
import { DocumentUploads, type DocFiles } from "@/components/admission/DocumentUploads";
import { sendFile, type PreparedFile } from "@/lib/uploads";
import {
  DOCUMENTS,
  DOSSIER_KEY,
  EDUCATION_LEVELS,
  emptyAdmission,
  newDossierId,
  normalizePhone,
  validateStep,
  type AdmissionData,
  type DocumentKey,
  type Dossier,
  type FieldError,
  type UploadSlot,
} from "@/lib/admission";

export interface FormationOption {
  slug: string;
  title: string;
  track: "diplomante" | "qualifiante" | "a-la-carte" | "atelier";
  duration: string;
  certification: string;
  image: string;
}

type Action = { type: "set"; field: keyof AdmissionData; value: AdmissionData[keyof AdmissionData] };

function reducer(state: AdmissionData, a: Action): AdmissionData {
  return { ...state, [a.field]: a.value };
}

export function AdmissionFlow({ locale, formations, initialFormation }: { locale: "fr" | "ar"; formations: FormationOption[]; initialFormation?: string }) {
  const d = locale === "ar" ? ar : fr;
  const t = d.admission;
  const router = useRouter();
  const valid = formations.some((f) => f.slug === initialFormation);
  const [data, dispatch] = useReducer(reducer, emptyAdmission(valid ? initialFormation : ""));
  const [step, setStep] = useState(valid ? 1 : 0);
  const [errors, setErrors] = useState<Partial<Record<keyof AdmissionData, FieldError>>>({});
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState(false);
  const [files, setFiles] = useState<DocFiles>({});
  const [progress, setProgress] = useState<{ n: number; total: number } | null>(null);
  const filesRef = useRef(files);
  useEffect(() => {
    filesRef.current = files;
  }, [files]);
  // Free the thumbnails when the visitor leaves the form.
  useEffect(
    () => () => {
      for (const list of Object.values(filesRef.current)) for (const f of list ?? []) if (f.preview) URL.revokeObjectURL(f.preview);
    },
    [],
  );
  const withFiles = DOCUMENTS.filter((k) => files[k]?.length);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  const selected = useMemo(() => formations.find((f) => f.slug === data.formation), [formations, data.formation]);
  const set = <K extends keyof AdmissionData>(field: K, value: AdmissionData[K]) => {
    dispatch({ type: "set", field, value });
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const goNext = () => {
    const e = validateStep(step, data);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setStep((s) => Math.min(4, s + 1));
  };
  const goBack = () => setStep((s) => Math.max(0, s - 1));

  async function submit() {
    const e = validateStep(4, data);
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById(`f-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    setSending(true);
    setServerError(false);
    let id: string | null = null;
    let saved = false;
    let uploaded: DocumentKey[] = [];
    const queue = DOCUMENTS.flatMap((k) => files[k] ?? []);
    const payload = { ...data, documents: withFiles, phone: normalizePhone(data.phone), locale, files: queue.map((f) => ({ doc: f.doc, type: f.type, size: f.blob.size })) };
    try {
      const res = await fetch("/api/admission", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const body = (await res.json()) as { id: string; uploads?: UploadSlot[] };
        id = body.id;
        saved = true;
        uploaded = await sendDocuments(body.id, queue, body.uploads ?? []);
      } else if (res.status !== 503) {
        setServerError(true);
      }
    } catch {
      setServerError(true);
    }
    const dossier: Dossier = {
      id: id ?? newDossierId(),
      createdAt: new Date().toISOString(),
      saved,
      data: { ...data, documents: withFiles },
      formationTitle: selected?.title ?? data.formation,
      locale,
      uploaded,
    };
    try {
      sessionStorage.setItem(DOSSIER_KEY, JSON.stringify(dossier));
    } catch {
      /* private mode: the receipt page will ask to start again */
    }
    setSending(false);
    setProgress(null);
    router.push(`/${locale}/admission/recu`);
  }

  /** Files go one after the other (kinder to a weak phone connection), then the school marks what arrived. */
  async function sendDocuments(dossierId: string, queue: PreparedFile[], slots: UploadSlot[]): Promise<DocumentKey[]> {
    if (!queue.length || slots.length !== queue.length) return [];
    const sent = new Set<DocumentKey>();
    for (let i = 0; i < queue.length; i++) {
      setProgress({ n: i + 1, total: queue.length });
      if (await sendFile(slots[i].url, queue[i])) sent.add(queue[i].doc);
    }
    if (!sent.size) return [];
    try {
      const res = await fetch(`/api/admission/${dossierId}/documents`, { method: "POST" });
      if (res.ok) return ((await res.json()) as { documents: DocumentKey[] }).documents;
    } catch {
      /* the files are in storage; the school still sees them */
    }
    return DOCUMENTS.filter((k) => sent.has(k));
  }

  const err = (field: keyof AdmissionData) => (errors[field] ? t.errors[errors[field] as FieldError] : null);
  const groups = (["diplomante", "qualifiante", "a-la-carte", "atelier"] as const).map((track) => ({
    track,
    items: formations.filter((f) => f.track === track),
  }));

  return (
    <div className="ad">
      <div className="ad-progress">
        <p className="ad-progress-label" aria-live="polite">
          {t.stepStatus(step + 1, t.steps[step])}
        </p>
        <ol className="ad-bars">
          {t.steps.map((name, i) => (
            <li key={name} data-state={i < step ? "done" : i === step ? "current" : undefined} aria-current={i === step ? "step" : undefined}>
              <span className="ad-bar" aria-hidden="true" />
              <span className="ad-bar-lbl">{name}</span>
            </li>
          ))}
        </ol>
      </div>

      <form
        className="ad-form"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (step < 4) goNext();
          else void submit();
        }}
      >
        {step === 0 && (
          <fieldset className="ad-step">
            <legend>
              <h2 ref={headingRef} tabIndex={-1}>{t.formationQ}</h2>
            </legend>
            {err("formation") && <p className="ad-error" id="f-formation-error">{err("formation")}</p>}
            {groups.map((g) =>
              g.items.length ? (
                <div key={g.track} className="ad-group">
                  <p className="ad-group-title">{d.tracksLong[g.track]}</p>
                  {g.items.map((f) => (
                    <label key={f.slug} className="ad-choice">
                      <span className="ad-thumb" aria-hidden="true">
                        <Image src={f.image} alt="" width={56} height={56} sizes="56px" />
                      </span>
                      <span className="ad-choice-body">
                        <span className="ad-choice-title">{f.title}</span>
                        <span className="ad-choice-meta">
                          {f.duration} · {f.certification}
                        </span>
                      </span>
                      <input
                        id={f.slug === groups[0].items[0]?.slug ? "f-formation" : undefined}
                        type="radio"
                        name="formation"
                        value={f.slug}
                        checked={data.formation === f.slug}
                        onChange={() => set("formation", f.slug)}
                        aria-describedby={errors.formation ? "f-formation-error" : undefined}
                      />
                    </label>
                  ))}
                </div>
              ) : null,
            )}
          </fieldset>
        )}

        {step === 1 && (
          <fieldset className="ad-step">
            <legend>
              <h2 ref={headingRef} tabIndex={-1}>{t.identityQ}</h2>
            </legend>
            <Field id="f-fullName" label={t.fullName} help={t.fullNameHelp} error={err("fullName")}>
              <input id="f-fullName" autoComplete="name" value={data.fullName} onChange={(e) => set("fullName", e.target.value)} />
            </Field>
            <Field id="f-birthDate" label={t.birthDate} error={err("birthDate")}>
              <input id="f-birthDate" type="date" autoComplete="bday" value={data.birthDate} onChange={(e) => set("birthDate", e.target.value)} />
            </Field>
            <Field id="f-phone" label={t.phone} help={t.phoneHelp} error={err("phone")}>
              <input id="f-phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" value={data.phone} onChange={(e) => set("phone", e.target.value)} />
            </Field>
            <Field id="f-email" label={t.email} error={err("email")}>
              <input id="f-email" type="email" autoComplete="email" dir="ltr" value={data.email} onChange={(e) => set("email", e.target.value)} />
            </Field>
          </fieldset>
        )}

        {step === 2 && (
          <fieldset className="ad-step">
            <legend>
              <h2 ref={headingRef} tabIndex={-1}>{t.levelQ}</h2>
            </legend>
            {err("level") && <p className="ad-error" id="f-level-error">{err("level")}</p>}
            <div className="ad-group">
              {EDUCATION_LEVELS.map((lvl, i) => (
                <label key={lvl} className="ad-choice ad-compact">
                  <span className="ad-choice-title">{t.levels[lvl]}</span>
                  <input
                    id={i === 0 ? "f-level" : undefined}
                    type="radio"
                    name="level"
                    value={lvl}
                    checked={data.level === lvl}
                    onChange={() => set("level", lvl)}
                    aria-describedby={errors.level ? "f-level-error" : undefined}
                  />
                </label>
              ))}
            </div>
            <Field id="f-message" label={t.message}>
              <textarea id="f-message" rows={3} value={data.message} onChange={(e) => set("message", e.target.value)} />
            </Field>
          </fieldset>
        )}

        {step === 3 && (
          <fieldset className="ad-step">
            <legend>
              <h2 ref={headingRef} tabIndex={-1}>{t.documentsQ}</h2>
            </legend>
            <p className="ad-note">{t.documentsHelp}</p>
            <DocumentUploads value={files} onChange={setFiles} docLabels={t.documents} labels={t.upload} locale={locale} />
          </fieldset>
        )}

        {step === 4 && (
          <fieldset className="ad-step">
            <legend>
              <h2 ref={headingRef} tabIndex={-1}>{t.reviewQ}</h2>
            </legend>
            <dl className="ad-review">
              <ReviewRow label={d.receipt.formation} value={selected?.title ?? "—"} onEdit={() => setStep(0)} edit={t.edit} />
              <ReviewRow label={d.receipt.name} value={data.fullName} onEdit={() => setStep(1)} edit={t.edit} />
              <ReviewRow label={d.receipt.phone} value={data.phone} ltr onEdit={() => setStep(1)} edit={t.edit} />
              <ReviewRow label={d.receipt.level} value={data.level ? t.levels[data.level] : "—"} onEdit={() => setStep(2)} edit={t.edit} />
              <ReviewRow
                label={t.steps[3]}
                value={withFiles.length ? withFiles.map((k) => t.documents[k]).join(" · ") : t.upload.none}
                onEdit={() => setStep(3)}
                edit={t.edit}
              />
            </dl>
            <label className="ad-consent">
              <input id="f-consent" type="checkbox" checked={data.consent} onChange={(e) => set("consent", e.target.checked)} aria-describedby={errors.consent ? "f-consent-error" : undefined} />
              <span>{t.consent}</span>
            </label>
            {err("consent") && <p className="ad-error" id="f-consent-error">{err("consent")}</p>}
            {serverError && <p className="ad-error" role="alert">{t.errors.server}</p>}
          </fieldset>
        )}

        <div className="ad-controls">
          {step > 0 ? (
            <button type="button" className="btn-ghost" onClick={goBack} aria-label={t.back}>
              <span className="ad-long">{t.back}</span>
              <span className="ad-short" aria-hidden="true">
                {t.backShort}
              </span>
            </button>
          ) : null}
          <button type="submit" className="btn-solid ad-next" disabled={sending} aria-busy={sending}>
            {sending ? (progress ? t.upload.sendingFiles(progress.n, progress.total) : t.sending) : step < 4 ? t.next : t.submit}
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({ id, label, help, error, children }: { id: string; label: string; help?: string; error?: string | null; children: React.ReactElement<React.InputHTMLAttributes<HTMLInputElement>> }) {
  const describedBy = error ? `${id}-error` : help ? `${id}-help` : undefined;
  return (
    <div className={`ad-field${error ? " has-error" : ""}`}>
      <label htmlFor={id}>{label}</label>
      {cloneElement(children, { "aria-invalid": error ? true : undefined, "aria-describedby": describedBy })}
      {error ? (
        <p className="ad-help" id={`${id}-error`}>{error}</p>
      ) : help ? (
        <p className="ad-help" id={`${id}-help`}>{help}</p>
      ) : null}
    </div>
  );
}

function ReviewRow({ label, value, onEdit, edit, ltr }: { label: string; value: string; onEdit: () => void; edit: string; ltr?: boolean }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>
        <span dir={ltr ? "ltr" : undefined}>{value}</span>
        {/* "Modifier : Nom", so the five buttons are told apart by screen readers. */}
        <button type="button" className="ad-edit" onClick={onEdit} aria-label={`${edit} : ${label}`}>{edit}</button>
      </dd>
    </div>
  );
}
