// The same stars on every visit: a seeded sequence, so nothing jumps between
// two renders or two students
function stars(count: number) {
  let seed = 11;
  const next = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  return Array.from({ length: count }, () => ({
    x: `${(next() * 100).toFixed(2)}%`,
    y: `${(next() * 100).toFixed(2)}%`,
    r: next() < 0.18 ? 1 : 0.6,
    opacity: Number((0.2 + next() * 0.5).toFixed(2)),
  }));
}

const STARS = stars(70);

// A light is a gradient that fades to nothing, not a blurred disc, so it
// costs the phone no filter
const LIGHT = 'absolute rounded-full';
const glow = (color: string) => ({
  background: `radial-gradient(closest-side, ${color}, transparent)`,
});

// What the dashboard's glass lies over: three soft lights behind its stage
// and a few stars behind the whole page, still. Without them the glass has nothing to blur
// and reads as a flat panel
export function DashboardScene() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        className={`${LIGHT} left-1/2 -translate-x-1/2 -top-64 w-[1000px] h-[1000px] opacity-[0.5]`}
        style={glow('var(--accent)')}
      />
      <div
        className={`${LIGHT} -left-56 -top-10 w-[680px] h-[680px] opacity-[0.3]`}
        style={glow('var(--accent)')}
      />
      <div
        className={`${LIGHT} -right-56 -top-20 w-[680px] h-[680px] opacity-[0.22]`}
        style={glow('var(--accent-light)')}
      />
      <svg className="absolute inset-0 w-full h-full">
        {STARS.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="var(--text)" opacity={s.opacity} />
        ))}
      </svg>
    </div>
  );
}
