import Link from "next/link";
import { Icon } from "@/components/brand/Sprite";
import { Photo } from "@/components/ui/Photo";
import type { Formation } from "@/content/formations";
import { href, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionary";

export function TrackLabel({ track, d }: { track: Formation["track"]; d: Dictionary }) {
  return (
    <span className="track" data-track={track}>
      {d.tracks[track]}
    </span>
  );
}

/** Prospectus rows: durée and diplôme aligned, the whole row is the link. */
export function CatalogueRows({ items, locale, d, showHead = true }: { items: Formation[]; locale: Locale; d: Dictionary; showHead?: boolean }) {
  return (
    <div className="catalogue">
      {showHead ? (
        <div className="cat-head" aria-hidden="true">
          <span />
          <span>{d.nav.formations}</span>
          <span>{d.facts.duration}</span>
          <span>{d.facts.diploma}</span>
          <span />
        </div>
      ) : null}
      <ul role="list">
        {items.map((f) => (
          <li key={f.slug}>
            <Link className="prog" href={href(locale, `/formations/${f.slug}`)}>
              <Photo src={f.image.src} alt="" sizes="160px" className="prog-thumb" cut />
              <span className="prog-main">
                <span className="prog-track"><TrackLabel track={f.track} d={d} /></span>
                <span className="prog-title">{f.title[locale]}</span>
                <span className="prog-summary">{f.summary[locale]}</span>
              </span>
              <span className="prog-v">
                <span className="prog-k">{d.facts.duration}</span>
                {f.duration[locale]}
              </span>
              <span className="prog-v">
                <span className="prog-k">{d.facts.diploma}</span>
                {f.certification[locale]}
              </span>
              <span className="prog-go" aria-hidden="true">
                <Icon name="arrow" className="arrow" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
