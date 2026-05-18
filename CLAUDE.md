@AGENTS.md

# Diploma Frontend — CLAUDE.md

Gamified programming learning platform. University diploma project. This repo is the **frontend** — see [`../diploma-api/CLAUDE.md`](../diploma-api/CLAUDE.md) for the backend.

> **Per-feature docs.** Every `src/features/*` folder has its own `CLAUDE.md` with API contracts, hooks, components, wiring, and edge cases. Start there once you know which domain you're touching.

---

## Architecture decision — frontend owns curriculum, backend owns everything else

This split is the central design choice of the platform. Read carefully:

**Frontend owns:**
- All lesson content: theory, code, analogies, explanations, mistakes, quizzes
- The curriculum: tracks, modules, lesson ordering, difficulty tagging
- Lesson runtime: block rendering, quiz validation, progress gating
- Daily challenge content + validators (local JS, no code execution sandbox)
- Local progress mirror (completed lesson ids in `localStorage`) so the UI never blanks waiting on backend
- Onboarding-driven entry-point logic (which module the user starts at)
- All visual identity (cinematic gradients, dark hero surfaces, lime/violet/cyan palette)

**Backend owns:**
- Auth (JWT, register, login, `/me`)
- XP economy + level + streak (single source of truth)
- Lesson completion persistence + duplicate-XP protection
- Daily challenge pool + rotation + XP awards
- Skill mastery via BKT (`POST /skills/record`, `GET /skills/mastery`)
- Spaced repetition via SM-2 (`GET /reviews/due`, `POST /reviews/rate`)
- Adaptive recommendations (`GET /recommendations`)
- Badges + badge notification queue
- Friends graph (request/accept/reject, progress)
- League brackets + leaderboard
- Collaborative XP-goal challenges

**Synchronization contract:**
The frontend's local curriculum (`@/content/python/*`) and the backend's in-code curriculum registry (`../diploma-api/src/curriculum/`) share **only**:
- Stable `lessonId` strings (e.g. `python-print-first-output`)
- Stable `SkillTag` values (`VARIABLES`, `LOOPS`, `FUNCTIONS`, …)

The backend never serializes lesson content. The frontend never invents progression numbers. If you add a lesson, you add the same id in both places.

---

## Tech stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | Next.js 16.2.6 | App Router, `src/` directory, **`proxy.ts`** (renamed from `middleware.ts` — Next 16 breaking change) |
| Language | TypeScript 5 | strict mode |
| UI | React 19 | function components, no class components |
| Styling | Tailwind CSS v4 | `@import "tailwindcss"` syntax, no `tailwind.config.*` file; design tokens in [`src/app/globals.css`](src/app/globals.css) |
| Forms | React Hook Form 7 | `useForm` + `zodResolver` |
| Validation | Zod v4 | `z.email({ error: '…' })` — **not** `{ message }` (v3 syntax) |
| HTTP | Axios | single instance in [`src/shared/api/client.ts`](src/shared/api/client.ts), auto-attaches JWT |
| Server state | TanStack Query v5 | provider in [`src/shared/query/QueryProvider.tsx`](src/shared/query/QueryProvider.tsx), keys in [`src/shared/query/queryKeys.ts`](src/shared/query/queryKeys.ts) |
| Token storage | `js-cookie` | cookie `access_token`, 7-day expiry, sameSite lax |
| Toasts | sonner | `<Toaster richColors position="top-right" />` mounted in root layout |
| Icons | lucide-react | imported per-icon to keep the bundle small |
| Package manager | **pnpm** | always — never npm/yarn |

### Next.js 16 caveats

- `middleware.ts` → **`proxy.ts`**. Export is `export function proxy(req)`, not default. Lives at [`src/proxy.ts`](src/proxy.ts).
- Read `node_modules/next/dist/docs/` before writing Next-specific code; APIs differ from training data.

---

## Project structure

