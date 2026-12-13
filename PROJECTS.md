# Interactive data projects

Open the [live community dashboard](https://bellingham-monitor.com/) or run the three self-contained examples in this repository.

## Quick start

From a checkout of this repository with Python 3 installed, run

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open [Demand forecast](http://127.0.0.1:8000/#forecast), [Job explorer](http://127.0.0.1:8000/#jobs) or [PipelinePanel](http://127.0.0.1:8000/#pipeline). You can also open [docs/index.html](docs/index.html) directly from disk. All assets, including the [DM Sans font](docs/assets/OFL.txt), are local.

## Architecture

```mermaid
flowchart LR
  A[Fictional postings] --> B[Python normalization]
  B --> C[Static jobs.js]
  C --> D[Job explorer]
  E[Daily sample demand] --> F[90-day regression]
  F --> G[Interactive SVG chart]
  H[Inventory delay] --> I[Dependency schedule]
  I --> J[Report completion time]
```

| Layer | Implementation |
| --- | --- |
| Data preparation | [Python standard library](scripts/build_jobs.py) |
| Interaction and calculations | [JavaScript](docs/app.js), SVG, ResizeObserver |
| Presentation | [HTML](docs/index.html), [responsive CSS](docs/style.css) |
| Hosting | Static files under [docs](docs/), suitable for GitHub Pages |

### Job explorer

Run `python3 scripts/build_jobs.py` to regenerate the browser dataset and `python3 -m unittest discover -s scripts` to verify it. The input must be oldest first. The script trims whitespace, rejects blank fields and replaces older rows on matching platform and ID. Inspect [the sample output](docs/jobs.js).

In production, platforms can reuse IDs across employers. An ingestion service should include the employer tenant or board ID as well and use source timestamps to reconcile revisions. Matching the same opening across different platforms is a separate problem.

### Demand forecast

The synthetic series runs from January through September. The slope is the covariance of time and demand divided by the variance of time over the last 90 days. The shaded scenario widens with the horizon. It illustrates risk and has no calibrated coverage. To evaluate it on real demand, I would backtest at several horizons against a seasonal baseline and check bias and absolute error.

### PipelinePanel

The simulation reconstructs a dependency problem using invented tasks. Two loads start from a 06:00 schedule. Sales takes 30 minutes. Inventory takes 15 minutes after its delay. The demand plan waits for both, runs for 20 minutes, then feeds a 10-minute report. Try 15 and 20 minutes of delay. The report finishes at 07:00 and 07:05 respectively.

## Design credit

The screenshot-led project presentation draws inspiration from [Riley Dorrington’s Job Board Aggregator](https://github.com/Riley-Dorrington/job-board-aggregator). The demos and sample data here are independent.
