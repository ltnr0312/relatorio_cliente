# AI Agents Organization Gap Report

Date: 2026-07-20

## 1) Reorganization Performed (existing files reused)

The following target files were created by reusing content already present in other .ai locations:

- .ai/memory/project-context.md <= .ai/memory/context.md
- .ai/memory/architecture-decisions.md <= .ai/memory/decisions.md
- .ai/memory/implementation-history.md <= .ai/memory/changelog.md
- .ai/memory/sprint-memory.md <= .ai/memory/sprint-notes.md
- .ai/rules/frontend-rules.md <= .ai/rules/ui-rules.md
- .ai/rules/database-rules.md <= .ai/rules/sql-rules.md
- .ai/runbooks/release.md <= .ai/runbooks/release-checklist.md
- .ai/runbooks/database-recovery.md <= .ai/runbooks/database-restore.md
- .ai/runbooks/hotfix.md <= .ai/prompts/development/hotfix.md
- .ai/templates/feature-template.md <= .ai/templates/feature-request-template.md
- .ai/templates/pr-template.md <= .ai/templates/pull-request-template.md

Total reused/normalized: 11 files.

## 2) Missing Files After Reorganization

Total missing: 25 files.

### Protocol (6)

- .ai/protocol/agent-protocol.md
- .ai/protocol/workflow-engine.md
- .ai/protocol/artifact-contracts.md
- .ai/protocol/communication-protocol.md
- .ai/protocol/decision-matrix.md
- .ai/protocol/state-machine.md

### Memory (3)

- .ai/memory/technical-debt.md
- .ai/memory/known-limitations.md
- .ai/memory/glossary-memory.md

### Rules (7)

- .ai/rules/architecture-rules.md
- .ai/rules/backend-rules.md
- .ai/rules/security-rules.md
- .ai/rules/performance-rules.md
- .ai/rules/documentation-rules.md
- .ai/rules/observability-rules.md
- .ai/rules/decision-rules.md

### Runbooks (3)

- .ai/runbooks/feature-delivery.md
- .ai/runbooks/dependency-update.md
- .ai/runbooks/security-incident.md

### Templates (6)

- .ai/templates/api-template.md
- .ai/templates/migration-template.md
- .ai/templates/release-template.md
- .ai/templates/runbook-template.md
- .ai/templates/bug-report-template.md
- .ai/templates/test-plan-template.md

## 3) Suggested Creation Order

1. Protocol (high structural impact)
2. Rules (governance and quality guardrails)
3. Memory (knowledge continuity)
4. Runbooks (operations readiness)
5. Templates (execution acceleration)

## 4) Planning Notes

- Core layered agent architecture is already in place under .ai/agents.
- Bootstrap and implementation prompts are already present in .ai/prompts.
- The main remaining gap is governance/protocol scaffolding and standardization docs.
