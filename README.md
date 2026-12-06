# Warehouse Control Tower — Showcase

Executive web presentation for the [**Warehouse Control Tower**](https://github.com/Milos191405/Warehouse-Control-Tower) end-to-end analytics project (_Python Simulation → PostgreSQL Medallion ETL → 10-Page Power BI Control Tower_).

## Overview

Built with **Next.js 15, TypeScript, and Tailwind CSS** in the same dark Control Tower visual language (`#0B0F17` / `#141B26` / `#10B981`) as the Power BI report, providing direct browser access to the full analytical story without requiring PostgreSQL or Power BI Desktop.

## Key Metrics Presented

- **110,000** modeled B2B orders (`2024–2026`) across 3 halls, 12 zones, and 37,500 SKUs
- **261,053** warehouse picking tasks (`100%` barcode scan compliance, `0` capacity violations)
- **93.3%** On-Time Delivery vs. `94.0%` SLA target (`7,391` late orders; **Transportation +22.7 h** identified as primary bottleneck)
- **86** fire safety devices mapped onto an interactive 2D facility floor plan
- **27.81%** Cross-Hall Pick Share (`72,610` picks) with `2,719` misplaced fast-mover slots and `1,580` prime Golden Zone slots ready to reclaim
- **~€46.3K / yr & 816.6 h (0.46 FTE)** modeled via live Assumption-Driven ROI Simulator (`200K / yr` site scale, `~€0 CapEx`)

## 10-Page Control Tower Coverage

| Page                        | Focus                                                                                      |
| :-------------------------- | :----------------------------------------------------------------------------------------- |
| **01 Executive Overview**   | Operational health, OTD vs. `94%` SLA target, carrier late volume, priority matrix         |
| **02 Demand & Seasonality** | Multi-year monthly trends (`2024–2026`), peak/lowest months, weekday & seasonal mix        |
| **03 Fulfillment & SLA**    | Carrier OTD breakdown, 16 packing stations workload, live **What-If Efficiency Simulator** |
| **04 Warehouse Floor**      | Shift picking profile (`06:00–22:00`), `10:00` peak hour, equipment & Zones `01–12` load   |
| **05 Inventory & Products** | Opening stock distribution, Stock-to-Demand coverage, top SKU replenishment & fill rate    |
| **06 Order Detail**         | Single-order 5-step milestone tracker, 4-stage time breakdown, line items & picking trace  |
| **07 Fire Safety**          | 2D facility floor plan digital twin, compliance status distribution & overdue alerts       |
| **08 Delay Analysis**       | ON-TIME vs. LATE stage duration, delay contribution cards & drill-through investigation    |
| **09 Slotting**             | ABC pick velocity Pareto, H1/H3 Golden Zone matrix, priority re-slotting list & cross-hall flows |
| **10 Impact & ROI**         | Live assumption-driven ROI simulator (`37K–300K / yr`), ABC re-slotting & `BOX_200` savings roadmap |

## Tech Stack

- **Data & BI:** Python, PostgreSQL (`Bronze -> Silver -> Gold`), Power BI (`PBIP / PBIR / TMDL`, `115+` DAX measures)
- **Web Showcase:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Lucide Icons

## Links

- **Live Showcase:** [warehouse-control-tower-showcase.vercel.app](https://warehouse-control-tower-showcase.vercel.app/)
- **Main Repository:** [github.com/Milos191405/Warehouse-Control-Tower](https://github.com/Milos191405/Warehouse-Control-Tower)
- **Author:** [Miloš Mirković](https://milosmirkovic.dev)
