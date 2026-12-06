export const AUTHOR_NAME = "Milos Mirkovic";
export const AUTHOR_WEBSITE = "https://milosmirkovic.dev";
export const GITHUB_REPO = "https://github.com/Milos191405/Warehouse-Control-Tower";

export interface DashboardPage {
  code: string;
  title: string;
  subtitle: string;
  image: string;
  question: string;
  insight: string;
  kpis: { label: string; value: string; tone?: "emerald" | "cyan" | "amber" | "coral" | "slate" }[];
  highlights: string[];
}

export const HERO_METRICS = [
  { label: "Total Orders Modeled", value: "110,000", sub: "2024–2026 operational dataset", tone: "cyan" as const },
  { label: "Warehouse Pick Tasks", value: "261,053", sub: "100% barcode scan compliance", tone: "emerald" as const },
  { label: "On-Time Delivery %", value: "93.3%", sub: "vs 94.0% SLA target (-0.7 pp)", tone: "amber" as const },
  { label: "Fire Safety Digital Twin", value: "86 Devices", sub: "66 Compliant · 12 Due · 8 Overdue", tone: "coral" as const },
];

export const PIPELINE_STAGES = [
  {
    step: "01",
    name: "Python Simulation",
    tech: "Python · Pandas · NumPy",
    summary:
      "Generates realistic multi-year B2B warehouse operations across 3 halls, 12 zones, 24,180 locations, and 37,500 SKUs with intentional data quality anomalies.",
    metrics: ["110K orders", "259K order lines", "261K pick tasks", "86 fire devices"],
  },
  {
    step: "02",
    name: "PostgreSQL Medallion ETL",
    tech: "PostgreSQL · Bronze → Silver → Gold",
    summary:
      "Automated SQL pipeline ingests raw CSVs into Bronze, deduplicates and cleanses DQ issues in Silver, and builds an indexed Star Schema in Gold.",
    metrics: ["4 Dim tables", "8 Fact tables", "100% reproducible SQL", "UTF-8 automated runner"],
  },
  {
    step: "03",
    name: "Semantic Model (PBIP)",
    tech: "Power BI · TMDL · 115+ DAX Measures",
    summary:
      "Version-controlled Star Schema with active/inactive calendar relationships, 7 What-If parameter tables, TREATAS traceability, slotting optimization, and live ROI modeling.",
    metrics: ["12 Gold tables", "115+ DAX measures", "7 What-If tables", "Drill-through ready"],
  },
  {
    step: "04",
    name: "10-Page Control Tower",
    tech: "PBIR · Executive Dark UI",
    summary:
      "Unified executive dark interface spanning KPI overview, seasonality, carrier SLA simulation, floor picking, inventory coverage, order tracing, fire safety, delay root-cause, ABC slotting, and assumption-driven ROI.",
    metrics: ["10 linked pages", "2D Floor Plan map", "Slotting & ROI", "Power Apps roadmap"],
  },
];

