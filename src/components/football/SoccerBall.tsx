// Bola sepak klasik (pola segilima hitam-putih), digambar dengan SVG murni.
// Koordinat berpusat di (0,0) dengan jari-jari 48.

const deg = Math.PI / 180;
const pt = (r: number, a: number) => [r * Math.cos(a * deg), r * Math.sin(a * deg)] as const;
const poly = (cx: number, cy: number, r: number, rot: number) =>
  Array.from({ length: 5 }, (_, i) => {
    const [x, y] = pt(r, rot + i * 72);
    return `${(cx + x).toFixed(2)},${(cy + y).toFixed(2)}`;
  }).join(' ');

const angles = [0, 1, 2, 3, 4].map((k) => -90 + k * 72);

export function BallShape({ id = 'ball' }: { id?: string }) {
  return (
    <>
      <defs>
        <clipPath id={`${id}-clip`}>
          <circle r="47" />
        </clipPath>
        <radialGradient id={`${id}-shade`} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#e9e9e9" />
          <stop offset="100%" stopColor="#b9b9b9" />
        </radialGradient>
      </defs>
      <circle r="48" fill={`url(#${id}-shade)`} stroke="#111" strokeWidth="2" />
      <g clipPath={`url(#${id}-clip)`} fill="#111" stroke="#111" strokeWidth="2" strokeLinejoin="round">
        <polygon points={poly(0, 0, 15, -90)} />
        {angles.map((a) => {
          const [cx, cy] = pt(46, a);
          const [ix, iy] = pt(15, a);
          const [ox, oy] = pt(33, a);
          return (
            <g key={a}>
              <polygon points={poly(cx, cy, 14, a + 180)} />
              <line x1={ix} y1={iy} x2={ox} y2={oy} fill="none" />
              {/* jahitan antar-panel */}
              <line x1={ox} y1={oy} x2={pt(40, a + 36)[0]} y2={pt(40, a + 36)[1]} fill="none" strokeWidth="1.6" />
              <line x1={ox} y1={oy} x2={pt(40, a - 36)[0]} y2={pt(40, a - 36)[1]} fill="none" strokeWidth="1.6" />
            </g>
          );
        })}
      </g>
    </>
  );
}

export default function SoccerBall({ className, id = 'ball' }: { className?: string; id?: string }) {
  return (
    <svg viewBox="-50 -50 100 100" className={className} aria-hidden="true">
      <BallShape id={id} />
    </svg>
  );
}
