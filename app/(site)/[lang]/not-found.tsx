"use client";

import { useParams } from "next/navigation";
import { NotFoundView } from "@/components/notfound/NotFoundView";
import { isLocale } from "@/lib/i18n";

/** A missing page inside /fr or /ar (an old formation link, for instance), with the site header and footer. */
export default function NotFound() {
  const params = useParams<{ lang: string }>();
  return <NotFoundView lang={isLocale(params.lang) ? params.lang : "fr"} />;
}
