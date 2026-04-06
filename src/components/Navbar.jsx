import { useState } from "react";

const navLinks = [
  { label: "Dashboard", href: "#dashboard" },
  { label: "Features", href: "#features" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <nav className="glass-panel rounded-full px-4 py-3 shadow-2xl shadow-slate-950/20">
          <div className="flex items-center justify-between gap-4">
            <a href="#dashboard" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-accent-400 text-base font-bold text-white">
                D
              </div>
              <div>
                <span className="block text-base font-semibold tracking-wide text-white">DataViz</span>
                <span className="block text-[11px] uppercase tracking-[0.24em] text-slate-400">
                  Discovery Cloud
                </span>
              </div>
            </a>

            <div className="hidden items-center gap-2 md:flex">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition duration-200 hover:bg-white/10 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="hidden items-center gap-3 md:flex">
              <button className="inline-flex h-11 items-center justify-center rounded-full bg-white/10 px-5 text-sm font-medium text-white transition duration-200 hover:bg-white/15">
                Sign In
              </button>
              <button className="inline-flex h-11 items-center justify-center rounded-full bg-brand-500 px-5 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-brand-400">
                Create
              </button>
            </div>

            <button
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={isOpen}
              onClick={() => setIsOpen((current) => !current)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition duration-200 hover:bg-white/10 md:hidden"
            >
              <span className="flex flex-col gap-1.5">
                <span className={`h-0.5 w-5 rounded-full bg-current transition ${isOpen ? "translate-y-2 rotate-45" : ""}`} />
                <span className={`h-0.5 w-5 rounded-full bg-current transition ${isOpen ? "opacity-0" : ""}`} />
                <span className={`h-0.5 w-5 rounded-full bg-current transition ${isOpen ? "-translate-y-2 -rotate-45" : ""}`} />
              </span>
            </button>
          </div>

          {isOpen ? (
            <div className="mt-4 space-y-3 rounded-3xl border border-white/10 bg-slate-950/80 p-4 md:hidden">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 transition duration-200 hover:bg-white/10 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <button className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-full bg-brand-500 px-5 text-sm font-semibold text-white transition duration-200 hover:bg-brand-400">
                Create
              </button>
            </div>
          ) : null}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
