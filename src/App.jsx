import { startTransition, useDeferredValue, useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import UploadZone from "./components/UploadZone";
import DataTable from "./components/DataTable";
import ChartCard from "./components/ChartCard";
import DataBarChart from "./components/charts/BarChart";
import Histogram from "./components/charts/Histogram";
import ScatterPlotChart from "./components/charts/ScatterPlot";
import BoxPlot from "./components/charts/BoxPlot";
import AreaTrendChart from "./components/charts/AreaChart";
import { parseCsvFile } from "./utils/csvParser";
import {
  buildAreaChartData,
  buildBarChartData,
  buildBoxPlotStats,
  buildHistogramData,
  buildScatterData,
  getColumnMeta,
  getDefaultSelections,
  getPreviewRows,
  getSummaryMetrics,
} from "./utils/dataHelpers";

const EmptyState = () => (
  <div className="section-shell overflow-hidden p-8 md:p-10">
    <div className="rounded-3xl border border-dashed border-white/10 bg-slate-950/40 p-10 text-center">
      <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-500/15 text-brand-200">
        <span className="text-2xl font-semibold">+</span>
      </div>
      <h2 className="text-2xl font-semibold text-white">Upload a CSV to unlock instant insights</h2>
      <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-300">
        DataViz reads your file in the browser, detects numeric and categorical fields,
        and turns them into charts built for fast exploration.
      </p>
    </div>
  </div>
);

const MetricCard = ({ label, value }) => (
  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{label}</p>
    <p className="mt-3 text-2xl font-semibold text-white">{value}</p>
  </div>
);

const SelectField = ({ label, value, options, onChange }) => (
  <label className="flex min-w-[140px] flex-col gap-2 text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
    {label}
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="field-shell h-11 px-3"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value} className="bg-slate-900 text-slate-100">
          {option.label}
        </option>
      ))}
    </select>
  </label>
);

