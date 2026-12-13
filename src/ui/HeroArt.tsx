/**
 * Sticker illustration for the home page: the three records (ID card, BacII certificate, IDPoor household)
 * reach one application on a phone, with a consent shield, leading to the graduation cap.
 * Drawn for this project; no third-party artwork. No text, so it works in both languages.
 */
const INK = "#000000";
const PAPER = "#FFF9F4";
const YELLOW = "#FFD60A";
const SKY = "#6CCFE3";
const LIME = "#DDF26B";
const GREEN = "#137A4B";

const LINE = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" } as const;

/** A sticker card: a hard black shadow under an outlined rounded rectangle. */
const Card = ({ width, height, fill }: { width: number; height: number; fill: string }) => (
  <>
    <rect x="6" y="6" width={width} height={height} rx="14" fill={INK} />
    <rect width={width} height={height} rx="14" fill={fill} {...LINE} />
  </>
);

export const HeroArt = ({ label }: { label: string }) => (
  <svg viewBox="0 0 480 430" role="img" aria-label={label} className="h-auto w-full">
    <circle cx="240" cy="215" r="170" fill={LIME} {...LINE} />

    <g fill="none" {...LINE} strokeDasharray="2 10" className="art-flow">
      <path d="M135 105Q190 110 205 150" />
      <path d="M350 105Q295 110 275 150" />
      <path d="M135 320Q185 320 200 285" />
    </g>

    {/* Phone with the one application */}
    <g transform="translate(178 110)">
      <rect x="7" y="7" width="124" height="220" rx="24" fill={INK} />
      <rect width="124" height="220" rx="24" fill={PAPER} {...LINE} />
      <rect x="42" y="12" width="40" height="7" rx="3.5" fill={INK} />
      <path d="M62 48l36 13v30c0 24-15 40-36 49-21-9-36-25-36-49V61z" fill={SKY} {...LINE} />
      <path d="M44 93l13 13 24-28" fill="none" {...LINE} strokeWidth="9" />
      <rect x="22" y="160" width="80" height="12" rx="6" fill={INK} opacity="0.2" />
      <rect x="22" y="182" width="80" height="24" rx="8" fill={YELLOW} {...LINE} />
    </g>

    {/* National ID card */}
    <g className="art-float">
    <g transform="translate(22 56) rotate(-8 70 45)">
      <Card width={140} height={90} fill={PAPER} />
      <circle cx="36" cy="36" r="14" fill={SKY} {...LINE} />
      <path d="M16 72c3-24 37-24 40 0z" fill={SKY} {...LINE} />
      <path d="M72 30h50M72 48h50M72 66h30" fill="none" {...LINE} strokeWidth="6" />
    </g>
    </g>

    {/* BacII certificate */}
    <g className="art-float art-late">
    <g transform="translate(340 40) rotate(9 55 65)">
      <Card width={108} height={132} fill={PAPER} />
      <path d="M20 28h68M28 46h52M20 64h68" fill="none" {...LINE} strokeWidth="6" />
      <path d="M62 96l-8 30 14-8 12 10 2-32z" fill={SKY} {...LINE} />
      <circle cx="72" cy="96" r="17" fill={YELLOW} {...LINE} />
    </g>
    </g>

    {/* IDPoor household */}
    <g className="art-float art-later">
    <g transform="translate(30 272) rotate(7 60 52)">
      <Card width={116} height={104} fill={SKY} />
      <path d="M24 52l34-30 34 30v34H24z" fill={PAPER} {...LINE} />
      <path d="M58 76c-20-12-13-28 0-17 13-11 20 5 0 17z" fill={YELLOW} {...LINE} />
    </g>
    </g>

    {/* Graduation cap */}
    <g className="art-float art-late">
    <g transform="translate(312 268) rotate(-9 65 55)">
      <path d="M34 62v28c18 20 46 20 64 0V62z" fill={YELLOW} {...LINE} />
      <path d="M66 14l74 34-74 34L-8 48z" fill={INK} {...LINE} />
      <path d="M66 48l52 16v34" fill="none" stroke={YELLOW} strokeWidth="5" strokeLinecap="round" />
      <circle cx="118" cy="104" r="9" fill={YELLOW} {...LINE} />
    </g>
    </g>

    {/* Verified tick */}
    <g transform="translate(268 90)">
      <g className="art-pop">
      <circle cx="26" cy="26" r="26" fill={GREEN} {...LINE} />
      <path d="M14 27l9 9 17-19" fill="none" stroke={PAPER} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  </svg>
);
