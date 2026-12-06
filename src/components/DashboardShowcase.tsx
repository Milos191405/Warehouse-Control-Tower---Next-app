"use client";

import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  CheckCircle2,
  Lightbulb,
  ImageOff,
} from "lucide-react";
import { DASHBOARD_PAGES, type DashboardPage } from "@/data/projectData";

const toneText: Record<string, string> = {
  emerald: "text-emerald-400",
  cyan: "text-sky-400",
  amber: "text-amber-400",
  coral: "text-red-400",
  slate: "text-slate-100",
};

export default function DashboardShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [missingImages, setMissingImages] = useState<Record<string, boolean>>({});

  const page: DashboardPage = DASHBOARD_PAGES[activeIdx];
  const isMissing = !!missingImages[page.code];

  const handlePrev = () =>
    setActiveIdx((prev) => (prev === 0 ? DASHBOARD_PAGES.length - 1 : prev - 1));
  const handleNext = () =>
    setActiveIdx((prev) => (prev === DASHBOARD_PAGES.length - 1 ? 0 : prev + 1));

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="showcase" className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Interactive 10-Page Tour
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
            Explore the Power BI Control Tower
          </h2>
          <p className="mt-2 max-w-2xl text-slate-400">
            Navigate all ten interconnected pages just like inside Power BI Desktop. Click any screenshot to inspect it full-screen.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            aria-label="Previous page"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-ct-border bg-ct-card text-slate-200 transition hover:border-emerald-500/60 hover:text-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="min-w-[74px] text-center text-sm font-medium text-slate-300">
            {page.code} / 10
          </span>
          <button
            onClick={handleNext}
            aria-label="Next page"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-ct-border bg-ct-card text-slate-200 transition hover:border-emerald-500/60 hover:text-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Control Tower Frame */}
      <div className="overflow-hidden rounded-2xl border border-ct-border bg-[#0E131B] shadow-2xl shadow-black/50">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Navigation Rail (Mirrors Power BI UI) */}
          <aside className="border-b border-ct-border bg-[#0B1018] p-4 lg:col-span-3 lg:border-b-0 lg:border-r">
            <div className="mb-4 px-2">
              <div className="text-xs font-bold tracking-widest text-white">WAREHOUSE</div>
              <div className="text-[11px] font-semibold tracking-wider text-emerald-400">
                CONTROL TOWER
              </div>
            </div>

            <nav className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-1">
              {DASHBOARD_PAGES.map((item, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={item.code}
                    onClick={() => setActiveIdx(idx)}
                    className={`flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left text-xs font-medium transition ${
                      active
                        ? "border-emerald-500/70 bg-[#113128] text-white shadow-sm"
                        : "border-transparent bg-ct-card/50 text-slate-400 hover:border-ct-border hover:bg-ct-card hover:text-slate-200"
                    }`}
                  >
                    <span
                      className={`inline-flex h-5 w-6 shrink-0 items-center justify-center rounded text-[11px] font-bold ${
                        active
                          ? "bg-emerald-500/20 text-emerald-300"
                          : "bg-slate-800 text-slate-400"
                      }`}
                    >
                      {item.code}
                    </span>
                    <span className="truncate">{item.title}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Main Preview Area */}
          <div className="p-5 md:p-6 lg:col-span-9">
            {/* Page Header */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-11 items-center justify-center rounded-lg border border-emerald-500 bg-[#0F2B24] text-sm font-bold text-emerald-400">
                  {page.code}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-white md:text-xl">{page.title}</h3>
                  <p className="text-xs text-slate-400 md:text-sm">{page.subtitle}</p>
                </div>
              </div>
              {!isMissing && (
                <button
                  onClick={() => setLightboxOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-ct-border bg-ct-card px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-emerald-500/60 hover:text-white"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  Full Screen
                </button>
              )}
            </div>

            {/* Screenshot Viewport (16:9) */}
            <div className="group relative aspect-video w-full overflow-hidden rounded-xl border border-ct-border bg-[#111620]">
              {/* Left / Right Overlay Arrows */}
              <button
                onClick={handlePrev}
                aria-label="Previous dashboard page"
                className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-slate-600/80 bg-[#0B0F17]/80 text-white shadow-lg backdrop-blur-sm transition hover:scale-105 hover:border-emerald-400 hover:bg-emerald-600/90"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next dashboard page"
                className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-slate-600/80 bg-[#0B0F17]/80 text-white shadow-lg backdrop-blur-sm transition hover:scale-105 hover:border-emerald-400 hover:bg-emerald-600/90"
              >
                <ChevronRight className="h-6 w-6" />
              </button>

              {!isMissing ? (
                <>
                  <img
                    src={page.image}
                    alt={`${page.code} ${page.title} Power BI Dashboard`}
                    onClick={() => setLightboxOpen(true)}
                    onError={() =>
                      setMissingImages((prev) => ({ ...prev, [page.code]: true }))
                    }
                    className="h-full w-full cursor-zoom-in object-cover transition duration-300 group-hover:scale-[1.01]"
                  />
                  <div className="pointer-events-none absolute bottom-3 right-3 rounded-md bg-black/70 px-2.5 py-1 text-[11px] font-medium text-slate-200 opacity-0 backdrop-blur transition group-hover:opacity-100">
                    Click to zoom
                  </div>
                </>
              ) : (
                <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-ct-border bg-ct-card text-emerald-400">
                    <ImageOff className="h-6 w-6" />
                  </div>
                  <p className="text-sm font-semibold text-white">
                    Drop Power BI Screenshot at{" "}
                    <code className="rounded bg-slate-800 px-2 py-0.5 text-emerald-300">
                      public/screenshots/{page.code}.png
                    </code>
                  </p>
                  <p className="mt-1.5 max-w-md text-xs text-slate-400">
                    Export a 1920×1080 screenshot of <strong className="text-slate-200">{page.code} {page.title}</strong> from Power BI Desktop and place it in the screenshots folder — it will appear here automatically.
                  </p>
                </div>
              )}
            </div>

            {/* KPI Strip */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {page.kpis.map((k) => (
                <div
                  key={k.label}
                  className="rounded-xl border border-ct-border bg-ct-card px-3.5 py-3"
                >
                  <div className="text-[11px] font-medium text-slate-400">{k.label}</div>
                  <div
                    className={`mt-1 text-base font-bold md:text-lg ${
                      toneText[k.tone ?? "slate"]
                    }`}
                  >
                    {k.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Business Question + Insight + Highlights */}
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-ct-border bg-ct-card/70 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-400">
                  <Lightbulb className="h-4 w-4" />
                  Business Question & Insight
                </div>
                <p className="mt-2 text-sm font-medium text-white">{page.question}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{page.insight}</p>
              </div>

              <div className="rounded-xl border border-ct-border bg-ct-card/70 p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  Key Visuals & Capabilities
                </div>
                <ul className="mt-2.5 space-y-1.5">
                  {page.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && !isMissing && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <button
            onClick={() => setLightboxOpen(false)}
            aria-label="Close fullscreen preview"
            className="absolute right-5 top-5 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-white hover:border-emerald-500"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Previous fullscreen page"
            className="absolute left-5 top-1/2 z-20 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-slate-600 bg-slate-900/90 text-white shadow-xl transition hover:scale-105 hover:border-emerald-400 hover:bg-emerald-600"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Next fullscreen page"
            className="absolute right-5 top-1/2 z-20 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-slate-600 bg-slate-900/90 text-white shadow-xl transition hover:scale-105 hover:border-emerald-400 hover:bg-emerald-600"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex flex-col items-center gap-3"
          >
            <img
              src={page.image}
              alt={`${page.code} ${page.title} Fullscreen`}
              className="max-h-[85vh] max-w-[90vw] rounded-xl border border-ct-border object-contain shadow-2xl"
            />
            <div className="rounded-full border border-ct-border bg-[#0E131B]/90 px-4 py-1.5 text-xs font-semibold text-slate-200">
              <span className="text-emerald-400">{page.code}</span> · {page.title}{" "}
              <span className="text-slate-400">({activeIdx + 1} / {DASHBOARD_PAGES.length})</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
