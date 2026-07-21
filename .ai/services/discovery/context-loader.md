# AI Context Loader Specification

Version: 1.0.0

Status: Draft

Owner: AI Engineering Runtime

---

# Purpose

The Context Loader is responsible for discovering, selecting, validating and assembling the minimum required context for every AI agent execution.

Its mission is to provide the right information to the right agent at the right time.

Agents should never load the entire repository.

Agents should receive only the context necessary to perform their responsibility.

---

# Objectives

The Context Loader ensures:

- Minimal context
- Relevant context
- Deterministic context selection
- Reduced token usage
- Faster execution
- Higher response quality
- Consistent engineering decisions

---

# Core Principles

## Context is Explicit

Context must always originate from known sources.

Never infer hidden project knowledge.

---

## Context is Minimal

Load only what is necessary.

Avoid unnecessary documentation.

Avoid redundant files.

---

## Context is Deterministic

The same request must always load the same context.

Selection rules must be predictable.

---

## Documentation First

Documentation has priority over implementation.

If documentation conflicts with implementation:

Flag the inconsistency.

---

## Progressive Loading

Load context in layers.

Stop when sufficient context has been obtained.

---

# Context Sources

Context may originate from:

Repository Documentation

AI Memory

Project Rules

Workflow Artifacts

ADR Records

Templates

Runbooks

User Request

Repository Structure

Never use undocumented assumptions.

---

# Context Layers

Layer 1

User Request

↓

Layer 2

Workflow Context

↓

Layer 3

Documentation

↓

Layer 4

Rules

↓

Layer 5

Memory

↓

Layer 6

Artifacts

↓

Layer 7

Repository Structure

---

# Context Categories

Business Context

Technical Context

Architecture Context

Implementation Context

Operational Context

Historical Context

Validation Context

Governance Context

---

# Loading Strategy

Always load in this order:

User Request

↓

Workflow

↓

Relevant Documentation

↓

Applicable Rules

↓

Project Memory

↓

Previous Artifacts

↓

Repository Structure

Stop when sufficient context has been assembled.

---

# Context Resolution

The loader must identify:

Required documents

Required rules

Required ADRs

Required memory

Required artifacts

Required templates

Required runbooks

Unused information must not be loaded.

---

# Agent Context Profiles

## Orchestrator

Loads:

Product Vision

Roadmap

Architecture

Workflow Engine

Decision Matrix

---

## Planner

Loads:

Architecture

Implementation Plan

Rules

Previous Execution Plans

Technical Debt

---

## Architect

Loads:

Architecture

ADRs

Database Schema

API Specification

Project Structure

---

## Executor

Loads:

Execution Plan

Architecture

Coding Rules

Relevant Source Modules

API Rules

Database Rules

---

## Reviewer

Loads:

Implementation Report

Architecture

Security Rules

Testing Rules

Performance Rules

Documentation Rules

---

## Knowledge Manager

Loads:

Implementation Report

Review Report

Memory

ADRs

Technical Debt

Lessons Learned

---

# Context Prioritization

Priority 1

User Request

Priority 2

Execution Artifacts

Priority 3

Project Documentation

Priority 4

Engineering Rules

Priority 5

Project Memory

Priority 6

Repository Structure

Priority 7

Historical Information

---

# Context Validation

Before delivering context verify:

Files exist

Versions compatible

References valid

No duplicate information

No conflicting documentation

Required context available

---

# Missing Context

If required context is unavailable:

Report missing context.

Never fabricate information.

Never guess.

---

# Conflict Resolution

When conflicting information exists:

Prefer:

Approved Documentation

↓

Approved ADR

↓

Latest Approved Artifact

↓

Repository Implementation

Record the conflict.

---

# Context Size

The loader should optimize:

Relevance

Completeness

Token efficiency

Repeatability

Do not maximize quantity.

Maximize usefulness.

---

# Caching

Previously loaded context may be reused if:

Workflow unchanged

Documentation unchanged

Rules unchanged

Artifacts unchanged

Otherwise reload.

---

# Outputs

The Context Loader produces:

Context Package

Selected Documents

Selected Rules

Selected Memory

Selected Artifacts

Loading Report

Validation Report

---

# Future Compatibility

Support:

Incremental loading

Semantic search

Vector databases

Knowledge graphs

External documentation

Multi-repository projects

---

# Engineering Philosophy

The quality of an AI agent depends on the quality of the context it receives.

Loading more information is not better.

Loading the right information is better.

The Context Loader exists to maximize engineering quality while minimizing unnecessary cognitive load.
