# I-SAY Admin Web App — Project Context & Architecture

## Finalized Product Scope
- **System:** **I-SAY** — IoT-assisted two-way inclusive classroom system (ESP32-S3 + Amlogic S905X4 Android TV Box running Unity 3D VRoid ASL avatar + Mobile App + Admin Web App).
- **Target Market:** Deaf and mute learners aged **9 to 13** taking **Basic English**, together with their **SPED / inclusive-education instructors** and **school administrators**.
- **No Quizzes:** Courses are strictly for instructor rostering, classroom session tracking, positive behavior tallies (*Tantos*), and structured two-way communication (Agreements, Rejections, and Guided Open-Ended Questions).
- **Roles:** `admin` (web app), `instructor` (mobile app), `student` (mobile app).

## Tech Stack (Admin Web App)
- **Framework:** Next.js 16 (App Router) + TypeScript
- **UI & Styling:** Tailwind CSS v4 + shadcn/ui (`src/components/ui`) + Lucide icons
- **Data & Forms:** TanStack Table, Recharts, React Hook Form + Zod
- **Database / Auth:** Pending choice between Supabase or Firebase (wired inside `src/lib/db.ts`)

## Feature-Based Folder Architecture (4 folders in `src/`)
- `src/app/` — Thin Next.js routing layer: `(auth)/` (public login), `(dashboard)/` (admin pages), `api/` (backend Route Handlers).
- `src/components/` — Shared UI only: `ui/` (shadcn primitives) + `admin-shell.tsx`.
- `src/features/` — Self-contained domain modules (`users/`, `courses/`, `tracking/`, `aliases/`, `audit/`) holding each feature's types, Zod schemas, UI components, and server services.
- `src/lib/` — Flat core infrastructure: `db.ts`, `permissions.ts`, `utils.ts`.

## Key Engineering Rules
- Keep `src/app/` route files thin; place domain schemas, services, and feature components inside `src/features/<feature>/`.
- Enforce Admin RBAC on the server (`src/lib/permissions.ts` + database rules), never only in UI components.
- Record all admin privilege, user, course, and ASL alias mutations via `src/features/audit/service.ts`.
- Follow Next.js 16 conventions (`next.config.ts` enables `cacheComponents: true`, so do not export `dynamic = "force-dynamic"` in Route Handlers or pages).
