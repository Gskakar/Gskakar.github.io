---
title: Air Pollution and Life Expectancy
tagline: "Panel regression on 2,987 country-years linking PM2.5 exposure to life expectancy."
takeaway: "Doubling PM2.5 exposure is linked to about 0.6 fewer years of life expectancy, even after income and health spending. The effect is about 80% smaller in higher-income countries."
order: 6
featured: false
kind: course
category: Data Science & Analytics
context: BUEC 420 · University of Alberta
role: Sole author
period: Winter 2026
tools: [Python, Pandas, statsmodels, World Bank API, Econometrics, OLS regression, Panel data]
metrics:
  - value: "2,987"
    label: country-years, 2001-2020
  - value: "0.72"
    label: R² of the full model
  - value: "0.75"
    label: R² on unseen years, 2016-2020
links: []
gallery:
  - src: /assets/projects/air-pollution-life-expectancy/pm25-effect-by-model.svg
    caption: The PM2.5 coefficient by model. Controls absorb most of the raw effect, but it stays negative and significant at the 1% level in every model.
  - src: /assets/projects/air-pollution-life-expectancy/life-expectancy-correlations.svg
    caption: Correlations in the cleaned panel. Income and health spending track life expectancy far more closely than pollution does.
note: Course project on public World Bank data. Results are associations, not causal estimates.
---

## Problem

Does air pollution shorten lives once income and healthcare are accounted for? Growing up in Delhi made this personal.

## What I did

- **Built a country panel in Python** from seven World Bank indicators pulled through its API, dropped regional and income-group totals so only countries remained, and log-transformed skewed variables.
- **Modelled life expectancy** on one-year-lagged PM2.5 with pooled OLS, adding income, health spending, population, urbanization, manufacturing, and year fixed effects in steps, with robust (HC1) errors.
- **Checked that the results hold up** with a two-year lag, an income interaction, and a test on unseen years: trained on 2001-2015, tested on 2016-2020.

## Result

Doubling PM2.5 exposure is linked to about 0.6 fewer years of life expectancy, holding income and health spending fixed.
The effect is about 80% smaller in higher-income countries and persists at a two-year lag. On years it had not
seen, the model explained 75% of the variation (RMSE 3.9 years).
