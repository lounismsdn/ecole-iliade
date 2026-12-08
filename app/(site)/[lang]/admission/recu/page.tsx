import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Receipt } from "@/components/admission/Receipt";
import { getContact } from "@/lib/cms";
import { isLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";

export async function generateMetadata({ params }: PageProps<"/[lang]/admission/recu">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = await getDictionary(lang);
  return { title: d.receipt.metaTitle, robots: { index: false, follow: false } };
}

export default async function ReceiptPage({ params }: PageProps<"/[lang]/admission/recu">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const contact = await getContact();
  return (
    <section className="section">
      <div className="wrap">
        <Receipt locale={lang} contact={contact} />
      </div>
    </section>
  );
}
