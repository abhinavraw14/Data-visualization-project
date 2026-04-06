import {
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts";

function ScatterPlotChart({ data, xKey, yKey }) {
  if (!data?.length || !xKey || !yKey) {
    return (
      <div className="flex h-full items-center justify-center rounded-3xl border border-dashed border-white/10 bg-slate-950/40 text-sm text-slate-400">
        Choose two numeric columns to compare correlation.
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ScatterChart margin={{ top: 12, right: 12, left: 0, bottom: 16 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.18)" />
        <XAxis
          type="number"
          dataKey={xKey}
          name={xKey}
          tick={{ fill: "#cbd5e1", fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          type="number"
          dataKey={yKey}
          name={yKey}
          tick={{ fill: "#cbd5e1", fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />
        <ZAxis type="number" range={[60, 120]} />
        <Tooltip
          cursor={{ strokeDasharray: "3 3" }}
          contentStyle={{
            backgroundColor: "rgba(15, 23, 42, 0.96)",
            border: "1px solid rgba(148, 163, 184, 0.18)",
            borderRadius: "16px",
          }}
        />
        <Legend wrapperStyle={{ color: "#cbd5e1" }} />
        <Scatter name="Records" data={data} fill="#38bdf8" />
      </ScatterChart>
    </ResponsiveContainer>
  );
}

export default ScatterPlotChart;
