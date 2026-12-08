"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/brand/Sprite";

interface Props {
  locale: string;
  applyLabel: string;
  whatsappLabel: string;
  whatsappHref: string;
}

/** Registration is always one tap away on phones; on a formation page it carries that formation. */
export function MobileDock({ locale, applyLabel, whatsappLabel, whatsappHref }: Props) {
  const pathname = usePathname() || "";
  if (pathname.startsWith(`/${locale}/admission`)) return null;
  const match = pathname.match(/\/formations\/([^/]+)/);
  const applyHref = `/${locale}/admission${match ? `?formation=${match[1]}` : ""}`;
  return (
    <div className="dock" role="region" aria-label={applyLabel}>
      <Link className="btn-solid" href={applyHref}>
        {applyLabel}
      </Link>
      <a className="btn btn-line" href={whatsappHref} target="_blank" rel="noopener" aria-label={whatsappLabel}>
        <Icon name="wa" className="wa-ico" />
      </a>
    </div>
  );
}
