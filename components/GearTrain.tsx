/* Three gears that really mesh. One tooth on the largest is worn. */
const M = 14; // module: tooth size
const TAU = Math.PI * 2;
const n = (v: number) => v.toFixed(1);

type Gear = { teeth: number; x: number; y: number; phase: number; dir: 1 | -1 };

function mesh(from: Gear, teeth: number, degrees: number): Gear {
  const angle = (degrees * TAU) / 360;
  const distance = (M * (from.teeth + teeth)) / 2;
  const offset = ((angle - from.phase) * from.teeth) / TAU;
  return {
    teeth,
    x: from.x + distance * Math.cos(angle),
    y: from.y + distance * Math.sin(angle),
    phase: angle + Math.PI - ((0.5 - offset) * TAU) / teeth,
    dir: from.dir === 1 ? -1 : 1,
  };
}
function tooth(g: Gear, i: number, worn = false) {
  const r = (M * g.teeth) / 2;
  const at = (radius: number, share: number) => {
    const a = g.phase + ((i + share) * TAU) / g.teeth;
    return `${n(radius * Math.cos(a))} ${n(radius * Math.sin(a))}`;
  };
  const root = r - 1.25 * M;
  const tip = r + M;
  return worn
    ? [at(root, -0.3), at(r + 2, -0.2), at(r - 5, -0.06), at(r + 6, 0.04), at(r + 1, 0.22), at(root, 0.3)]
    : [at(root, -0.3), at(tip, -0.14), at(tip, 0.14), at(root, 0.3)];
}
const outline = (g: Gear, wornTooth?: number) =>
  `M${Array.from({ length: g.teeth }, (_, i) => tooth(g, i, i === wornTooth).join('L')).join('L')}Z`;

const main: Gear = { teeth: 28, x: 400, y: 300, phase: 0, dir: 1 };
const gears = [main, mesh(main, 14, 128), mesh(main, 12, -58)];

export function GearTrain() {
  return (
    <svg className="gears" viewBox="0 0 640 700" aria-hidden="true">
      {gears.map((g, k) => {
        const r = (M * g.teeth) / 2;
        const reach = r + 34;
        return (
          <g key={k} transform={`translate(${n(g.x)} ${n(g.y)})`}>
            <path className="axis" d={`M${n(-reach)} 0H${n(reach)}M0 ${n(-reach)}V${n(reach)}`} />
            <g className="gear" style={{ animationDuration: `${g.teeth * 3}s`, animationDirection: g.dir === 1 ? 'normal' : 'reverse' }}>
              <path d={outline(g, k === 0 ? 22 : undefined)} />
              {k === 0 && <path className="worn" d={`M${tooth(g, 22, true).join('L')}Z`} />}
              <circle r={n(r * 0.76)} />
              {g.teeth > 15 &&
                Array.from({ length: 6 }, (_, i) => (
                  <circle key={i} r={n(r * 0.15)} cx={n(r * 0.52 * Math.cos((i * TAU) / 6))} cy={n(r * 0.52 * Math.sin((i * TAU) / 6))} />
                ))}
              <circle r={n(r * 0.27)} />
              <path d={`M-6 ${n(-r * 0.27)}v-9h12v9`} />
            </g>
          </g>
        );
      })}
    </svg>
  );
}
