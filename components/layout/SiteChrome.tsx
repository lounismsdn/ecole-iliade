import Link from "next/link";
import { Logo } from "@/components/brand/Sprite";
import { href, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionary";
import { school, whatsappLink } from "@/content/school";
import { getContact, getFormations } from "@/lib/cms";
import { LangSwitch } from "./LangSwitch";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

function navItems(locale: Locale, d: Dictionary) {
  return [
    { href: href(locale, "/formations"), label: d.nav.formations },
    { href: href(locale, "/ecole"), label: d.nav.ecole },
    { href: href(locale, "/admission"), label: d.nav.admission },
    { href: href(locale, "/actualites"), label: d.nav.actualites },
    { href: href(locale, "/contact"), label: d.nav.contact },
  ];
}

export async function SiteHeader({ locale, d }: { locale: Locale; d: Dictionary }) {
  const contact = await getContact();
  const items = navItems(locale, d);
  const lang = <LangSwitch locale={locale} label={d.lang.switchTo} title={d.lang.switchLabel} />;
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link href={href(locale)} className="logo-link">
          <Logo title={d.a11y.logo} />
        </Link>
        <nav className="site-nav" aria-label={d.a11y.mainNav}>
          <NavLinks items={items} />
        </nav>
        <div className="header-actions">
          {lang}
          <Link className="btn-solid btn-compact" href={href(locale, "/admission")}>
            {d.cta.apply}
          </Link>
          <MobileMenu
            items={items}
            labels={{ open: d.a11y.menuOpen, close: d.a11y.menuClose, logo: d.a11y.logo, apply: d.cta.apply, whatsapp: d.cta.whatsapp }}
            applyHref={href(locale, "/admission")}
            homeHref={href(locale)}
            whatsappHref={whatsappLink(d.whatsapp.general, contact.whatsapp.number)}
            langSwitch={lang}
          />
        </div>
      </div>
    </header>
  );
}

export async function SiteFooter({ locale, d }: { locale: Locale; d: Dictionary }) {
  const year = new Date().getFullYear();
  const [formations, contact] = await Promise.all([getFormations(), getContact()]);
  return (
    <footer className="site-footer on-ink">
      <div className="wrap">
        <div className="top">
          <div>
            <p className="about">{d.footer.about}</p>
            <p className="approved">{d.footer.approved}</p>
          </div>
          <div>
            <h2>{d.footer.school}</h2>
            <ul>
              <li><Link href={href(locale, "/ecole")}>{d.nav.ecole}</Link></li>
              <li><Link href={href(locale, "/admission")}>{d.nav.admission}</Link></li>
              <li><Link href={href(locale, "/actualites")}>{d.nav.actualites}</Link></li>
              <li><Link href={href(locale, "/contact")}>{d.nav.contact}</Link></li>
            </ul>
          </div>
          <div>
            <h2>{d.footer.formations}</h2>
            <ul>
              {formations
                .filter((f) => f.track === "diplomante")
                .map((f) => (
                  <li key={f.slug}><Link href={href(locale, `/formations/${f.slug}`)}>{f.shortTitle[locale]}</Link></li>
                ))}
              <li><Link href={href(locale, "/formations")}>{d.cta.allFormations}</Link></li>
            </ul>
          </div>
          <div>
            <h2>{d.footer.contact}</h2>
            <ul>
              <li>{contact.address[locale]}</li>
              <li>{contact.hours[locale]}</li>
              {contact.phones.map((p) => (
                <li key={p.tel}><a href={`tel:${p.tel}`} className="ltr" dir="ltr">{p.display}</a></li>
              ))}
              <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><a href={contact.facebook} target="_blank" rel="noopener">Facebook</a></li>
            </ul>
          </div>
        </div>
        <Link href={href(locale)} className="footer-mark" aria-label={d.a11y.logo}>
          <Logo title={d.a11y.logo} />
        </Link>
        <div className="bottom">
          <span>© {year} {school.name[locale]}. {d.footer.rights}</span>
          <span>{school.domain}</span>
        </div>
      </div>
    </footer>
  );
}
