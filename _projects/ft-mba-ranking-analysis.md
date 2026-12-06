---
title: Financial Times Global MBA Ranking Analysis
tagline: 28 years of FT rankings, decoded to find the levers ASB controls.
takeaway: "The average rank of Canada's top four schools fell from about 27th in 2003 to 83.5th in 2026. ASB was last ranked in 2015."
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
    caption: FT rank history for ASB and nine Canadian peers, with methodology breaks marked
  - src: /assets/projects/ft-mba-ranking-analysis/schools-by-region.png
    caption: Number of schools in the FT top 100 by region (each panel has its own scale)
  - src: /assets/projects/ft-mba-ranking-analysis/top4-rank-by-region.png
    caption: Average rank of each region's best four schools (lower is better; own scale per panel)
note: Charts and dashboard use the FT's public ranking tables only. ASB's own survey submissions and faculty data stay private.
---

## Problem

The FT ranking scores 21 criteria, and 56% comes from an alumni survey ASB can't see. Leadership needed to
know how ASB compares with Canadian peers and which levers it controls.

## What I did

- **Compiled every FT table from 1999 to 2026** (2,727 records), tagged by region and methodology era, and recomputed ASB's school-reported indicators in Excel against its Canadian peers.
- **Rebuilt the FT research rank in Python** from Web of Science papers and faculty lists. The formula reproduced the FT's published order of the five Canadian schools.
- **Built an interactive what-if calculator** showing which papers, hires, and indicator changes would move ASB past each peer.

## Result

A clear view of the 44% of the ranking ASB can measure, how it compares with peers there, and concrete targets, presented to leadership in November 2026.
