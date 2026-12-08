"use client";

import { useEffect, useState } from "react";
import AdminView from "@/admin-legacy/AdminView";
import { isConfigured } from "@/admin-legacy/supabase";
import { formations as seedFormations } from "@/admin-legacy/seed";
import type { Formation, Language } from "@/admin-legacy/types";

const LANG_KEY = "iliade-admin-lang";

export default function AdminApp() {
  const [language, setLanguage] = useState<Language>(() =>
    typeof window !== "undefined" && localStorage.getItem(LANG_KEY) === "ar" ? "ar" : "fr",
  );
  // A signed-in account starts with the smaller role; AdminView raises it from "profiles".
  const [userRole, setUserRole] = useState<"admin" | "sub_admin">("sub_admin");
  const [formations, setFormations] = useState<Formation[]>(seedFormations);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    localStorage.setItem(LANG_KEY, language);
  }, [language]);

  if (!isConfigured()) {
    return (
      <main className="min-h-screen grid place-items-center p-6">
        <div className="max-w-md bg-white border border-slate-200 rounded-lg p-8">
          <h1 className="font-serif text-3xl text-navy">Configuration manquante</h1>
          <p className="mt-3 text-slate-600 leading-relaxed">
            L’administration a besoin des clés Supabase du site : NEXT_PUBLIC_SUPABASE_URL et
            NEXT_PUBLIC_SUPABASE_ANON_KEY. Ajoutez-les aux variables d’environnement, puis rechargez la page.
          </p>
        </div>
      </main>
    );
  }

  return (
    <AdminView
      language={language}
      onLanguage={setLanguage}
      userRole={userRole}
      setUserRole={setUserRole}
      formations={formations}
      setFormations={setFormations}
    />
  );
}
