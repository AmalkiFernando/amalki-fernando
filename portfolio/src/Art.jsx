// One small illustration per project. They only use theme colours (via CSS classes),
// so they restyle themselves for light and dark mode.

function scatter(seed, cx, cy, n, sx, sy) {
  let s = seed;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: n }, () => [cx + (r() + r() + r() - 1.5) * sx, cy + (r() + r() + r() - 1.5) * sy]);
}

function Leaf({ x, y, s = 1 }) {
  return (
    <path
      className="acc"
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 14 C0 2 10 -2 20 0 C20 10 12 18 0 14 Z"
    />
  );
}

function Phone({ children }) {
  return (
    <>
      <rect className="pnl" x="108" y="8" width="104" height="184" rx="18" />
      <rect className="soft" x="146" y="14" width="28" height="5" rx="2.5" />
      {children}
    </>
  );
}

const ART = {
  GrainWise: () => {
    const a = scatter(7, 112, 104, 34, 70, 70);
    const b = scatter(19, 208, 96, 34, 70, 70);
    return (
      <>
        <path className="ln" d="M24 176 H296 M24 176 V24" />
        {a.map(([x, y], i) => (
          <circle key={"a" + i} className="ink" cx={x} cy={y} r="4" opacity=".75" />
        ))}
        {b.map(([x, y], i) => (
          <circle key={"b" + i} className="acc" cx={x} cy={y} r="4" opacity=".9" />
        ))}
        <path className="acc-s" d="M160 22 V176" strokeDasharray="5 5" />
        <text className="tx" x="166" y="32">threshold</text>
        <text className="tx" x="30" y="192">Cammeo</text>
        <text className="tx" x="254" y="192">Osmancik</text>
      </>
    );
  },

  "ASL-ResNet50": () => {
    const letters = "ABCDEFGHIKLM".split("");
    return (
      <>
        {letters.map((l, i) => {
          const x = 33 + (i % 4) * 66;
          const y = 14 + Math.floor(i / 4) * 50;
          const on = i === 6;
          return (
            <g key={l}>
              <rect className={on ? "acc" : "soft"} x={x} y={y} width="56" height="42" rx="9" />
              <text className={on ? "tx-a" : "tx-b"} x={x + 28} y={y + 27} textAnchor="middle" fontSize="18">{l}</text>
            </g>
          );
        })}
        <path className="acc-s" d="M96 108 v-10 h10 M178 98 h10 v10 M188 156 v10 h-10 M106 166 h-10 v-10" transform="translate(-4 -10)" />
        <text className="tx" x="160" y="186" textAnchor="middle">ResNet50 → prediction: G</text>
      </>
    );
  },

  "Spam-Detector": () => (
    <>
      <rect className="pnl" x="20" y="20" width="200" height="66" rx="14" />
      <rect className="soft" x="36" y="36" width="130" height="7" rx="3.5" />
      <rect className="soft" x="36" y="52" width="96" height="7" rx="3.5" />
      <rect className="acc" x="152" y="62" width="56" height="16" rx="8" />
      <text className="tx-a" x="180" y="73.5" textAnchor="middle" fontSize="10">SPAM</text>
      <rect className="pnl" x="100" y="112" width="200" height="66" rx="14" />
      <rect className="soft" x="116" y="128" width="120" height="7" rx="3.5" />
      <rect className="soft" x="116" y="144" width="150" height="7" rx="3.5" />
      <rect className="pnl" x="232" y="154" width="56" height="16" rx="8" />
      <text className="tx-b" x="260" y="165.5" textAnchor="middle" fontSize="10">HAM</text>
    </>
  ),

  Segmentation: () => {
    const groups = [
      { p: scatter(3, 90, 70, 22, 60, 50), c: "ink", cx: 90, cy: 70 },
      { p: scatter(11, 220, 80, 22, 60, 55), c: "acc", cx: 220, cy: 80 },
      { p: scatter(23, 160, 146, 22, 70, 36), c: "ring", cx: 160, cy: 146 },
    ];
    return (
      <>
        {groups.map((g, gi) => (
          <g key={gi}>
            <ellipse className="ln" cx={g.cx} cy={g.cy} rx="64" ry="48" strokeDasharray="4 4" />
            {g.p.map(([x, y], i) => (
              <circle key={i} className={g.c} cx={x} cy={y} r="3.6" />
            ))}
            <path className="x" d={`M${g.cx - 6} ${g.cy - 6} l12 12 M${g.cx + 6} ${g.cy - 6} l-12 12`} />
          </g>
        ))}
        <text className="tx" x="24" y="190">K-Means</text>
      </>
    );
  },

  "AgriLink-Web": () => (
    <>
      <rect className="pnl" x="20" y="14" width="280" height="172" rx="12" />
      <path className="ln" d="M20 40 H300" />
      <circle className="soft" cx="34" cy="27" r="3.5" />
      <circle className="soft" cx="46" cy="27" r="3.5" />
      <circle className="soft" cx="58" cy="27" r="3.5" />
      <rect className="soft" x="78" y="21" width="150" height="12" rx="6" />
      <rect className="soft" x="32" y="52" width="256" height="40" rx="8" />
      <Leaf x={44} y={62} s={1.1} />
      <rect className="ink" x="76" y="64" width="90" height="7" rx="3.5" opacity=".7" />
      <rect className="ink" x="76" y="77" width="60" height="6" rx="3" opacity=".3" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect className="pnl" x={32 + i * 88} y="104" width="80" height="72" rx="8" />
          <circle className={i === 1 ? "acc" : "soft"} cx={72 + i * 88} cy="128" r="14" />
          <rect className="soft" x={44 + i * 88} y="152" width="56" height="6" rx="3" />
          <rect className="soft" x={44 + i * 88} y="162" width="34" height="6" rx="3" />
        </g>
      ))}
    </>
  ),

  "AgriLink-Mobile": () => (
    <Phone>
      <rect className="acc" x="118" y="28" width="84" height="34" rx="10" />
      <Leaf x={128} y={36} />
      <rect className="tx-a-fill" x="156" y="40" width="38" height="6" rx="3" />
      <rect className="tx-a-fill" x="156" y="51" width="24" height="5" rx="2.5" opacity=".6" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle className="soft" cx="132" cy={86 + i * 34} r="10" />
          <rect className="soft" x="150" y={79 + i * 34} width="52" height="6" rx="3" />
          <rect className="soft" x="150" y={90 + i * 34} width="34" height="5" rx="2.5" />
        </g>
      ))}
    </Phone>
  ),

  "Hardware-MS": () => (
    <>
      <rect className="pnl" x="20" y="14" width="280" height="172" rx="12" />
      <rect className="soft" x="20" y="14" width="52" height="172" rx="12" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} className="ink" x="32" y={34 + i * 22} width="28" height="6" rx="3" opacity={i === 0 ? 0.75 : 0.25} />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect className="pnl" x={84 + i * 72} y="26" width="64" height="34" rx="8" />
          <rect className={i === 0 ? "acc" : "soft"} x={92 + i * 72} y="34" width="26" height="7" rx="3.5" />
          <rect className="soft" x={92 + i * 72} y="46" width="40" height="6" rx="3" />
        </g>
      ))}
      {[40, 64, 46, 84, 60, 98, 74].map((h, i) => (
        <rect key={i} className={i === 5 ? "acc" : "ink"} x={90 + i * 30} y={174 - h} width="18" height={h} rx="4" opacity={i === 5 ? 1 : 0.22} />
      ))}
    </>
  ),

  "Hardware-App": () => (
    <Phone>
      <rect className="ink" x="120" y="30" width="60" height="8" rx="4" opacity=".7" />
      {[
        [64, "acc"],
        [40, "ink"],
        [78, "ink"],
        [22, "acc"],
      ].map(([w, c], i) => (
        <g key={i}>
          <rect className="soft" x="120" y={54 + i * 34} width="80" height="6" rx="3" />
          <rect className="soft" x="120" y={66 + i * 34} width="80" height="10" rx="5" />
          <rect className={c} x="120" y={66 + i * 34} width={w} height="10" rx="5" opacity={c === "ink" ? 0.35 : 1} />
        </g>
      ))}
    </Phone>
  ),

  "Grocery-API": () => (
    <>
      <rect className="pnl" x="20" y="18" width="280" height="164" rx="12" />
      <rect className="acc" x="34" y="32" width="34" height="16" rx="8" />
      <text className="tx-a" x="51" y="43.5" textAnchor="middle" fontSize="10">POST</text>
      <text className="tx-b" x="76" y="44" fontSize="11">/api/orders</text>
      <path className="ln" d="M20 62 H300" />
      <text className="tx" x="34" y="84">{"{"}</text>
      <text className="tx" x="48" y="100">"items": 3,</text>
      <text className="tx" x="48" y="116">"auth": "Bearer ••••",</text>
      <text className="tx" x="48" y="132">"status": <tspan className="tx-acc">"PLACED"</tspan></text>
      <text className="tx" x="34" y="148">{"}"}</text>
      <rect className="soft" x="34" y="156" width="64" height="16" rx="8" />
      <text className="tx-b" x="66" y="167.5" textAnchor="middle" fontSize="10">200 OK</text>
      <g transform="translate(236 96)">
        <path className="acc-s" d="M0 0 h8 l8 34 h34 l6 -24 H12" strokeLinecap="round" strokeLinejoin="round" />
        <circle className="ink" cx="22" cy="46" r="4" />
        <circle className="ink" cx="46" cy="46" r="4" />
      </g>
    </>
  ),

  "Lost-Found": () => (
    <>
      <rect className="soft" x="20" y="14" width="280" height="172" rx="12" />
      <path className="ln" d="M20 62 H300 M20 110 H300 M20 158 H300 M90 14 V186 M160 14 V186 M230 14 V186" opacity=".6" />
      <path className="ln" d="M20 140 C90 100 130 160 200 110 S280 80 300 90" />
      <g transform="translate(176 40)">
        <path className="acc" d="M16 0 C25 0 32 7 32 16 C32 28 16 44 16 44 C16 44 0 28 0 16 C0 7 7 0 16 0 Z" />
        <circle className="pin-dot" cx="16" cy="16" r="6" />
      </g>
      <rect className="pnl" x="36" y="28" width="86" height="40" rx="9" />
      <rect className="ink" x="46" y="38" width="34" height="12" rx="6" opacity=".75" />
      <text className="tx-p" x="63" y="47" textAnchor="middle" fontSize="8">LOST</text>
      <rect className="soft" x="46" y="56" width="60" height="5" rx="2.5" />
      <rect className="pnl" x="198" y="128" width="86" height="40" rx="9" />
      <rect className="acc" x="208" y="138" width="38" height="12" rx="6" />
      <text className="tx-a" x="227" y="147" textAnchor="middle" fontSize="8">FOUND</text>
      <rect className="soft" x="208" y="156" width="60" height="5" rx="2.5" />
    </>
  ),

  "Pacman-Search": () => (
    <>
      <path className="ln" d="M24 30 H296 V170 H24 Z" />
      <path className="ln" d="M96 30 V84 M96 116 V170 M170 56 V144 M236 30 V84 M236 116 V170" strokeWidth="6" strokeLinecap="round" opacity=".55" />
      <path className="acc-s" d="M62 100 H132 V70 H204 V100 H262" strokeDasharray="5 6" />
      {[132, 168, 204].map((x, i) => (
        <circle key={i} className="ink" cx={x} cy={i === 1 ? 70 : i === 0 ? 85 : 85} r="3" opacity=".35" />
      ))}
      <path className="acc" d="M56 100 L70 90 A16 16 0 1 0 70 110 Z" />
      <path className="ink" d="M250 118 V100 a14 14 0 0 1 28 0 V118 l-5-5 -4.5 5 -4.5-5 -4.5 5 -4.5-5 z" opacity=".8" />
      <circle className="pin-dot" cx="258" cy="101" r="3" />
      <circle className="pin-dot" cx="270" cy="101" r="3" />
      <text className="tx" x="24" y="190">search algorithms</text>
    </>
  ),
};

export default function Art({ id }) {
  const Draw = ART[id];
  if (!Draw) return null;
  return (
    <svg className="art-svg" viewBox="0 0 320 200" aria-hidden="true" focusable="false">
      <Draw />
    </svg>
  );
}
