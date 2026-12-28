# I-SAY Admin Web App — Project Context & Architecture

## Finalized Product Scope
- **System:** **I-SAY** — IoT-assisted two-way inclusive classroom system (ESP32-S3 + Amlogic S905X4 Android TV Box running Unity 3D VRoid ASL avatar + Mobile App + Admin Web App).
- **Target Market:** Deaf and mute learners aged **9 to 13** taking **Basic English**, together with their **SPED / inclusive-education instructors** and **school administrators**.
- **No Quizzes:** Courses are strictly for instructor rostering, classroom session tracking, positive behavior tallies (*Tantos*), and structured two-way communication (Agreements, Rejections, and Guided Open-Ended Questions).
- **Roles:** `admin` (web app), `instructor` (mobile app), `student` (mobile app).

## Tech Stack (Admin Web App)
- **Framework:** Next.js 16 (App Router) + TypeScript
- **UI & Styling:** Tailwind CSS v4 + shadcn/ui (`src/components/ui`) + Lucide icons
- **Data & Forms:** TanStack Table, Recharts, React Hook Form + Zod (`src/lib/validations`)
- **Database / Auth:** Pending choice between Supabase or Firebase (wired inside `src/server/db/`)

## Unified Full-Stack Folder Architecture
- `src/app/(auth)/` — Public authentication routes (e.g. `/login`) without the admin sidebar.
- `src/app/(dashboard)/` — Protected admin UI routes sharing the dashboard shell (`/`, `/users`, `/courses`, `/tracking`, `/aliases`, `/audit`).
- `src/app/api/` — **Backend** HTTP Route Handlers (`route.ts`) for REST endpoints.
- `src/components/ui/` — Reusable shadcn/ui primitives.
- `src/components/layout/` — App shell components (sidebar, header).
- `src/components/features/` — Feature-specific frontend components (`users/`, `courses/`, `tracking/`, `aliases/`, `audit/`).
- `src/hooks/` — Custom client-side React hooks.
- `src/lib/` — Shared utilities (`utils.ts`) and Zod validation schemas (`validations/`).
- `src/server/` — **Backend-only** modules (`auth/permissions.ts`, `db/client.ts`, `services/`). Never import `src/server/*` into `"use client"` files.
- `src/types/` — Shared TypeScript domain interfaces.

## Key Engineering Rules
- Enforce Admin RBAC on the server (`src/server/auth/permissions.ts` + database rules), never only in UI components.
- Record all admin privilege, user, course, and ASL alias mutations in `admin_audit_logs` via `src/server/services/audit.service.ts`.
- Follow Next.js 16 conventions (`next.config.ts` enables `cacheComponents: true`, so do not export `dynamic = "force-dynamic"` in Route Handlers or pages).
