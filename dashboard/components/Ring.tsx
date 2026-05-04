"use client";

type RingProps = {
  value: number;
  max: number;
  size?: number;
  stroke?: number;
  color?: string;
  label?: string;
  sublabel?: string;
};

export function Ring({
  value,
  max,
  size = 76,
  stroke = 6,
  color = "var(--color-accent-bright)",
  label,
  sublabel,
}: RingProps) {
  const r = size / 2 - stroke;
  const circ = 2 * Math.PI * r;
  const pct = Math.min(value / max, 1);
  const dash = pct * circ;
  const cx = size / 2;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ position: "absolute" }}>
        <circle cx={cx} cy={cx} r={r} stroke="rgba(255,255,255,0.06)" strokeWidth={stroke} fill="none" />
        <circle
          cx={cx} cy={cx} r={r}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
          transform={`rotate(-90 ${cx} ${cx})`}
          style={{}}
        />
      </svg>
      <div className="relative z-10 flex flex-col items-center justify-center">
        {label && (
          <span className="text-[var(--color-fg)] font-semibold tnum leading-none"
            style={{ fontSize: size * 0.19 }}>
            {label}
          </span>
        )}
        {sublabel && (
          <span className="text-[var(--color-fg-dim)] uppercase tracking-[0.08em]"
            style={{ fontSize: size * 0.11 }}>
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
}
