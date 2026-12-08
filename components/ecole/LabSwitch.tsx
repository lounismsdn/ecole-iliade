"use client";

import Image from "next/image";
import { useId, useState } from "react";

export interface Lab {
  id: string;
  title: string;
  text: string;
  image: string;
}

/**
 * The three labs as a big list of names. Tapping a name (or pointing at it on a desktop)
 * opens its text and swaps the photo. On a phone the photo opens inside the list; on a wide
 * screen it sits beside the list and crossfades.
 */
export function LabSwitch({ labs }: { labs: Lab[] }) {
  const [active, setActive] = useState(0);
  const uid = useId();

  return (
    <div className="ek-labs">
      <ul className="ek-lab-list">
        {labs.map((lab, i) => {
          const on = i === active;
          return (
            <li key={lab.id} data-on={on ? "" : undefined}>
              <button
                type="button"
                className="ek-lab-name"
                aria-expanded={on}
                aria-controls={`${uid}-${lab.id}`}
                onClick={() => setActive(i)}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setActive(i);
                }}
              >
                {lab.title}
              </button>
              <div className="ek-lab-panel" id={`${uid}-${lab.id}`} hidden={!on}>
                <span className="ek-lab-photo">
                  <Image src={lab.image} alt="" fill sizes="(max-width: 900px) 100vw, 1px" />
                </span>
                <p>{lab.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="ek-lab-stage" aria-hidden="true">
        {labs.map((lab, i) => (
          <Image key={lab.id} src={lab.image} alt="" fill sizes="(max-width: 900px) 1px, 50vw" className={i === active ? "on" : undefined} />
        ))}
      </div>
    </div>
  );
}
