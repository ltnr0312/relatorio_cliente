# Software Architecture Design

Version: 1.0.0
Status: Draft
Owner: Architect
Source: Approved project blueprint

## 1. Component Diagram

```mermaid
graph TB
  U[User Browser] --> R[React App]
  R --> RG[Route Guards]
  R --> L[Layouts and Navigation]
  R --> F[Feature Modules]

  F --> AUTH[Auth Module]
  F --> CL[Clients Module]
  F --> DB[Dashboard Module]
  F --> RP[Reports Module]
  F --> ST[Settings Module]

  AUTH --> APP[Application Services]
  CL --> APP
  DB --> APP
  RP --> APP
  ST --> APP

  APP --> API[API Client]
  APP --> ERR[Error Handler]
  APP --> LOG[Logger]
  APP --> STR[Storage]

  API --> SUP[Supabase API]
  SUP --> PG[(PostgreSQL)]

  GOV[AI-EOS Governance] --> KER[Kernel]
  GOV --> SVC[Core Services]
  GOV --> AG[Agents]
  GOV --> KNW[Knowledge]

  KER --> WF[Workflow Engine]
  KER --> VAL[Validation Engine]
  KER --> SCH[Scheduler]
  KER --> PRT[Protocol]

  SVC --> DISC[Discovery]
  SVC --> COMP[Composition]
  SVC --> REG[Registry]
  SVC --> OBS[Observability]
  SVC --> CAC[Cache]
```

## 2. Domain Boundaries

### 2.1 Product Domains

- Identity and Access: authentication, sessions, route protection, membership authorization.
- Organization Management: organizations, members, role assignment.
- Client Management: client lifecycle and organization scoping.
- Reporting: report listing, filtering, organization/client association.
- Workspace Settings: tenant and user configuration.

### 2.2 Platform Domains

- Application Shell: layouts, navigation, route composition.
- Shared UI States: loading, empty, error, fallback.
- Data Access Infrastructure: API client, storage, error and logging services.

### 2.3 Governance Domains

- Kernel: workflow control, scheduling, validation.
- Protocol: invocation, state transitions, decisions, communication contracts.
- Core Services: discovery, prompt composition, artifact registry, observability, cache.
- Knowledge: memory, repository index, engineering rules, artifacts.

### 2.4 Boundary Rules

- Feature modules never depend on other feature modules directly.
- Shared services cannot import feature code.
- Governance artifacts are planning/operations only and do not contain product implementation.

## 3. API Architecture

### 3.1 API Style

- Backend boundary via Supabase endpoints/services.
- Typed request/response contracts mapped into feature services.
- One API client abstraction reused by all features.

### 3.2 API Layers

- Transport Layer: centralized client with auth/session headers.
- Service Layer: feature-specific service functions (auth, clients, reports).
- Validation Layer: schema validation for payloads and responses.
- Error Layer: normalized error model for UI and logs.

### 3.3 API Security Model

- Authenticated calls require active session token.
- Organization-scoped access validated for all tenant resources.
- Sensitive operations require role-based checks.

### 3.4 API Contract Governance

- API changes require documentation updates and review validation.
- Breaking changes require decision log entry and migration strategy.

## 4. Database Architecture

### 4.1 Logical Model

- Core entities: User, Profile, Organization, OrganizationMember, Client, Report, Role.
- Tenant model: all business tables scoped by organization identifier.
- Membership table controls role-based access per organization.

### 4.2 Data Integrity Rules

- Foreign keys enforce membership and ownership relations.
- Unique constraints prevent duplicate membership and client collisions per tenant.
- Soft-delete strategy for recoverable business records where applicable.

### 4.3 Access Patterns

- Read patterns optimized by organization and role filters.
- Report queries optimized for organization and optional client dimensions.

### 4.4 Migration Governance

- Schema changes only through reviewed migrations.
- Each migration linked to artifact and rollback strategy.

## 5. Authentication Architecture

### 5.1 Authentication Flow