```
src/
├── app/                          # App Router pages
│   ├── (auth)/login, register   # public
│   ├── onboarding                # gated by proxy
│   ├── for-you                   # gated, dashboard
│   ├── lessons/[id]              # gated, lesson runtime
│   ├── track/python              # gated, full curriculum view
│   ├── challenge/[id]            # gated, daily challenge runtime
│   ├── challenges                # gated, collaborative challenges hub
│   ├── leaderboard               # gated, league standings
│   ├── profile                   # gated, account + competency + badges + friends
│   ├── layout.tsx                # mounts QueryProvider, NotificationOrchestrator, Toaster
│   └── globals.css               # Tailwind v4 tokens
│
├── features/                     # Domain logic. Each has its own CLAUDE.md.
│   ├── adaptive-learning/        # BKT mastery + competency map (consumes /skills)
│   ├── auth/                     # login / register / getMe
│   ├── badges/                   # GET /badges/me + notifications + toast
│   ├── challenges/               # daily challenge runtime (local validators)
│   ├── collaborative-challenges/ # shared XP goals
│   ├── for-you/                  # dashboard data + sidebar + cards
│   ├── friends/                  # friend graph UI (add, pending, progress)
│   ├── leaderboard/              # league bracket + emblem + rows
│   ├── lessons/                  # lesson runtime + completion
│   ├── notifications/            # NotificationOrchestrator (badges, friends, league)
│   ├── onboarding/               # funnel + level → entry module mapping
│   ├── profile/                  # /profile page composition
│   ├── progression/              # local progression state (current/unlock/level-entry)
│   ├── recommendations/          # GET /recommendations cards
│   └── reviews/                  # SM-2 review queue
│
├── content/                      # Curriculum (frontend-owned)
│   ├── python/
│   │   ├── track/python.track.ts # module ordering + lessonIds per module
│   │   ├── lesson-registry.ts    # id → dynamic import() loader (one chunk per lesson)
│   │   ├── lessons/*.lesson.ts   # 30+ lesson files (blocks)
│   │   ├── loader.ts             # assembles TrackData / LessonPageData
│   │   └── types.ts              # LocalLesson / LocalModule / LocalTrack
│   └── daily-challenges/
│       ├── registry.ts           # exposed daily challenge pool
│       ├── *.challenge.ts        # individual challenge definitions
│       └── types.ts              # DailyChallenge
│
├── shared/                       # Cross-feature plumbing
│   ├── api/
│   │   ├── client.ts             # Axios + JWT interceptor (baseURL "/api")
│   │   ├── error.ts              # extractErrorMessage(axios error → string)
│   │   └── unwrapList.ts         # tolerates `[...]` OR `{ key: [...] }` list responses
│   ├── lib/
│   │   ├── token.ts              # cookie get/set/remove
│   │   ├── progress.ts           # local completed-lesson set
│   │   ├── challengeProgress.ts  # local completed-challenge set
│   │   ├── useChallengeCompletion.ts # cross-tab completion sync via storage event
│   │   ├── progressionEvents.ts  # emit/onProgressionEvent — completion event bus
│   │   └── useProgressionSync.ts # manual invalidation across all progression queries
│   ├── query/                    # React Query provider + key registry
│   └── ui/toast/                 # showSuccessToast / showErrorToast wrappers
│
├── components/ui/                # Primitive UI (Button, Input, Field, Avatar, Badge, Progress)
└── proxy.ts                      # Next.js 16 proxy — route protection
```

**Where new code goes:**
- A new feature → new `src/features/<name>/` with `api/`, `components/`, `hooks/`, `types/`, optional `utils/`, plus a `CLAUDE.md`.
- A new lesson → `src/content/python/lessons/<id>.lesson.ts` + add the id to [`src/content/python/track/python.track.ts`](src/content/python/track/python.track.ts) + register the loader in [`src/content/python/lesson-registry.ts`](src/content/python/lesson-registry.ts).
- A new daily challenge → `src/content/daily-challenges/<id>.challenge.ts` + add to [`registry.ts`](src/content/daily-challenges/registry.ts) + (optionally) wire a validator in [`src/features/challenges/validators/index.ts`](src/features/challenges/validators/index.ts).

---

## TypeScript path alias

`@/*` → `./src/*`. Use it everywhere — no `../../../` chains.

---

## API proxy (no CORS)

[`next.config.ts`](next.config.ts) rewrites `/api/*` → `${NEXT_PUBLIC_API_URL ?? "http://localhost:3000"}/api/*`. The Axios client uses `baseURL: "/api"`; **never hardcode the backend host in a component or API module.**

```
.env.local
NEXT_PUBLIC_API_URL=http://localhost:3000
```

---

## Route protection — [`src/proxy.ts`](src/proxy.ts)

