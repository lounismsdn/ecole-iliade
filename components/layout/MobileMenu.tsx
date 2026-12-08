"use client";

import { useRef } from "react";
import Link from "next/link";
import { NavLinks, type NavItem } from "./NavLinks";
import { Icon, Logo } from "@/components/brand/Sprite";

interface Props {
  items: NavItem[];
  labels: { open: string; close: string; logo: string; apply: string; whatsapp: string };
  applyHref: string;
  homeHref: string;
  whatsappHref: string;
  langSwitch: React.ReactNode;
}

export function MobileMenu({ items, labels, applyHref, homeHref, whatsappHref, langSwitch }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();
  return (
    <>
      <button type="button" className="menu-btn" aria-label={labels.open} aria-haspopup="dialog" onClick={() => ref.current?.showModal()}>
        <Icon name="menu" />
      </button>
      <dialog ref={ref} className="mobile-menu on-ink" aria-label={labels.open}>
        <div className="wrap">
          <div className="menu-top">
            <Link href={homeHref} onClick={close} style={{ color: "var(--flame)" }}>
              <Logo title={labels.logo} className="menu-logo" />
            </Link>
            <button type="button" className="menu-btn" style={{ display: "inline-flex" }} aria-label={labels.close} onClick={close}>
              <Icon name="close" />
            </button>
          </div>
          <nav>
            <NavLinks items={items} onNavigate={close} />
          </nav>
          <div className="menu-foot">
            <Link className="btn btn-tab" href={applyHref} onClick={close}>
              {labels.apply}
              <Icon name="arrow" className="arrow" />
            </Link>
            <a className="btn btn-line" href={whatsappHref} target="_blank" rel="noopener">
              <Icon name="wa" className="wa-ico" />
              {labels.whatsapp}
            </a>
            {langSwitch}
          </div>
        </div>
      </dialog>
    </>
  );
}
