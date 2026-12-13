/**
 * A picture of a QR code for the simulated CamDigiKey sign-in. It encodes nothing and cannot be
 * scanned: the pattern is just the three corner squares plus a fixed scatter of dots.
 */
const SIZE = 25;
const CORNERS = [
  [0, 0],
  [SIZE - 7, 0],
  [0, SIZE - 7],
] as const;

const inCorner = (x: number, y: number): boolean =>
  CORNERS.some(([cx, cy]) => x >= cx - 1 && x <= cx + 7 && y >= cy - 1 && y <= cy + 7);

const DOTS = Array.from({ length: SIZE * SIZE }, (_, i) => ({ x: i % SIZE, y: Math.floor(i / SIZE) })).filter(
  ({ x, y }) => !inCorner(x, y) && (x * 7 + y * 11 + x * y * 3) % 5 < 2,
);

export const DemoQr = ({ label }: { label: string }) => (
  <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={label} className="h-auto w-full text-ink" shapeRendering="crispEdges">
    {DOTS.map(({ x, y }) => (
      <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="currentColor" />
    ))}
    {CORNERS.map(([x, y]) => (
      <g key={`${x}-${y}`} fill="currentColor">
        <path d={`M${x} ${y}h7v7h-7z M${x + 1} ${y + 1}v5h5v-5z`} fillRule="evenodd" />
        <rect x={x + 2} y={y + 2} width="3" height="3" />
      </g>
    ))}
  </svg>
);
