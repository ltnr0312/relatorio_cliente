# AI Repository Index Specification

Version: 1.0.0

Status: Draft

Owner: AI Engineering Runtime

---

# Purpose

The Repository Index provides a structured inventory of the repository.

It enables AI agents to discover project resources without scanning the entire repository.

The index describes what exists, where it exists, how it relates to other resources, and when it should be loaded.

It never contains implementation.

It contains metadata only.

---

# Objectives

The Repository Index enables:

- Fast context discovery
- Deterministic document loading
- Dependency awareness
- Semantic repository navigation
- Reduced token usage
- Consistent context selection

---

# Core Principles

## Repository as Knowledge

The repository is treated as a knowledge graph.

Every file belongs to a category.

Every category has relationships.

---

## Metadata Only

The index stores metadata.

It never duplicates documentation.

It references documentation.

---

## Single Source of Truth

Each resource appears only once.

No duplicated entries.

---

## Explicit Relationships

Relationships must be documented.

Examples:

Architecture

↓

API

↓

Backend

↓

Database

---

## Evolvable

The index must evolve with the repository.

Every new document should be indexed.

---

# Resource Categories

Repository resources belong to one category.

## Documentation

Examples

README

Architecture

Roadmap

Vision

Implementation Plan

---

## Rules

Examples

Coding Rules

API Rules

Security Rules

Testing Rules

---

## Agents

Examples

Planner

Architect

Executor

Reviewer

---

## Runtime

Examples

Context Loader

Execution Engine

Memory Loader

---

## Templates

Examples

ADR

Feature

API

Migration

Runbook

---

## Memory

Examples

Technical Debt

Lessons Learned

Architecture Decisions

---

## Artifacts

Examples

Execution Plan

Review Report

Knowledge Update

---

## Runbooks

Examples

Deployment

Rollback

Incident

Recovery

---

# Resource Metadata

Every indexed resource contains:

```yaml
id:
name:
path:
category:
owner:
description:
version:
status:
tags:
dependencies:
related_resources:
loaded_by:
```

---

# Dependency Mapping

Every resource may declare:

Depends On

Used By

Related To

Supersedes

Replaced By

Referenced By

---

Example

Architecture

↓

API Specification

↓

Backend Rules

↓

Executor

---

# Loading Rules

Every resource defines:

Always Load

Sometimes Load

Never Auto Load

---

Example

README

Always

Architecture

Depends on workflow

Security Rules

Security workflows only

Deployment Runbook

Deployment only

---

# Context Mapping

Example

Planner

↓

Architecture

Implementation Plan

Project Rules

Technical Debt

Previous Execution Plans

---

Architect

↓

Architecture

ADR History

Database Schema

API Specification

Project Structure

---

Executor

↓

Execution Plan

Architecture

Coding Rules

Relevant Modules

API Rules

Database Rules

---

Reviewer

↓

Implementation Report

Architecture

Testing Rules

Security Rules

Documentation Rules

---

# Repository Domains

Logical repository domains.

Business

Architecture

Frontend

Backend

Database

Infrastructure

Security

Testing

Documentation

Operations

Governance

Runtime

Templates

Memory

Artifacts

---

# Search Strategy

Preferred order

Exact Resource

↓

Category

↓

Tags

↓

Dependencies

↓

Related Resources

↓

Repository Scan

Repository scanning is the last option.

---

# Version Awareness

Each indexed resource records:

Version

Last Update

Compatibility

Deprecated Status

Replacement

---

# Lifecycle

Draft

Active

Deprecated

Archived

Removed

Only Active resources may be loaded automatically.

---

# Validation

Repository Index validates:

Broken references

Missing resources

Duplicated resources

Invalid categories

Circular dependencies

Unknown owners

---

# Ownership

Every indexed resource has one owner.

Examples

Architecture

Owner

Architect

Implementation Plan

Owner

Planner

Execution Report

Owner

Executor

Technical Debt

Owner

Knowledge Manager

---

# Synchronization

The index should be updated whenever:

New document added

Document removed

Document renamed

Folder structure changes

New agent introduced

New workflow introduced

Architecture evolves

---

# Outputs

The Repository Index provides:

Resource Catalog

Dependency Graph

Loading Map

Ownership Map

Context Discovery Report

---

# Future Compatibility

The Repository Index should support:

Multi-repository systems

Monorepos

Microservices

Knowledge Graphs

Vector Search

Semantic Retrieval

IDE integrations

MCP servers

---

# Engineering Philosophy

The repository is not just a collection of files.

It is a structured engineering knowledge base.

The Repository Index transforms the repository into a discoverable, navigable and machine-understandable system.

Agents should discover knowledge through the index, not by guessing file locations.

# Minha sugestão de arquitetura

Neste ponto, eu faria uma pequena reorganização do `runtime/` para refletir responsabilidades mais claras:

```
.ai/runtime/
├── discovery/
│   ├── repository-index.md
│   ├── context-loader.md
│   └── memory-loader.md
│
├── execution/
│   ├── prompt-composer.md
│   ├── execution-engine.md
│   └── validation-engine.md
│
└── registry/
	└── artifact-registry.md
```

Essa divisão separa três responsabilidades distintas:

- **Discovery**: descobrir e carregar conhecimento.
- **Execution**: preparar e executar agentes.
- **Registry**: registrar e rastrear artefatos produzidos.
