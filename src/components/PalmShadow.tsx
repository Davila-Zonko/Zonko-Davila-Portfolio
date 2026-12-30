/** Shadow of a palm across the hero wall, built from curved leaflets along a bent stem. */
function frond(length: number, bend: number, count: number): string {
  const parts: string[] = [];
  for (let i = 2; i < count; i++) {
    const t = i / count;
    const x = length * t;
    const y = bend * t * t;
    const slope = Math.atan2(2 * bend * t, length);
    const reach = length * 0.4 * Math.sin(Math.PI * (0.16 + t * 0.78));
    for (const side of [-1, 1]) {
      const angle = slope + side * (1.15 - t * 0.6);
      const tipX = x + Math.cos(angle) * reach;
      const tipY = y + Math.sin(angle) * reach + reach * 0.16;
      const midX = (x + tipX) / 2;
      const midY = (y + tipY) / 2;
      const w = length * 0.021;
      const nx = -Math.sin(angle) * w;
      const ny = Math.cos(angle) * w;
      const f = (n: number) => n.toFixed(1);
      parts.push(`M${f(x)} ${f(y)}Q${f(midX + nx)} ${f(midY + ny)} ${f(tipX)} ${f(tipY)}Q${f(midX - nx)} ${f(midY - ny)} ${f(x)} ${f(y)}Z`);
    }
  }
  return parts.join('');
}

const FRONDS = [
  { d: frond(620, 210, 24), turn: 14 },
  { d: frond(560, 150, 22), turn: 52 },
  { d: frond(520, -120, 22), turn: -14 },
];

export const PalmShadow = () => (
  <svg className="palm" viewBox="0 0 900 700" preserveAspectRatio="xMinYMin slice" aria-hidden="true">
    {FRONDS.map(({ d, turn }) => <path key={turn} d={d} transform={`translate(-60 -30) rotate(${turn})`} />)}
  </svg>
);
