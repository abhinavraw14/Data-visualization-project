import {
  Bar,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  BarChart as RechartsBarChart,
} from "recharts";

function EmptyChart() {
  return (
    <div className="flex h-full items-center justify-center rounded-3xl border border-dashed border-white/10 bg-slate-950/40 text-sm text-slate-400">
      Select a categorical and numeric column to render this chart.
    </div>
  );
}

function DataBarChart({ data, xKey, yKey }) {
  if (!data?.length || !xKey || !yKey) {
    return <EmptyChart />;
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <RechartsBarChart data={data} margin={{ top: 12, right: 12, left: 0, bottom: 16 }}>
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
        <Bar dataKey={yKey} fill="#2f63f5" radius={[10, 10, 0, 0]} />
      </RechartsBarChart>
    </ResponsiveContainer>
  );
}

export default DataBarChart;
