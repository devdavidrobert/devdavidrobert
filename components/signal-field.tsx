const divisions = 30;

function point(u: number, v: number) {
  const peak = (x: number, y: number, spread: number) =>
    Math.exp(-((u - x) ** 2 + (v - y) ** 2) / spread);
  const height = 0.95 * peak(-0.18, 0.06, 0.22)
    + 0.58 * peak(0.65, -0.55, 0.18)
    + 0.10 * Math.sin(5 * u + 3 * v) * Math.cos(3 * v);
  return [260 + (u - v) * 111, 225 + (u + v) * 43 - height * 110];
}

function line(fixed: number, alongU: boolean) {
  return Array.from({ length: 49 }, (_, index) => {
    const moving = -1 + (index / 48) * 2;
    const [x, y] = alongU ? point(moving, fixed) : point(fixed, moving);
    return `${index === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
  }).join(" ");
}

export default function SignalField() {
  const markers = [[-0.18, 0.06], [0.65, -0.55], [-0.68, 0.55]];
  return (
    <div className="signal-panel" aria-hidden="true">
      <div className="signal-top"><span><i /> Signal field</span><span>FIG. 01</span></div>
      <svg className="signal-graphic" viewBox="0 0 520 360" fill="none">
        <defs>
          <linearGradient id="mesh-ink" x1="60" y1="310" x2="450" y2="80" gradientUnits="userSpaceOnUse">
            <stop stopColor="#087581" stopOpacity=".45" />
            <stop offset=".48" stopColor="#35e6ef" stopOpacity=".95" />
            <stop offset="1" stopColor="#67f6ff" stopOpacity=".7" />
          </linearGradient>
          <radialGradient id="marker-glow">
            <stop stopColor="#a5ffff" stopOpacity=".7" />
            <stop offset="1" stopColor="#35e6ef" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g className="signal-guides" strokeDasharray="3 5">
          <path d="M38 264 260 350 482 264M38 264 260 178 482 264M149 307 371 221M149 221 371 307" />
          <path d="M260 350V35M38 264V194M482 264V194" />
        </g>
        <g stroke="url(#mesh-ink)" strokeWidth="1.05" strokeLinejoin="round">
          {Array.from({ length: divisions + 1 }, (_, index) => {
            const fixed = -1 + (index / divisions) * 2;
            return <g key={index}><path d={line(fixed, true)} /><path d={line(fixed, false)} opacity=".75" /></g>;
          })}
        </g>
        {markers.map(([u, v], index) => {
          const [x, y] = point(u, v);
          return <g key={index} className="signal-marker" style={{ animationDelay: `${index * 0.8}s` }}>
            <circle cx={x} cy={y} r="18" fill="url(#marker-glow)" />
            <circle cx={x} cy={y} r="5" stroke="#66f6ff" strokeWidth="1" />
            <circle cx={x} cy={y} r="2.4" fill="#c4ffff" />
          </g>;
        })}
      </svg>
      <div className="signal-bottom"><span>PROCEDURAL SURFACE</span><span className="signal-axis">X <b /> Y <b /> Z</span></div>
    </div>
  );
}
