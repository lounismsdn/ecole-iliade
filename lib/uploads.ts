import { UPLOAD_MAX_BYTES, UPLOAD_TYPES, type DocumentKey, type UploadType } from "@/lib/admission";

/** A file ready to send: checked, and shrunk when it is a large phone photo. */
export interface PreparedFile {
  id: string;
  doc: DocumentKey;
  name: string;
  type: UploadType;
  blob: Blob;
  /** Object URL for a thumbnail; absent for PDFs and HEIC, which browsers rarely draw. */
  preview?: string;
}

export type PrepareError = "type" | "size";

const MAX_SIDE = 2000;
const DRAWABLE = new Set<string>(["image/jpeg", "image/png", "image/webp"]);

function detectType(file: File): UploadType | null {
  const t = file.type.toLowerCase();
  if ((UPLOAD_TYPES as readonly string[]).includes(t)) return t as UploadType;
  // Some phones hand over HEIC photos with no type at all.
  const ext = file.name.split(".").pop()?.toLowerCase();
  if (ext === "heic") return "image/heic";
  if (ext === "heif") return "image/heif";
  if (ext === "pdf") return "application/pdf";
  return null;
}

/** Redraw a photo at most 2000px on its long side as a JPEG. Returns null if the browser cannot decode it. */
async function shrink(file: Blob): Promise<Blob | null> {
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
    const w = Math.round(bitmap.width * scale);
    const h = Math.round(bitmap.height * scale);
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    // White under transparent PNGs, so scans do not turn black as JPEGs.
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(bitmap, 0, 0, w, h);
    bitmap.close();
    return await new Promise((resolve) => canvas.toBlob((b) => resolve(b), "image/jpeg", 0.85));
  } catch {
    return null;
  }
}

export async function prepareFile(file: File, doc: DocumentKey): Promise<PreparedFile | PrepareError> {
  const type = detectType(file);
  if (!type) return "type";
  let blob: Blob = file;
  let finalType: UploadType = type;
  let name = file.name;
  if (DRAWABLE.has(type)) {
    const small = await shrink(file);
    if (small && small.size < file.size) {
      blob = small;
      finalType = "image/jpeg";
      name = name.replace(/\.[^.]+$/, "") + ".jpg";
    }
  }
  if (blob.size > UPLOAD_MAX_BYTES) return "size";
  return {
    id: `${doc}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    doc,
    name,
    type: finalType,
    blob,
    preview: DRAWABLE.has(finalType) ? URL.createObjectURL(blob) : undefined,
  };
}

export function formatSize(bytes: number, locale: "fr" | "ar"): string {
  const mb = bytes / (1024 * 1024);
  if (locale === "ar") return mb >= 1 ? `${mb.toFixed(1)} ميغابايت` : `${Math.max(1, Math.round(bytes / 1024))} كيلوبايت`;
  return mb >= 1 ? `${mb.toFixed(1).replace(".", ",")} Mo` : `${Math.max(1, Math.round(bytes / 1024))} Ko`;
}

/** Send one file to its signed URL. A plain PUT keeps the Supabase library out of the public page. */
export async function sendFile(url: string, file: PreparedFile): Promise<boolean> {
  try {
    const res = await fetch(url, {
      method: "PUT",
      headers: { "content-type": file.type, "cache-control": "max-age=3600", "x-upsert": "false" },
      body: file.blob,
    });
    return res.ok;
  } catch {
    return false;
  }
}
