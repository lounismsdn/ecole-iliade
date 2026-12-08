import { z } from "zod";

export const EDUCATION_LEVELS = ["moyen", "secondaire", "terminale", "bac", "universitaire"] as const;
export type EducationLevel = (typeof EDUCATION_LEVELS)[number];

/** Paper documents; keys map to the admin's has_* columns in `registrations`. */
export const DOCUMENTS = ["birth", "school", "id", "medical", "police", "residence", "photos"] as const;
export type DocumentKey = (typeof DOCUMENTS)[number];
export const DOCUMENT_COLUMNS: Record<DocumentKey, string> = {
  birth: "has_birth_cert",
  school: "has_school_cert",
  id: "has_id_copy",
  medical: "has_medical_certs",
  police: "has_police_clearance",
  residence: "has_residence_cert",
  photos: "has_photos",
};

/**
 * Document uploads. Phone photos are shrunk in the browser before they leave;
 * files go straight from the browser to a private bucket through signed URLs.
 */
export const DOCUMENT_BUCKET = "admission-documents";
export const UPLOAD_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif", "application/pdf"] as const;
export type UploadType = (typeof UPLOAD_TYPES)[number];
export const UPLOAD_MAX_BYTES = 10 * 1024 * 1024;
export const UPLOAD_MAX_PER_DOC = 4;
export const UPLOAD_EXT: Record<UploadType, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/heic": "heic",
  "image/heif": "heif",
  "application/pdf": "pdf",
};
export const uploadManifestSchema = z
  .array(
    z.object({
      doc: z.enum(DOCUMENTS),
      type: z.enum(UPLOAD_TYPES),
      size: z.number().int().positive().max(UPLOAD_MAX_BYTES),
    }),
  )
  .max(DOCUMENTS.length * UPLOAD_MAX_PER_DOC)
  .refine((files) => DOCUMENTS.every((k) => files.filter((f) => f.doc === k).length <= UPLOAD_MAX_PER_DOC));
export type UploadManifest = z.infer<typeof uploadManifestSchema>;
/** One signed upload slot per file, in the order of the manifest. */
export interface UploadSlot {
  doc: DocumentKey;
  url: string;
}
export const DOSSIER_ID_RE = /^ILIADE-\d{4}-\d{5}$/;

export interface AdmissionData {
  formation: string;
  fullName: string;
  birthDate: string;
  phone: string;
  email: string;
  level: EducationLevel | "";
  message: string;
  documents: DocumentKey[];
  consent: boolean;
}

export const emptyAdmission = (formation = ""): AdmissionData => ({
  formation,
  fullName: "",
  birthDate: "",
  phone: "",
  email: "",
  level: "",
  message: "",
  documents: [],
  consent: false,
});

/** Algerian numbers: 05/06/07 mobiles and 0X landlines, 10 digits, optional +213. */
export function normalizePhone(raw: string): string {
  const digits = raw.replace(/[^\d+]/g, "");
  if (digits.startsWith("+213")) return "0" + digits.slice(4);
  if (digits.startsWith("00213")) return "0" + digits.slice(5);
  return digits.replace(/\+/g, "");
}

export type FieldError =
  | "formationRequired"
  | "nameRequired"
  | "birthRequired"
  | "birthInvalid"
  | "phoneRequired"
  | "phoneInvalid"
  | "emailInvalid"
  | "levelRequired"
  | "consentRequired";

export function validateStep(step: number, d: AdmissionData): Partial<Record<keyof AdmissionData, FieldError>> {
  const e: Partial<Record<keyof AdmissionData, FieldError>> = {};
  if (step === 0 && !d.formation) e.formation = "formationRequired";
  if (step === 1) {
    if (d.fullName.trim().split(/\s+/).filter(Boolean).length < 2) e.fullName = "nameRequired";
    if (!d.birthDate) e.birthDate = "birthRequired";
    else {
      const age = (Date.now() - new Date(d.birthDate).getTime()) / (365.25 * 864e5);
      if (!(age >= 14 && age <= 70)) e.birthDate = "birthInvalid";
    }
    const p = normalizePhone(d.phone);
    if (!p) e.phone = "phoneRequired";
    else if (!/^0[2-7]\d{8}$/.test(p)) e.phone = "phoneInvalid";
    if (d.email && !/^\S+@\S+\.\S+$/.test(d.email.trim())) e.email = "emailInvalid";
  }
  if (step === 2 && !d.level) e.level = "levelRequired";
  if (step === 4 && !d.consent) e.consent = "consentRequired";
  return e;
}

/** Server-side schema for the final payload. */
export const admissionSchema = z.object({
  formation: z.string().min(1).max(80),
  fullName: z.string().trim().min(3).max(120),
  // A real calendar date, in the same age range as the form (an impossible date used to reach the database and fail there).
  birthDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .refine((v) => {
      const t = new Date(`${v}T12:00:00Z`);
      if (Number.isNaN(t.getTime()) || t.toISOString().slice(0, 10) !== v) return false;
      const age = (Date.now() - t.getTime()) / (365.25 * 864e5);
      return age >= 14 && age <= 70;
    }),
  phone: z.string().transform(normalizePhone).pipe(z.string().regex(/^0[2-7]\d{8}$/)),
  email: z.union([z.literal(""), z.string().trim().email().max(160)]),
  level: z.enum(EDUCATION_LEVELS),
  message: z.string().max(1000).default(""),
  documents: z.array(z.enum(DOCUMENTS)).max(DOCUMENTS.length),
  consent: z.literal(true),
  locale: z.enum(["fr", "ar"]),
  files: uploadManifestSchema.default([]),
});
export type AdmissionPayload = z.infer<typeof admissionSchema>;

export function newDossierId(now = new Date()): string {
  const n = Math.floor(10000 + Math.random() * 90000);
  return `ILIADE-${now.getFullYear()}-${n}`;
}

/** Saved in sessionStorage so the receipt never puts personal data in a URL. */
export interface Dossier {
  id: string;
  createdAt: string;
  saved: boolean;
  data: AdmissionData;
  formationTitle: string;
  locale: "fr" | "ar";
  /** Documents whose files reached the school (empty when nothing was sent). */
  uploaded?: DocumentKey[];
}
export const DOSSIER_KEY = "iliade-dossier";

export function whatsappDossierText(locale: "fr" | "ar", dossier: Dossier): string {
  const { data } = dossier;
  return locale === "ar"
    ? `مرحباً مدرسة إيلياد (بجاية)، قمت بالتسجيل الأولي في تكوين: ${dossier.formationTitle}. رقم ملفي: ${dossier.id}. الاسم: ${data.fullName}. الهاتف: ${data.phone}.`
    : `Bonjour École Iliade (Béjaïa), je viens de faire ma pré-inscription pour la formation : ${dossier.formationTitle}. Mon numéro de dossier : ${dossier.id}. Nom : ${data.fullName}. Tél : ${data.phone}.`;
}