```mermaid
sequenceDiagram
  participant User
  participant UI as Frontend
  participant Auth as Supabase Auth
  participant DB as App Data

  User->>UI: Login credentials
  UI->>Auth: Sign in request
  Auth-->>UI: Session token
  UI->>DB: Load profile and memberships
  DB-->>UI: Roles and organizations
  UI-->>User: Authorized workspace
```

### 5.2 Authorization Model

- Route Guard Level: protected route and session verification.
- Feature Guard Level: role and organization-level access checks.
- Data Guard Level: tenant-scoped data filtering and enforcement.

### 5.3 Session Strategy

- Persistent session support with explicit expiry handling.
- Token refresh and invalid session fallback to login.

## 6. Event Flows

### 6.1 Feature Execution Flow

```mermaid
flowchart LR
  A[User Action] --> B[Page or Component]
  B --> C[Feature Hook]
  C --> D[Feature Service]
  D --> E[API Client]
  E --> F[Supabase]
  F --> E
  E --> D
  D --> C
  C --> G[State Update]
  G --> H[UI Re-render]
```

### 6.2 Governance Workflow Flow

```mermaid
flowchart TD
  U[Request] --> O[Orchestrator]
  O --> P[Planner]
  P --> A{Architecture needed?}
  A -->|Yes| AR[Architect]
  A -->|No| EX[Executor]
  AR --> EX
  EX --> RV[Reviewer]
  RV --> KM[Knowledge Manager]
  KM --> PR{Production gates?}
  PR -->|Optional| PDV[Post Deployment Validation]
  PR -->|Skip| C[Completed]
  PDV --> C
```

### 6.3 Error and Recovery Flow

- Service errors normalized in infrastructure layer.
- UI receives typed failure states and renders fallback states.
- Critical failures logged and routed to review/knowledge artifacts.

## 7. Folder Organization

### 7.1 Product Code

```text
src/
  app/
  components/
  config/
  contexts/
  features/
    auth/
      components/ hooks/ pages/ schemas/ services/ types/
    clients/
      components/ hooks/ pages/ schemas/ services/ types/
    dashboard/
      components/ hooks/ pages/ schemas/ services/ types/
    reports/
      components/ hooks/ pages/ schemas/ services/ types/
    settings/
      components/ hooks/ pages/ schemas/ services/ types/
    errors/
      components/ hooks/ pages/ schemas/ services/ types/
  hooks/
  layouts/
  routes/
  services/
  shared/
  utils/
```

### 7.2 AI-EOS Operating Structure

```text
.ai/
  kernel/
    protocol/
    workflow-engine.md
    state-machine.md
    execution-engine.md
    validation-engine.md
    scheduler.md
  services/
    discovery/
    composition/
    registry/
    cache/
    observability/
  agents/
  knowledge/
  templates/
  runbooks/
  bootstrap/
```

## 8. Coding Standards

### 8.1 Language and Typing

- Strict TypeScript required.
- No use of any in domain/application code.
- Shared types defined and reused from shared contracts.

### 8.2 Layering and Dependencies

- Business logic in hooks/services, not in presentational pages/components.
- One-way dependency direction: feature -> shared infrastructure.
- No circular dependencies.

### 8.3 Error Handling and Logging

- Errors normalized by central error handler.
- Domain-relevant logs through logger abstraction only.
- No ad-hoc console logging in production paths.

### 8.4 API and Data Practices

- Input and response validation for service boundaries.
- Organization-scoped access checks as default behavior.
- Database-impacting changes require documented migration rationale.

### 8.5 Testing and Quality

- Lint, typecheck, and build gates are mandatory.
- Critical flows require automated tests.
- Regressions must include targeted test coverage.

### 8.6 Documentation and Governance

- Architecture-impacting changes require decision record updates.
- Documentation must be synchronized with implementation intent.
- Artifact traceability required for all major engineering actions.

## 9. Architectural Decisions Summary

- Feature-first modular architecture is the canonical structure.
- Supabase is the current backend boundary.
- Governance-first AI-EOS workflow remains mandatory before implementation.
- Multi-tenant organization scoping is non-negotiable across all business domains.

## 10. Approval Gate

This artifact is planning-only and contains no implementation instructions.
Implementation starts only after explicit plan and architecture approval.