| Path prefix | Behavior with token | Without token |
|---|---|---|
| `/login`, `/register` | redirect → `/for-you` | render |
| `/for-you`, `/onboarding`, `/profile`, `/lessons`, `/track`, `/challenge` | render | redirect → `/login` |
| `/challenges`, `/leaderboard` | render | render (proxy fall-through, but the page hits `/api/profile/me` which 401s → user sees error UI) |

When adding new authenticated routes, add the prefix to `PROTECTED_ROUTES` in [`src/proxy.ts`](src/proxy.ts).

---

## Backend API contract

JWT required on every route except `/auth/register` and `/auth/login`. Header: `Authorization: Bearer <token>`.

| Method | Path | Feature module | Notes |
|---|---|---|---|
| POST | `/auth/register` | [auth](src/features/auth/CLAUDE.md) | returns `{ accessToken, user }` |
| POST | `/auth/login` | [auth](src/features/auth/CLAUDE.md) | returns `{ accessToken, user }` |
| GET | `/auth/me` | [auth](src/features/auth/CLAUDE.md) | session validation |
| POST | `/onboarding` | [onboarding](src/features/onboarding/CLAUDE.md) | sets `currentLevel`, returns `OnboardingProfile` |
| GET | `/onboarding/me` | [onboarding](src/features/onboarding/CLAUDE.md) | also mirrors `currentLevel` into local cache |
| GET | `/for-you` | [for-you](src/features/for-you/CLAUDE.md) | user, onboarding, dailyProgress, stats |
| POST | `/lessons/:id/complete` | [lessons](src/features/lessons/CLAUDE.md) | XP/level/streak; emits `lesson-completed` |
| GET | `/profile/me` | [profile](src/features/profile/CLAUDE.md) | account snapshot |
| POST | `/profile/logout` | [profile](src/features/profile/CLAUDE.md) | server-side cleanup; client removes cookie |
| GET | `/badges/me` | [badges](src/features/badges/CLAUDE.md) | all unlocked badges |
| GET | `/profile/badge-notifications` | [badges](src/features/badges/CLAUDE.md) | unseen unlocks since last ack |
| POST | `/profile/badge-notifications/seen` | [badges](src/features/badges/CLAUDE.md) | ack |
| GET | `/skills/mastery` | [adaptive-learning](src/features/adaptive-learning/CLAUDE.md) | per-skill BKT snapshot |
| POST | `/skills/record` | [adaptive-learning](src/features/adaptive-learning/CLAUDE.md) | `{ skillTag, correct }` → mastery + newBadges |
| GET | `/recommendations` | [recommendations](src/features/recommendations/CLAUDE.md) | `{ weakSkills, recommendations }` |
| GET | `/reviews/due` | [reviews](src/features/reviews/CLAUDE.md) | SM-2 due list |
| POST | `/reviews/rate` | [reviews](src/features/reviews/CLAUDE.md) | `{ skillTag, quality 0..5 }` |
| GET | `/friends` | [friends](src/features/friends/CLAUDE.md) | friend list |
| GET | `/friends/pending` | [friends](src/features/friends/CLAUDE.md) | with `direction: "sent" \| "received"` |
| GET | `/friends/progress` | [friends](src/features/friends/CLAUDE.md) | with `completedLessons` and league |
| POST | `/friends/request` | [friends](src/features/friends/CLAUDE.md) | `{ username }` |
| POST | `/friends/accept` | [friends](src/features/friends/CLAUDE.md) | `{ friendshipId }` — **not** `requestId` |
| POST | `/friends/reject` | [friends](src/features/friends/CLAUDE.md) | `{ friendshipId }` |
| GET | `/leaderboard` | [leaderboard](src/features/leaderboard/CLAUDE.md) | current league + rank + users |
| GET | `/challenges` | [collaborative-challenges](src/features/collaborative-challenges/CLAUDE.md) | array OR `{ challenges: [...] }` |
| POST | `/challenges/create` | [collaborative-challenges](src/features/collaborative-challenges/CLAUDE.md) | `{ title, xpGoal, expiresAt }` (no `inviteUsernames`) |
| POST | `/challenges/join` | [collaborative-challenges](src/features/collaborative-challenges/CLAUDE.md) | `{ challengeId }` |

