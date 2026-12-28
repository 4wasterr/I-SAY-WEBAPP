# I-SAY Admin Web App — Folder & System Architecture

This project uses a **Unified Full-Stack Next.js 16 (App Router) + TypeScript** architecture, keeping frontend UI and backend server logic cleanly separated inside `src/`.

---

## 1. Visual Architecture Diagram

```mermaid
flowchart TB
    subgraph FE["Frontend Layer (Client & Server Components)"]
        AUTH["src/app/(auth)/login - Public Sign-In Route"]
        DASH["src/app/(dashboard)/* - Overview, Users, Courses, Tracking, Aliases, Audit"]
        COMP["src/components/ - ui, layout, features"]
        HOOKS["src/hooks/ - Custom Client Hooks"]
        DASH --> COMP
        AUTH --> COMP
        COMP --> HOOKS
    end

    subgraph SHARED["Shared Layer (Safe for Client & Server)"]
        TYPES["src/types/index.ts - Domain Interfaces"]
        VAL["src/lib/validations/schemas.ts - Zod Validation Schemas"]
        UTILS["src/lib/utils.ts - Shared Helpers (cn)"]
    end

    subgraph BE["Backend Layer (Server-Only)"]
        API["src/app/api/*/route.ts - REST Route Handlers"]
        RBAC["src/server/auth/permissions.ts - RBAC Permission Matrix & Guards"]
        AUDIT["src/server/services/audit.service.ts - Admin Privilege Audit Logger"]
        DB["src/server/db/client.ts - Database Client (Supabase / Firebase)"]

        API --> RBAC
        API --> AUDIT
        API --> DB
        AUDIT --> DB
    end

    DASH -->|"HTTP / Server Calls"| API
    FE --> SHARED
    BE --> SHARED
```

---

## 2. Folder Tree

```text
I-SAY (WEBAPP)/
├── .agents/
│   └── rules/
│       └── isay-context.md             # Finalized I-SAY project specs & AI context rules
├── public/                             # Static assets (SVGs, icons, images)
├── src/
│   ├── app/
│   │   ├── (auth)/                     # Public auth routes (no dashboard sidebar)
│   │   │   └── login/page.tsx          # /login
│   │   ├── (dashboard)/                # Protected admin UI routes (shared AdminShell)
│   │   │   ├── layout.tsx              # Dashboard layout wrapper
│   │   │   ├── page.tsx                # /         Dashboard Overview
│   │   │   ├── users/page.tsx          # /users    Users & Role Privileges
│   │   │   ├── courses/page.tsx        # /courses  Basic English Courses (Ages 9–13)
│   │   │   ├── tracking/page.tsx       # /tracking Behavior Tallies, Tantos & 2-Way Logs
│   │   │   ├── aliases/page.tsx        # /aliases  I-SAY Box & Custom ASL Aliases
│   │   │   └── audit/page.tsx          # /audit    Admin Privilege Activity Log
│   │   ├── api/                        # Backend REST Route Handlers
│   │   │   ├── health/route.ts         # GET       /api/health
│   │   │   ├── users/route.ts          # GET, POST /api/users
│   │   │   ├── courses/route.ts        # GET, POST /api/courses
│   │   │   ├── tracking/route.ts       # GET       /api/tracking
│   │   │   ├── aliases/route.ts        # GET, POST /api/aliases
│   │   │   └── audit/route.ts          # GET       /api/audit
│   │   ├── globals.css                 # Tailwind CSS v4 & theme variables
│   │   └── layout.tsx                  # Root HTML layout, fonts, and metadata
│   ├── components/
│   │   ├── ui/                         # shadcn/ui primitives (badge, button, card, dialog, input, table)
│   │   ├── layout/                     # Shared shell components (admin-shell.tsx)
│   │   └── features/                   # Feature-specific UI (users/, courses/, tracking/, aliases/, audit/)
│   ├── hooks/                          # Reusable client-side React hooks
│   ├── lib/
│   │   ├── utils.ts                    # Shared utilities (cn)
│   │   └── validations/schemas.ts      # Zod schemas shared by forms and API validation
│   ├── server/                         # Backend-only modules (NEVER import in "use client" files)
│   │   ├── auth/permissions.ts         # Role-Based Access Control (RBAC) definitions & guards
│   │   ├── db/client.ts                # Database client adapter (Supabase / Firebase ready)
│   │   └── services/audit.service.ts   # Admin privilege activity logging service
│   └── types/
│       └── index.ts                    # Shared TypeScript interfaces
├── ARCHITECTURE.md                     # This file
├── components.json                     # shadcn/ui configuration
├── next.config.ts                      # Next.js 16 configuration (Turbopack, Cache Components)
├── package.json                        # Dependencies and scripts
└── tsconfig.json                       # TypeScript strict configuration (@/* -> ./src/*)
```

---

## 3. Layer Responsibilities & Conventions

| Layer | Folder(s) | Purpose | Key Rule |
| :--- | :--- | :--- | :--- |
| **Frontend Routes** | `src/app/(auth)/`, `src/app/(dashboard)/` | Page views and layouts using Next.js App Router route groups | Route group names in `(...)` organize layouts without appearing in URLs. |
| **Frontend UI** | `src/components/`, `src/hooks/` | Reusable shadcn/ui primitives, dashboard shell, feature views, hooks | Keep client state in `"use client"` components; never import `src/server/*`. |
| **Backend API** | `src/app/api/*/route.ts` | REST endpoints for admin mutations and queries | Validate every request body with Zod (`src/lib/validations/schemas.ts`). |
| **Backend Core** | `src/server/` | RBAC enforcement, database client, and audit logging services | Enforce privileges on the server and log admin changes via `audit.service.ts`. |
| **Shared Layer** | `src/types/`, `src/lib/` | Domain interfaces, Zod schemas, and utility helpers | Single source of truth used by both frontend forms and backend handlers. |

---

## 4. Quick Commands

```powershell
# Run local dev server (http://localhost:3000)
npm run dev

# Type-check & lint
npx tsc --noEmit
npm run lint

# Build & run production server
npm run build
npm run start
```
