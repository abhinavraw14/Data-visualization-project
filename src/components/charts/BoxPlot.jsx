function BoxPlot({ data, label }) {
  if (!data || !Number.isFinite(data.min)) {
    return (
      <div className="flex h-full items-center justify-center rounded-3xl border border-dashed border-white/10 bg-slate-950/40 text-sm text-slate-400">
        Choose a numeric column to inspect quartiles and outliers.
      </div>
    );
  }

  const width = 880;
  const height = 320;
  const margin = { top: 40, right: 30, bottom: 60, left: 30 };
  const range = Math.max(data.max - data.min, 1);
  const innerWidth = width - margin.left - margin.right;
  const centerY = height / 2;
  const boxHeight = 80;
  const scaleX = (value) => margin.left + ((value - data.min) / range) * innerWidth;
  const q1X = scaleX(data.q1);
  const q3X = scaleX(data.q3);
  const medianX = scaleX(data.median);
  const minX = scaleX(data.whiskerLow);
  const maxX = scaleX(data.whiskerHigh);
  const ticks = [data.min, data.q1, data.median, data.q3, data.max];

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="grid gap-3 sm:grid-cols-5">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-300">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Min</p>
          <p className="mt-2 font-semibold text-white">{data.min.toFixed(2)}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-300">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Q1</p>
          <p className="mt-2 font-semibold text-white">{data.q1.toFixed(2)}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-300">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Median</p>
          <p className="mt-2 font-semibold text-white">{data.median.toFixed(2)}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-300">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Q3</p>
          <p className="mt-2 font-semibold text-white">{data.q3.toFixed(2)}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-300">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Max</p>
          <p className="mt-2 font-semibold text-white">{data.max.toFixed(2)}</p>
        </div>
      </div>

      <div className="h-full rounded-3xl border border-white/10 bg-slate-950/40 p-4">
        <svg viewBox={`0 0 ${width} ${height}`} className="h-full w-full">
          <line x1={minX} x2={maxX} y1={centerY} y2={centerY} stroke="#94a3b8" strokeWidth="2" />
          <line x1={minX} x2={minX} y1={centerY - 26} y2={centerY + 26} stroke="#94a3b8" strokeWidth="3" />
          <line x1={maxX} x2={maxX} y1={centerY - 26} y2={centerY + 26} stroke="#94a3b8" strokeWidth="3" />
          <rect
            x={q1X}
            y={centerY - boxHeight / 2}
            width={Math.max(q3X - q1X, 2)}
            height={boxHeight}
            rx="18"
            fill="rgba(47, 99, 245, 0.28)"
            stroke="#5ea0ff"
            strokeWidth="2"
          />
          <line x1={medianX} x2={medianX} y1={centerY - boxHeight / 2} y2={centerY + boxHeight / 2} stroke="#2dd4bf" strokeWidth="4" />
          {data.outliers.map((outlier, index) => (
            <circle key={`${outlier}-${index}`} cx={scaleX(outlier)} cy={centerY} r="7" fill="#fb7185" opacity="0.95" />
          ))}
          {ticks.map((tick) => {
            const x = scaleX(tick);
            return (
              <g key={tick}>
                <line x1={x} x2={x} y1={height - 56} y2={height - 48} stroke="#64748b" strokeWidth="2" />
                <text x={x} y={height - 24} textAnchor="middle" fill="#cbd5e1" fontSize="12">
                  {tick.toFixed(1)}
                </text>
              </g>
            );
          })}
          <text x={margin.left} y={28} fill="#ffffff" fontSize="16" fontWeight="600">
            {label}
          </text>
        </svg>
      </div>
    </div>
  );
}

export default BoxPlot;
