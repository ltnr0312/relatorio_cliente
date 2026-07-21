# AI Prompt Composer Specification

Version: 1.0.0

Status: Draft

Owner: AI Engineering Runtime

---

# Purpose

The Prompt Composer is responsible for assembling the complete execution prompt for an AI agent.

It combines:

- User Request
- Workflow Context
- Documentation
- Engineering Rules
- Project Memory
- Artifacts
- Runtime Metadata

into a single structured execution package.

The Prompt Composer does not generate responses.

It prepares the optimal input for an AI agent.

---

# Objectives

The Prompt Composer ensures:

- Deterministic prompt generation
- Minimal token usage
- Maximum relevance
- Consistent execution
- Model independence
- High engineering quality

---

# Core Principles

## Structured Composition

Prompts are assembled from structured sections.

Never concatenate documents randomly.

---

## Minimal Context

Include only relevant information.

Avoid unnecessary documentation.

Avoid duplicated context.

---

## Deterministic

Equal inputs must generate equal prompts.

Prompt composition must be repeatable.

---

## Model Agnostic

Prompt structure must work with:

- GPT
- Claude
- Gemini
- Llama
- Mistral
- Future models

No provider-specific behavior.

---

# Inputs

The Prompt Composer consumes:

User Request

Workflow State

Agent Definition

Context Package

Memory Package

Engineering Rules

Artifacts

Repository Metadata

Runtime Metadata

---

# Prompt Composition Pipeline

The prompt is assembled in stages.

Stage 1

System Identity

↓

Stage 2

Agent Definition

↓

Stage 3

Current Workflow

↓

Stage 4

Execution Objective

↓

Stage 5

Context Package

↓

Stage 6

Memory Package

↓

Stage 7

Engineering Rules

↓

Stage 8

Relevant Artifacts

↓

Stage 9

Execution Constraints

↓

Stage 10

Expected Deliverables

---

# Prompt Sections

Every prompt contains:

## Identity

Who is executing.

---

## Mission

What must be accomplished.

---

## Current Workflow

Workflow state.

Current agent.

Previous agent.

Next expected agent.

---

## Objective

Current engineering task.

---

## Context

Repository context.

Architecture.

Business rules.

Documentation.

---

## Memory

Relevant historical knowledge.

---

## Rules

Applicable engineering rules.

---

## Constraints

Architecture

Security

Performance

Quality

Governance

---

## Artifacts

Input artifacts.

Required outputs.

---

## Deliverables

Expected deliverables.

---

## Validation

Validation requirements.

---

# Context Ordering

Order matters.

Highest priority:

User Request

↓

Execution Plan

↓

Architecture

↓

Rules

↓

Memory

↓

Artifacts

↓

Repository Metadata

Lowest priority:

Historical Information

---

# Prompt Compression

The composer should:

Remove duplicates

Merge repeated concepts

Prefer summaries

Prefer references

Reduce token consumption

---

# Conflict Resolution

When conflicting information exists:

Priority:

Approved Workflow

↓

Approved Documentation

↓

Approved ADR

↓

Latest Artifact

↓

Repository State

Never merge conflicting information silently.

---

# Agent Customization

Every agent receives a specialized prompt.

---

## Orchestrator

Focus:

Classification

Workflow selection

Agent coordination

---

## Planner

Focus:

Analysis

Planning

Dependencies

Risk

---

## Architect

Focus:

Architecture

Trade-offs

Scalability

---

## Executor

Focus:

Implementation

Testing

Documentation

---

## Reviewer

Focus:

Validation

Compliance

Security

Quality

---

## Knowledge Manager

Focus:

Knowledge synchronization

Documentation

Historical records

---

# Prompt Validation

Before delivery validate:

Workflow identified

Agent identified

Objective defined

Context loaded

Memory loaded

Rules applied

Artifacts attached

No conflicting information

---

# Outputs

The Prompt Composer generates:

Execution Prompt

Prompt Metadata

Composition Report

Validation Report

Prompt Hash

---

# Prompt Metadata

Each generated prompt includes:

```yaml
prompt_id:
workflow:
agent:
version:
context_version:
memory_version:
artifact_version:
generated_at:
token_estimate:
hash:
```

---

# Performance

Optimize:

Prompt relevance

Prompt size

Prompt clarity

Prompt determinism

Token efficiency

---

# Extensibility

Support:

New prompt sections

New agent types

External context providers

Tool integrations

Multi-model execution

---

# Future Compatibility

Compatible with:

LLM orchestration frameworks

MCP

Agentic workflows

IDE integrations

CI/CD pipelines

API execution

Distributed AI systems

---

# Compliance

A prompt is compliant only when:

All required sections exist

Required context included

Required memory included

Rules applied

Artifacts referenced

Validation completed

---

# Engineering Philosophy

The quality of an AI system is determined long before the model generates an answer.

The Prompt Composer transforms engineering knowledge into executable intelligence.

A great model with a poor prompt produces inconsistent results.

A well-composed prompt enables consistent engineering across any capable AI model.

# Neste ponto eu faria uma mudança importante

Até agora chamamos essa camada de **Runtime**.

Mas olhando para a arquitetura completa, ela já deixou de ser apenas um runtime.

Ela virou um **Execution Layer**.

Eu reorganizaria assim:

```
.ai/
│
├── protocol/
│
├── agents/
│
├── execution/
│   ├── discovery/
│   │   ├── repository-index.md
│   │   ├── context-loader.md
│   │   └── memory-loader.md
│   │
│   ├── composition/
│   │   └── prompt-composer.md
│   │
│   ├── orchestration/
│   │   ├── execution-engine.md
│   │   └── validation-engine.md
│   │
│   └── registry/
│       └── artifact-registry.md
│
├── memory/
├── rules/
├── templates/
└── runbooks/
```

Essa estrutura separa claramente:

- **Discovery** → encontra conhecimento.
- **Composition** → monta o pacote de execução.
- **Orchestration** → executa e valida o fluxo.
- **Registry** → registra os resultados.