**Wire-contract quirks worth remembering:**
- List endpoints sometimes return `{ key: [...] }` instead of bare arrays — every list adapter funnels through [`unwrapList`](src/shared/api/unwrapList.ts) which accepts both shapes.
- `friends/accept|reject` use `friendshipId` (UUID), not `requestId` (backend whitelist rejects unknown keys).
- `challenges/create` uses `xpGoal` (10..5000) + `expiresAt` (ISO, ≥ +1 day). Legacy `targetXp`/`deadline` are still accepted in *responses* by the normalizer in [`collaborativeChallengesApi.ts`](src/features/collaborative-challenges/api/collaborativeChallengesApi.ts), but **outbound requests must use the new names**.
- `UserLearningLevel`: `BEGINNER | INTERMEDIATE | ADVANCED`. Legacy `BASIC` was removed; [`user-level.ts`](src/features/progression/user-level.ts) silently migrates stored values to `BEGINNER` on read.

---

## Server-state architecture (TanStack Query)

### Single QueryProvider at the root layout

[`src/app/layout.tsx`](src/app/layout.tsx) wraps the tree in:
```tsx
<QueryProvider>
  {children}
  <NotificationOrchestrator />
  <Toaster richColors position="top-right" />
</QueryProvider>
```

Defaults: `staleTime 30s`, `refetchOnWindowFocus true`, `retry 1`. See [`QueryProvider.tsx`](src/shared/query/QueryProvider.tsx).

### Central key registry — [`src/shared/query/queryKeys.ts`](src/shared/query/queryKeys.ts)

Every feature uses keys from this single object. Adding a new feature means adding a new slice:

```ts
export const queryKeys = {
  badges: { me, notifications },
  skills: { mastery },
  recommendations: { all },
  reviews: { due },
  friends: { all, pending, progress },
  leaderboard: { current },
  collaborativeChallenges: { all },
} as const;
```

This lets the orchestrator and any mutation invalidate without having to import each feature's hook module.

### Coexistence with legacy useEffect fetches

The existing **For You**, **Profile**, and lesson runtime pages use plain `useEffect + useState`. New features (badges, mastery, recommendations, reviews, friends, leaderboard, collaborative challenges) all use React Query. New sections injected into those legacy pages run their own React Query lifecycles — invalidation is coherent across the new surface even though the legacy fetchers don't participate.

---

## Progression event bus — [`src/shared/lib/progressionEvents.ts`](src/shared/lib/progressionEvents.ts)

After any user action that mutates progression on the backend, the calling code fires a `CustomEvent`:

```ts
emitProgressionEvent("lesson-completed"
  | "challenge-completed"
  | "skill-recorded"
  | "review-rated");
```

The [`NotificationOrchestrator`](src/features/notifications/components/NotificationOrchestrator.tsx) listens via `onProgressionEvent` and invalidates every progression-derived query (badges/notifications, mastery, recommendations, reviews, leaderboard, friend progress).

Today's emitters:
- [`lessonsApi.completeLesson`](src/features/lessons/api/lessonsApi.ts) — fires `lesson-completed` after a successful, non-repeat POST
- [`ChallengePageContent`](src/features/challenges/components/ChallengePageContent.tsx) — fires `challenge-completed` after the local validator passes for a fresh challenge
- [`useRateReview`](src/features/reviews/hooks/useReviewsDue.ts) — fires `review-rated`
- [`useRecordSkill`](src/features/adaptive-learning/hooks/useRecordSkill.ts) — fires `skill-recorded`

If you build a new completion path, **fire the matching event** instead of manually invalidating every cache. The orchestrator already knows the fan-out.

---

## Notification orchestration

[`NotificationOrchestrator`](src/features/notifications/components/NotificationOrchestrator.tsx) is mounted **once** at the root layout. It is the single host for all background notification streams. Today it composes:

| Stream | Hook | What fires |
|---|---|---|
| Badge unlocks | [`useBadgeNotifications`](src/features/badges/hooks/useBadgeNotifications.ts) | Custom dark/lime `BadgeUnlockToast` per fresh unlock, then POST `/badge-notifications/seen` |
| Incoming friend requests | [`useFriendRequestNotifications`](src/features/notifications/hooks/useFriendRequestNotifications.ts) | Diff vs previously-seen request ids; toast on new arrivals |
| League promotion / demotion | [`useLeagueChangeNotifications`](src/features/notifications/hooks/useLeagueChangeNotifications.ts) | Persisted last-seen league in localStorage; toast once when it changes |

