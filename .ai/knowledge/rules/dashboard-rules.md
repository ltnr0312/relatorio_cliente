# Dashboard Rules

Project: Meta Analytics

Version: 1.0

---

# Purpose

This document defines the standards for every dashboard built within the Meta Analytics platform.

The goal is to ensure:

- Consistency
- Performance
- Readability
- Actionability
- Accessibility
- Scalability

Dashboards are decision-making tools.

They are not reports.

Every dashboard must help users make better decisions faster.

---

# Dashboard Philosophy

Every dashboard must answer one or more of these questions:

What happened?

Why did it happen?

Is it good or bad?

What should I do next?

If a widget cannot answer at least one of these questions, it should not exist.

---

# Design Principles

Always prioritize:

Clarity

Signal over noise

Minimalism

Fast scanning

Actionability

Consistency

Never overload the user.

---

# Information Hierarchy

Every dashboard follows this order.

1. Global Filters

↓

2. KPIs

↓

3. Trends

↓

4. Performance Breakdown

↓

5. Detailed Tables

↓

6. Recent Activity

↓

7. Recommendations

Never invert this hierarchy without justification.

---

# Dashboard Sections

Every dashboard should contain only the sections that provide value.

Allowed sections:

Overview

Performance

Campaigns

Ad Sets

Ads

Audience

Conversions

Budget

Recommendations

Alerts

Activity

Settings

---

# KPIs

KPIs must always appear at the top.

Maximum:

6 KPI cards

Preferred:

4 KPI cards

Each KPI answers one question.

Examples

Spend

Revenue

ROAS

CTR

CPA

Impressions

Reach

Frequency

Conversions

Cost per Result

---

# KPI Card Structure

Each KPI card must contain:

Title

Value

Comparison

Trend Indicator

Time Range

Tooltip

Optional Target

Example

Spend

R$ 15.230

↑ 12%

Compared to previous period

---

# KPI Rules

Always include:

Current value

Trend

Comparison

Time period

Never display isolated numbers.

Context is mandatory.

---

# Trend Indicators

Allowed indicators

Up

Down

Neutral

Unknown

Color alone must never indicate meaning.

Always combine:

Color

Icon

Text

---

# Time Comparison

Support:

Yesterday

Last 7 Days

Last 30 Days

This Month

Previous Month

Custom Range

Year over Year

Always indicate comparison period.

---

# Filters

Filters belong at the top.

Common filters

Organization

Client

Provider

Ad Account

Campaign

Status

Objective

Country

Date Range

Filters should persist when appropriate.

---

# Global Date Range

Every dashboard must support a global date selector.

All widgets must react to the same period.

Avoid independent date selectors.

---

# Charts

Every chart must answer one question.

Never create charts for decoration.

Allowed chart types

Line

Bar

Stacked Bar

Area

Pie (sparingly)

Donut (sparingly)

Scatter

Heatmap

Funnel

Table

---

# Chart Rules

Every chart must contain:

Title

Subtitle (optional)

Legend

Tooltip

Axis labels

Empty state

Loading state

Error state

Responsive behavior

---

# Chart Colors

Use semantic colors.

Positive

Success palette

Negative

Danger palette

Neutral

Gray palette

Comparisons

Primary palette

Never use random colors.

Keep color assignments consistent.

---

# Tables

Tables should include:

Sorting

Filtering

Search

Pagination

Column visibility

Sticky header

Bulk actions (when applicable)

Responsive layout

---

# Table Columns

Prioritize:

Name

Status

Primary Metric

Secondary Metric

Trend

Actions

Avoid excessive columns.

Prefer expandable rows.

---

# Drill-Down

Every major KPI should support drill-down.

Example

Spend

↓

Campaigns

↓

Ad Sets

↓

Ads

Users should never lose context.

---

# Empty States

Every widget must explain:

Why no data exists.

How to generate data.

Suggested next action.

---

# Loading States

Prefer skeletons.

Avoid blocking the entire dashboard.

Widgets should load independently.

---

# Error States

Every widget should display:

Friendly message

Retry action

Support reference (optional)

Never expose raw errors.

---

# Alerts

Alerts are reserved for important events.

Examples

Budget exhausted

Campaign rejected

Disconnected account

Token expired

ROAS below threshold

Avoid notification fatigue.

---

# Recommendations

Recommendations should always include:

Observation

Reason

Suggested action

Expected impact

Confidence level (optional)

Never recommend actions without supporting data.

---

# AI Insights

AI-generated insights must:

Be clearly identified.

Explain reasoning.

Reference supporting metrics.

Never replace raw data.

Always allow users to verify conclusions.

---

# Performance

Dashboards must:

Lazy load heavy widgets.

Cache requests.

Paginate large datasets.

Avoid unnecessary re-renders.

Never load all charts simultaneously if avoidable.

---

# Refresh Strategy

Support:

Manual refresh

Automatic refresh (configurable)

Last updated timestamp

Never refresh silently without user awareness.

---

# Responsiveness

Desktop

Multi-column layout

Tablet

Reduced columns

Mobile

Single-column layout

Important KPIs must always remain visible.

---

# Accessibility

Charts must not rely only on color.

Tables must support keyboard navigation.

Tooltips must be accessible.

Interactive elements must have labels.

---

# Dashboard Performance Budget

Target

First Load

< 2 seconds

Widget Refresh

< 500 ms

Filter Response

< 300 ms

Chart Render

< 200 ms

These are goals, not guarantees.

Measure before optimizing.

---

# Widget Rules

Each widget must have:

Purpose

Owner

Reusable API

Typed Props

Loading

Empty

Error

Responsive behavior

No widget should exceed one responsibility.

---

# Widget Naming

Examples

KpiCard

SpendChart

CampaignTable

RoasTrend

BudgetGauge

RecommendationsPanel

ActivityTimeline

---

# Dashboard State

Never duplicate server state.

Use React Query.

Avoid unnecessary Context.

Keep widget state isolated whenever possible.

---

# Export

Supported formats

CSV

PDF

Excel (future)

Exports must respect active filters.

---

# Dashboard Security

Respect organization isolation.

Respect user roles.

Never expose unauthorized metrics.

Every query must respect RLS.

---

# AI Rules

Before creating any widget ask:

What decision does this help the user make?

Can this information already be shown elsewhere?

Does this reduce cognitive load?

Can it be reused?

Does it follow the dashboard hierarchy?

If the answer is "No"

Do not implement the widget.

---

# Final Checklist

Before approving any dashboard verify:

✓ KPIs visible first

✓ Consistent filters

✓ Responsive

✓ Accessible

✓ Loading states

✓ Empty states

✓ Error states

✓ Drill-down available

✓ Performance acceptable

✓ Semantic colors

✓ Export supported

✓ RLS respected

✓ Typed components

✓ Reusable widgets

Only after all checks pass should the dashboard be considered production-ready.

---

# Dashboard Anti-Patterns

Never:

- Create dashboards with more than 6 KPI cards.
- Use pie charts for time-series data.
- Display numbers without context.
- Mix unrelated metrics in the same widget.
- Overload users with charts.
- Use more than one global date selector.
- Hide critical metrics below the fold.
- Use color as the only indicator of status.
- Block the entire dashboard while one widget loads.
- Create one-off widgets that cannot be reused.
- Query external providers directly from dashboard components.
- Embed business logic inside React components.
