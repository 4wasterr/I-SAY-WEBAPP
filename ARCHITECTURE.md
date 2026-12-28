# I-SAY Admin Web App — Feature-Based Architecture

This project uses a **Feature-Based Next.js 16 (App Router) + TypeScript** architecture with only **4 top-level folders inside `src/`**: `app/`, `components/`, `features/`, and `lib/`.

---

## 1. Visual Architecture Diagram

```mermaid
flowchart TB
    subgraph APP["src/app/ — Routing Layer (Thin Entrypoints)"]
        AUTH["(auth)/login - Public Sign-In"]
        DASH["(dashboard)/* - Overview, Users, Courses, Tracking, Aliases, Audit"]
        API["api/*/route.ts - Backend REST Handlers"]
    end

    subgraph FEAT["src/features/ — Domain Modules (Everything for a Feature Together)"]
        F_USERS["users/ - Types, Zod Schemas, User UI & Logic"]
        F_COURSES["courses/ - Basic English Courses & Rosters"]
        F_TRACK["tracking/ - Behavior Tallies, Tantos & 2-Way Logs"]
        F_ALIAS["aliases/ - I-SAY Box Config & ASL Aliases"]
        F_AUDIT["audit/ - Admin Privilege Audit Service"]
    end

    subgraph COMP["src/components/ — Shared UI Only"]
        UI["ui/ - shadcn/ui Primitives"]
        SHELL["admin-shell.tsx - Sidebar & Header"]
    end

    subgraph LIB["src/lib/ — Flat Core Infrastructure"]
        DB["db.ts - Database Client (Supabase / Firebase)"]
        PERM["permissions.ts - Server RBAC Matrix & Guards"]
        UTILS["utils.ts - Shared Helpers (cn)"]
    end

    DASH --> COMP
    AUTH --> COMP
    DASH --> FEAT
    API --> FEAT
    API --> LIB
    FEAT --> LIB
    COMP --> UTILS
```

---

## 2. Folder Tree

```text
I-SAY (WEBAPP)/
├── .agents/rules/isay-context.md       # Finalized I-SAY project specs & AI context rules
├── public/                             # Static assets
├── src/
│   ├── app/                            # Next.js routing only (pages + API handlers)
│   │   ├── (auth)/login/page.tsx       # /login    Admin Sign-In (no sidebar)
│   │   ├── (dashboard)/
│   │   │   ├── layout.tsx              # Shared dashboard layout (AdminShell)
│   │   │   ├── page.tsx                # /         Dashboard Overview
│   │   │   ├── users/page.tsx          # /users    Users & Role Privileges
│   │   │   ├── courses/page.tsx        # /courses  Basic English Courses (Ages 9–13)
│   │   │   ├── tracking/page.tsx       # /tracking Behavior Tallies, Tantos & 2-Way Logs
│   │   │   ├── aliases/page.tsx        # /aliases  I-SAY Box & Custom ASL Aliases
│   │   │   └── audit/page.tsx          # /audit    Admin Privilege Activity Log
│   │   ├── api/
│   │   │   ├── health/route.ts         # GET       /api/health
│   │   │   ├── users/route.ts          # GET, POST /api/users
│   │   │   ├── courses/route.ts        # GET, POST /api/courses
│   │   │   ├── tracking/route.ts       # GET       /api/tracking
│   │   │   ├── aliases/route.ts        # GET, POST /api/aliases
│   │   │   └── audit/route.ts          # GET       /api/audit
│   │   ├── globals.css
│   │   └── layout.tsx
│   ├── components/                     # Shared UI only
│   │   ├── ui/                         # shadcn/ui primitives
│   │   └── admin-shell.tsx             # Sidebar + header shell
│   ├── features/                       # Feature-scoped types, schemas, services & UI
│   │   ├── users/schema.ts
│   │   ├── courses/schema.ts
│   │   ├── tracking/schema.ts
│   │   ├── aliases/schema.ts
│   │   └── audit/service.ts
│   └── lib/                            # Flat shared core (zero nested clutter)
│       ├── db.ts                       # Database adapter (Supabase / Firebase ready)
│       ├── permissions.ts              # Server-side RBAC matrix & guards
│       └── utils.ts                    # cn() helper
├── ARCHITECTURE.md
├── components.json
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## 3. Where to Put New Code

| What you're building | Put it here |
| :--- | :--- |
| New page URL | `src/app/(dashboard)/<route>/page.tsx` |
| New backend API endpoint | `src/app/api/<resource>/route.ts` |
| Feature UI (tables, modals, forms), types, Zod schemas, or queries | `src/features/<feature>/` |
| Generic reusable UI shared across multiple features | `src/components/` or `src/components/ui/` |
| App-wide core utilities (DB client, RBAC, helpers) | `src/lib/` |

---

## 4. Quick Commands

```powershell
# Start local dev server (http://localhost:3000)
npm run dev

# Verify types & lint
npx tsc --noEmit
npm run lint

# Build & run production server
npm run build
npm run start
```
