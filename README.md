# Warehouse Control Tower — Web Showcase

Interactive portfolio showcase for the **[Warehouse Control Tower](https://github.com/Milos191405/Warehouse-Control-Tower)** end-to-end data engineering and BI analytics project (**Python Simulation → PostgreSQL Medallion ETL → 8-Page Power BI Control Tower**).

## Overview

This web application presents the full analytics platform in an interactive executive dark-mode interface, allowing visitors to explore the report without needing Power BI Desktop installed:

- **Interactive 8-Page Tour** — Navigate all 8 interconnected Power BI pages (`01 Executive Overview` through `08 Delay Analysis`) with KPI summaries, business questions, and full-screen zoom.
- **Medallion Architecture Breakdown** — End-to-end overview of the Python synthetic simulation, Bronze/Silver/Gold PostgreSQL pipeline, and Star Schema semantic model (75+ DAX measures).
- **Key Operational Findings** — Highlighted insights covering SLA performance, What-If simulation, floor picking compliance, 2D fire safety digital twin, and root-cause delay analysis.

## Tech Stack

- **Framework:** Next.js 15 (App Router) & React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS & Lucide Icons

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Author

Created by **[Milos Mirkovic](https://milosmirkovic.dev)** · [Main Project Repository](https://github.com/Milos191405/Warehouse-Control-Tower)
