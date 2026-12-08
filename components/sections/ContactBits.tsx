"use client";

import { useState } from "react";
import { Icon, TorchMark } from "@/components/brand/Sprite";

/** Map facade: nothing from Google loads until the visitor asks for it. */
export function MapFacade({ embed, link, labels }: { embed: string; link: string; labels: { show: string; open: string; title: string } }) {
  const [on, setOn] = useState(false);
  return (
    <div className="map">
      {on ? (
        <iframe title={labels.title} src={embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      ) : (
        <div className="map-facade on-ink">
          <svg className="map-grid" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path d="M-10 210 C 80 190, 140 230, 230 200 S 360 150, 420 170" />
            <path d="M40 -10 C 60 80, 30 160, 90 310" />
            <path d="M250 -10 C 230 90, 280 160, 260 310" />
            <path d="M-10 90 C 120 110, 260 70, 420 100" />
          </svg>
          <TorchMark className="map-pin" />
          <div className="map-actions">
            <button type="button" className="btn btn-line btn-sm" onClick={() => setOn(true)}>
              {labels.show}
            </button>
            <a className="link-arrow" href={link} target="_blank" rel="noopener">
              {labels.open}
              <Icon name="arrow" className="arrow" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

/** A message form that actually reaches the school: it opens WhatsApp with the text prefilled. */
export function MessageForm({
  number,
  labels,
}: {
  number: string;
  labels: { name: string; message: string; placeholder: string; send: string; intro: string };
}) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const text = `${labels.intro} ${name ? `(${name}) ` : ""}${message}`.trim();
  return (
    <form
      className="ct-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (!message.trim()) return;
        window.open(`https://wa.me/${number}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      }}
    >
      <div className="ct-field">
        <label htmlFor="m-name">{labels.name}</label>
        <input id="m-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div className="ct-field">
        <label htmlFor="m-message">{labels.message}</label>
        <textarea
          id="m-message"
          rows={5}
          required
          placeholder={labels.placeholder}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>
      <button type="submit" className="btn-ink ct-send">
        <Icon name="wa" className="wa-ico" />
        {labels.send}
      </button>
    </form>
  );
}
