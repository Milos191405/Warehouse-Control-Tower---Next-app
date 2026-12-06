import {
  Activity,
  ArrowRight,
  Database,
  Layers,
  ShieldCheck,
  BarChart3,
  Github,
  Cpu,
} from "lucide-react";
import DashboardShowcase from "@/components/DashboardShowcase";
import {
  AUTHOR_NAME,
  AUTHOR_WEBSITE,
  GITHUB_REPO,
  HERO_METRICS,
  PIPELINE_STAGES,
  KEY_FINDINGS,
  TECH_STACK,
} from "@/data/projectData";

const metricTone: Record<string, string> = {
  cyan: "border-sky-500/40 bg-sky-500/5 text-sky-400",
  emerald: "border-emerald-500/40 bg-emerald-500/5 text-emerald-400",
  amber: "border-amber-500/40 bg-amber-500/5 text-amber-400",
  coral: "border-red-500/40 bg-red-500/5 text-red-400",
};

const findingTone: Record<string, string> = {
  coral: "border-red-500/40 text-red-400 bg-red-500/10",
  emerald: "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
  cyan: "border-sky-500/40 text-sky-400 bg-sky-500/10",
  amber: "border-amber-500/40 text-amber-400 bg-amber-500/10",
};

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-ct-border/80 bg-[#0B0F17]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/60 bg-[#0F2B24] text-emerald-400">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold tracking-wider text-white">
                WAREHOUSE CONTROL TOWER
              </div>
              <div className="text-[11px] font-medium text-slate-400">
                End-to-End Logistics & BI Analytics
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
            <a href="#showcase" className="transition hover:text-emerald-400">
              10-Page Dashboard
            </a>
            <a href="#architecture" className="transition hover:text-emerald-400">
              Architecture
            </a>
            <a href="#findings" className="transition hover:text-emerald-400">
              Key Findings
            </a>
            <a href="#stack" className="transition hover:text-emerald-400">
              Tech Stack
            </a>
          </nav>

          <a
            href="#showcase"
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500"
          >
            Explore Pages
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-20 md:pt-24">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Python Simulation → PostgreSQL Medallion ETL → 10-Page Power BI Control Tower
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
            Warehouse Operations{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-sky-400 to-emerald-300 bg-clip-text text-transparent">
              Control Tower
            </span>
          </h1>

          <p className="mt-5 text-base leading-relaxed text-slate-300 md:text-lg">
            A production-style end-to-end analytics platform modeling 3 years of B2B warehouse
            fulfillment across 3 halls, 12 zones, and 37,500 SKUs — uniting SLA monitoring,
            What-If simulation, order traceability, a 2D fire safety digital twin, root-cause
            delay investigation, ABC slotting optimization, and an interactive ROI business case.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#showcase"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/30 transition hover:bg-emerald-500"
            >
              <BarChart3 className="h-4 w-4" />
              Interactive 10-Page Tour
            </a>
            <a
              href="#architecture"
              className="inline-flex items-center gap-2 rounded-xl border border-ct-border bg-ct-card px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-sky-500/60 hover:text-white"
            >
              <Layers className="h-4 w-4" />
              View Data Architecture
            </a>
            <a
              href={GITHUB_REPO}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-ct-border bg-ct-card px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-emerald-500/60 hover:text-white"
            >
              <Github className="h-4 w-4" />
              GitHub Repo
            </a>
          </div>
        </div>

        {/* 4 Hero KPI Cards */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_METRICS.map((m) => (
            <div
              key={m.label}
              className={`rounded-2xl border p-5 transition hover:translate-y-[-2px] ${
                metricTone[m.tone]
              }`}
            >
              <div className="text-xs font-medium text-slate-400">{m.label}</div>
              <div className="mt-2 text-3xl font-extrabold tracking-tight text-white">
                {m.value}
              </div>
              <div className="mt-2 text-xs font-semibold">{m.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive 8-Page Power BI Showcase */}
      <DashboardShowcase />

      {/* Architecture Pipeline */}
      <section
        id="architecture"
        className="border-y border-ct-border/70 bg-[#0E131B]/70 py-20"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sky-400">
              <Database className="h-3.5 w-3.5" />
              Data Engineering Pipeline
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
              End-to-End Medallion Architecture
            </h2>
            <p className="mt-2 text-slate-400">
              Built for full reproducibility — from raw synthetic operations with injected DQ
              anomalies to a clean Star Schema powering 115+ DAX measures.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {PIPELINE_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="flex flex-col justify-between rounded-2xl border border-ct-border bg-ct-card p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-10 items-center justify-center rounded-lg border border-emerald-500/50 bg-[#0F2B24] text-xs font-bold text-emerald-400">
                      {stage.step}
                    </span>
                    <span className="text-[11px] font-semibold text-sky-400">
                      {stage.tech}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white">{stage.name}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {stage.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-ct-border/70 pt-4">
                  {stage.metrics.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[#0E1520] px-2 py-1 text-[11px] font-medium text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Operational Findings */}
      <section id="findings" className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-400">
            <ShieldCheck className="h-3.5 w-3.5" />
            Business Impact & Insights
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
            Key Analytical Findings
          </h2>
          <p className="mt-2 text-slate-400">
            Actionable insights surfaced directly from the Control Tower semantic model.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {KEY_FINDINGS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-ct-border bg-ct-card p-6 transition hover:border-slate-600"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {item.tag}
                </span>
                <span
                  className={`rounded-lg border px-2.5 py-1 text-xs font-bold ${
                    findingTone[item.tone]
                  }`}
                >
                  {item.metric}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section id="stack" className="mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-2xl border border-ct-border bg-ct-card p-6 md:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                <Cpu className="h-4 w-4" />
                Technology Stack
              </div>
              <h3 className="mt-2 text-2xl font-bold text-white">
                Built with Production BI & Data Engineering Standards
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {TECH_STACK.map((t) => (
                <span
                  key={t}
                  className="rounded-lg border border-ct-border bg-[#0E1520] px-3 py-1.5 text-xs font-medium text-slate-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-ct-border/80 bg-[#0B0F17] py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-4 px-6 text-xs text-slate-400 sm:grid-cols-3">
          <div className="text-center sm:text-left">
            <span className="font-semibold text-white">Warehouse Control Tower</span> —
            Analytics Portfolio
          </div>

          <div className="text-center">
            Created by{" "}
            <a
              href={AUTHOR_WEBSITE}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-emerald-400 underline decoration-emerald-500/40 underline-offset-4 transition hover:text-emerald-300 hover:decoration-emerald-300"
            >
              {AUTHOR_NAME}
            </a>
          </div>

          <div className="flex items-center justify-center gap-4 sm:justify-end">
            <a
              href={GITHUB_REPO}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-300 transition hover:text-emerald-400"
            >
              <Github className="h-4 w-4" />
              GitHub Repository
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
