import type { Metadata } from "next";
import Link from "next/link";
import { EB_Garamond, Stack_Sans_Headline, Stack_Sans_Text, Alexandria } from "next/font/google";
import "./globals.css";
import { Logo, Sprite } from "@/components/brand/Sprite";
import { NotFoundView } from "@/components/notfound/NotFoundView";

const headline = Stack_Sans_Headline({ subsets: ["latin"], variable: "--font-stack-headline", adjustFontFallback: false, fallback: ["system-ui", "sans-serif"] });
const text = Stack_Sans_Text({ subsets: ["latin"], variable: "--font-stack-text", adjustFontFallback: false, fallback: ["system-ui", "sans-serif"] });
const arabic = Alexandria({ subsets: ["arabic"], variable: "--font-alexandria", preload: false });
const serif = EB_Garamond({ subsets: ["latin"], variable: "--font-garamond", fallback: ["Garamond", "Georgia", "serif"] });

export const metadata: Metadata = {
  title: "Page introuvable · École Iliade",
  robots: { index: false },
};

/** Any address outside /fr and /ar. No site layout here, so a slim bar stands in for the header. */
export default function GlobalNotFound() {
  return (
    <html lang="fr" className={`${headline.variable} ${text.variable} ${arabic.variable} ${serif.variable}`}>
      <body style={{ minHeight: "100dvh", background: "#fff" }}>
        <Sprite />
        <header className="wrap nf-bar">
          <Link href="/fr" className="nf-logo">
            <Logo title="École Iliade, accueil" />
          </Link>
          <Link href="/ar" lang="ar">
            العربية
          </Link>
        </header>
        <main>
          <NotFoundView lang="fr" />
        </main>
      </body>
    </html>
  );
}