Auth-gated via React Query's `enabled` flag, **not** by conditional `if` around the hook — hook order must stay stable across renders.

To add a new background notification stream: write a `useXxxNotifications(enabled)` hook in `src/features/notifications/hooks/`, then call it inside `Inner` alongside the existing three.

---

## Curriculum architecture (frontend-owned content)

### Track + module + lesson

[`pythonTrack`](src/content/python/track/python.track.ts) is a flat object: `{ language, modules: LocalModule[] }`. Each module lists `lessonIds`. The track defines order; the registry defines loaders.

### Dynamic per-lesson chunks — [`lesson-registry.ts`](src/content/python/lesson-registry.ts)

Each lesson is its own dynamic `import()`. This keeps the initial JS bundle small — only the current lesson is downloaded when the user opens `/lessons/:id`.

```ts
const LOADERS: Record<string, () => Promise<{ lesson: LocalLesson }>> = {
  "python-print-first-output": () => import("./lessons/python-print-first-output.lesson"),
  // …
}
```

### Loader — [`content/python/loader.ts`](src/content/python/loader.ts)

Bridges the local curriculum and the renderer. `buildLessonPageData(id)` and `buildTrackData()` consume [`getProgressionState()`](src/features/progression/progression.ts) to compute `isCompleted`/`isLocked` per lesson, then assemble the renderer-facing `LessonPageData` / `TrackData` shapes. No transformation step lives in the renderer.

### Block renderer

Lesson blocks are a discriminated union (theory / analogy / code / explanation / mistake / quiz). [`LessonBlockRenderer`](src/features/lessons/components/LessonBlockRenderer.tsx) dispatches each block to its component in [`src/features/lessons/components/blocks/`](src/features/lessons/components/blocks/). A lesson passes when (a) all quiz blocks are answered correctly, OR (b) the lesson has no quiz block at all — see [`LessonPageContent.tsx`](src/features/lessons/components/LessonPageContent.tsx).

---

## Local progression layer — [`src/features/progression/`](src/features/progression/)

Computed entirely from `localStorage` + the in-code curriculum. **Not** a substitute for the backend's authoritative XP/level/streak — it exists so the curriculum can be navigated, locked/unlocked, and recommended even before (or independently of) a backend round-trip.

| File | Responsibility |
|---|---|
| [`user-level.ts`](src/features/progression/user-level.ts) | Persist `currentLevel` from onboarding; **migrates** legacy `BASIC` → `BEGINNER` |
| [`level-entry.ts`](src/features/progression/level-entry.ts) | Map `UserLearningLevel` → starting module order (BEGINNER=1, INTERMEDIATE=3, ADVANCED=5) |
| [`unlock.ts`](src/features/progression/unlock.ts) | Modules before entry are fully unlocked (revisitable); at/after entry, lessons unlock sequentially as their predecessors complete |
| [`recommendation.ts`](src/features/progression/recommendation.ts) | First uncompleted lesson at/after entry = "current"; null when track is complete |
| [`progression.ts`](src/features/progression/progression.ts) | Single `getProgressionState()` aggregator consumed by the loader |

Backend's `currentLessonId` is the authoritative version of this; the frontend layer is a deterministic mirror so the UI doesn't depend on the backend being reachable.

---

## Visual / design language

| Token | Use |
|---|---|
| `#FAFAF7` (`--color-surface`) | Page background |
| `#FFFFFF` (`--color-canvas`) | Card surface |
| `#0B0B0F` (`--color-ink`) | Primary text + dark hero surfaces |
| `#4F46E5` (`--color-brand`) | Primary brand (violet) |
| `#BEF264` (`--color-accent`) | Lime accent + badge unlock + XP earned |
| `#22D3EE` | Cool cyan accent (functions, info) |
| `#FBBF24` | Warm amber (warnings, due reviews) |
| `var(--font-jetbrains)` | Mono — labels, ids, technical chips |

Dark cinematic surfaces (hero cards, badges, leaderboard header) use `#0B0B0F` + dual radial gradients (`rgba(190,242,100,…)` + `rgba(79,70,229,…)`). Match this when adding new dark surfaces; it is the platform's visual signature.

