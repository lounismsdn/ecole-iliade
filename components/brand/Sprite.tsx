import { LOGO_PATHS, LOGO_VIEWBOX, TORCH, WHATSAPP_PATH } from "./paths";

/**
 * One inline sprite per page: logo, torch mark, WhatsApp glyph, UI icons
 * and the duotone filter that unifies placeholder photography.
 * Shadows map to ink (#0B1240), highlights to porcelain (#F5F6FA).
 */
export function Sprite() {
  const [r1, r2] = TORCH.rects;
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <symbol id="logo" viewBox={LOGO_VIEWBOX}>
          <g fill="currentColor">
            {LOGO_PATHS.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
        </symbol>
        <symbol id="torch" viewBox="0 0 32 72">
          <path fill="#F98613" d={TORCH.flame} />
          <path style={{ fill: "var(--core, #0B1240)" }} d={TORCH.core} />
          <g style={{ fill: "var(--body, #0B1240)" }}>
            <rect x={r1.x} y={r1.y} width={r1.width} height={r1.height} rx={r1.rx} />
            <path d={TORCH.bowl} />
            <rect x={r2.x} y={r2.y} width={r2.width} height={r2.height} rx={r2.rx} />
            <path d={TORCH.handle} />
          </g>
          <path
            fill="none"
            style={{ stroke: "var(--groove, #F5F6FA)" }}
            strokeWidth=".7"
            strokeLinecap="round"
            d={TORCH.grooves}
          />
        </symbol>
        <symbol id="torch-mono" viewBox="0 0 32 72">
          <g fill="currentColor">
            <path d={TORCH.flame} />
            <rect x={r1.x} y={r1.y} width={r1.width} height={r1.height} rx={r1.rx} />
            <path d={TORCH.bowl} />
            <rect x={r2.x} y={r2.y} width={r2.width} height={r2.height} rx={r2.rx} />
            <path d={TORCH.handle} />
          </g>
        </symbol>
        <symbol id="wa" viewBox="0 0 24 24">
          <path fill="currentColor" d={WHATSAPP_PATH} />
        </symbol>
        <symbol id="arrow" viewBox="0 0 24 24">
          <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 12h15M13 6l6 6-6 6" />
        </symbol>
        <symbol id="menu" viewBox="0 0 24 24">
          <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M4 7h16M4 12h16M4 17h10" />
        </symbol>
        <symbol id="close" viewBox="0 0 24 24">
          <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
        </symbol>
        <filter id="duo-ink" colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.043 0.961" />
            <feFuncG type="table" tableValues="0.071 0.965" />
            <feFuncB type="table" tableValues="0.251 0.98" />
          </feComponentTransfer>
        </filter>
      </defs>
    </svg>
  );
}

export function Logo({ className, title }: { className?: string; title: string }) {
  return (
    <svg className={className} viewBox={LOGO_VIEWBOX} role="img" aria-label={title}>
      <use href="#logo" />
    </svg>
  );
}

export function TorchMark({ className, mono = false }: { className?: string; mono?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 32 72" aria-hidden="true" focusable="false">
      <use href={mono ? "#torch-mono" : "#torch"} />
    </svg>
  );
}

export function Icon({ name, className }: { name: "arrow" | "menu" | "close" | "wa"; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <use href={`#${name}`} />
    </svg>
  );
}
