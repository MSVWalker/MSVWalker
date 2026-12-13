# Michael Walker

**Analytics Manager · Bellingham, Washington**

I own the sales forecast at a food manufacturer and build the software our team uses to plan production and inventory. I review demand with the CFO and VP of Sales each week. Then I use Python, SQL and optimization models to turn that forecast into decisions about what to make, buy and move.

[LinkedIn](https://www.linkedin.com/in/msvwalker/) · [Bellingham Monitor](https://bellingham-monitor.com/) · [Run the demos](https://github.com/MSVWalker/MSVWalker/blob/main/PROJECTS.md)

## What I build

| Project | Question I wanted to answer | What I built |
| --- | --- | --- |
| Operations Dashboard | How much stock is actually available for production? | A Python and SQL application connecting inventory, production, purchasing and forecasts. |
| PipelinePanel | Which reports depend on this table, and what happens if a refresh runs late? | A dependency-aware scheduler with data lineage, quality checks and tools for investigating slow queries. |
| Inventory Allocation Engine | Where should we stage inventory when several warehouses need the same supply? | A linear programming model that ranks competing priorities and recommends transfers. |
| Sales Forecasting | How do we catch large product-level misses that cancel out in the total? | A planning workbook with forecast revisions, volume error by SKU and monthly revenue reporting. |

I built PipelinePanel as the number of pipelines grew. I wanted to be able to trace a report back to its source without keeping the whole dependency graph in my head.

## Try a small allocation problem

Two warehouses each have eight pallets. Two customers each need eight. Which warehouse should supply each customer?

| Freight per pallet | Customer A | Customer B |
| --- | ---: | ---: |
| North | $1 | $2 |
| South | $3 | $9 |

Taking the cheapest lane first sends North’s stock to A and leaves South to supply B. That costs **$80**. Switching the destinations fills both orders for **$40**.

[Run the Python example](https://github.com/MSVWalker/MSVWalker/blob/main/scripts/allocation.py) with `python3 scripts/allocation.py`. It minimizes unfilled demand first, then freight. Try cutting North’s inventory to five pallets and see which order comes up short.

The examples here use fictional data and independent implementations. The [browser demos](https://github.com/MSVWalker/MSVWalker/blob/main/PROJECTS.md) isolate a scheduling delay, a simple forecasting baseline and a duplicate job posting.

## Outside work

- [Bellingham Monitor](https://bellingham-monitor.com/) brings local river conditions, border crossings and community data together. I run it on a server at home.
- [Chive Cutter](https://developers.reddit.com/apps/chive-cutter) is a rhythm game I made for r/KitchenConfidential. It passed 100,000 plays and won Game of the Year at Reddit’s 2025 Devvit Awards.
- [Job Explorer](https://github.com/MSVWalker/MSVWalker/blob/main/scripts/build_jobs.py) grew out of a data problem in my own job search. Two platforms can reuse the same posting ID, and either one can change a title overnight.

![Job Explorer with six fictional openings across three hiring platforms](https://raw.githubusercontent.com/MSVWalker/MSVWalker/main/docs/assets/job-explorer.png)
