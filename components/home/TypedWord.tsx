"use client";

import { useEffect, useRef, useState } from "react";

/** Splits a word into what a reader sees as letters (keeps accents and Arabic marks with their letter). */
function letters(word: string, locale: string): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    return Array.from(new Intl.Segmenter(locale, { granularity: "grapheme" }).segment(word), (s) => s.segment);
  }
  return Array.from(word);
}

const HOLD = 2400; // a finished word stays on screen
const ERASE = 38; // per letter, deleting
const GAP = 320; // empty line before the next word
const TYPE = 70; // per letter, typing (plus a little jitter so it reads as hands, not a clock)

/**
 * The last line of the hero headline, typed and erased like a typewriter.
 * The server renders the first word in full, so the headline reads correctly
 * before JavaScript and for anyone who prefers reduced motion. It pauses while
 * the hero is off-screen and settles on the first word after `rounds` passes.
 * Decorative: the full sentence is in the heading as screen-reader text.
 */
export function TypedWord({ words, locale, rounds = 3 }: { words: string[]; locale: string; rounds?: number }) {
  const [text, setText] = useState(words[0] ?? "");
  const [busy, setBusy] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || words.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const seq = words.map((w) => letters(w, locale));
    let word = 0;
    let len = seq[0].length;
    let phase: "hold" | "erase" | "type" = "hold";
    let laps = 0;
    let done = false;
    let inView = true;
    let timer: number | undefined;

    const schedule = (delay: number) => {
      timer = window.setTimeout(step, delay);
    };

    function step() {
      timer = undefined;
      if (done) return;
      if (!inView || document.hidden) return; // resumed by the observers below
      if (phase === "hold") {
        phase = "erase";
        setBusy(true);
        schedule(ERASE);
      } else if (phase === "erase") {
        if (len > 0) {
          len -= 1;
          setText(seq[word].slice(0, len).join(""));
          schedule(ERASE);
        } else {
          word = (word + 1) % seq.length;
          if (word === 0) laps += 1;
          phase = "type";
          schedule(GAP);
        }
      } else if (len < seq[word].length) {
        len += 1;
        setText(seq[word].slice(0, len).join(""));
        schedule(TYPE + Math.random() * 50);
      } else {
        setBusy(false);
        if (word === 0 && laps >= rounds) {
          done = true;
          return;
        }
        phase = "hold";
        schedule(HOLD);
      }
    }

    const resume = () => {
      if (!done && timer === undefined && inView && !document.hidden) schedule(phase === "hold" ? HOLD : TYPE);
    };
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      resume();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", resume);
    schedule(HOLD);

    return () => {
      done = true;
      window.clearTimeout(timer);
      io.disconnect();
      document.removeEventListener("visibilitychange", resume);
    };
  }, [words, locale, rounds]);

  return (
    <span ref={ref} className="typed" data-busy={busy ? "" : undefined} aria-hidden="true">
      <span className="typed-text">{text}</span>
      <span className="typed-caret" />
    </span>
  );
}
