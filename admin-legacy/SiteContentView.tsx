"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  DollarSign,
  ExternalLink,
  Heart,
  History,
  ImagePlus,
  MapPin,
  Newspaper,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from "lucide-react";
import type { Formation, Language } from "./types";
import { getSupabase } from "./supabase";
import { formationToRow, logChange, refreshSite, rowToFormation, slugify, sortFormations, type Row } from "./cms";

/**
 * "Contenu du site": every tab here changes the public site.
 * Saves go to Supabase, then /api/revalidate refreshes the pages at once.
 */

type ModuleId = "formations" | "pricing" | "testimonials" | "news" | "contact" | "history";
type Bi = { fr: string; ar: string };
type Notice = { kind: "ok" | "error"; text: string } | null;

const MEDIA_BUCKET = "site-media";
const TRACKS: { id: Formation["category"]; fr: string; ar: string }[] = [
  { id: "diplomante", fr: "Diplômantes", ar: "تكوينات بشهادة" },
  { id: "qualifiante", fr: "Qualifiantes", ar: "تكوينات تأهيلية" },
  { id: "carte", fr: "À la carte", ar: "حسب الطلب" },
  { id: "atelier", fr: "Ateliers", ar: "ورشات" },
];

const input =
  "w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-[13px] text-slate-800 outline-none focus:border-navy focus:ring-2 focus:ring-navy/10";
const btnPrimary =
  "inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-navy text-white text-[13px] font-medium hover:bg-navy/90 transition-colors cursor-pointer disabled:opacity-50";
const btnQuiet =
  "inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-white text-navy text-[13px] font-medium hover:bg-slate-50 transition-colors cursor-pointer disabled:opacity-40";
const iconBtn =
  "w-8 h-8 inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-default";

const emptyBi = (): Bi => ({ fr: "", ar: "" });
const lines = (v: string) => v.split("\n").map((s) => s.trim()).filter(Boolean);

/* ---------------------------------------------------------------- small parts */

function Label({ children, hint }: { children: React.ReactNode; hint?: string }) {
  return (
    <span className="block text-[12px] font-medium text-slate-600 mb-1">
      {children}
      {hint && <span className="font-normal text-slate-400"> · {hint}</span>}
    </span>
  );
}

/** French and Arabic side by side, Arabic written right to left. */
function BiField({
  label,
  value,
  onChange,
  multiline,
  rows = 3,
  hint,
}: {
  label: string;
  value: Bi;
  onChange: (v: Bi) => void;
  multiline?: boolean;
  rows?: number;
  hint?: string;
}) {
  const El = multiline ? "textarea" : "input";
  return (
    <div>
      <Label hint={hint}>{label}</Label>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <El
          className={input}
          value={value.fr}
          rows={multiline ? rows : undefined}
          placeholder="Français"
          lang="fr"
          aria-label={label + " (français)"}
          onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) => onChange({ ...value, fr: e.target.value })}
        />
        <El
          className={`${input} font-[family-name:var(--font-alexandria)]`}
          value={value.ar}
          rows={multiline ? rows : undefined}
          placeholder="العربية"
          dir="rtl"
          lang="ar"
          aria-label={label + " (arabe)"}
          onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) => onChange({ ...value, ar: e.target.value })}
        />
      </div>
    </div>
  );
}

/** A list edited as one line per item, in both languages. */
function BiList({ label, value, onChange }: { label: string; value: { fr: string[]; ar: string[] }; onChange: (v: { fr: string[]; ar: string[] }) => void }) {
  const [fr, setFr] = useState(value.fr.join("\n"));
  const [ar, setAr] = useState(value.ar.join("\n"));
  return (
    <div>
      <Label hint="une ligne par élément">{label}</Label>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <textarea
          className={input}
          rows={5}
          value={fr}
          lang="fr"
          aria-label={label + " (français)"}
          onChange={(e) => {
            setFr(e.target.value);
            onChange({ fr: lines(e.target.value), ar: lines(ar) });
          }}
        />
        <textarea
          className={input}
          rows={5}
          value={ar}
          dir="rtl"
          lang="ar"
          aria-label={label + " (arabe)"}
          onChange={(e) => {
            setAr(e.target.value);
            onChange({ fr: lines(fr), ar: lines(e.target.value) });
          }}
        />
      </div>
    </div>
  );
}

