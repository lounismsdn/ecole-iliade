import { useState } from 'react';
import { Paperclip } from 'lucide-react';
import { getSupabase } from './supabase';
import type { Language } from './types';

interface FileLink { name: string; url: string }

/** Files the candidate sent online. Links are signed for ten minutes by /api/admin/documents. */
export default function DocFiles({ registrationId, language }: { registrationId: string; language: Language }) {
  const [files, setFiles] = useState<FileLink[] | null>(null);
  const [state, setState] = useState<'idle' | 'loading' | 'error'>('idle');
  const ar = language === 'ar';

  async function load() {
    setState('loading');
    try {
      const { data } = await getSupabase()?.auth.getSession() ?? { data: null };
      const token = data?.session?.access_token;
      const res = await fetch(`/api/admin/documents/${encodeURIComponent(registrationId)}`, {
        headers: token ? { authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) throw new Error(String(res.status));
      setFiles(((await res.json()) as { files: FileLink[] }).files);
      setState('idle');
    } catch {
      setState('error');
    }
  }

  if (files) {
    if (!files.length) return <span className="text-slate-400 mt-1">{ar ? 'لا ملفات مرسلة' : 'Aucun fichier envoyé'}</span>;
    return (
      <ul className="mt-1 flex flex-col gap-0.5">
        {files.map((f) => (
          <li key={f.name}>
            <a href={f.url} target="_blank" rel="noopener" className="text-navy underline decoration-slate-300 underline-offset-2 hover:decoration-navy">
              {f.name}
            </a>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <button
      type="button"
      onClick={load}
      disabled={state === 'loading'}
      className="mt-1 inline-flex items-center gap-1 text-navy hover:underline cursor-pointer disabled:opacity-60"
    >
      <Paperclip className="w-3 h-3" aria-hidden="true" />
      {state === 'loading'
        ? (ar ? 'تحميل…' : 'Chargement…')
        : state === 'error'
          ? (ar ? 'تعذر التحميل، أعد المحاولة' : 'Échec, réessayer')
          : (ar ? 'الملفات المرسلة' : 'Fichiers envoyés')}
    </button>
  );
}
