"use client";

import { useEffect, useState } from "react";

/** Sticky chips that jump to each track; the one on screen is marked as current. */
export function TrackNav({ label, items }: { label: string; items: { id: string; label: string; count: number }[] }) {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const sections = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setCurrent(hit.target.id);
      },
      // A section counts as current while it crosses the band just under the header and chips.
      { rootMargin: "-160px 0px -55% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav className="fp-tracks" aria-label={label}>
      <div className="wrap">
        <div className="chips">
          {items.map((i) => (
            <a key={i.id} href={`#${i.id}`} className="chip" aria-current={current === i.id ? "true" : undefined}>
              {i.label}
              <span className="chip-n">{i.count}</span>
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