**Don't:** cartoon UI, Duolingo-clone styling, excessive neon, esports/cup iconography, full rainbow gradients. Friends and leaderboard especially should read as *productivity-oriented*, not social-media-clone.

---

## Conventions

### File / folder
- Features live in `src/features/<name>/` with `api/`, `components/`, `hooks/`, `types/`, `utils/`.
- API modules export bare async functions, not hooks. Hooks live in `hooks/` and wrap mutations with invalidation.
- Types live next to the feature, not in a global `types/`.
- A feature's `CLAUDE.md` documents its API contracts, hooks, components, edge cases, and where it's mounted.

### React
- `"use client"` at the top of any file using `useState`, `useEffect`, hooks, or browser APIs.
- Server components for static layout shells where possible (e.g. lesson hero shells).
- Hook order must stay stable across renders — auth-gate via `useQuery({ enabled })`, not `if`-around-hook.

### Forms
```tsx
const { register, handleSubmit, formState: { errors, isSubmitting } } =
  useForm<FormValues>({ resolver: zodResolver(schema) });
```
- Field errors below each input.
- Server error → local `useState`, shown above the form.
- Submit button disabled while `isSubmitting`.

### Zod v4 (note this is *not* v3)
```ts
z.email({ error: "Enter a valid email" })       // v4
z.string().min(8, { error: "Min 8 chars" })     // v4
// NOT z.string().email({ message: "…" })       // v3 — wrong
```

### Defensive list handling
Every list-endpoint adapter funnels through [`unwrapList`](src/shared/api/unwrapList.ts) and (for typed shapes) a per-feature `normalize*()` helper. This protects against:
- Bare-array vs wrapped-object response shapes
- Missing optional fields → undefined → `.toLocaleString()` crash
- Missing ids → React duplicate-key warning

Pattern for keys when ids may be missing:
```tsx
key={`row-${item.id || item.username || "anon"}-${index}`}
//          ^^ `||` not `??` — also catches empty string from defensive `?? ""` normalizers
```

### Commit etiquette
Don't ship a "todo / planned / future" comment in code. If a feature isn't implemented, the absence of the code is the documentation. Module `CLAUDE.md` files describe *current* implementation.

---

## Commands

```bash
pnpm dev           # next dev — App Router, hot reload
pnpm build         # production build
pnpm start         # serve production build
pnpm lint          # eslint
pnpm exec tsc --noEmit   # type-check without emit (CI-equivalent)
```

---

## Module index

| Domain | Folder | What it owns |
|---|---|---|
| [adaptive-learning](src/features/adaptive-learning/CLAUDE.md) | `src/features/adaptive-learning/` | Skill mastery API + `CompetencyMap` |
| [auth](src/features/auth/CLAUDE.md) | `src/features/auth/` | Register / login / `/me` |
| [badges](src/features/badges/CLAUDE.md) | `src/features/badges/` | Badge list + unlock toast + notification queue |
| [challenges](src/features/challenges/CLAUDE.md) | `src/features/challenges/` | Daily challenge runtime + local validators |
| [collaborative-challenges](src/features/collaborative-challenges/CLAUDE.md) | `src/features/collaborative-challenges/` | Shared XP-goal challenges |
| [for-you](src/features/for-you/CLAUDE.md) | `src/features/for-you/` | Dashboard composition + sidebar |
| [friends](src/features/friends/CLAUDE.md) | `src/features/friends/` | Friend graph UI |
| [leaderboard](src/features/leaderboard/CLAUDE.md) | `src/features/leaderboard/` | League bracket page |
| [lessons](src/features/lessons/CLAUDE.md) | `src/features/lessons/` | Lesson runtime + completion |
| [notifications](src/features/notifications/CLAUDE.md) | `src/features/notifications/` | NotificationOrchestrator + sub-streams |
| [onboarding](src/features/onboarding/CLAUDE.md) | `src/features/onboarding/` | Funnel + adaptive entry mapping |
| [profile](src/features/profile/CLAUDE.md) | `src/features/profile/` | Profile page composition |
| [progression](src/features/progression/CLAUDE.md) | `src/features/progression/` | Local progression state |
| [recommendations](src/features/recommendations/CLAUDE.md) | `src/features/recommendations/` | `/recommendations` cards |
| [reviews](src/features/reviews/CLAUDE.md) | `src/features/reviews/` | SM-2 review queue |
