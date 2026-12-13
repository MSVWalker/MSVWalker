# Michael Walker · Selected work

Analytics Manager in Bellingham, Washington · [Contact me on LinkedIn](https://www.linkedin.com/in/msvwalker/)

[Data engineering](#pipelinepanel) · [Operations research](#inventory-allocation) · [Forecasting](#sales-forecasting) · [Side projects](#bellingham-monitor)

Workplace demos and Job Explorer use sample data.

## Operations dashboard

A warehouse total can look healthy even when the stock a plant needs is unavailable. I built a dashboard that brings inventory, production, harvest plans and demand into one view. Planners can check which totes are available before scheduling a run.

![Preview of Operations dashboard](docs/portfolio/ops.png)

## PipelinePanel

As the platform grew to 237 pipeline definitions, I needed a way to see what would break if a source ran late. I built PipelinePanel to schedule jobs, trace a report to its source tables and investigate slow queries. [Run the scheduling example](PROJECTS.md#pipelinepanel).

![Preview of PipelinePanel](docs/portfolio/pipeline.png)

## Inventory allocation

I built a linear programming model to decide where to stage about 100,000 totes. It prioritizes orders and checks grade substitutions before recommending transfers. [Try a two-warehouse example in Python](scripts/allocation.py).

![Preview of Inventory allocation](docs/portfolio/allocation.png)

## Sales forecasting

I own a sales forecast covering roughly 700 SKUs. I built a planning application that cut team effort from about 100 to four person-hours per cycle. In a separate walk-forward test of three-month booked orders, seasonal ARIMA reduced WAPE from 20% to 5% versus the prior method. [Explore a simpler baseline](PROJECTS.md#demand-forecast).

![Preview of Sales forecasting](docs/portfolio/forecast.png)

## Real estate analytics

At Teal Harbor Properties I built housing price models, tested direct mail campaigns and automated cash flow reporting. Preparing a financial package went from four hours to 30 minutes.

![Preview of Real estate analytics](docs/portfolio/teal.png)

## Bellingham Monitor

How busy is the border? What’s happening on the river? I built [Bellingham Monitor](https://bellingham-monitor.com/) so my neighbors and I can check local conditions in one place.

![Preview of Bellingham Monitor](docs/portfolio/town.png)

## Chive Cutter

I made a rhythm game for a cooking community. [Chive Cutter](https://developers.reddit.com/apps/chive-cutter) passed 100,000 plays and won Game of the Year at Reddit’s 2025 Devvit Awards.

![Preview of Chive Cutter](docs/portfolio/chive.png)

## Job Explorer

I built a dashboard to compare job postings and see which résumé covers the requirements. [See how I handle duplicate IDs across hiring platforms](scripts/build_jobs.py).

![Preview of Job Explorer](docs/portfolio/jobs.png)

## Hosted at home

I run Bellingham Monitor on a small Dell at home. I use Docker for deployment, Cloudflare Tunnel for the public site and Tailscale for private access.

![Preview of Hosted at home](docs/portfolio/host.png)
