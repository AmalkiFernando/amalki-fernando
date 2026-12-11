import { useEffect, useState } from "react";

const MAX = 240;
const lossAt = (e) => 2.2 * Math.exp(-e / 42) + 0.07 + (Math.sin(e * 2.1) * 0.04 * Math.exp(-e / 120));

// A fake-but-honest training readout: the curve is simulated, and labelled as such.
export default function LossTicker() {
  const reduce = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [epoch, setEpoch] = useState(reduce ? 160 : 1);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setEpoch((e) => (e >= MAX ? 1 : e + 1)), 90);
    return () => clearInterval(id);
  }, [reduce]);

  const pts = [];
  for (let i = 1; i <= epoch; i++) pts.push([i, lossAt(i)]);
  const W = 240;
  const H = 64;
  const d = pts
    .map(([x, y], i) => `${i ? "L" : "M"}${((x / MAX) * W).toFixed(1)} ${(H - (y / 2.4) * H).toFixed(1)}`)
    .join(" ");
  const loss = lossAt(epoch);

  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-row">
        <span>simulated run</span>
        <span>
          epoch {String(epoch).padStart(3, "0")}/{MAX} · loss {loss.toFixed(3)}
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="ticker-svg">
        <line x1="0" y1={H - 0.5} x2={W} y2={H - 0.5} className="ticker-axis" />
        <path d={d} className="ticker-line" />
      </svg>
    </div>
  );
}