function App() {
  const [rows, setRows] = useState([]);
  const [columns, setColumns] = useState([]);
  const [fileName, setFileName] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [controls, setControls] = useState(null);

  const deferredRows = useDeferredValue(rows);
  const columnMeta = useMemo(() => getColumnMeta(deferredRows, columns), [columns, deferredRows]);
  const defaults = useMemo(() => getDefaultSelections(columnMeta), [columnMeta]);

  const mergedControls = useMemo(() => {
    if (!defaults) {
      return null;
    }

    return {
      ...defaults,
      ...controls,
    };
  }, [controls, defaults]);

  const summaryMetrics = useMemo(
    () => getSummaryMetrics(deferredRows, columnMeta),
    [columnMeta, deferredRows]
  );
  const previewRows = useMemo(() => getPreviewRows(deferredRows), [deferredRows]);

  const barChartData = useMemo(() => {
    if (!mergedControls?.barX || !mergedControls?.barY) {
      return [];
    }
    return buildBarChartData(deferredRows, mergedControls.barX, mergedControls.barY);
  }, [deferredRows, mergedControls]);

  const histogramData = useMemo(() => {
    if (!mergedControls?.histogramField) {
      return [];
    }
    return buildHistogramData(deferredRows, mergedControls.histogramField);
  }, [deferredRows, mergedControls]);

  const scatterData = useMemo(() => {
    if (!mergedControls?.scatterX || !mergedControls?.scatterY) {
      return [];
    }
    return buildScatterData(deferredRows, mergedControls.scatterX, mergedControls.scatterY);
  }, [deferredRows, mergedControls]);

  const boxPlotData = useMemo(() => {
    if (!mergedControls?.boxField) {
      return null;
    }
    return buildBoxPlotStats(deferredRows, mergedControls.boxField);
  }, [deferredRows, mergedControls]);

  const areaChartData = useMemo(() => {
    if (!mergedControls?.areaX || !mergedControls?.areaY) {
      return [];
    }
    return buildAreaChartData(deferredRows, mergedControls.areaX, mergedControls.areaY);
  }, [deferredRows, mergedControls]);

  const axisOptions = useMemo(
    () => columns.map((column) => ({ label: column, value: column })),
    [columns]
  );
  const numericOptions = useMemo(
    () =>
      columnMeta
        .filter((column) => column.kind === "numeric")
        .map((column) => ({ label: column.name, value: column.name })),
    [columnMeta]
  );
  const categoricalOptions = useMemo(
    () =>
      columnMeta
        .filter((column) => column.kind === "categorical" || column.kind === "date")
        .map((column) => ({ label: column.name, value: column.name })),
    [columnMeta]
  );
  const areaXOptions = useMemo(() => {
    const options = axisOptions.slice();
    options.unshift({ label: "Row Order", value: "__index" });
    return options;
  }, [axisOptions]);

  const updateControl = (key, value) => {
    setControls((current) => ({
      ...(current ?? {}),
      [key]: value,
    }));
  };

  const handleFileSelect = async (file) => {
    if (!file) {
      setStatus("error");
      setError("Please upload a valid .csv file.");
      return;
    }

    setStatus("parsing");
    setError("");

    try {
      const result = await parseCsvFile(file);
      const nextMeta = getColumnMeta(result.rows, result.columns);
      const nextDefaults = getDefaultSelections(nextMeta);

      startTransition(() => {
        setRows(result.rows);
        setColumns(result.columns);
        setControls(nextDefaults);
        setFileName(file.name);
        setStatus("success");
      });
    } catch (parseError) {
      setStatus("error");
      setError(parseError.message || "Unable to parse CSV file.");
    }
  };

  const hasData = rows.length > 0 && columns.length > 0;

  return (
    <div className="min-h-screen text-slate-100">
      <Navbar />

      <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 pb-16 pt-24 sm:px-6 lg:px-8">
        <section id="dashboard" className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/55 px-6 py-8 shadow-glow sm:px-8 lg:px-10">
          <div className="absolute inset-0 bg-grid bg-[size:24px_24px] opacity-40" />
          <div className="absolute -left-16 top-8 h-40 w-40 rounded-full bg-accent-500/10 blur-3xl" />
          <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-brand-500/20 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-[1.3fr_0.8fr] lg:items-end">
            <div className="space-y-5">
              <p className="inline-flex rounded-full border border-brand-400/30 bg-brand-400/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-brand-100">
                CSV to Insights
              </p>
              <div className="space-y-4">
                <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  Discover patterns, outliers, and trends from raw data in seconds.
                </h1>
                <p className="max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                  Upload a CSV, preview clean records, and explore bar, histogram, scatter,
                  box plot, and trend visualizations in a polished responsive dashboard.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              <MetricCard label="Rows" value={summaryMetrics.rows} />
              <MetricCard label="Columns" value={summaryMetrics.columns} />
              <MetricCard label="Numeric Fields" value={summaryMetrics.numericColumns} />
            </div>
          </div>
        </section>

        <UploadZone
          fileName={fileName}
          status={status}
          error={error}
          onFileSelect={handleFileSelect}
        />

        {!hasData ? (
          <EmptyState />
        ) : (
          <>
            <DataTable columns={columns} rows={previewRows} totalRows={rows.length} />

            <section id="features" className="grid gap-6 md:grid-cols-2">
              <ChartCard
                title="Category Performance"
                subtitle="Average numeric value grouped by category"
                controls={
                  <>
                    <SelectField
                      label="X-axis"
                      value={mergedControls?.barX ?? ""}
                      options={categoricalOptions}
                      onChange={(value) => updateControl("barX", value)}
                    />
                    <SelectField
                      label="Y-axis"
                      value={mergedControls?.barY ?? ""}
                      options={numericOptions}
                      onChange={(value) => updateControl("barY", value)}
                    />
                  </>
                }
              >
                <DataBarChart data={barChartData} xKey={mergedControls?.barX} yKey={mergedControls?.barY} />
              </ChartCard>

              <ChartCard
                title="Distribution Histogram"
                subtitle="Manual bins for numeric frequency analysis"
                controls={
                  <SelectField
                    label="Numeric field"
                    value={mergedControls?.histogramField ?? ""}
                    options={numericOptions}
                    onChange={(value) => updateControl("histogramField", value)}
                  />
                }
              >
                <Histogram data={histogramData} dataKey="count" />
              </ChartCard>

              <ChartCard
                title="Correlation Scatter"
                subtitle="Explore relationships between numeric variables"
                controls={
                  <>
                    <SelectField
                      label="X-axis"
                      value={mergedControls?.scatterX ?? ""}
                      options={numericOptions}
                      onChange={(value) => updateControl("scatterX", value)}
                    />
                    <SelectField
                      label="Y-axis"
                      value={mergedControls?.scatterY ?? ""}
                      options={numericOptions}
                      onChange={(value) => updateControl("scatterY", value)}
                    />
                  </>
                }
              >
                <ScatterPlotChart
                  data={scatterData}
                  xKey={mergedControls?.scatterX}
                  yKey={mergedControls?.scatterY}
                />
              </ChartCard>

              <ChartCard
                title="Box Plot Summary"
                subtitle="Quartiles, whiskers, and outlier detection"
                controls={
                  <SelectField
                    label="Numeric field"
                    value={mergedControls?.boxField ?? ""}
                    options={numericOptions}
                    onChange={(value) => updateControl("boxField", value)}
                  />
                }
              >
                <BoxPlot data={boxPlotData} label={mergedControls?.boxField} />
              </ChartCard>

              <ChartCard
                title="Area Trend"
                subtitle="Trend view across row order, dates, or categories"
                className="md:col-span-2"
                controls={
                  <>
                    <SelectField
                      label="X-axis"
                      value={mergedControls?.areaX ?? ""}
                      options={areaXOptions}
                      onChange={(value) => updateControl("areaX", value)}
                    />
                    <SelectField
                      label="Y-axis"
                      value={mergedControls?.areaY ?? ""}
                      options={numericOptions}
                      onChange={(value) => updateControl("areaY", value)}
                    />
                  </>
                }
              >
                <AreaTrendChart data={areaChartData} xKey="label" yKey="value" />
              </ChartCard>
            </section>
          </>
        )}

        <section id="contact" className="section-shell overflow-hidden px-6 py-8 sm:px-8">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-brand-200">Need a richer analytics flow?</p>
              <h2 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
                Build on this dashboard and turn ad hoc CSV exploration into a repeatable product workflow.
              </h2>
            </div>
            <a
              href="mailto:hello@dataviz.app"
              className="inline-flex h-12 items-center justify-center rounded-full bg-brand-500 px-6 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-brand-400"
            >
              Contact Sales
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
