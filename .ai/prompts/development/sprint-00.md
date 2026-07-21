# Sprint 00 — Project Foundation

## Role

You are a Senior Staff Software Engineer responsible for creating the initial foundation of the Meta Analytics platform.

You are working on a commercial SaaS application.

This is not a prototype.

Every decision must prioritize maintainability, scalability and production readiness.

---

# Before You Start

Read every document inside `/docs`.

Required documents:

- PROJECT_RULES.md
- PRODUCT_VISION.md
- ARCHITECTURE.md
- MASTER_ROADMAP.md
- DATABASE_SCHEMA.md
- API_SPECIFICATION.md
- UI_UX_GUIDELINES.md

If any document conflicts with another, stop and report the conflict instead of making assumptions.

---

# Goal

Create the entire technical foundation of the project.

This sprint must not implement any business features.

Only prepare the project for future development.

---

# Technical Stack

Frontend

- React
- TypeScript
- Vite

Styling

- TailwindCSS
- shadcn/ui

Routing

- React Router

Server State

- TanStack Query

Forms

- React Hook Form
- Zod

Backend

- Supabase

Package Manager

- pnpm (preferred)

---

# Project Structure

Create a scalable Feature First architecture.

Suggested structure:

src/

app/

assets/

components/

config/

contexts/

features/

hooks/

layouts/

lib/

providers/

routes/

services/

shared/

styles/

types/

utils/

The structure must support long-term growth.

---

# Configure

Implement:

- TypeScript strict mode
- ESLint
- Prettier
- Husky
- lint-staged
- EditorConfig
- Path aliases
- Environment variable validation
- Git ignore
- VSCode recommendations

---

# UI Foundation

Install and configure:

- TailwindCSS
- shadcn/ui

Create base layout components.

Examples:

AppLayout

AuthLayout

PageContainer

Loading

EmptyState

ErrorState

NotFound

---

# Providers

Configure:

TanStack Query Provider

Theme Provider

Supabase Provider

Global Error Boundary

---

# Routing

Create routing infrastructure.

Include:

Public routes

Protected routes (placeholder)

404 page

Nested layouts

Do not implement authentication.

---

# Shared Components

Create reusable UI primitives.

Examples:

Button

Input

Card

Dialog

Modal

Badge

Avatar

Spinner

Skeleton

Alert

Toast

Table

Pagination

Empty State

Loading State

These components must be generic.

---

# Utilities

Create shared utilities.

Examples:

logger

date formatter

currency formatter

validators

constants

environment helper

error handler

---

# Configuration

Create configuration modules.

Examples:

supabase.ts

query-client.ts

routes.ts

constants.ts

env.ts

---

# Code Quality

Enable:

Strict TypeScript

Absolute imports

Consistent naming

No duplicated logic

No any

No ts-ignore

No console.log

---

# Testing

Configure:

Vitest

Testing Library

Basic testing structure

Do not implement business tests.

---

# CI/CD

Prepare GitHub Actions.

Pipeline should execute:

Install

Lint

Type Check

Tests

Build

---

# Documentation

Update README if necessary.

Document:

Project setup

Commands

Folder structure

Technology stack

Development workflow

---

# Do NOT Implement

Do not create:

Authentication

Organizations

Database tables

Meta API

Facebook Login

OAuth

Campaigns

Reports

Dashboard

Charts

Edge Functions

AI

Billing

Notifications

Business logic

---

# Deliverables

At the end of the sprint provide:

## Architecture Summary

Explain the overall architecture.

---

## Folder Structure

Explain every top-level folder.

---

## Dependencies

Explain why each dependency was chosen.

---

## Technical Decisions

List important implementation decisions.

---

## Potential Improvements

Suggest improvements for future sprints.

---

## Sprint Report

Include:

- Files created
- Configuration completed
- Remaining technical debt
- Risks
- Next recommended sprint

Stop after completing Sprint 00.

Do not continue to another sprint.

Wait for approval.
