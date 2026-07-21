# Meta Analytics

> SaaS platform for Meta Ads analytics — built for marketing agencies, consultants, and businesses.

![Version](https://img.shields.io/badge/version-0.0.1-blue)
![Phase](https://img.shields.io/badge/phase-Foundation%20Complete-brightgreen)
![Sprint](https://img.shields.io/badge/sprint-1-yellow)

---

## Overview

Meta Analytics enables marketing agencies and companies to connect their Meta Business accounts and visualize advertising performance through professional dashboards.

See [PRODUCT_VISION.md](docs/PRODUCT_VISION.md) for the full product vision.

---

## Technology Stack

| Layer    | Technology                          |
| -------- | ----------------------------------- |
| Frontend | React 19, Vite 8, TypeScript 6      |
| Styling  | TailwindCSS v4, shadcn/ui           |
| State    | TanStack Query, React Context       |
| Forms    | React Hook Form + Zod               |
| Backend  | Supabase (Auth, DB, Edge Functions) |
| Database | PostgreSQL (Supabase)               |
| Hosting  | Lovable / GitHub                    |

---

## Quick Start

### Prerequisites

- Node.js 22+
- npm 10+

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start development server
npm run dev
```

### Environment Variables

Create a `.env` file based on `.env.example`:

```
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

---

## Scripts

| Command             | Description                  |
| ------------------- | ---------------------------- |
| `npm run dev`       | Start development server     |
| `npm run build`     | Build for production         |
| `npm run preview`   | Preview production build     |
| `npm run lint`      | Run ESLint                   |
| `npm run lint:fix`  | Fix ESLint errors            |
| `npm run typecheck` | Run TypeScript type checking |
| `npm run format`    | Format code with Prettier    |

---

## Project Structure

```
src/
├── app/              # App entry, root providers
├── assets/           # Static assets (fonts, images)
├── components/       # Shared reusable UI components
├── config/           # Environment, constants, Supabase config
├── contexts/         # React contexts (Theme, Auth)
├── features/         # Feature modules (Feature-First Architecture)
│   ├── auth/
│   ├── clients/
│   ├── dashboard/
│   ├── errors/
│   ├── reports/
│   └── settings/
├── hooks/            # Shared hooks
├── layouts/          # Layout shells (AppLayout, AuthLayout)
├── routes/           # Route definitions + guards
├── services/         # ApiClient, Logger, ErrorHandler
├── shared/           # Cross-cutting utilities
├── types/            # Shared TypeScript types
└── utils/            # Pure utility functions
```

Each feature follows:

```
feature/
├── components/
├── hooks/
├── pages/
├── schemas/
├── services/
└── types/
```

---

## Architecture

See [ARCHITECTURE.md](docs/ARCHITECTURE.md) for the full architecture documentation.

**Key decisions:**

- Feature-First Architecture for scalability
- Supabase as unified backend (Auth, DB, Storage, Edge Functions)
- React Query for server state management
- Edge Functions as the only layer communicating with external APIs
- Multi-tenant by design with Row Level Security

---

## Documentation

| Document                                                 | Description                          |
| -------------------------------------------------------- | ------------------------------------ |
| [.ai/memory/context.md](.ai/memory/context.md)           | Mandatory AI operating rules         |
| [.ai/memory/decisions.md](.ai/memory/decisions.md)       | Architecture decision records        |
| [.ai/memory/changelog.md](.ai/memory/changelog.md)       | Architectural evolution log          |
| [.ai/memory/sprint-notes.md](.ai/memory/sprint-notes.md) | AI working memory for current sprint |
| [PROJECT_RULES.md](docs/PROJECT_RULES.md)                | Coding standards & rules             |
| [PRODUCT_VISION.md](docs/PRODUCT_VISION.md)              | Product vision & roadmap             |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md)                  | Software architecture                |
| [MASTER_ROADMAP.md](docs/MASTER_ROADMAP.md)              | Development roadmap                  |
| [DATABASE_SCHEMA.md](docs/DATABASE_SCHEMA.md)            | Database schema                      |
| [API_SPECIFICATION.md](docs/API_SPECIFICATION.md)        | API specification                    |
| [UI_UX_GUIDELINES.md](docs/UI_UX_GUIDELINES.md)          | UI/UX design guidelines              |

## Governance

| Document                                 | Description                                       |
| ---------------------------------------- | ------------------------------------------------- |
| [CONTRIBUTING.md](CONTRIBUTING.md)       | Contribution workflow and engineering process     |
| [SECURITY.md](SECURITY.md)               | Security policy and responsible disclosure        |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | Professional behavior and collaboration standards |
| [LICENSE](LICENSE)                       | Licensing terms and usage restrictions            |

## Legal

This project is proprietary software.

Repository governance documents:

- LICENSE
- NOTICE
- COPYRIGHT
- SECURITY
- CONTRIBUTING
- CODE_OF_CONDUCT

---

## License

See [LICENSE](LICENSE) for licensing terms.
