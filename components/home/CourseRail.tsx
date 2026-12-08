"use client";

import { CourseCard, type Course } from "@/components/ui/CourseCard";
import { useCallback, useEffect, useRef, useState } from "react";

export type { Course };

export interface CourseFilter {
  id: string;
  label: string;
}

interface Props {
  courses: Course[];
  filters: CourseFilter[];
  labels: { all: string; prev: string; next: string; count: string; filterBy: string };
}

/**
 * The programmes as photo cards in one row you swipe on a phone, with filters by track above.
 * On wider screens the same row gets previous/next buttons.
 */
export function CourseRail({ courses, filters, labels }: Props) {
  const [track, setTrack] = useState<string>("all");
  const [ends, setEnds] = useState({ start: true, end: false });
  const rail = useRef<HTMLUListElement>(null);
  const shown = track === "all" ? courses : courses.filter((c) => c.track === track);

  const measure = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    // scrollLeft runs negative in right-to-left pages, so compare magnitudes.
    const x = Math.abs(el.scrollLeft);
    const max = el.scrollWidth - el.clientWidth;
    setEnds({ start: x < 4, end: x > max - 4 });
  }, []);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    el.scrollTo({ left: 0 });
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [track, measure]);

  const step = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const rtl = getComputedStyle(el).direction === "rtl";
    const card = el.querySelector("li");
    const by = card ? card.getBoundingClientRect().width + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: by * dir * (rtl ? -1 : 1), behavior: "smooth" });
  };

  const all: CourseFilter[] = [{ id: "all", label: labels.all }, ...filters];

  return (
    <div className="courses">
      <div className="courses-bar">
        <div className="chips" role="group" aria-label={labels.filterBy}>
          {all.map((f) => {
            const n = f.id === "all" ? courses.length : courses.filter((c) => c.track === f.id).length;
            return (
              <button key={f.id} type="button" className="chip" aria-pressed={track === f.id} onClick={() => setTrack(f.id)}>
                {f.label}
                <span className="chip-n">{n}</span>
              </button>
            );
          })}
        </div>
        <div className="rail-nav">
          <button type="button" className="rail-btn prev" onClick={() => step(-1)} disabled={ends.start} aria-label={labels.prev}>
            <svg aria-hidden="true">
              <use href="#arrow" />
            </svg>
          </button>
          <button type="button" className="rail-btn" onClick={() => step(1)} disabled={ends.end} aria-label={labels.next}>
            <svg aria-hidden="true">
              <use href="#arrow" />
            </svg>
          </button>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {labels.count.replace("{n}", String(shown.length))}
      </p>

      <ul className="rail" ref={rail} key={track}>
        {shown.map((c, i) => (
          <li key={c.slug} className="course">
            <CourseCard course={c} eager={i < 2} />
          </li>
        ))}
      </ul>
    </div>
  );
}
