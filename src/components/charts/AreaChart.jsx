import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function AreaTrendChart({ data, xKey, yKey }) {
  if (!data?.length) {
    return (
      <div className="flex h-full items-center justify-center rounded-3xl border border-dashed border-white/10 bg-slate-950/40 text-sm text-slate-400">
        Select fields to render a trend view.
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 12, right: 12, left: 0, bottom: 16 }}>
        <defs>
          <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#2f63f5" stopOpacity={0.65} />
            <stop offset="95%" stopColor="#2f63f5" stopOpacity={0.06} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.18)" />
        <XAxis dataKey={xKey} tick={{ fill: "#cbd5e1", fontSize: 12 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: "#cbd5e1", fontSize: 12 }} axisLine={false} tickLine={false} />
        <Tooltip
          contentStyle={{
            backgroundColor: "rgba(15, 23, 42, 0.96)",
            border: "1px solid rgba(148, 163, 184, 0.18)",
            borderRadius: "16px",
          }}
        />
        <Area type="monotone" dataKey={yKey} stroke="#60a5fa" fill="url(#areaFill)" strokeWidth={3} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export default AreaTrendChart;
