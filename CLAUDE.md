# Calories AI Blueprint

## Runtime Stack
- **Next.js 16.0.3** (App Router rooted at `/app`) for routing + API routes.
- **React 19** + **TypeScript 5** managed via **pnpm**.
- **Tailwind CSS 3.4** with shadcn/ui tokens/components plus `tailwindcss-animate`.
- **TanStack Query 5** + **next-themes** inside `app/providers.tsx`.
- **UI utilities**: dialog manager (UI.NOWTS) and server toast (UI.NOWTS) mounted globally.
- **Database**: PostgreSQL via Prisma (`postgresql://anthonyr@localhost:5432/next-calories-ai`) so the app can use native JSON columns and mirror production earlier.

## IMSUV Calories AI – Product Notes
- The entire application is centered on a single feature: capture a meal (tap to open the mobile camera or drag & drop from desktop) and immediately receive AI-generated items, portion estimates, and calorie totals.
- After parsing, the intake is stored on the daily dashboard with the original photo thumbnail so users can scroll each day and audit their macros.
- The landing page showcases this workflow with a mock dropzone, detected item list, and daily total summary.
- Server API lives at `/api/meals` (GET returns the stored captures, POST accepts `photoUrl`, `storageKey`, `totalCalories`, `analysisItems` JSON, and optional `analysisSummary`).
- Prisma migrations live under `prisma/migrations` (initial migration `20251120225606_init_postgres`). Run `pnpm prisma migrate dev` when schema changes; Prisma Client is output to `src/generated/prisma`.

## Key Configuration
- The project was generated with `--no-src-dir`, keeping the App Router in `/app` while UI + logic live in `/src`.
- `tsconfig.json` sets `baseUrl: "."` and `@/* -> ./src/*` for concise imports.
- `tailwind.config.ts` scans `/app`, `/src/components`, `/src/lib`, and `/src/features` and exposes shared color/spacing tokens.
- `app/providers.tsx` creates a `QueryClient` (60s `staleTime`) and wraps children with `next-themes`.
- `app/layout.tsx` renders `<Navbar />`, `<DialogManagerRenderer />`, and `<ServerToaster />` beneath `<Providers>` so dialogs/toasts are available everywhere.

## Directories
- `/app` – App Router layouts, pages, providers, and any future API routes.
- `/src/components` – shared UI (navbar, theme toggle, shadcn/ui primitives, dialog/server toast helpers).
- `/src/features/landing` – hero, FAQ, and footer slices for the marketing page.
- `/src/lib` – utilities such as `cn` and dialog-manager internals.

## Project Structure

### Features Organization

Components are organized by feature in `src/features/`:

- `src/features/landing/` - Landing page components (hero, footer, FAQ)

Use the `@/` alias to import: `import { Hero } from "@/features/landing/hero"`

## UI Utilities

### Dialog Manager

Always use the dialog manager from UI.NOWTS for dialogs instead of creating manual dialog components. Never hand-roll dialogs when the dialog manager is available.

- Documentation: https://ui.nowts.app/ui/dialog-manager
- Location: `@/lib/dialog-manager/dialog-manager`
- Usage: Import `dialogManager` from the lib and use methods like `confirm()`, `input()`, or `custom()`
- Example: `dialogManager.confirm({ title: "Delete?", description: "Are you sure?", action: { label: "Delete", onClick: async () => { await deleteItem() } } })`

### Server Toast

Use server toast for server-side notifications and feedback from server actions.

- Documentation: https://ui.nowts.app/ui/server-toast
- Location: `@/components/server-toast`
- Usage: Import `serverToast` function in server actions: `await serverToast("Success!", "success")`
- Types: success, error, warning, info
- Persists across redirects using cookies

## Theme & Components
- `src/components/theme-toggle.tsx` relies on `next-themes` and a shadcn Button to switch modes without hydration flashes.
- `Hero`, `Faq`, `LandingFooter`, and `Navbar` now speak directly about IMSUV Calories AI (photo capture + calorie dashboard).
- Dialog manager renderer (`@/lib/dialog-manager/dialog-manager-renderer`) and server toaster (`@/components/server-toast/server-toast.server`) are already mounted in `app/layout.tsx`; just call into them from routes/actions.
- API handlers can import the Prisma helper from `@/lib/prisma` (defined in `src/lib/prisma.ts`) to read/write the `MealCapture` table.

## Authentication & Email OTP
- Better Auth lives in `src/lib/auth.ts` (Prisma adapter + Email OTP plugin) and is exposed to Next.js through `app/api/auth/[...all]/route.ts`.
- Client hooks/actions live in `src/lib/auth-client.ts`; `app/providers.tsx` wraps TanStack Query + `next-themes` so `useSession` works anywhere.
- UI: `/sign-in` offers a two-step shadcn Card (email entry + OTP slots) and `/account` provides profile/security tabs; `/` now shows the current auth state.
- Prisma schema includes `User`, `Session`, `Account`, and `Verification` via the Better Auth CLI (`npx @better-auth/cli generate --config src/lib/auth.ts` followed by `pnpm prisma migrate dev --name add_better_auth`).
- Required env vars (`.env` + `.env.local`): `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `NEXT_PUBLIC_BETTER_AUTH_URL`.
- Resend handles OTP delivery; create an API key at https://resend.com/api-keys and configure the verified sender (default `onboarding@resend.dev`, swap for your domain in production).

## Quality Checks
- `pnpm lint` runs ESLint with `eslint .`
- `pnpm ts` executes `tsc --noEmit`

Always rely on the dialog manager for modal UX and the server toast helper for outbound notifications. Any new feature should plug into these utilities rather than duplicating their behavior.
