---
title: ShanghaiRanking Business Subjects Benchmark
tagline: "Rebuilt ShanghaiRanking's business subject scores, matching the published Q1 and TOP scores exactly."
takeaway: My pipeline reproduced ShanghaiRanking's published publication scores exactly, so leadership can trust the what-ifs built on them.
order: 1
featured: true
kind: work
category: Data Science & Analytics
context: AI4DA · Internship
role: Dashboard Development Intern
period: Apr 2026 to Nov 2026
tools: [Python, Pandas, Selenium, Fuzzy matching, Matplotlib, Excel, InCites, GitHub]
dashboard: gras-2025
metrics:
  - value: "Exact"
    label: match to published Q1 and TOP scores
  - value: "3"
    label: business subjects modelled
  - value: "6"
    label: subject scores rebuilt from raw data
links: []
gallery:
  - src: /assets/projects/shanghairanking-benchmark/paper-value-what-if.png
    caption: "What-if: the value of one Q1-journal paper relative to one TOP-journal paper, by subject"
note: The dashboard uses ShanghaiRanking's public 2025 tables. Internal researcher and faculty data stays private.
---

## Problem

ShanghaiRanking publishes its indicators and weights. Leadership wanted to see how they combine in three
business subjects and which levers matter most.

## What I did

- **Scraped** the rankings and **matched** Web of Science papers to researchers with Python and fuzzy matching.
- **Rebuilt the formula** and estimated the Editor indicator from the published scores by bounding its values.
- **Modelled what-ifs:** growth scenarios against world and national benchmarks, and what one Q1 paper is worth next to one TOP paper.

## Result

A validated, repeatable pipeline and chart suite, presented to School of Business leadership.
