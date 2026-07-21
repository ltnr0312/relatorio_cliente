# UI Rules

Project: Meta Analytics

Version: 1.0

---

# Purpose

This document defines the UI and UX standards for the Meta Analytics platform.

Its goal is to ensure every screen, component and interaction follows the same design language.

Consistency is more important than creativity.

Every AI and developer must follow these rules.

---

# Design Philosophy

The interface must feel:

Professional

Minimal

Fast

Elegant

Accessible

Predictable

The UI should communicate confidence and simplicity.

Never overload users with unnecessary information.

---

# Design Inspiration

The product should be inspired by:

- Linear
- Stripe Dashboard
- Vercel Dashboard
- Notion
- GitHub
- Supabase

This is inspiration only.

Never copy designs.

---

# Visual Principles

Prioritize:

Clarity

Hierarchy

Whitespace

Consistency

Feedback

Accessibility

Performance

---

# Layout

Always use a predictable layout.

Desktop

Header

↓

Sidebar

↓

Content Area

↓

Footer (optional)

Mobile

Header

↓

Content

↓

Bottom Navigation (when appropriate)

---

# Grid

Use an 8px spacing system.

Allowed spacing values:

4

8

12

16

24

32

40

48

64

80

96

Avoid arbitrary spacing values.

---

# Page Structure

Every page should contain:

Page Title

Description (optional)

Primary Actions

Secondary Actions

Main Content

Empty State

Loading State

Error State

---

# Typography

Hierarchy

Heading 1

Heading 2

Heading 3

Heading 4

Body

Caption

Use typography to create hierarchy.

Never use typography only for decoration.

---

# Colors

Colors must communicate meaning.

Primary

Application identity

Success

Positive actions

Warning

Attention required

Danger

Destructive actions

Info

Neutral information

Avoid decorative colors.

---

# Icons

Use only one icon library.

Icons should:

Be recognizable

Have consistent size

Never replace labels when labels improve clarity

Icons support content.

They do not replace content.

---

# Buttons

Types

Primary

Secondary

Outline

Ghost

Danger

Link

Only one primary button per section.

Avoid multiple competing actions.

---

# Forms

Every form must contain:

Labels

Help text (when necessary)

Validation

Success feedback

Error feedback

Loading state

Disabled state

Never rely on placeholders as labels.

---

# Inputs

Inputs should:

Have labels

Support keyboard navigation

Show validation clearly

Never truncate user input unnecessarily

---

# Tables

Tables should support:

Sorting

Filtering

Pagination

Loading

Empty state

Error state

Responsive behavior

Bulk actions (when appropriate)

---

# Cards

Cards should contain one primary concept.

Avoid overcrowding.

Each card should answer one question.

---

# Modals

Use modals only when:

Immediate context is important.

Confirmation is required.

Quick editing is needed.

Never build entire workflows inside modals.

---

# Navigation

Navigation must always answer:

Where am I?

Where can I go?

How do I go back?

Avoid deep navigation hierarchies.

---

# Loading States

Never leave blank screens.

Use:

Skeletons

Progress indicators

Spinners (only for short operations)

Prefer skeletons over spinners.

---

# Empty States

Every empty state must explain:

Why nothing is displayed.

What the user should do next.

Provide a primary action whenever possible.

---

# Error States

Every error state must include:

Clear explanation

Possible cause

Recovery action

Retry option (when appropriate)

Never expose technical errors.

---

# Notifications

Use notifications only when:

Action succeeded

Action failed

User attention is required

Avoid notification overload.

---

# Dialogs

Confirmation dialogs are required for:

Delete

Disconnect

Remove

Reset

Destructive actions

Never confirm harmless actions.

---

# Accessibility

Minimum requirements:

Keyboard navigation

Visible focus

ARIA labels

Semantic HTML

Color contrast

Screen reader compatibility

Never sacrifice accessibility for aesthetics.

---

# Responsiveness

Support:

Desktop

Tablet

Mobile

Do not hide important functionality on mobile.

Adapt it.

---

# Animations

Animations should:

Communicate state

Guide attention

Provide feedback

Never distract.

Keep animations subtle.

---

# Dashboard Rules

Dashboards must prioritize:

KPIs

Trends

Alerts

Recent activity

Actions

Do not overload dashboards.

Every widget must have a purpose.

---

# Charts

Charts must:

Have titles

Have legends (when needed)

Have tooltips

Be responsive

Support empty states

Support loading states

Never rely only on color.

---

# Data Formatting

Dates

Localized

Currency

Localized

Percentages

Consistent precision

Numbers

Thousands separators

Never display raw timestamps.

---

# Search

Search should support:

Typing delay

Empty results

Loading

Clear action

Keyboard navigation

---

# Filters

Filters should:

Be removable

Be visible

Be resettable

Persist when appropriate

---

# Theme

Support:

Light

Dark

System

Never create features that only work in one theme.

---

# Component Rules

Components must be:

Reusable

Composable

Typed

Documented

Small

Avoid creating components for one-time use unless justified.

---

# Naming

Component names:

PascalCase

Example

CampaignCard

DashboardHeader

ClientTable

File names

kebab-case

---

# UX Principles

Always reduce:

Clicks

Typing

Waiting

Confusion

Always increase:

Feedback

Confidence

Discoverability

Consistency

---

# AI Rules

Before creating a new screen ask:

Does a similar component already exist?

Can an existing layout be reused?

Is this consistent with the design system?

Does this improve usability?

Does this reduce cognitive load?

If the answer is "No"

Redesign before implementing.

---

# Final Checklist

Before approving any UI:

✓ Responsive

✓ Accessible

✓ Reusable

✓ Typed

✓ Loading state

✓ Empty state

✓ Error state

✓ Dark mode

✓ Keyboard accessible

✓ Consistent spacing

✓ Consistent typography

✓ Consistent colors

✓ Consistent navigation

Only after every item is satisfied should the UI be considered production-ready.

---

# Red Flags

Immediately stop if you are about to:

- Create a new button style without updating the design system.
- Use inconsistent spacing.
- Create multiple primary actions in the same section.
- Hide important actions inside menus without reason.
- Build complex workflows inside modals.
- Use color as the only way to communicate information.
- Create components that cannot be reused.
- Ignore loading, empty or error states.
- Break responsiveness.
- Ignore accessibility requirements.
