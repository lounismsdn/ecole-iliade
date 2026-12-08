import "./home.css";
import type { Metadata } from "next";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CourseRail, type Course } from "@/components/home/CourseRail";
import { TypedWord } from "@/components/home/TypedWord";
import { MapFacade } from "@/components/sections/ContactBits";
import { TiltedGridHero, type TiltedGridImage } from "@/components/ui/tilted-grid-hero";
import { ecole } from "@/content/ecole";
import { TRACK_ORDER } from "@/content/formations";
import { getContact, getFormations, getTestimonials } from "@/lib/cms";
import { home } from "@/content/home";
import { school, whatsappLink } from "@/content/school";
import { toCourse } from "@/lib/courses";
import { getDictionary } from "@/lib/dictionary";
import { href, isLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { title: { absolute: home.meta.title[lang] } };
}

const noFinalPeriod = (s: string) => s.replace(/[.。]$/, "");

/** How wide a band tile can get on screen: the ends swell to about twice the centre tile. */
const BAND_SIZES = "(max-width: 720px) 90vw, 44vw";

/** Optimised WebP candidates for the hero band, so it never ships the 1.6 MB source PNGs. */
function bandImage(src: string): TiltedGridImage {
  const { props } = getImageProps({ src, alt: "", width: 1248, height: 832, sizes: BAND_SIZES });
  return { src: props.src, srcSet: props.srcSet };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const [d, formations, contact, testimonials] = await Promise.all([getDictionary(lang), getFormations(), getContact(), getTestimonials()]);

  const courses: Course[] = formations.map((f) => toCourse(f, lang));
  const c = home.carte;

  // The métiers run past in carte order, with the kitchen at service first.
  const band = ["/images/home/hero-service.png", ...formations.map((f) => f.image.src)].map(bandImage);

  // Four métiers as the little round faces beside the button (the school has no student photos yet).
  const trustImages = ["cap-cuisine-hoteliere", "cap-patisserie", "cap-reception", "pizzaiolo"].map(
    (slug) => formations.find((f) => f.slug === slug)?.image.src ?? "/images/home/hero-service.png",
  );
  const [lead, ...voices] = testimonials;

  return (
    <div className="home">
      {/* Hero: the headline, one line of context, the action and what backs it */}
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="wrap hero-top">
          <h1 id="hero-title">
            <span className="sr-only">{home.hero.titleFull[lang]}</span>
            <span className="typed-lead" aria-hidden="true">
              {home.hero.titleLead[lang]}
            </span>
            <TypedWord words={home.hero.titleWords[lang]} locale={lang} />
          </h1>
          <p className="hero-text">{home.hero.text[lang]}</p>
          <div className="hero-actions">
            <Link className="btn-solid" href={href(lang, "/admission")}>
              {home.hero.cta[lang]}
            </Link>
            <Link className="btn-ghost" href={href(lang, "/formations")}>
              {home.hero.secondary[lang]}
            </Link>
          </div>
          <div className="hero-trust">
            <span className="trust-faces" aria-hidden="true">
              {trustImages.map((src) => (
                <Image key={src} src={src} alt="" width={40} height={40} sizes="40px" />
              ))}
            </span>
            <span className="trust-text">
              <strong dir="auto">{home.hero.trust.main[lang]}</strong>
              <span>{home.hero.trust.sub[lang]}</span>
            </span>
          </div>
        </div>

        <TiltedGridHero
          className="hero-band"
          images={band}
          sizes={BAND_SIZES}
          aspectRatio={3 / 2}
          tileHeight={40}
          axis={50}
          curve={70}
          gap={10}
          speed={5}
          fade={10}
        >
          <p className="hero-credit">{home.hero.credit[lang]}</p>
        </TiltedGridHero>
      </section>

      {/* What the school is, in one sentence */}
      <section className="h-sec h-intro" aria-label={school.name[lang]}>
        <div className="wrap">
          <p className="statement">{home.intro.statement[lang]}</p>
        </div>
      </section>

      {/* Every programme as a card: photo, diploma, name, length; swiped on a phone */}
      <section className="h-sec h-carte" aria-labelledby="carte-title">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="carte-title">{home.carte.title[lang]}</h2>
            <div>
              <p>{home.carte.text[lang]}</p>
              <Link className="text-link" href={href(lang, "/formations")}>
                {d.cta.allFormations}
              </Link>
            </div>
          </div>
          <CourseRail
            courses={courses}
            filters={TRACK_ORDER.map((t) => ({ id: t, label: c.filters[t][lang] }))}
            labels={{ all: c.filters.all[lang], prev: c.prev[lang], next: c.next[lang], count: c.count[lang], filterBy: c.filterBy[lang] }}
          />
        </div>
      </section>

      {/* Admission: a real sequence, so it is numbered */}
      <section className="h-sec h-admission" aria-labelledby="admission-title">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="admission-title">{home.admission.title[lang]}</h2>
            <div>
              <p>{home.admission.text[lang]}</p>
              <Link className="btn-solid" href={href(lang, "/admission")}>
                {d.cta.applyLong}
              </Link>
            </div>
          </div>
          <ol className="h-steps">
            {home.admission.steps.map((s, i) => (
              <li key={i}>
                <span className="step-n" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{s.title[lang]}</h3>
                <p>{s.text[lang]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The three labs */}
      <section className="h-sec h-labs" aria-labelledby="labs-title">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="labs-title">{noFinalPeriod(ecole.labsTitle[lang])}</h2>
            <div>
              <p>{ecole.lede[lang]}</p>
              <Link className="text-link" href={href(lang, "/ecole")}>
                {home.labs.link[lang]}
              </Link>
            </div>
          </div>
          <div className="labs">
            {ecole.labs.map((lab, i) => (
              <article key={lab.id} className={`lab lab-${i}`}>
                <div className="lab-img">
                  <Image src={lab.image} alt="" fill sizes={i === 0 ? "(max-width: 960px) 100vw, 56vw" : "(max-width: 960px) 100vw, 36vw"} />
                </div>
                <h3>{lab.title[lang]}</h3>
                <p>{lab.text[lang]}</p>
              </article>
            ))}
          </div>
          <p className="img-note">{home.hero.credit[lang]}</p>
        </div>
      </section>

      {/* Former students, in their words */}
      {lead && (
      <section className="h-sec h-voices" aria-labelledby="voices-title">
        <div className="wrap">
          <h2 id="voices-title">{home.voices.title[lang]}</h2>
          <figure className="voice-lead">
            <blockquote>
              <p>«&nbsp;{lead.text[lang]}&nbsp;»</p>
            </blockquote>
            <figcaption>
              <strong>{lead.name}</strong>
              <span>{lead.role[lang]}</span>
            </figcaption>
          </figure>
          <div className="voice-row">
            {voices.map((v) => (
              <figure key={v.id}>
                <blockquote>
                  <p>«&nbsp;{v.text[lang]}&nbsp;»</p>
                </blockquote>
                <figcaption>
                  <strong>{v.name}</strong>
                  <span>{v.role[lang]}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Questions parents and students ask */}
      <section className="h-sec h-faq" aria-labelledby="faq-title">
        <div className="wrap faq-grid">
          <div className="faq-side">
            <h2 id="faq-title">{home.faq.title[lang]}</h2>
            <p>{home.faq.aside[lang]}</p>
            <a className="text-link" href={whatsappLink(d.whatsapp.general, contact.whatsapp.number)} target="_blank" rel="noopener">
              {d.cta.whatsapp}
            </a>
          </div>
          <div className="faq-list">
            {home.faq.items.map((item, i) => (
              <details key={i}>
                <summary>
                  <span>{item.q[lang]}</span>
                  <span className="plus" aria-hidden="true" />
                </summary>
                <div className="faq-a">
                  {item.documents ? (
                    <ul>
                      {d.formation.documentsList.map((doc) => (
                        <li key={doc}>{doc}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>{item.a[lang]}</p>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Visiting: the facts set like a menu, and the map */}
      <section className="h-sec h-visit" aria-labelledby="visit-title">
        <div className="wrap visit-grid">
          <div>
            <h2 id="visit-title">{home.visit.title[lang]}</h2>
            <dl className="menu-list">
              <div>
                <dt>{home.visit.address[lang]}</dt>
                <dd>{contact.address[lang]}</dd>
              </div>
              <div>
                <dt>{home.visit.hours[lang]}</dt>
                <dd>{contact.hours[lang]}</dd>
              </div>
              <div>
                <dt>{home.visit.phone[lang]}</dt>
                <dd>
                  {contact.phones.map((p, i) => (
                    <span key={p.tel}>
                      {i > 0 ? <br /> : null}
                      <a href={`tel:${p.tel}`} dir="ltr" className="ltr">
                        {p.display}
                      </a>
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt>{home.visit.email[lang]}</dt>
                <dd>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </dd>
              </div>
            </dl>
            <div className="visit-actions">
              <a className="btn-ink" href={school.map.link} target="_blank" rel="noopener">
                {home.visit.route[lang]}
              </a>
              <a className="btn-ghost" href={whatsappLink(d.whatsapp.general, contact.whatsapp.number)} target="_blank" rel="noopener">
                {d.cta.whatsapp}
              </a>
            </div>
          </div>
          <MapFacade
            embed={school.map.embed}
            link={school.map.link}
            labels={{ show: home.visit.map.show[lang], open: home.visit.map.open[lang], title: home.visit.map.title[lang] }}
          />
        </div>
      </section>
    </div>
  );
}
