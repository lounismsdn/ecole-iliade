import type { Metadata } from "next";
import { Alexandria, EB_Garamond, Stack_Sans_Text } from "next/font/google";
import "./admin.css";
import { Sprite } from "@/components/brand/Sprite";

const text = Stack_Sans_Text({ subsets: ["latin", "latin-ext"], variable: "--font-stack-text", display: "swap", adjustFontFallback: false, fallback: ["system-ui", "Segoe UI", "sans-serif"] });
const arabic = Alexandria({ subsets: ["arabic"], variable: "--font-alexandria", display: "swap" });
const serif = EB_Garamond({ subsets: ["latin", "latin-ext"], variable: "--font-garamond", display: "swap", fallback: ["Garamond", "Georgia", "serif"] });

export const metadata: Metadata = {
  title: "Administration · École Iliade",
  robots: { index: false, follow: false },
};

/** Its own root layout: none of the admin code reaches the public pages. */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning className={`${text.variable} ${arabic.variable} ${serif.variable}`}>
      <body>
        <Sprite />
        {children}
      </body>
    </html>
  );
}
