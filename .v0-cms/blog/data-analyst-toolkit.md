---
title: "My Data Analyst Toolkit: SQL, Python and Excel"
description: "A practical, sample workflow for using SQL, Python, Pandas, and Excel to explore, transform, and communicate data."
excerpt: "From the first query to a shareable summary: how familiar tools can work together in a careful analytics workflow."
category: "SQL & Python"
status: draft
readingTime: "8 min read"
order: 4
artwork: toolkit
tags:
  - SQL
  - Python
  - Excel
  - Pandas
sections:
  - id: choose-the-tool
    title: "Choose the right starting point"
  - id: sql
    title: "Ask questions with SQL"
  - id: python
    title: "Transform with Python"
  - id: excel
    title: "Validate and share in Excel"
  - id: workflow
    title: "A repeatable workflow"
  - id: habits
    title: "Habits that save time"
  - id: conclusion
    title: "Keep the process explainable"
codeExamples:
  - title: Monthly revenue query
    language: sql
    code: |
      SELECT
        DATE_TRUNC('month', order_date) AS order_month,
        SUM(order_total) AS revenue
      FROM orders
      WHERE order_date >= DATE '2025-01-01'
      GROUP BY 1
      ORDER BY 1;
  - title: Cleaning and grouping with Pandas
    language: python
    code: |
      import pandas as pd

      orders = pd.read_csv("sample_orders.csv", parse_dates=["order_date"])
      orders = orders.drop_duplicates(subset="order_id")
      orders["order_total"] = pd.to_numeric(orders["order_total"], errors="coerce")

      monthly = (
          orders.dropna(subset=["order_date", "order_total"])
          .assign(month=lambda frame: frame["order_date"].dt.to_period("M"))
          .groupby("month", as_index=False)["order_total"]
          .sum()
      )
---

> **Sample draft:** The tables and snippets below are generic examples. They are not connected to a real company or dataset.

<h2 id="choose-the-tool">Choose the right starting point</h2>

My toolkit is less about choosing one perfect tool and more about matching the work to the question. SQL is excellent for filtering and aggregating structured tables. Python is useful for repeatable cleaning, exploration, and automation. Excel is an approachable way to review a small result with collaborators.

<h2 id="sql">Ask questions with SQL</h2>

Start with a narrow, readable query. For this fictional `orders` table, a monthly revenue summary can be expressed as a short, auditable SQL query. The copyable example is included below.

Before trusting the result, verify the date range, currency, refund policy, and whether `order_total` includes tax or shipping. Names in a query do not define business meaning by themselves.

<h2 id="python">Transform with Python</h2>

Pandas is helpful for checking types, nulls, and duplicate records. The following made-up-file example demonstrates a repeatable cleaning and grouping step; adapt it only to a real, authorized dataset.

Treat coercion as a signal to investigate: count values that became missing, and avoid silently discarding records without documenting why.

<h2 id="excel">Validate and share in Excel</h2>

Excel can help stakeholders inspect a summarized table, test a pivot, or add context to a chart. Keep a clean raw-data tab separate from transformations, use explicit column names, and document filters. Avoid making an untracked manual edit to the only copy of a source file.

<h2 id="workflow">A repeatable workflow</h2>

1. Clarify the decision and define the metrics.
2. Inspect the source, permissions, coverage, and data dictionary.
3. Query or load a small sample, then profile missingness and types.
4. Clean with reversible, documented steps.
5. Analyze and validate totals against an independent check.
6. Visualize the result and explain limits.
7. Share a reproducible file or query with its assumptions.

<h2 id="habits">Habits that save time</h2>

Name intermediate tables clearly, keep a short changelog, use version control for scripts, and record the date range behind every metric. Small validation checks—row counts, unique keys, and subtotal comparisons—can catch mistakes before a polished dashboard makes them harder to spot.

<h2 id="conclusion">Keep the process explainable</h2>

SQL, Python, and Excel each have a place in an analyst's workflow. The best toolkit is one that makes the assumptions visible, lets another person verify the steps, and keeps the original data safe.
