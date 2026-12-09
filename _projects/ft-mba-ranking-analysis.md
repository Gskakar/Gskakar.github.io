---
title: Financial Times Global MBA Ranking Analysis
tagline: "28 years of FT MBA rankings compiled, with the research rank rebuilt to match the published order."
takeaway: "The average rank of Canada's top four schools slid from about 27 in 2003 to 83.5 in 2026, as more European and Asian schools entered the top 100."
order: 2
featured: true
kind: work
category: BI & Dashboards
context: AI4DA · Internship
role: Dashboard Development Intern
period: 2026
tools: [Excel, XLOOKUP, Python, Pandas, Web scraping, Fuzzy matching, Web of Science]
dashboard: ft-mba
metrics:
  - value: "28"
    label: years of rankings compiled
  - value: "21"
    label: criteria mapped
  - value: "10"
    label: Canadian schools tracked
links: []
gallery:
  - src: /assets/projects/ft-mba-ranking-analysis/canadian-rankings.png
    caption: FT rank history for ten Canadian schools, with methodology breaks marked
  - src: /assets/projects/ft-mba-ranking-analysis/schools-by-region.png
    caption: Number of schools in the FT top 100 by region (each panel has its own scale)
  - src: /assets/projects/ft-mba-ranking-analysis/top4-rank-by-region.png
    caption: Average rank of each region's best four schools (lower is better; own scale per panel)
note: Charts and dashboard use the FT's public ranking tables only. The School's own survey submissions and faculty data stay private.
---

## Problem

The FT ranking scores 21 criteria, and more than half of the weight comes from an alumni survey. Leadership
wanted to see how the School compares with Canadian peers and which areas it can improve.

## What I did

- **Compiled every FT table from 1999 to 2026** (2,727 records), tagged by region and methodology era, and recomputed the School's indicators in Excel against its Canadian peers.
- **Rebuilt the FT research rank in Python** from Web of Science papers and faculty lists. The formula reproduced the FT's published order of the five Canadian schools.
- **Built an interactive what-if calculator** showing how papers, hires, and indicator changes would shift the School's position against each peer.

## Result

A clear view of the criteria the School can measure directly, how it compares with peers there, and concrete targets, presented to leadership in November 2026.
