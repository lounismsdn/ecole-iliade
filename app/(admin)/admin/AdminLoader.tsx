"use client";

import dynamic from "next/dynamic";

// The admin runs only in the browser (Supabase session, jsPDF), so it is never server-rendered.
const AdminApp = dynamic(() => import("./AdminApp"), {
  ssr: false,
  loading: () => <p style={{ padding: 32, fontFamily: "system-ui" }}>Chargement…</p>,
});

export function AdminLoader() {
  return <AdminApp />;
}
