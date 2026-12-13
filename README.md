# Michael Walker

I build data pipelines and forecasting tools in Bellingham, Washington. My background in demand planning shapes what I build with Python and SQL. One question I like to tackle is how late an inventory feed can arrive before it delays the morning schedule.

[**Explore Bellingham Monitor**](https://bellingham-monitor.com/) · [Try the demos locally](https://github.com/MSVWalker/MSVWalker/blob/main/PROJECTS.md) · [LinkedIn](https://www.linkedin.com/in/msvwalker/)

## Job explorer

![Searchable example showing six openings from three hiring platforms](docs/assets/job-explorer.png)

Two employers can use the same posting number. A job can also change titles overnight. How do you keep the new title without losing the other job?

My [Python example](https://github.com/MSVWalker/MSVWalker/blob/main/scripts/build_jobs.py) keys records by platform and posting ID. In this sample, two platforms both use ID 100. Both openings survive, and a later revision updates just one title. The browser lets you filter the result by role, company, platform and remote status.

This is a public demonstration of one part of my private job search dashboard. All six jobs are fictional.

## More projects

| Project | What to try | How it works |
| --- | --- | --- |
| [Bellingham Monitor](https://bellingham-monitor.com/) | Explore local river conditions and border crossings. | Validated public data snapshots feed a community dashboard. |
| Demand forecast | Change the planning horizon from one week to 24 weeks. | A linear fit on 90 days of sample demand projects daily units. |
| PipelinePanel | Delay the inventory feed and watch the report finish time. | A scheduling simulation shows which dependencies can absorb a delay. |

![Demand forecast showing daily units, a fitted trend and a selectable forecast horizon](docs/assets/forecast.png)

[Architecture, assumptions and local setup](https://github.com/MSVWalker/MSVWalker/blob/main/PROJECTS.md)

## Beyond the dashboards

I also built **Chive Cutter**, a Reddit game awarded Game of the Year. I'm finishing my M.S. in Computer Science at CU Boulder, expected December 2026.
