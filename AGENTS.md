# omergulcicek.com

## Project overrides (named, per the Precedence section)

- Ignore the ViraStack `ui` rule on semantic colors for brand color maps in `*.constants.tsx` (`constants/virastack-products.constants.tsx`, `features/projects/constants/project-icons.constants.tsx`): each ViraStack product keeps its virastack.com color. Only icons are colored; text uses tokens.
- `src/components/ui/svgs/*` are svgl icons added with shadcn; their fills and ids may be edited by hand (`currentColor`, `useId`).
- Blog flow (skills in `.claude/skills/`): `write-post` (Turkish draft, runs `verify-sources`) → `localize-post` (English version) → `publish-post` (publish and share copy; only when the user asks).
- Voice, Turkish style and Turkish-to-English rules live in the personal `ghostwriter` skill; share copy follows `social-media-manager`. These are user-level skills (private `omergulcicek/skills` repo), not files in this repo.

<!-- BEGIN:virastack-ai -->
# ViraStack AI

## Commands

- **Install:** `pnpm install`
- **Dev:** `pnpm dev`
- **Validate:** `pnpm lint && pnpm typecheck`
- **Test:** `pnpm test`
- **Test one file:** `pnpm vitest run <path>`
- **Build:** `pnpm build`

## Precedence

- Your project's own instructions override ViraStack rules; mention any conflict.
- Framework docs decide API facts.

## Rules

- **Claude Code:** `.claude/rules/virastack/` (loaded automatically)
- **Other agents:** read the "Always" rules at the start of every task and the matching rule before editing, from `.claude/rules/virastack/`.

| Rule | Use when |
| :--- | :------- |
| `core` | Always. Working agreement, naming, exports and error handling for every task. |
| `architecture` | Always. Where code lives in src/, feature boundaries and import rules. |
| `typescript` | Writing TypeScript types and Zod 4 schemas: strict mode, unions, inference. |
| `react` | Writing React 19 components and hooks: state, effects, composition, React Compiler. |
| `tanstack-start` | Working on TanStack Start routes, loaders, server functions, middleware and head/SEO. |
| `ui` | Building UI with shadcn/ui and Tailwind CSS 4: components, styling, states, accessibility. |
| `forms` | Building forms with React Hook Form and Zod: schemas, defaults, submission, server errors. |
| `api` | Writing HTTP calls with the native fetch wrapper in src/lib/api.ts: endpoints, Zod parsing, ApiError. |
| `server-state` | Fetching and caching server data with TanStack Query 5: queryOptions, hooks, mutations, invalidation. |
| `client-state` | Writing Zustand 5 stores: placement, actions, server rendering and persist. |
| `i18n` | Working with translations (next-intl or Paraglide JS): message files, keys, locales. |
| `testing` | Writing tests with Vitest, Testing Library and MSW. |
| `performance` | Improving Core Web Vitals (LCP, INP, CLS): images, fonts, scripts, bundle size. |
<!-- END:virastack-ai -->
