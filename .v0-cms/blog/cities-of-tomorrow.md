---
title: "Cities of Tomorrow: What Makes a City Sustainable?"
description: "An exploratory analysis of urban sustainability indicators to understand how cities might compare across environmental and development measures."
excerpt: "A sample investigation into the signals behind sustainable cities—and the care needed when combining imperfect public indicators."
category: "Data Case Studies"
status: draft
readingTime: "7 min read"
featured: true
order: 1
artwork: city
image: /project-sustainability.png
tags:
  - sustainability
  - exploratory analysis
  - visualization
sections:
  - id: research-question
    title: "1. Business problem / research question"
  - id: dataset-overview
    title: "2. Dataset overview"
  - id: preparation
    title: "3. Data cleaning and preparation"
  - id: exploratory-analysis
    title: "4. Exploratory data analysis"
  - id: visualizations
    title: "5. Visualizations"
  - id: key-findings
    title: "6. Key findings"
  - id: recommendations
    title: "7. Recommendations"
  - id: conclusion
    title: "8. Conclusion"
---

> **Sample draft:** This case study uses a fictional, illustrative dataset created to demonstrate an analytical workflow. It does not report real city rankings or research findings.

<h2 id="research-question">1. Business problem / research question</h2>

City leaders often need to compare environmental quality, access to services, and development measures that arrive in separate files and use different scales. This sample asks: **how could an analyst organize several indicators into a transparent comparison without reducing a complex place to one oversimplified score?**

The purpose here is to demonstrate a method, not to rank real cities or make policy claims.

<h2 id="dataset-overview">2. Dataset overview</h2>

The chart examples on this page use invented city labels and values. Imagine a small table with a row per fictional city and columns for tree cover, public transit access, particulate matter, and housing access. Each measure is illustrative and intentionally simplified.

| Field | Example meaning | Sample units |
| --- | --- | --- |
| Green cover | Share of the urban area with tree canopy | Percent |
| Transit access | Residents near frequent public transit | Percent |
| Air quality | Annual particulate matter proxy | Index |
| Housing access | Households within reach of essential services | Index |

A real study would document source, year, coverage, definitions, and limitations for every indicator before comparing results.

<h2 id="preparation">3. Data cleaning and preparation</h2>

I would begin by standardizing city identifiers, checking duplicate rows, and validating that percentages and index values fall within their expected ranges. Missing values should be profiled by column and city before deciding whether to omit, impute, or keep them visible.

Because these example measures use different units, a comparison chart should not place their raw values on one shared scale. A defensible workflow would normalize carefully, record the transformation, and retain the original columns so the analysis stays auditable.

<h2 id="exploratory-analysis">4. Exploratory data analysis</h2>

Before calculating relationships, I would inspect distributions, missingness, and outliers. A scatterplot can reveal whether two indicators move together in this sample, but correlation alone cannot establish that one measure causes another.

The small example below is intentionally synthetic. It exists to show chart structure and interaction—not to support conclusions about actual cities.

<h2 id="visualizations">5. Visualizations</h2>

The comparison below uses invented scores on a shared illustrative scale. Hover over bars to inspect the sample values. A heatmap can help spot possible relationships, while a city-by-indicator view keeps trade-offs visible instead of collapsing everything into a single winner.

<h2 id="key-findings">6. Key findings</h2>

There are **no real-world findings in this sample article**. The demonstration is designed to help a reader see how different indicators could be compared and how easily a composite score might hide important trade-offs.

<h2 id="recommendations">7. Recommendations</h2>

For a real analysis, I would recommend publishing the indicator definitions and data provenance alongside the dashboard, testing multiple weighting assumptions, and giving readers a way to inspect each dimension independently. Any composite score should be presented as one view among several—not as an objective verdict.

<h2 id="conclusion">8. Conclusion</h2>

A useful sustainability comparison starts with careful definitions and clear limits. This fictional walkthrough is a placeholder for a future, sourced case study; replace the sample values with verified data and explain the context before drawing conclusions.
