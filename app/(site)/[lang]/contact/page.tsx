import "../formations/formations.css";
import "./contact.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Facebook, Mail, MapPin, Phone } from "lucide-react";
import { Icon } from "@/components/brand/Sprite";
import { OpenStatus } from "@/components/contact/OpenStatus";
import { MapFacade, MessageForm } from "@/components/sections/ContactBits";
import { contact as c } from "@/content/contact";
import { formationsPage as fp } from "@/content/formationsPage";
import { school, whatsappLink } from "@/content/school";
import { getContact, type Contact } from "@/lib/cms";
import { href, isLocale, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: c.meta[lang],
    description: c.lede[lang],
    alternates: { canonical: `/${lang}/contact`, languages: { fr: "/fr/contact", ar: "/ar/contact" } },
  };
}

interface Way {
  key: string;
  href: string;
  icon: ReactNode;
  label: string;
  value: string;
  /** Numbers and addresses that must read left to right in Arabic too */
  ltr?: boolean;
  external?: boolean;
}

function ways(lang: Locale, contact: Contact): Way[] {
  const [main, other] = contact.phones;
  const ico = { size: 20, strokeWidth: 1.75, "aria-hidden": true } as const;
  return [
    {
      key: "wa",
      href: whatsappLink(c.form.intro[lang], contact.whatsapp.number),
      icon: <Icon name="wa" className="ct-wa" />,
      label: c.ways.whatsapp[lang],
      value: contact.whatsapp.display,
      ltr: true,
      external: true,
    },
    ...(main ? [{ key: "call", href: `tel:${main.tel}`, icon: <Phone {...ico} />, label: c.ways.call[lang], value: main.display, ltr: true }] : []),
    ...(other ? [{ key: "call2", href: `tel:${other.tel}`, icon: <Phone {...ico} />, label: c.ways.callOther[lang], value: other.display, ltr: true }] : []),
    { key: "mail", href: `mailto:${contact.email}`, icon: <Mail {...ico} />, label: c.ways.email[lang], value: contact.email, ltr: true },
    { key: "route", href: school.map.link, icon: <MapPin {...ico} />, label: c.ways.route[lang], value: c.ways.routeValue[lang], external: true },
    { key: "fb", href: contact.facebook, icon: <Facebook {...ico} />, label: c.ways.facebook[lang], value: school.name[lang], external: true },
  ];
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const [d, contact] = await Promise.all([getDictionary(lang), getContact()]);

  return (
    <div className="fp ct">
      <header className="fp-head">
        <div className="wrap">
          <nav className="crumbs" aria-label={fp.crumbs[lang]}>
            <Link href={href(lang)}>{fp.home[lang]}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{d.nav.contact}</span>
          </nav>
          <h1>{c.title[lang]}</h1>
          <p className="fp-lede">{c.lede[lang]}</p>
          <OpenStatus
            labels={{
              open: c.status.open[lang],
              today: c.status.today[lang],
              tomorrow: c.status.tomorrow[lang],
              sunday: c.status.sunday[lang],
            }}
          />
        </div>
      </header>

      <div className="wrap ct-body">
        {/* Every way to reach the school, one tap each */}
        <section className="ct-ways" aria-labelledby="ways-title">
          <h2 id="ways-title" className="ct-h">{c.waysTitle[lang]}</h2>
          <ul>
            {ways(lang, contact).map((w) => (
              <li key={w.key}>
                <a
                  className="ct-way"
                  data-kind={w.key}
                  href={w.href}
                  {...(w.external ? { target: "_blank", rel: "noopener" } : {})}
                >
                  <span className="ct-ico">{w.icon}</span>
                  <span className="ct-way-body">
                    <span className="ct-way-label">{w.label}</span>
                    <span className="ct-way-value" dir={w.ltr ? "ltr" : undefined}>
                      {w.value}
                    </span>
                  </span>
                  <svg className="ct-go" aria-hidden="true">
                    <use href="#arrow" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* The address, the week and the map, kept in view on a wide screen */}
        <aside className="ct-visit" aria-labelledby="visit-title">
          <h2 id="visit-title" className="ct-h">{c.visitTitle[lang]}</h2>
          <MapFacade
            embed={school.map.embed}
            link={school.map.link}
            labels={{ show: c.map.show[lang], open: c.map.open[lang], title: c.map.title[lang] }}
          />
          <dl className="ct-facts">
            <div>
              <dt>{c.address[lang]}</dt>
              <dd>{contact.address[lang]}</dd>
            </div>
            <div>
              <dt>{c.hours[lang]}</dt>
              <dd>
                <ul className="ct-week">
                  {c.week.map((row) => (
                    <li key={row.days.fr}>
                      <span>{row.days[lang]}</span>
                      <span>{row.time[lang]}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </aside>

        {/* A written question, sent through WhatsApp */}
        <section className="ct-ask" aria-labelledby="ask-title">
          <h2 id="ask-title" className="ct-h">{c.form.title[lang]}</h2>
          <p className="ct-ask-text">{c.form.text[lang]}</p>
          <MessageForm
            number={contact.whatsapp.number}
            labels={{
              name: c.form.name[lang],
              message: c.form.message[lang],
              placeholder: c.form.placeholder[lang],
              send: c.form.send[lang],
              intro: c.form.intro[lang],
            }}
          />
          <p className="ct-apply">
            {c.apply.text[lang]}{" "}
            <Link className="text-link" href={href(lang, "/admission")}>
              {d.cta.applyLong}
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
}
