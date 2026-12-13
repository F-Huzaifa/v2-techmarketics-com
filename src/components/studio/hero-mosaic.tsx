// A fixed nine-column composition keeps every tile on the same geometric grid.
// "." reserves negative space, "g" is neutral, "l" is lime, "v" is violet.
const map = [
  "....l.ll.",
  "..ggllllg",
  ".gglggggg",
  "gggl.ggvv",
  "ggg.ggvvg",
  "..gl.gvv.",
  "..ll.gv..",
  "...gg.g..",
];

export function HeroMosaic() {
  return (
    <div className="hero-mosaic" aria-hidden="true" data-testid="hero-mosaic">
      {map.flatMap((row, r) =>
        row.split("").map((cell, c) => {
          return (
            <span
              key={`${r}-${c}`}
              className={`mosaic-cell mosaic-${cell}`}
            />
          );
        }),
      )}
    </div>
  );
}
