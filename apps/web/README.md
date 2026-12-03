# UDYAM Web Frontend (`apps/web`)

Frontend application for **UDYAM — Skills-to-Portfolio and Client Delivery Platform** aligned with UN Sustainable Development Goal 08 (Decent Work and Economic Growth).

## Tech Stack
- Next.js App Router (`next`)
- React & TypeScript (`strict: true`)
- Tailwind CSS v4
- Lucide React icons

## Architecture
- `src/app/(public)/`: Light-theme public website (`#FFFFFF`, `#F7F6FA`), opportunity directory, opportunity/brief details, login, and registration.
- `src/app/(dashboard)/`: Dark-theme role workspaces (`#17151E`, `#272331`, `#7955D9`, `#B9A5F5`) for:
  - `/participant` (+ `/briefs`, `/projects`, `/feedback`, `/portfolio`, `/opportunities`)
  - `/operator` (+ `/briefs`, `/assignments`, `/plans`)
  - `/reviewer` (+ `/queue`, `/history`)
  - `/admin` (+ `/users`, `/reports`, `/settings`)
- `src/types/udyam.ts`: Strict domain models aligned with future NestJS REST DTOs.
- `src/data/mock-data.ts`: Clearly marked synthetic development fixtures.
- `src/services/api-client.ts` & `src/services/udyam-service.ts`: API abstraction layer ready for NestJS + PostgreSQL integration via `NEXT_PUBLIC_API_URL`.
- `src/context/udyam-context.tsx`: Client-side workflow state connecting brief discovery, applications, milestone tracking, evidence submissions, reviewer decisions, consent-gated portfolio items, and admin governance.

## Important Security & Data Note
- All data shown without a live backend is **synthetic development data**.
- Frontend-only login and role switching are UI preview conveniences only; authoritative authentication and RBAC enforcement must live in the NestJS backend.
