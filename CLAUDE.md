@AGENTS.md

# Project context

Gamified programming learning platform — diploma project.
Frontend connects to a NestJS backend (`../diploma-api`).

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16.2.6, App Router, `src/` directory |
| Language | TypeScript 5, strict mode |
| Styling | Tailwind CSS v4 (`@import "tailwindcss"` syntax, no config file) |
| Forms | React Hook Form 7 + `@hookform/resolvers` v5 |
| Validation | Zod v4 (`z.email()`, `{ error: '...' }` not `{ message }`) |
| HTTP client | Axios (`src/shared/api/client.ts`) |
| Token storage | `js-cookie` under key `access_token` (7-day expiry, sameSite: lax) |
| Package manager | **pnpm** — always use `pnpm`, never `npm` |

## Next.js 16 breaking changes

- `middleware.ts` → **`proxy.ts`** (renamed). Export is `export function proxy(req)`, not default.
- Proxy lives at `src/proxy.ts` when using the `src/` folder.
- Always read `node_modules/next/dist/docs/` before writing Next.js-specific code.

## Project structure

```
src/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx       # public
│   │   └── register/page.tsx    # public
│   ├── globals.css
│   ├── layout.tsx               # root layout
│   └── page.tsx                 # redirects → /login
├── features/
│   └── auth/
│       ├── api/authApi.ts       # register(), login(), getMe()
│       ├── components/
│       │   ├── LoginForm.tsx    # 'use client', RHF + Zod
│       │   └── RegisterForm.tsx # 'use client', RHF + Zod
│       ├── schemas/authSchemas.ts
│       └── types.ts
├── shared/
│   ├── api/client.ts            # Axios instance, base "/api", auto-attaches JWT
│   └── lib/token.ts             # getToken / setToken / removeToken (js-cookie)
└── proxy.ts                     # route protection (Next.js 16 proxy)
```

New features go in `src/features/<feature-name>/`. Shared utilities go in `src/shared/`.

## TypeScript path alias

`@/*` → `./src/*` (set in `tsconfig.json`)

Example: `import { getToken } from "@/shared/lib/token"`

## API proxy (no CORS)

`next.config.ts` rewrites all `/api/*` → `http://localhost:3000/api/*`.
Axios `baseURL` is just `"/api"` — never hardcode the backend URL in components.
Backend env var: `NEXT_PUBLIC_API_URL=http://localhost:3000` in `.env.local`.

## Backend API contracts

Backend runs on `http://localhost:3000`, global prefix `/api`.

```
POST /api/auth/register
  body: { email, username, password, displayName? }
  → { accessToken: string, user: AuthUser }

POST /api/auth/login
  body: { email, password }
  → { accessToken: string, user: AuthUser }

GET /api/auth/me
  header: Authorization: Bearer <token>
  → AuthUser
```

`AuthUser` shape (mirrors Prisma schema):
```ts
{ id, email, username, displayName, avatarUrl, xp, level, streak,
  isOnboardingComplete, createdAt, updatedAt }
```

## Auth flow

1. On login/register success: `setToken(accessToken)` → stores in cookie.
2. Redirect: `isOnboardingComplete === false` → `/onboarding`, `true` → `/for-you`.
3. Axios interceptor reads cookie and attaches `Authorization: Bearer <token>` automatically.
4. Proxy reads `req.cookies.get("access_token")` to protect routes.
5. Logout: `removeToken()` → redirect to `/login`.

## Route protection (src/proxy.ts)

```
Public routes  (/login, /register):  if token exists → redirect /for-you
Protected routes (/for-you, /onboarding, /profile): if no token → redirect /login
```

## Zod v4 usage

```ts
// Correct Zod v4 syntax:
z.email({ error: "Enter a valid email" })
z.string().min(8, { error: "Min 8 chars" })

// NOT this (Zod v3 syntax):
z.string().email({ message: "..." })
```

## Form component pattern

All forms are `'use client'` components. Pattern:
```ts
const { register, handleSubmit, formState: { errors, isSubmitting } } =
  useForm<FormValues>({ resolver: zodResolver(schema) });

// Server errors → local useState, shown above the form
// Field errors → errors.fieldName.message under each input
// Submit button → disabled={isSubmitting}, shows loading text
```

## What is implemented

- [x] `src/app/(auth)/register/page.tsx` + `RegisterForm`
- [x] `src/app/(auth)/login/page.tsx` + `LoginForm`
- [x] Shared Axios client with JWT interceptor
- [x] Token helpers (get/set/remove)
- [x] Route protection proxy

## What is NOT yet implemented

- [ ] `/onboarding` page and flow (choose language, skill level, goals)
- [ ] `/for-you` page (personalized lessons feed)
- [ ] `/profile` page (XP, level, streak)
- [ ] Logout button
- [ ] Session validation on page load (`getMe()` to verify token is still valid)
- [ ] Lesson pages and quiz components