function StatusPill({ published, ar }: { published: boolean; ar: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-[12px] ${published ? "text-emerald-700" : "text-slate-500"}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${published ? "bg-emerald-600" : "bg-slate-400"}`} />
      {published ? (ar ? "منشور" : "En ligne") : ar ? "مسودة" : "Brouillon"}
    </span>
  );
}

/* ---------------------------------------------------------------- main view */

export default function SiteContentView({
  language,
  formations,
  setFormations,
}: {
  language: Language;
  formations: Formation[];
  setFormations: React.Dispatch<React.SetStateAction<Formation[]>>;
}) {
  const ar = language === "ar";
  const t = (fr: string, arText: string) => (ar ? arText : fr);
  const supabase = getSupabase();

  const [active, setActive] = useState<ModuleId>("formations");
  const [notice, setNotice] = useState<Notice>(null);
  const [busy, setBusy] = useState(false);

  /** Report a save: refresh the public pages and say so. */
  const saved = useCallback(
    async (what: string) => {
      const fresh = await refreshSite();
      setNotice({
        kind: "ok",
        text: fresh
          ? t(`${what} enregistré. Le site est à jour.`, `${what}: تم الحفظ والموقع محدّث.`)
          : t(`${what} enregistré. Le site se met à jour dans 5 minutes.`, `${what}: تم الحفظ، يتحدث الموقع خلال 5 دقائق.`),
      });
    },
     
    [language],
  );
  const failed = (e: unknown) =>
    setNotice({ kind: "error", text: t("L’enregistrement a échoué : ", "فشل الحفظ: ") + ((e as { message?: string })?.message ?? String(e)) });

  useEffect(() => {
    if (!notice || notice.kind === "error") return;
    const id = setTimeout(() => setNotice(null), 5000);
    return () => clearTimeout(id);
  }, [notice]);

  const nav: { id: ModuleId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "formations", label: t("Formations", "التكوينات"), icon: BookOpen },
    { id: "pricing", label: t("Tarifs", "الأسعار"), icon: DollarSign },
    { id: "testimonials", label: t("Témoignages", "الشهادات"), icon: Heart },
    { id: "news", label: t("Actualités", "الأخبار"), icon: Newspaper },
    { id: "contact", label: t("Coordonnées", "معلومات الاتصال"), icon: MapPin },
    { id: "history", label: t("Historique", "السجل"), icon: History },
  ];

  if (!supabase) {
    return <p className="p-6 bg-white rounded-xl border border-slate-200 text-slate-600">{t("Base de données non configurée.", "قاعدة البيانات غير مهيأة.")}</p>;
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6 text-[13px] text-slate-800">
      <nav className="w-full lg:w-56 shrink-0 bg-white rounded-xl border border-slate-200 p-3 h-fit flex lg:flex-col gap-1 overflow-x-auto" aria-label={t("Contenu du site", "محتوى الموقع")}>
        {nav.map((n) => {
          const Icon = n.icon;
          const on = active === n.id;
          return (
            <button
              key={n.id}
              type="button"
              onClick={() => {
                setActive(n.id);
                setNotice(null);
              }}
              aria-current={on ? "page" : undefined}
              className={`flex items-center gap-2.5 h-9 px-3 rounded-lg text-start whitespace-nowrap transition-colors cursor-pointer ${
                on ? "bg-navy text-white" : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${on ? "text-white" : "text-slate-500"}`} />
              {n.label}
            </button>
          );
        })}
        <a
          href={`/${language}`}
          target="_blank"
          rel="noopener"
          className="hidden lg:flex items-center gap-2.5 h-9 px-3 mt-2 border-t border-slate-100 pt-3 text-slate-500 hover:text-navy"
        >
          <ExternalLink className="w-4 h-4" />
          {t("Voir le site", "عرض الموقع")}
        </a>
      </nav>

      <section className="flex-1 min-w-0 bg-white rounded-xl border border-slate-200 p-5 md:p-7">
        {notice && (
          <div
            role={notice.kind === "error" ? "alert" : "status"}
            className={`mb-5 flex items-start justify-between gap-3 px-4 py-3 rounded-lg text-[13px] ${
              notice.kind === "ok" ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800"
            }`}
          >
            <span>{notice.text}</span>
            <button type="button" onClick={() => setNotice(null)} aria-label={t("Fermer", "إغلاق")} className="cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {active === "formations" && (
          <FormationsModule {...{ ar, t, formations, setFormations, saved, failed, busy, setBusy, language }} />
        )}
        {active === "pricing" && <PricingModule {...{ ar, t, formations, setFormations, saved, failed }} />}
        {active === "testimonials" && <TestimonialsModule {...{ ar, t, saved, failed, formations }} />}
        {active === "news" && <NewsModule {...{ ar, t, saved, failed, language }} />}
        {active === "contact" && <ContactModule {...{ t, saved, failed }} />}
        {active === "history" && <HistoryModule {...{ ar, t, saved, failed, setFormations }} />}
      </section>
    </div>
  );
}

type Common = {
  ar: boolean;
  t: (fr: string, ar: string) => string;
  saved: (what: string) => Promise<void>;
  failed: (e: unknown) => void;
};

function Header({ title, lede, action }: { title: string; lede: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4 pb-5 mb-5 border-b border-slate-100">
      <div className="max-w-xl">
        <h2 className="text-xl font-serif font-semibold text-navy">{title}</h2>
        <p className="mt-1 text-slate-500 leading-relaxed">{lede}</p>
      </div>
      {action}
    </div>
  );
}

/* ---------------------------------------------------------------- formations */

function newFormation(): Formation {
  return {
    id: "",
    category: "qualifiante",
    title: emptyBi(),
    shortTitle: emptyBi(),
    description: emptyBi(),
    duration: emptyBi(),
    certification: emptyBi(),
    image: "",
    image_credit: "",
    overview: emptyBi(),
    objectives: { fr: [], ar: [] },
    modules: { fr: [], ar: [] },
    requirements: { fr: [], ar: [] },
    opportunities: { fr: [], ar: [] },
    price: 0,
    promo_price: null,
    status: "Draft",
    display_order: 0,
    max_students: 20,
  };
}

function FormationsModule({
  ar,
  t,
  formations,
  setFormations,
  saved,
  failed,
  busy,
  setBusy,
  language,
}: Common & {
  formations: Formation[];
  setFormations: React.Dispatch<React.SetStateAction<Formation[]>>;
  busy: boolean;
  setBusy: (b: boolean) => void;
  language: Language;
}) {
  const supabase = getSupabase();
  const [editing, setEditing] = useState<{ f: Formation; isNew: boolean } | null>(null);

  async function move(f: Formation, dir: -1 | 1) {
    const group = sortFormations(formations).filter((x) => x.category === f.category);
    const i = group.findIndex((x) => x.id === f.id);
    const other = group[i + dir];
    if (!other) return;
    // Renumber the whole track so equal or missing orders can never stick.
    const reordered = [...group];
    reordered[i] = other;
    reordered[i + dir] = f;
    const numbered = reordered.map((x, n) => ({ ...x, display_order: n + 1 }));
    setBusy(true);
    try {
      for (const x of numbered) {
        const { error } = await supabase.from("cms_formations").update({ display_order: x.display_order }).eq("id", x.id);
        if (error) throw error;
      }
      setFormations((prev) => sortFormations(prev.map((p) => numbered.find((n) => n.id === p.id) ?? p)));
      await logChange("UPDATE", "cms_formations", `Ordre : ${TRACKS.find((tr) => tr.id === f.category)?.fr ?? f.category}`, null, { order: numbered.map((x) => x.id) });
      await saved(t("Ordre", "الترتيب"));
    } catch (e) {
      failed(e);
    } finally {
      setBusy(false);
    }
  }

  async function remove(f: Formation) {
    if (!confirm(t(`Supprimer « ${f.title.fr} » du site ? Pour la retirer sans la supprimer, passez-la en brouillon.`, `حذف «${f.title.ar}» من الموقع؟ لإخفائه دون حذفه، اجعله مسودة.`))) return;
    setBusy(true);
    const { error } = await supabase.from("cms_formations").delete().eq("id", f.id);
    setBusy(false);
    if (error) {
      // 23503: registrations point at this formation.
      failed(error.code === "23503" ? { message: t("des élèves y sont inscrits. Passez-la en brouillon à la place.", "يوجد طلاب مسجلون فيه. اجعله مسودة بدلاً من ذلك.") } : error);
      return;
    }
    setFormations((prev) => prev.filter((x) => x.id !== f.id));
    await logChange("DELETE", "cms_formations", f.id, formationToRow(f), null);
    await saved(f.title.fr);
  }

  if (editing) {
    return (
      <FormationEditor
        {...{ ar, t, saved, failed, busy, setBusy, language }}
        initial={editing.f}
        isNew={editing.isNew}
        taken={formations.map((f) => f.id)}
        onCancel={() => setEditing(null)}
        onSaved={(f) => {
          setFormations((prev) => sortFormations(editing.isNew ? [...prev, f] : prev.map((x) => (x.id === f.id ? f : x))));
          setEditing(null);
        }}
      />
    );
  }

  const sorted = sortFormations(formations);
  return (
    <>
      <Header
        title={t("Formations", "التكوينات")}
        lede={t(
          "Ce qui s’affiche sur les pages Formations, l’accueil et le formulaire d’inscription. Un brouillon reste invisible pour les visiteurs.",
          "ما يظهر في صفحات التكوينات والرئيسية واستمارة التسجيل. المسودة لا تظهر للزوار.",
        )}
        action={
          <button type="button" className={btnPrimary} onClick={() => setEditing({ f: newFormation(), isNew: true })}>
            <Plus className="w-4 h-4" />
            {t("Nouvelle formation", "تكوين جديد")}
          </button>
        }
      />
      {TRACKS.map((track) => {
        const items = sorted.filter((f) => f.category === track.id);
        if (!items.length) return null;
        return (
          <div key={track.id} className="mb-7">
            <h3 className="text-[12px] font-medium text-slate-500 mb-2">
              {ar ? track.ar : track.fr} <span className="text-slate-400 tabular-nums">· {items.length}</span>
            </h3>
            <ul className="divide-y divide-slate-100 border border-slate-200 rounded-xl">
              {items.map((f, i) => (
                <li key={f.id} className="flex items-center gap-3 p-3">
                  {f.image ? (
                     
                    <img src={f.image} alt="" className="w-12 h-12 rounded-lg object-cover bg-slate-100 shrink-0" />
                  ) : (
                    <span className="w-12 h-12 rounded-lg bg-slate-100 shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-navy truncate">{f.title[language] || f.title.fr}</p>
                    <p className="text-[12px] text-slate-500 truncate">
                      {[f.duration[language], f.certification[language]].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                  <StatusPill published={f.status === "Published"} ar={ar} />
                  <div className="flex items-center gap-1.5">
                    <button type="button" className={iconBtn} disabled={busy || i === 0} onClick={() => move(f, -1)} aria-label={t("Monter", "تقديم")}>
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button type="button" className={iconBtn} disabled={busy || i === items.length - 1} onClick={() => move(f, 1)} aria-label={t("Descendre", "تأخير")}>
                      <ArrowDown className="w-4 h-4" />
                    </button>
                    {f.status === "Published" && (
                      <a className={iconBtn} href={`/${language}/formations/${f.id}`} target="_blank" rel="noopener" aria-label={t("Voir la page", "عرض الصفحة")}>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    <button type="button" className={iconBtn} onClick={() => setEditing({ f, isNew: false })} aria-label={t("Modifier", "تعديل")}>
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button type="button" className={`${iconBtn} hover:text-red-700`} disabled={busy} onClick={() => remove(f)} aria-label={t("Supprimer", "حذف")}>
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </>
  );
}

function ImageField({ value, onChange, folder, t }: { value: string; onChange: (url: string) => void; folder: string; t: Common["t"] }) {
  const [state, setState] = useState<"idle" | "up" | "error">("idle");
  async function upload(file: File) {
    if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size > 8 * 1024 * 1024) {
      setState("error");
      return;
    }
    setState("up");
    const supabase = getSupabase();
    const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
    const path = `${folder}/${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from(MEDIA_BUCKET).upload(path, file, { contentType: file.type, upsert: false });
    if (error) {
      setState("error");
      return;
    }
    onChange(supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl);
    setState("idle");
  }
  return (
    <div>
      <Label hint={t("JPEG, PNG ou WebP, 8 Mo au plus", "JPEG أو PNG أو WebP، 8 ميغابايت كحد أقصى")}>{t("Photo", "الصورة")}</Label>
      <div className="flex items-start gap-3">
        {value ? (
           
          <img src={value} alt="" className="w-28 h-20 rounded-lg object-cover bg-slate-100 shrink-0" />
        ) : (
          <span className="w-28 h-20 rounded-lg bg-slate-100 shrink-0" />
        )}
        <div className="flex-1 space-y-2">
          <label className={`${btnQuiet} w-fit`}>
            <ImagePlus className="w-4 h-4" />
            {state === "up" ? t("Envoi…", "جارٍ الرفع…") : t("Choisir une photo", "اختيار صورة")}
            <input type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
          </label>
          <input className={input} value={value} onChange={(e) => onChange(e.target.value)} placeholder={t("ou un lien Unsplash ou Supabase", "أو رابط من Unsplash أو Supabase")} dir="ltr" />
          {state === "error" && <p className="text-[12px] text-red-700">{t("Photo refusée : format ou taille.", "تم رفض الصورة: الصيغة أو الحجم.")}</p>}
        </div>
      </div>
    </div>
  );
}

function FormationEditor({
  ar,
  t,
  saved,
  failed,
  busy,
  setBusy,
  initial,
  isNew,
  taken,
  onCancel,
  onSaved,
}: Common & {
  busy: boolean;
  setBusy: (b: boolean) => void;
  language: Language;
  initial: Formation;
  isNew: boolean;
  taken: string[];
  onCancel: () => void;
  onSaved: (f: Formation) => void;
}) {
  const [f, setF] = useState<Formation>(initial);
  const [slugTouched, setSlugTouched] = useState(false);
  const set = <K extends keyof Formation>(k: K, v: Formation[K]) => setF((p) => ({ ...p, [k]: v }));
  const slug = isNew ? slugify(slugTouched ? f.id : f.title.fr) : f.id;
  const slugError = isNew && (!slug ? t("Adresse manquante", "الرابط مفقود") : taken.includes(slug) ? t("Adresse déjà utilisée", "الرابط مستعمل") : "");

  async function save() {
    if (!f.title.fr.trim() || !f.title.ar.trim()) {
      failed({ message: t("le titre est obligatoire en français et en arabe.", "العنوان إلزامي بالفرنسية والعربية.") });
      return;
    }
    if (slugError) {
      failed({ message: slugError });
      return;
    }
    const next: Formation = { ...f, id: slug };
    const supabase = getSupabase();
    setBusy(true);
    try {
      if (isNew) {
        const { data: last } = await supabase
          .from("cms_formations")
          .select("display_order")
          .eq("category", next.category)
          .order("display_order", { ascending: false })
          .limit(1);
        next.display_order = (Number(last?.[0]?.display_order) || 0) + 1;
      }
      const row = formationToRow(next);
      const { data, error } = await supabase.from("cms_formations").upsert(row).select().single();
      if (error) throw error;
      const stored = rowToFormation(data);
      await logChange(isNew ? "INSERT" : "UPDATE", "cms_formations", stored.id, isNew ? null : formationToRow(initial), data);
      onSaved(stored);
      await saved(stored.title.fr);
    } catch (e) {
      failed(e);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Header
        title={isNew ? t("Nouvelle formation", "تكوين جديد") : f.title.fr || t("Formation", "تكوين")}
        lede={t("Les champs vides gardent le texte d’origine du site.", "الحقول الفارغة تحتفظ بالنص الأصلي للموقع.")}
        action={
          <div className="flex gap-2">
            <button type="button" className={btnQuiet} onClick={onCancel}>
              {t("Annuler", "إلغاء")}
            </button>
            <button type="button" className={btnPrimary} onClick={save} disabled={busy}>
              {busy ? t("Enregistrement…", "جارٍ الحفظ…") : t("Enregistrer", "حفظ")}
            </button>
          </div>
        }
      />
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label>
            <Label>{t("Parcours", "المسار")}</Label>
            <select className={input} value={f.category} onChange={(e) => set("category", e.target.value as Formation["category"])}>
              {TRACKS.map((tr) => (
                <option key={tr.id} value={tr.id}>
                  {ar ? tr.ar : tr.fr}
                </option>
              ))}
            </select>
          </label>
          <label>
            <Label>{t("Visibilité", "الظهور")}</Label>
            <select className={input} value={f.status} onChange={(e) => set("status", e.target.value as Formation["status"])}>
              <option value="Published">{t("En ligne", "منشور")}</option>
              <option value="Draft">{t("Brouillon (caché)", "مسودة (مخفي)")}</option>
            </select>
          </label>
          <label>
            <Label hint={isNew ? undefined : t("fixée", "ثابت")}>{t("Adresse de la page", "رابط الصفحة")}</Label>
            <input
              className={`${input} ${slugError ? "border-red-400" : ""}`}
              dir="ltr"
              value={isNew && slugTouched ? f.id : slug}
              disabled={!isNew}
              onChange={(e) => {
                setSlugTouched(true);
                set("id", e.target.value.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "").slice(0, 60));
              }}
            />
            <span className="block mt-1 text-[12px] text-slate-400" dir="ltr">/formations/{slug || "…"}</span>
            {slugError && <span className="block text-[12px] text-red-700">{slugError}</span>}
          </label>
        </div>

        <BiField label={t("Titre", "العنوان")} value={f.title} onChange={(v) => set("title", v)} />
        <BiField
          label={t("Titre court", "العنوان المختصر")}
          hint={t("menu et pied de page", "القائمة وأسفل الصفحة")}
          value={f.shortTitle ?? emptyBi()}
          onChange={(v) => set("shortTitle", v)}
        />
        <BiField label={t("Résumé", "الملخص")} hint={t("une phrase, sous le titre", "جملة واحدة تحت العنوان")} value={f.description} onChange={(v) => set("description", v)} multiline rows={2} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <BiField label={t("Durée", "المدة")} hint={t("ex. 12 mois + stage", "مثال: 12 شهراً + تربص")} value={f.duration} onChange={(v) => set("duration", v)} />
          <BiField label={t("Diplôme", "الشهادة")} value={f.certification} onChange={(v) => set("certification", v)} />
        </div>
        <ImageField value={f.image} onChange={(url) => set("image", url)} folder="formations" t={t} />
        <BiField label={t("Présentation", "التقديم")} value={f.overview} onChange={(v) => set("overview", v)} multiline rows={4} />
        <BiList label={t("Programme", "البرنامج")} value={f.modules} onChange={(v) => set("modules", v)} />
        <BiList label={t("Objectifs", "الأهداف")} value={f.objectives} onChange={(v) => set("objectives", v)} />
        <BiList label={t("Conditions d’accès", "شروط الالتحاق")} value={f.requirements} onChange={(v) => set("requirements", v)} />
        <BiList label={t("Débouchés", "آفاق العمل")} value={f.opportunities} onChange={(v) => set("opportunities", v)} />
      </div>
    </>
  );
}

/* ---------------------------------------------------------------- pricing */

function PricingModule({
  t,
  formations,
  setFormations,
  saved,
  failed,
}: Common & { formations: Formation[]; setFormations: React.Dispatch<React.SetStateAction<Formation[]>> }) {
  const [draft, setDraft] = useState<Record<string, { price: string; promo: string; seats: string }>>({});
  const value = (f: Formation) =>
    draft[f.id] ?? { price: f.price ? String(f.price) : "", promo: f.promo_price ? String(f.promo_price) : "", seats: String(f.max_students ?? 20) };

  async function save(f: Formation) {
    const v = value(f);
    const price = Math.max(0, Number(v.price) || 0);
    const promo = v.promo ? Math.max(0, Number(v.promo) || 0) : null;
    const seats = Math.max(1, Math.round(Number(v.seats) || 20));
    const { error } = await getSupabase().from("cms_formations").update({ price, promo_price: promo, max_students: seats }).eq("id", f.id);
    if (error) return failed(error);
    setFormations((prev) => prev.map((x) => (x.id === f.id ? { ...x, price, promo_price: promo, max_students: seats } : x)));
    setDraft((d) => {
      const rest = { ...d };
      delete rest[f.id];
      return rest;
    });
    await logChange("UPDATE", "cms_formations", f.id, { price: f.price, promo_price: f.promo_price, max_students: f.max_students }, { price, promo_price: promo, max_students: seats });
    await saved(f.title.fr);
  }

  return (
    <>
      <Header
        title={t("Tarifs et places", "الأسعار والمقاعد")}
        lede={t(
          "Le prix sert de montant dû pour chaque nouvelle inscription, en ligne ou au guichet. Le prix promotionnel passe en premier s’il est rempli. Sans prix, le montant dû est de 45 000 DA. Les prix ne sont pas affichés sur le site.",
          "السعر هو المبلغ المستحق لكل تسجيل جديد، عبر الموقع أو في الشباك. السعر الترويجي له الأولوية إن وُجد. دون سعر، المبلغ المستحق 45 000 دج. الأسعار لا تظهر في الموقع.",
        )}
      />
      <div className="overflow-x-auto">
        <table className="w-full text-[13px]">
          <thead>
            <tr className="text-start text-[12px] text-slate-500 border-b border-slate-200">
              <th className="text-start font-medium py-2 pe-3">{t("Formation", "التكوين")}</th>
              <th className="text-start font-medium py-2 px-2">{t("Prix (DA)", "السعر (دج)")}</th>
              <th className="text-start font-medium py-2 px-2">{t("Promotion (DA)", "التخفيض (دج)")}</th>
              <th className="text-start font-medium py-2 px-2">{t("Places", "المقاعد")}</th>
              <th />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sortFormations(formations).map((f) => {
              const v = value(f);
              const dirty = !!draft[f.id];
              const setV = (k: "price" | "promo" | "seats", x: string) => setDraft((d) => ({ ...d, [f.id]: { ...value(f), [k]: x } }));
              return (
                <tr key={f.id}>
                  <td className="py-2 pe-3 font-medium text-navy">{f.title.fr}</td>
                  <td className="py-2 px-2 w-36">
                    <input className={`${input} tabular-nums`} inputMode="numeric" value={v.price} placeholder="45 000" onChange={(e) => setV("price", e.target.value.replace(/\D/g, ""))} />
                  </td>
                  <td className="py-2 px-2 w-36">
                    <input className={`${input} tabular-nums`} inputMode="numeric" value={v.promo} placeholder="—" onChange={(e) => setV("promo", e.target.value.replace(/\D/g, ""))} />
                  </td>
                  <td className="py-2 px-2 w-24">
                    <input className={`${input} tabular-nums`} inputMode="numeric" value={v.seats} onChange={(e) => setV("seats", e.target.value.replace(/\D/g, ""))} />
                  </td>
                  <td className="py-2 ps-2 w-28 text-end">
                    <button type="button" className={btnPrimary} disabled={!dirty} onClick={() => save(f)}>
                      {t("Enregistrer", "حفظ")}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

/* ---------------------------------------------------------------- testimonials */

interface TestimonialRow {
  id?: string;
  student_name: string;
  role_fr: string;
  role_ar: string;
  testimonial_text_fr: string;
  testimonial_text_ar: string;
  approved: boolean;
  display_order: number;
  formation_id: string | null;
}

function TestimonialsModule({ ar, t, saved, failed, formations }: Common & { formations: Formation[] }) {
  const supabase = getSupabase();
  const [items, setItems] = useState<TestimonialRow[] | null>(null);
  const [editing, setEditing] = useState<TestimonialRow | null>(null);

  const load = useCallback(async () => {
    const { data, error } = await supabase.from("cms_testimonials").select("*").order("display_order");
    if (error) return failed(error);
    setItems(data);
     
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  async function save(row: TestimonialRow) {
    if (!row.student_name.trim() || (!row.testimonial_text_fr.trim() && !row.testimonial_text_ar.trim())) {
      return failed({ message: t("le nom et le témoignage sont obligatoires.", "الاسم والشهادة إلزاميان.") });
    }
    const isNew = !row.id;
    const payload = isNew ? { ...row, display_order: (items?.length ?? 0) + 1 } : row;
    const previous = items?.find((x) => x.id === row.id) ?? null;
    const { data, error } = await supabase.from("cms_testimonials").upsert(payload).select().single();
    if (error) return failed(error);
    await logChange(isNew ? "INSERT" : "UPDATE", "cms_testimonials", data.id, previous, data);
    setEditing(null);
    await load();
    await saved(row.student_name);
  }

  async function remove(row: TestimonialRow) {
    if (!confirm(t(`Supprimer le témoignage de ${row.student_name} ?`, `حذف شهادة ${row.student_name}؟`))) return;
    const { error } = await supabase.from("cms_testimonials").delete().eq("id", row.id);
    if (error) return failed(error);
    await logChange("DELETE", "cms_testimonials", row.id!, row, null);
    await load();
    await saved(row.student_name);
  }

  async function move(i: number, dir: -1 | 1) {
    if (!items) return;
    const next = [...items];
    [next[i], next[i + dir]] = [next[i + dir], next[i]];
    for (const [n, x] of next.entries()) {
      const { error } = await supabase.from("cms_testimonials").update({ display_order: n + 1 }).eq("id", x.id);
      if (error) return failed(error);
    }
    await load();
    await saved(t("Ordre", "الترتيب"));
  }

  if (editing) {
    const set = <K extends keyof TestimonialRow>(k: K, v: TestimonialRow[K]) => setEditing((p) => (p ? { ...p, [k]: v } : p));
    return (
      <>
        <Header
          title={editing.id ? editing.student_name : t("Nouveau témoignage", "شهادة جديدة")}
          lede={t("Un ancien élève, avec son accord. Le premier de la liste s’affiche en grand sur l’accueil.", "طالب سابق، بموافقته. الأول في القائمة يظهر بحجم كبير في الرئيسية.")}
          action={
            <div className="flex gap-2">
              <button type="button" className={btnQuiet} onClick={() => setEditing(null)}>
                {t("Annuler", "إلغاء")}
              </button>
              <button type="button" className={btnPrimary} onClick={() => save(editing)}>
                {t("Enregistrer", "حفظ")}
              </button>
            </div>
          }
        />
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label>
              <Label>{t("Nom", "الاسم")}</Label>
              <input className={input} value={editing.student_name} onChange={(e) => set("student_name", e.target.value)} />
            </label>
            <label>
              <Label>{t("Formation suivie", "التكوين")}</Label>
              <select className={input} value={editing.formation_id ?? ""} onChange={(e) => set("formation_id", e.target.value || null)}>
                <option value="">—</option>
                {sortFormations(formations).map((f) => (
                  <option key={f.id} value={f.id}>
                    {ar ? f.title.ar : f.title.fr}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <BiField
            label={t("Ce qu’il ou elle fait aujourd’hui", "ما يعمله اليوم")}
            value={{ fr: editing.role_fr, ar: editing.role_ar }}
            onChange={(v) => setEditing((p) => (p ? { ...p, role_fr: v.fr, role_ar: v.ar } : p))}
          />
          <BiField
            label={t("Témoignage", "الشهادة")}
            value={{ fr: editing.testimonial_text_fr, ar: editing.testimonial_text_ar }}
            onChange={(v) => setEditing((p) => (p ? { ...p, testimonial_text_fr: v.fr, testimonial_text_ar: v.ar } : p))}
            multiline
            rows={4}
          />
          <label className="flex items-center gap-2 cursor-pointer w-fit">
            <input type="checkbox" checked={editing.approved} onChange={(e) => set("approved", e.target.checked)} className="w-4 h-4 accent-[#0b1240]" />
            {t("Afficher sur le site", "إظهار في الموقع")}
          </label>
        </div>
      </>
    );
  }

  return (
    <>
      <Header
        title={t("Témoignages", "الشهادات")}
        lede={t("Affichés sur l’accueil, dans cet ordre. Seuls ceux marqués « en ligne » apparaissent.", "تظهر في الصفحة الرئيسية بهذا الترتيب. تظهر فقط المنشورة.")}
        action={
          <button
            type="button"
            className={btnPrimary}
            onClick={() =>
              setEditing({ student_name: "", role_fr: "", role_ar: "", testimonial_text_fr: "", testimonial_text_ar: "", approved: true, display_order: 0, formation_id: null })
            }
          >
            <Plus className="w-4 h-4" />
            {t("Nouveau témoignage", "شهادة جديدة")}
          </button>
        }
      />
      {!items ? (
        <p className="text-slate-400">{t("Chargement…", "جارٍ التحميل…")}</p>
      ) : !items.length ? (
        <p className="text-slate-500">{t("Aucun témoignage. La section est masquée sur l’accueil.", "لا توجد شهادات. القسم مخفي في الرئيسية.")}</p>
      ) : (
        <ul className="divide-y divide-slate-100 border border-slate-200 rounded-xl">
          {items.map((x, i) => (
            <li key={x.id} className="flex items-start gap-3 p-4">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-navy">
                  {x.student_name} <span className="font-normal text-slate-500">· {ar ? x.role_ar : x.role_fr}</span>
                </p>
                <p className="mt-1 text-slate-600 line-clamp-2" dir={ar ? "rtl" : "ltr"}>
                  {ar ? x.testimonial_text_ar : x.testimonial_text_fr}
                </p>
              </div>
              <StatusPill published={x.approved} ar={ar} />
              <div className="flex items-center gap-1.5">
                <button type="button" className={iconBtn} disabled={i === 0} onClick={() => move(i, -1)} aria-label={t("Monter", "تقديم")}>
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button type="button" className={iconBtn} disabled={i === items.length - 1} onClick={() => move(i, 1)} aria-label={t("Descendre", "تأخير")}>
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button type="button" className={iconBtn} onClick={() => setEditing(x)} aria-label={t("Modifier", "تعديل")}>
                  <Pencil className="w-4 h-4" />
                </button>
                <button type="button" className={`${iconBtn} hover:text-red-700`} onClick={() => remove(x)} aria-label={t("Supprimer", "حذف")}>
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

/* ---------------------------------------------------------------- news */

interface NewsRow {
  id: string;
  published_on: string;
  title_fr: string;
  title_ar: string;
  content_fr: string;
  content_ar: string;
  category_fr: string;
  category_ar: string;
  status: "Draft" | "Published";
}

const today = () => new Date().toISOString().slice(0, 10);

function NewsModule({ ar, t, saved, failed, language }: Common & { language: Language }) {
  const supabase = getSupabase();
  const [items, setItems] = useState<NewsRow[] | null>(null);
  const [editing, setEditing] = useState<{ row: NewsRow; isNew: boolean } | null>(null);
  const fmt = useMemo(() => new Intl.DateTimeFormat(ar ? "ar-DZ" : "fr-DZ", { dateStyle: "long" }), [ar]);

  const load = useCallback(async () => {
    const { data, error } = await supabase.from("cms_news").select("*").order("published_on", { ascending: false });
    if (error) return failed(error);
    setItems(data);
     
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  async function save() {
    if (!editing) return;
    const { row, isNew } = editing;
    if (!row.title_fr.trim() || !row.title_ar.trim()) return failed({ message: t("le titre est obligatoire en français et en arabe.", "العنوان إلزامي بالفرنسية والعربية.") });
    const previous = items?.find((x) => x.id === row.id) ?? null;
    const { data, error } = await supabase.from("cms_news").upsert(row).select().single();
    if (error) return failed(error);
    await logChange(isNew ? "INSERT" : "UPDATE", "cms_news", row.id, previous, data);
    setEditing(null);
    await load();
    await saved(row.title_fr);
  }

  async function remove(row: NewsRow) {
    if (!confirm(t(`Supprimer « ${row.title_fr} » ?`, `حذف «${row.title_ar}»؟`))) return;
    const { error } = await supabase.from("cms_news").delete().eq("id", row.id);
    if (error) return failed(error);
    await logChange("DELETE", "cms_news", row.id, row, null);
    await load();
    await saved(row.title_fr);
  }

  if (editing) {
    const r = editing.row;
    const set = (patch: Partial<NewsRow>) => setEditing((p) => (p ? { ...p, row: { ...p.row, ...patch } } : p));
    return (
      <>
        <Header
          title={editing.isNew ? t("Nouvelle actualité", "خبر جديد") : r.title_fr}
          lede={t("Publiée sur la page Actualités, la plus récente en haut.", "يُنشر في صفحة الأخبار، الأحدث في الأعلى.")}
          action={
            <div className="flex gap-2">
              <button type="button" className={btnQuiet} onClick={() => setEditing(null)}>
                {t("Annuler", "إلغاء")}
              </button>
              <button type="button" className={btnPrimary} onClick={save}>
                {t("Enregistrer", "حفظ")}
              </button>
            </div>
          }
        />
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label>
              <Label>{t("Date", "التاريخ")}</Label>
              <input type="date" className={input} value={r.published_on} onChange={(e) => set({ published_on: e.target.value })} />
            </label>
            <label>
              <Label>{t("Visibilité", "الظهور")}</Label>
              <select className={input} value={r.status} onChange={(e) => set({ status: e.target.value as NewsRow["status"] })}>
                <option value="Published">{t("En ligne", "منشور")}</option>
                <option value="Draft">{t("Brouillon (caché)", "مسودة (مخفي)")}</option>
              </select>
            </label>
          </div>
          <BiField label={t("Catégorie", "التصنيف")} hint={t("ex. Inscriptions", "مثال: التسجيلات")} value={{ fr: r.category_fr, ar: r.category_ar }} onChange={(v) => set({ category_fr: v.fr, category_ar: v.ar })} />
          <BiField label={t("Titre", "العنوان")} value={{ fr: r.title_fr, ar: r.title_ar }} onChange={(v) => set({ title_fr: v.fr, title_ar: v.ar })} />
          <BiField label={t("Texte", "النص")} value={{ fr: r.content_fr, ar: r.content_ar }} onChange={(v) => set({ content_fr: v.fr, content_ar: v.ar })} multiline rows={6} />
        </div>
      </>
    );
  }

  return (
    <>
      <Header
        title={t("Actualités", "الأخبار")}
        lede={t("Sessions qui ouvrent, ateliers, informations pratiques.", "الدورات الجديدة، الورشات، والمعلومات العملية.")}
        action={
          <button
            type="button"
            className={btnPrimary}
            onClick={() =>
              setEditing({
                isNew: true,
                row: { id: `news-${Date.now()}`, published_on: today(), title_fr: "", title_ar: "", content_fr: "", content_ar: "", category_fr: "", category_ar: "", status: "Published" },
              })
            }
          >
            <Plus className="w-4 h-4" />
            {t("Nouvelle actualité", "خبر جديد")}
          </button>
        }
      />
      {!items ? (
        <p className="text-slate-400">{t("Chargement…", "جارٍ التحميل…")}</p>
      ) : !items.length ? (
        <p className="text-slate-500">{t("Aucune actualité pour l’instant.", "لا توجد أخبار حالياً.")}</p>
      ) : (
        <ul className="divide-y divide-slate-100 border border-slate-200 rounded-xl">
          {items.map((n) => (
            <li key={n.id} className="flex items-center gap-3 p-4">
              <time className="w-32 shrink-0 text-[12px] text-slate-500 tabular-nums" dateTime={n.published_on}>
                {fmt.format(new Date(n.published_on + "T12:00:00"))}
              </time>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-navy truncate">{language === "ar" ? n.title_ar : n.title_fr}</p>
                <p className="text-[12px] text-slate-500 truncate">{language === "ar" ? n.category_ar : n.category_fr}</p>
              </div>
              <StatusPill published={n.status === "Published"} ar={ar} />
              <button type="button" className={iconBtn} onClick={() => setEditing({ row: n, isNew: false })} aria-label={t("Modifier", "تعديل")}>
                <Pencil className="w-4 h-4" />
              </button>
              <button type="button" className={`${iconBtn} hover:text-red-700`} onClick={() => remove(n)} aria-label={t("Supprimer", "حذف")}>
                <Trash2 className="w-4 h-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

/* ---------------------------------------------------------------- contact */

interface ContactValue {
  phone1: string;
  phone2: string;
  whatsapp: string;
  email: string;
  address_fr: string;
  address_ar: string;
  hours_fr: string;
  hours_ar: string;
  facebook: string;
}
const PHONE_RE = /^(?:\+?213|0)\s*[2-7](?:[\s.-]*\d){7,8}$/;
const MAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ContactModule({ t, saved, failed }: Omit<Common, "ar">) {
  const supabase = getSupabase();
  const [v, setV] = useState<ContactValue | null>(null);
  const [initial, setInitial] = useState<ContactValue | null>(null);

  useEffect(() => {
    supabase
      .from("cms_site_settings")
      .select("value")
      .eq("key", "contact")
      .maybeSingle()
      .then(({ data, error }: { data: { value: ContactValue } | null; error: unknown }) => {
        if (error) return failed(error);
        const value = { phone1: "", phone2: "", whatsapp: "", email: "", address_fr: "", address_ar: "", hours_fr: "", hours_ar: "", facebook: "", ...(data?.value ?? {}) };
        setV(value);
        setInitial(value);
      });
     
  }, []);

  if (!v) return <p className="text-slate-400">{t("Chargement…", "جارٍ التحميل…")}</p>;

  const errors: Partial<Record<keyof ContactValue, string>> = {};
  if (!PHONE_RE.test(v.phone1.trim())) errors.phone1 = t("Numéro algérien attendu, ex. 0542 89 07 03", "رقم جزائري، مثال 0542 89 07 03");
  if (v.phone2.trim() && !PHONE_RE.test(v.phone2.trim())) errors.phone2 = t("Numéro algérien attendu", "رقم جزائري مطلوب");
  if (!PHONE_RE.test(v.whatsapp.trim())) errors.whatsapp = t("Numéro algérien attendu", "رقم جزائري مطلوب");
  if (!MAIL_RE.test(v.email.trim())) errors.email = t("Adresse e-mail invalide", "بريد إلكتروني غير صالح");
  if (v.facebook.trim() && !/^https:\/\//.test(v.facebook.trim())) errors.facebook = t("Lien commençant par https://", "رابط يبدأ بـ https://");
  const valid = Object.keys(errors).length === 0;
  const dirty = JSON.stringify(v) !== JSON.stringify(initial);

  async function save() {
    if (!v || !valid) return;
    const clean = Object.fromEntries(Object.entries(v).map(([k, x]) => [k, String(x).trim()])) as unknown as ContactValue;
    const { error } = await supabase.from("cms_site_settings").upsert({ key: "contact", value: clean, updated_at: new Date().toISOString() });
    if (error) return failed(error);
    await logChange("UPDATE", "cms_site_settings", "contact", { key: "contact", value: initial }, { key: "contact", value: clean });
    setInitial(clean);
    setV(clean);
    await saved(t("Coordonnées", "معلومات الاتصال"));
  }

  const field = (k: keyof ContactValue, label: string, ltr = true) => (
    <label>
      <Label>{label}</Label>
      <input className={`${input} ${errors[k] ? "border-red-400" : ""}`} dir={ltr ? "ltr" : undefined} value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} />
      {errors[k] && <span className="block mt-1 text-[12px] text-red-700">{errors[k]}</span>}
    </label>
  );

  return (
    <>
      <Header
        title={t("Coordonnées", "معلومات الاتصال")}
        lede={t(
          "Affichées dans l’en-tête, le pied de page, les pages Contact et L’école, et sur le reçu d’inscription. Le bouton WhatsApp du site ouvre le numéro WhatsApp.",
          "تظهر في رأس الصفحة وأسفلها، وصفحتي الاتصال والمدرسة، ووصل التسجيل. زر واتساب يفتح رقم واتساب.",
        )}
        action={
          <button type="button" className={btnPrimary} onClick={save} disabled={!valid || !dirty}>
            {t("Enregistrer", "حفظ")}
          </button>
        }
      />
      <div className="space-y-5 max-w-3xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {field("phone1", t("Téléphone principal", "الهاتف الرئيسي"))}
          {field("phone2", t("Second téléphone (facultatif)", "هاتف ثانٍ (اختياري)"))}
          {field("whatsapp", t("WhatsApp", "واتساب"))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {field("email", t("E-mail", "البريد الإلكتروني"))}
          {field("facebook", t("Page Facebook", "صفحة فيسبوك"))}
        </div>
        <BiField label={t("Adresse", "العنوان")} value={{ fr: v.address_fr, ar: v.address_ar }} onChange={(x) => setV({ ...v, address_fr: x.fr, address_ar: x.ar })} />
        <BiField
          label={t("Horaires", "أوقات العمل")}
          hint={t("le texte affiché ; l’indicateur « ouvert » suit dimanche à jeudi, 8 h à 17 h", "النص المعروض فقط")}
          value={{ fr: v.hours_fr, ar: v.hours_ar }}
          onChange={(x) => setV({ ...v, hours_fr: x.fr, hours_ar: x.ar })}
        />
      </div>
    </>
  );
}

/* ---------------------------------------------------------------- history */

interface LogRow {
  id: string;
  admin_user: string;
  action_type: "INSERT" | "UPDATE" | "DELETE" | "RESTORE";
  target_table: string;
  record_id: string;
  previous_value: Row | null;
  new_value: Row | null;
  timestamp: string;
}

const RESTORABLE: Record<string, string> = { cms_formations: "id", cms_news: "id", cms_testimonials: "id", cms_site_settings: "key" };

function HistoryModule({ ar, t, saved, failed, setFormations }: Common & { setFormations: React.Dispatch<React.SetStateAction<Formation[]>> }) {
  const supabase = getSupabase();
  const [items, setItems] = useState<LogRow[] | null>(null);
  const fmt = useMemo(() => new Intl.DateTimeFormat(ar ? "ar-DZ" : "fr-DZ", { dateStyle: "medium", timeStyle: "short" }), [ar]);
  const tables: Record<string, string> = {
    cms_formations: t("Formation", "تكوين"),
    cms_news: t("Actualité", "خبر"),
    cms_testimonials: t("Témoignage", "شهادة"),
    cms_site_settings: t("Coordonnées", "معلومات الاتصال"),
  };
  const actions: Record<LogRow["action_type"], string> = {
    INSERT: t("Ajout", "إضافة"),
    UPDATE: t("Modification", "تعديل"),
    DELETE: t("Suppression", "حذف"),
    RESTORE: t("Restauration", "استعادة"),
  };

  const load = useCallback(async () => {
    const { data, error } = await supabase.from("cms_audit_logs").select("*").order("timestamp", { ascending: false }).limit(80);
    if (error) return failed(error);
    setItems(data);
     
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  const canRestore = (l: LogRow) => {
    const key = RESTORABLE[l.target_table];
    return !!key && (l.action_type === "UPDATE" || l.action_type === "DELETE") && !!l.previous_value?.[key];
  };

  async function restore(l: LogRow) {
    if (!l.previous_value || !confirm(t("Revenir à la version d’avant cette modification ?", "الرجوع إلى النسخة السابقة لهذا التعديل؟"))) return;
    const { data: current } = await supabase.from(l.target_table).select("*").eq(RESTORABLE[l.target_table], l.record_id).maybeSingle();
    const { error } = await supabase.from(l.target_table).upsert(l.previous_value);
    if (error) return failed(error);
    await logChange("RESTORE", l.target_table, l.record_id, current ?? null, l.previous_value);
    if (l.target_table === "cms_formations") {
      const { data } = await supabase.from("cms_formations").select("*").order("display_order");
      if (data) setFormations(sortFormations(data.map(rowToFormation)));
    }
    await load();
    await saved(tables[l.target_table] ?? l.target_table);
  }

  return (
    <>
      <Header
        title={t("Historique", "السجل")}
        lede={t("Les 80 dernières modifications du contenu, avec la personne et l’heure. Une version précédente peut être rétablie.", "آخر 80 تعديلاً على المحتوى، مع الشخص والوقت. يمكن استعادة النسخة السابقة.")}
      />
      {!items ? (
        <p className="text-slate-400">{t("Chargement…", "جارٍ التحميل…")}</p>
      ) : !items.length ? (
        <p className="text-slate-500">{t("Aucune modification enregistrée.", "لا توجد تعديلات.")}</p>
      ) : (
        <ul className="divide-y divide-slate-100 border border-slate-200 rounded-xl">
          {items.map((l) => (
            <li key={l.id} className="flex items-center gap-3 p-3">
              <div className="flex-1 min-w-0">
                <p className="text-navy">
                  <span className="font-medium">{actions[l.action_type]}</span> · {tables[l.target_table] ?? l.target_table}{" "}
                  <span className="text-slate-500" dir="ltr">
                    {l.record_id}
                  </span>
                </p>
                <p className="text-[12px] text-slate-500">
                  {l.admin_user} · <span className="tabular-nums">{fmt.format(new Date(l.timestamp))}</span>
                </p>
              </div>
              {canRestore(l) && (
                <button type="button" className={btnQuiet} onClick={() => restore(l)}>
                  <RotateCcw className="w-4 h-4" />
                  {t("Rétablir", "استعادة")}
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