export const DASHBOARD_PAGES: DashboardPage[] = [
  {
    code: "01",
    title: "Executive Overview",
    subtitle: "High-Level Operational Health & SLA Scorecard",
    image: "/screenshots/01.png",
    question: "How is the warehouse performing overall against our 94.0% On-Time Delivery SLA target?",
    insight:
      "Overall OTD stands at 93.3% across 110,000 orders (-0.7 pp vs target). DHL drives the largest share of late orders by volume, while UNKNOWN carriers are isolated in neutral gray for 100% total reconciliation.",
    kpis: [
      { label: "Total Orders", value: "110,000", tone: "cyan" },
      { label: "On-Time Delivery", value: "93.3%", tone: "emerald" },
      { label: "Late Orders", value: "7,391", tone: "coral" },
      { label: "Avg Fulfillment", value: "54.6 h", tone: "amber" },
    ],
    highlights: [
      "Dynamic Operational Status Banner tracking active year selection against 94.0% SLA",
      "Monthly Volume vs OTD % combo chart with dashed 94% target benchmark",
      "Packing Type mix donut & Late Orders by Carrier (UNKNOWN preserved in neutral gray)",
      "SLA Performance by Priority matrix with full-total reconciliation",
    ],
  },
  {
    code: "02",
    title: "Demand & Seasonality",
    subtitle: "Order Volume Patterns, Weekday Mix & Yearly Trends",
    image: "/screenshots/02.png",
    question: "When do demand peaks occur across months, seasons, and working days?",
    insight:
      "Operations run Monday–Friday only with predictable Q4 and Q1 peaks. Multi-year overlay immediately highlights peak and trough months to guide shift planning and seasonal staffing.",
    kpis: [
      { label: "Small Package Share", value: "68.2%", tone: "cyan" },
      { label: "Single-Piece Lines", value: "21.4%", tone: "emerald" },
      { label: "Total Shipped Weight", value: "10,480 t", tone: "slate" },
      { label: "Operating Days", value: "Mon–Fri", tone: "amber" },
    ],
    highlights: [
      "Dynamic-title Multi-Year Monthly Seasonality line chart (2024 vs 2025 vs 2026)",
      "Automated Peak & Lowest Month callout adapting to any selected year",
      "Orders by Weekday (Mon–Fri) & Orders by Season distribution",
      "Express batch-picking potential identified via single-piece order lines",
    ],
  },
  {
    code: "03",
    title: "Fulfillment & SLA",
    subtitle: "Carrier Performance, Packing Workload & What-If Simulator",
    image: "/screenshots/03.png",
    question: "Which carriers and packing stations create bottlenecks, and how much OTD can we recover?",
    insight:
      "Interactive What-If Simulator models batch-picking speed gains (0–35%) and transit reductions (0–12 h), dynamically recalculating Simulated OTD %, Additional On-Time Orders, and Pack Hours Saved.",
    kpis: [
      { label: "Avg Packing", value: "30.7 min", tone: "slate" },
      { label: "Avg Ship Prep", value: "27.6 min", tone: "slate" },
      { label: "Avg Transit", value: "50.9 h", tone: "amber" },
      { label: "OCEAN_FREIGHT OTD", value: "1.9%", tone: "coral" },
    ],
    highlights: [
      "On-Time Delivery % by Carrier with 94% dashed target line & UNKNOWN gray bar",
      "All 16 packing stations ranked descending (H1-GP vs H1-KP vs H3-GP)",
      "Independent What-If Efficiency Simulator with live DAX recalculation",
      "Carrier SLA & Transit Breakdown table exposing OCEAN_FREIGHT 316.2 h avg transit",
    ],
  },
  {
    code: "04",
    title: "Warehouse Floor",
    subtitle: "Hourly Shift Load, Equipment Utilization & Zone Activity",
    image: "/screenshots/04.png",
    question: "How is picking workload distributed across shifts, halls, zones, and equipment?",
    insight:
      "Peak picking hits at 10:00 across active 06:00–22:00 shifts with 100% barcode scan compliance and 0 hourly capacity violations. Zones 03–04 in Hall 1 carry the heaviest vertical-lift demand.",
    kpis: [
      { label: "Total Pick Tasks", value: "261,053", tone: "cyan" },
      { label: "Total Picked Qty", value: "2.17M", tone: "slate" },
      { label: "Scan Compliance", value: "100.0%", tone: "emerald" },
      { label: "Location Occupancy", value: "70.0%", tone: "amber" },
    ],
    highlights: [
      "Independent Hall 1 | Hall 2 | Hall 3 and Year button slicers",
      "Hourly Pick Tasks combo chart with dashed Hourly Average line & Peak Hour KPI",
      "Picking Workload by Equipment (Vertical Lift, Picking Cart, Forklift, Stapler)",
      "Full-width Zones 01–12 stacked column chart color-coded by Hall",
    ],
  },
  {
    code: "05",
    title: "Inventory & Products",
    subtitle: "Opening Stock Distribution, Demand Coverage & Fill Rate",
    image: "/screenshots/05.png",
    question: "Does the warehouse hold the right inventory relative to customer product demand?",
    insight:
      "Opening stock totals 1.79M units across 16,926 occupied positions (82.3% Stock-to-Demand coverage across the 3-year window), highlighting high-velocity SKUs needing replenishment priority.",
    kpis: [
      { label: "Total Stock Qty", value: "1,787,348", tone: "cyan" },
      { label: "Occupied Locations", value: "16,926", tone: "emerald" },
      { label: "Active SKUs", value: "13,592", tone: "slate" },
      { label: "Total Requested", value: "2,171,825", tone: "emerald" },
    ],
    highlights: [
      "Dynamic Stock-to-Demand coverage indicator integrated into top KPI strip",
      "Opening Stock by Hall & Storage Type (BOX_STORAGE vs PALLET_STORAGE)",
      "Opening Stock by Warehouse Zone (01–12) matching Hall color system",
      "Top Products table with conditional formatting on Stock Coverage % & Fill Rate %",
    ],
  },
  {
    code: "06",
    title: "Order Detail",
    subtitle: "End-to-End Single-Order Lifecycle & Floor Picking Trace",
    image: "/screenshots/06.png",
    question: "What happened to a specific order at every timestamp, line item, and warehouse pick?",
    insight:
      "Selecting any Order ID switches the 5-step milestone tracker to exact timestamps, reveals stage-by-stage duration breakdown, and filters both Order Line Items and Warehouse Picking Trace via TREATAS.",
    kpis: [
      { label: "5-Step Tracker", value: "Exact Timestamps", tone: "cyan" },
      { label: "SLA Tiers", value: "ON-TIME / AT RISK / LATE", tone: "emerald" },
      { label: "Time Breakdown", value: "4 Stage Pills", tone: "amber" },
      { label: "Drill-Through", value: "Linked from Page 08", tone: "slate" },
    ],
    highlights: [
      "Searchable Order ID dropdown + Active Selection Badge + one-click Reset button",
      "5 connected milestone cards (Placed → First Pick → Packed → Shipped → Delivered)",
      "4-stage Time Breakdown strip pinpointing exact hours/minutes per stage",
      "Synchronized Orders Directory, Order Line Items, and Warehouse Picking Trace",
    ],
  },
  {
    code: "07",
    title: "Fire Safety",
    subtitle: "2D Facility Floor Plan Digital Twin & Compliance Monitoring",
    image: "/screenshots/07.png",
    question: "Where is every fire safety device located, and which inspections are overdue?",
    insight:
      "86 fire safety devices mapped onto an exact 16:9 2D architectural floor plan across Halls 1–3. Clicking any overdue alert in the compliance table highlights its physical location and displays full inspection metadata.",
    kpis: [
      { label: "Compliant", value: "66", tone: "emerald" },
      { label: "Due Soon (<=30d)", value: "12", tone: "amber" },
      { label: "Overdue", value: "8", tone: "coral" },
      { label: "Compliance Rate", value: "76.7%", tone: "slate" },
    ],
    highlights: [
      "70% interactive 2D Facility Floor Plan + 30% Compliance Monitoring panel",
      "Dynamic titles adapting automatically to Hall and Status filters",
      "Selected Device inspection strip showing Device ID, Type, Zone, Next Due & Inspector",
      "Production write-back ready architecture (Power Apps / Fabric Translytical Task Flow)",
    ],
  },
  {
    code: "08",
    title: "Delay Analysis",
    subtitle: "Root Cause Investigation & Drill-Through to Order Trace",
    image: "/screenshots/08.png",
    question: "Where do order delays actually originate — inside the warehouse or in transit?",
    insight:
      "Comparing 7,391 late orders against on-time orders proves Transportation is the primary bottleneck (+22.7 h / +46.0% slower), with Packing Duration as a secondary factor (+0.20 h / +40.1% slower).",
    kpis: [
      { label: "Late Orders", value: "7,391", tone: "coral" },
      { label: "Avg Delay (Late)", value: "13.1 h", tone: "amber" },
      { label: "At-Risk (<=4h)", value: "3,297", tone: "amber" },
      { label: "Main Bottleneck", value: "Transportation", tone: "cyan" },
    ],
    highlights: [
      "Average Fulfillment Duration stacked bar comparing ON-TIME (52.9 h) vs LATE (75.8 h)",
      "Compact 4-stage Delay Contribution cards highlighting Transportation (+22.7 h)",
      "Late Orders Investigation table sorted by Delay Hours with severity coloring",
      "Native Power BI Drill-Through from any Order ID directly to 06 Order Detail",
    ],
  },
  {
    code: "09",
    title: "Slotting & Optimization",
    subtitle: "ABC Pick Velocity, Golden Zone Alignment & Re-Slotting Plan",
    image: "/screenshots/09.png",
    question: "Which fast-moving products sit in suboptimal locations, and how can re-slotting cut cross-hall travel?",
    insight:
      "27.81% of all picks (72,610) occur outside the order's packing hall — led by Hall 2 / Zone 8 feeding Hall 1 packing stations. 2,719 fast-moving A-class slots are misplaced (Cross-Hall or High Rack), while 1,580 slow/dead slots occupy H1 & H3 Golden Zones ready to be reclaimed.",
    kpis: [
      { label: "A-Class SKUs (80% Picks)", value: "7,947", tone: "cyan" },
      { label: "Misplaced Fast-Movers", value: "2,719", tone: "coral" },
      { label: "Slow/Dead in Prime Slots", value: "1,580", tone: "amber" },
      { label: "Cross-Hall Pick Share", value: "27.81%", tone: "cyan" },
    ],
    highlights: [
      "ABC Pick Velocity Pareto separating A (first 80% picks), B (15%), C (5%), and Dead Stock",
      "Fast-Mover Slotting Matrix (Slot Tier x ABC Class) distinguishing H1/H3 Golden Zones vs Hall 2",
      "Priority Re-Slotting Action List ranking exact ABB SKUs & target packing zones for relocation",
      "Cross-Hall Pick Flows table + Future Production Extension roadmap (Power Apps & Power Automate)",
    ],
  },
  {
    code: "10",
    title: "Impact & ROI",
    subtitle: "Assumption-Driven Warehouse Efficiency & Savings Simulator",
    image: "/screenshots/10.png",
    question: "What operational hours, FTE capacity, and annual savings can passive re-slotting and BOX_200 micro-cartons deliver?",
    insight:
      "At realistic 200K annual order scale (50% passive re-slotting, 45s/pick, €35/h, €0.35/micro-box), the two initiatives unlock ~816.6 hours/year (102 shifts / 0.46 FTE) and ~€46,297/year (€138,891 over 3 years) with ~€0 CapEx — with every assumption live-adjustable.",
    kpis: [
      { label: "Est. Annual Savings", value: "€46,297", tone: "emerald" },
      { label: "Annual Hours Saved", value: "816.6 h", tone: "cyan" },
      { label: "Capacity Freed", value: "0.46 FTE", tone: "cyan" },
      { label: "Implementation CapEx", value: "~€0", tone: "emerald" },
    ],
    highlights: [
      "Site Annual Volume scale switcher (37K Model | 100K | 200K | 300K / yr) for full transparency",
      "4 live What-If assumption slicers (Coverage %, Time Saved/Pick, Labor Rate €/h, BOX_200 Saving €)",
      "Annual Savings Breakdown bar chart comparing ABC Re-Slotting vs BOX_200 Material & Packing Labor",
      "Executive Initiative Roadmap table detailing verified data basis, hours, annual/3-year € impact & rollout",
    ],
  },
];

