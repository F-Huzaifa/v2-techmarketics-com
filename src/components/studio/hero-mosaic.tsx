// Fused-tile artwork on a fixed equal-cell grid, echoing the logo's flowing forms.
// "." is negative space, "g" neutral, "l" lime, "v" violet. Same-colour neighbours
// fuse into one shape: outer corners round, inner corners get a matching curve.
const map = [
  "...ll...l..",
  "..ggllllllg",
  ".ggggglgggg",
  "gggg.gggvv.",
  "ggg..ggvvg.",
  "..lg.ggv...",
  "..ll.gvv...",
  "...gggg....",
];

const S = 100; // cell size in viewBox units
const RC = 38; // outer corner radius
const RF = 30; // inner (fillet) radius
const ROWS = map.length;
const COLS = map[0]?.length ?? 0;

type Layer = "g" | "l" | "v";

function at(r: number, c: number): string {
  return map[r]?.[c] ?? ".";
}

// The neutral layer sits under every tile so the coloured shapes rest on one calm base.
function inLayer(layer: Layer, r: number, c: number): boolean {
  const cell = at(r, c);
  return layer === "g" ? cell !== "." : cell === layer;
}

function cellPath(r: number, c: number, layer: Layer): string {
  const x = c * S;
  const y = r * S;
  const has = (dr: number, dc: number) => inLayer(layer, r + dr, c + dc);
  const tl = !has(-1, 0) && !has(0, -1) ? RC : 0;
  const tr = !has(-1, 0) && !has(0, 1) ? RC : 0;
  const br = !has(1, 0) && !has(0, 1) ? RC : 0;
  const bl = !has(1, 0) && !has(0, -1) ? RC : 0;
  return [
    `M${x + tl},${y}`,
    `H${x + S - tr}`,
    tr ? `A${tr},${tr} 0 0 1 ${x + S},${y + tr}` : "",
    `V${y + S - br}`,
    br ? `A${br},${br} 0 0 1 ${x + S - br},${y + S}` : "",
    `H${x + bl}`,
    bl ? `A${bl},${bl} 0 0 1 ${x},${y + S - bl}` : "",
    `V${y + tl}`,
    tl ? `A${tl},${tl} 0 0 1 ${x + tl},${y}` : "",
    "Z",
  ].join("");
}

// Fills the inside corner of an empty cell when both bordering cells share a layer.
function filletPaths(r: number, c: number, layer: Layer): string[] {
  if (inLayer(layer, r, c)) return [];
  const out: string[] = [];
  const corners: Array<[number, number]> = [
    [-1, -1],
    [-1, 1],
    [1, 1],
    [1, -1],
  ];
  for (const [vr, hc] of corners) {
    if (!inLayer(layer, r + vr, c) || !inLayer(layer, r, c + hc)) continue;
    const cx = c * S + (hc > 0 ? S : 0);
    const cy = r * S + (vr > 0 ? S : 0);
    const dx = -hc;
    const dy = -vr;
    const sweep = dx * dy > 0 ? 0 : 1;
    out.push(
      `M${cx},${cy}L${cx + dx * RF},${cy}A${RF},${RF} 0 0 ${sweep} ${cx},${cy + dy * RF}Z`,
    );
  }
  return out;
}

function layerPath(layer: Layer): string {
  const parts: string[] = [];
  for (let r = -1; r <= ROWS; r++) {
    for (let c = -1; c <= COLS; c++) {
      if (inLayer(layer, r, c)) parts.push(cellPath(r, c, layer));
      else parts.push(...filletPaths(r, c, layer));
    }
  }
  return parts.join("");
}

const layers: Layer[] = ["g", "l", "v"];
const paths = layers.map((layer) => ({ layer, d: layerPath(layer) }));
const W = COLS * S;
const H = ROWS * S;
const gridLines = [
  ...Array.from({ length: COLS + 1 }, (_, i) => `M${i * S},0V${H}`),
  ...Array.from({ length: ROWS + 1 }, (_, i) => `M0,${i * S}H${W}`),
].join("");

export function HeroMosaic() {
  return (
    <svg
      className="hero-mosaic"
      viewBox={`-2 -2 ${W + 4} ${H + 4}`}
      aria-hidden="true"
      data-testid="hero-mosaic"
    >
      <defs>
        <radialGradient id="hero-mosaic-fade">
          <stop offset="0.45" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="hero-mosaic-mask">
          <rect x="-2" y="-2" width={W + 4} height={H + 4} fill="url(#hero-mosaic-fade)" />
        </mask>
      </defs>
      {paths.map(({ layer, d }) => (
        <path key={layer} className={`mosaic-shape mosaic-${layer}`} d={d} />
      ))}
      <path className="mosaic-lines" d={gridLines} mask="url(#hero-mosaic-mask)" />
    </svg>
  );
}
