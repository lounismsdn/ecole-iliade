import Image from "next/image";

interface Props {
  src: string;
  alt: string;
  /** "duo" = indigo duotone (placeholders), "natural" = real school photos. */
  tone?: "duo" | "natural";
  cut?: boolean;
  sizes: string;
  priority?: boolean;
  className?: string;
  credit?: string;
  style?: React.CSSProperties;
}

export function Photo({ src, alt, tone = "duo", cut = false, sizes, priority, className, credit, style }: Props) {
  return (
    <div className={["photo", cut ? "photo-cut" : "", className].filter(Boolean).join(" ")} data-tone={tone} style={style}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />
      {credit ? <span className="photo-credit">{credit}</span> : null}
    </div>
  );
}