export const KEY_FINDINGS = [
  {
    tag: "Root Cause Discovery",
    title: "Transportation Drives 98%+ of Late Order Variance",
    metric: "+22.7 h",
    tone: "coral" as const,
    description:
      "Late orders average 72.1 h in transit vs 49.4 h for on-time orders (+46.0%), while internal processing (+0.03 h) and dispatch (+0.01 h) stay virtually flat. Packing duration adds a secondary +40.1% variance (+12 min).",
  },
  {
    tag: "Prescriptive Analytics",
    title: "Live What-If Efficiency & SLA Recovery Simulator",
    metric: "0–35% / 0–12 h",
    tone: "emerald" as const,
    description:
      "Decision-makers can simulate express batch-picking gains and carrier transit reductions simultaneously to quantify recovered on-time orders, new OTD %, and estimated packing hours saved.",
  },
  {
    tag: "Slotting & Layout Optimization",
    title: "27.81% Cross-Hall Picks & 1,580 Prime Slots Ready to Reclaim",
    metric: "2,719 Slots",
    tone: "cyan" as const,
    description:
      "Hall 2 has no packing stations yet holds 1,704 A-class slots feeding Hall 1 packing. Relocating 1,580 slow/dead items out of H1 & H3 Golden Zones unlocks prime floor space for the highest-velocity misplaced SKUs.",
  },
  {
    tag: "Digital Twin & Live Operations Vision",
    title: "Spatial Fire Safety Twin + Power Apps Write-Back Extension",
    metric: "86 Devices",
    tone: "amber" as const,
    description:
      "Every sprinkler, extinguisher, and alarm is mapped to exact (X, Y) coordinates. As a future production extension, Power BI pairs with embedded Power Apps write-back (live shipment status & one-click re-slotting approval) and Power Automate SLA alerts.",
  },
];

export const TECH_STACK = [
  "Python 3.13",
  "Pandas & NumPy",
  "PostgreSQL 17",
  "SQL Medallion (Bronze / Silver / Gold)",
  "Star Schema Modeling",
  "Power BI Desktop (PBIP / PBIR / TMDL)",
  "115+ Custom DAX Measures",
  "What-If, Drill-Through & ABC Slotting",
  "Power Apps / Power Automate (Roadmap)",
  "Next.js 15 & Tailwind CSS",
];
