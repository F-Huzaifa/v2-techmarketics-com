// Pixel mosaic artwork for the hero. Each row is a string: "." empty, "g" grey, "l" lime, "v" violet.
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
  let i = 0;
  return (
    <div className="hero-mosaic" aria-hidden="true">
      {map.flatMap((row, r) =>
        row.split("").map((cell, c) => {
          const delay = (i++ % 17) * 45 + r * 30;
          return (
            <span
              key={`${r}-${c}`}
              className={`mosaic-cell mosaic-${cell}`}
              style={{ animationDelay: `${delay}ms` }}
            />
          );
        }),
      )}
    </div>
  );
}
