import { useMemo, useRef, useState } from "react";

const statusConfig = {
  idle: {
    title: "Drop your CSV here",
    detail: "Drag and drop a file or browse from your device.",
    accent: "text-slate-300",
  },
  parsing: {
    title: "Parsing dataset",
    detail: "Reading rows and preparing visual insights.",
    accent: "text-brand-200",
  },
  success: {
    title: "Upload complete",
    detail: "Your dataset is ready for exploration.",
    accent: "text-emerald-300",
  },
  error: {
    title: "Upload failed",
    detail: "Please provide a valid CSV file with headers.",
    accent: "text-rose-300",
  },
};

function UploadZone({ fileName, status, error, onFileSelect }) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef(null);

  const currentStatus = useMemo(() => statusConfig[status] ?? statusConfig.idle, [status]);

  const submitFile = async (file) => {
    if (!file) {
      return;
    }

    if (!file.name.toLowerCase().endsWith(".csv")) {
      await onFileSelect(null);
      return;
    }

    await onFileSelect(file);
  };

  const onDrop = async (event) => {
    event.preventDefault();
    setIsDragging(false);
    await submitFile(event.dataTransfer.files?.[0]);
  };

  const onInputChange = async (event) => {
    await submitFile(event.target.files?.[0]);
    event.target.value = "";
  };

  return (
    <section className="section-shell overflow-hidden p-6 sm:p-8">
      <div
        onDragEnter={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={(event) => {
          event.preventDefault();
          if (event.currentTarget.contains(event.relatedTarget)) {
            return;
          }
          setIsDragging(false);
        }}
        onDragOver={(event) => event.preventDefault()}
        onDrop={onDrop}
        className={`rounded-[1.75rem] border border-dashed p-6 transition duration-300 sm:p-10 ${
          isDragging
            ? "border-brand-300 bg-brand-500/10"
            : "border-white/10 bg-slate-950/50 hover:border-brand-400/40 hover:bg-white/5"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".csv,text/csv"
          className="hidden"
          onChange={onInputChange}
        />

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-brand-200">Upload Dataset</p>
            <h2 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
              {currentStatus.title}
            </h2>
            <p className={`mt-3 text-sm leading-7 ${currentStatus.accent}`}>
              {status === "error" && error ? error : currentStatus.detail}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="inline-flex h-12 items-center justify-center rounded-full bg-brand-500 px-6 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-brand-400"
              >
                Choose CSV
              </button>
              <div className="inline-flex h-12 items-center rounded-full border border-white/10 bg-white/5 px-5 text-sm text-slate-300">
                {fileName ? `Loaded: ${fileName}` : "Supports .csv files only"}
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-white">Workflow</p>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.18em] text-slate-300">
                Client-side
              </span>
            </div>

            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                1. Parse CSV headers and rows with PapaParse
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                2. Detect numeric, categorical, and date-compatible columns
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                3. Render charts, preview records, and selection controls instantly
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default UploadZone;
