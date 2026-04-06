import { useState } from "react";

function ChartCard({ title, subtitle, controls, children, className = "" }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const content = (
    <div className="flex h-full flex-col rounded-[1.75rem] border border-white/10 bg-slate-900/70">
      <div className="flex flex-col gap-4 border-b border-white/10 px-5 py-5 sm:px-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold text-white">{title}</h3>
            <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded((current) => !current)}
            className="inline-flex h-10 items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 text-sm font-medium text-slate-200 transition duration-200 hover:bg-white/10 hover:text-white"
          >
            {isExpanded ? "Exit Fullscreen" : "Fullscreen"}
          </button>
        </div>

        {controls ? <div className="flex flex-wrap gap-3">{controls}</div> : null}
      </div>

      <div className="min-h-[320px] flex-1 p-4 sm:p-6">{children}</div>
    </div>
  );

  return (
    <>
      <article className={className}>{content}</article>
      {isExpanded ? (
        <div className="fixed inset-0 z-[60] bg-slate-950/90 p-4 backdrop-blur-xl sm:p-8">
          <div className="mx-auto h-full max-w-7xl">{content}</div>
        </div>
      ) : null}
    </>
  );
}

export default ChartCard;
