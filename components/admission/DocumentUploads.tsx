"use client";

import { useRef, useState } from "react";
import { Check, FileText, Upload, X } from "lucide-react";
import { DOCUMENTS, UPLOAD_MAX_PER_DOC, type DocumentKey } from "@/lib/admission";
import { formatSize, prepareFile, type PreparedFile } from "@/lib/uploads";

export type DocFiles = Partial<Record<DocumentKey, PreparedFile[]>>;

interface Labels {
  add: string;
  addMore: string;
  hint: string;
  remove: (name: string) => string;
  count: (n: number, total: number) => string;
  errType: string;
  errSize: string;
  errMax: string;
  preparing: string;
}

/**
 * One row per document of the school's file. Each row has its own upload button;
 * on a phone it offers the camera or the gallery. Photos are shrunk before they are kept.
 */
export function DocumentUploads({
  value,
  onChange,
  docLabels,
  labels,
  locale,
}: {
  value: DocFiles;
  onChange: (update: (prev: DocFiles) => DocFiles) => void;
  docLabels: Record<DocumentKey, string>;
  labels: Labels;
  locale: "fr" | "ar";
}) {
  const done = DOCUMENTS.filter((k) => value[k]?.length).length;
  return (
    <div className="ad-docs">
      <p className="ad-docs-count" aria-live="polite">
        <span className="ad-docs-meter" aria-hidden="true">
          <span style={{ inlineSize: `${(done / DOCUMENTS.length) * 100}%` }} />
        </span>
        {labels.count(done, DOCUMENTS.length)}
      </p>
      <ul className="ad-doc-list">
        {DOCUMENTS.map((k) => (
          <DocRow
            key={k}
            doc={k}
            label={docLabels[k]}
            files={value[k] ?? []}
            labels={labels}
            locale={locale}
            onAdd={(added) => onChange((prev) => ({ ...prev, [k]: [...(prev[k] ?? []), ...added] }))}
            onRemove={(id) =>
              onChange((prev) => {
                const gone = prev[k]?.find((f) => f.id === id);
                if (gone?.preview) URL.revokeObjectURL(gone.preview);
                return { ...prev, [k]: (prev[k] ?? []).filter((f) => f.id !== id) };
              })
            }
          />
        ))}
      </ul>
    </div>
  );
}

function DocRow({
  doc,
  label,
  files,
  labels,
  locale,
  onAdd,
  onRemove,
}: {
  doc: DocumentKey;
  label: string;
  files: PreparedFile[];
  labels: Labels;
  locale: "fr" | "ar";
  onAdd: (files: PreparedFile[]) => void;
  onRemove: (id: string) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const has = files.length > 0;
  const full = files.length >= UPLOAD_MAX_PER_DOC;
  const titleId = `doc-${doc}`;
  const msgId = `doc-${doc}-msg`;

  async function pick(list: FileList | null) {
    if (!list?.length) return;
    setError(null);
    const room = UPLOAD_MAX_PER_DOC - files.length;
    const chosen = Array.from(list).slice(0, room);
    if (list.length > room) setError(labels.errMax);
    setBusy(true);
    const ready: PreparedFile[] = [];
    for (const f of chosen) {
      const r = await prepareFile(f, doc);
      if (r === "type") setError(labels.errType);
      else if (r === "size") setError(labels.errSize);
      else ready.push(r);
    }
    setBusy(false);
    if (ready.length) onAdd(ready);
    if (input.current) input.current.value = "";
  }

  return (
    <li className="ad-doc" data-done={has || undefined}>
      <div className="ad-doc-head">
        <span className="ad-doc-state" aria-hidden="true">
          {has ? <Check size={18} strokeWidth={2.25} /> : <FileText size={18} strokeWidth={1.75} />}
        </span>
        <span className="ad-doc-body">
          <span className="ad-choice-title" id={titleId}>
            {label}
          </span>
          <span className="ad-choice-meta" id={msgId}>
            {busy ? labels.preparing : labels.hint}
          </span>
        </span>
        {!full && (
          <button
            type="button"
            className="ad-doc-add"
            onClick={() => input.current?.click()}
            disabled={busy}
            aria-describedby={`${titleId} ${msgId}`}
          >
            <Upload size={17} strokeWidth={2} aria-hidden="true" />
            <span className="ad-doc-add-label">{has ? labels.addMore : labels.add}</span>
          </button>
        )}
        <input
          ref={input}
          type="file"
          accept="image/*,application/pdf"
          multiple
          hidden
          onChange={(e) => void pick(e.target.files)}
        />
      </div>
      {has && (
        <ul className="ad-doc-files">
          {files.map((f) => (
            <li key={f.id}>
              <span className="ad-file-thumb" aria-hidden="true">
                {f.preview ? (
                  // Local object URL of the visitor's own photo: next/image cannot optimise it.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={f.preview} alt="" />
                ) : (
                  <span>{f.type === "application/pdf" ? "PDF" : "IMG"}</span>
                )}
              </span>
              <span className="ad-file-body">
                <span className="ad-file-name" dir="auto">
                  {f.name}
                </span>
                <span className="ad-file-size">{formatSize(f.blob.size, locale)}</span>
              </span>
              <button type="button" className="ad-file-remove" onClick={() => onRemove(f.id)} aria-label={labels.remove(f.name)}>
                <X size={18} strokeWidth={2} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {error && (
        <p className="ad-error ad-doc-error" role="alert">
          {error}
        </p>
      )}
    </li>
  );
}
