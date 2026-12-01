# WordRush Agent Coding Standards

WordRush is an Expo Router and React Native word game written in strict TypeScript. Apply this guide throughout the repository. Apply the coding standards to new and changed code and keep legacy cleanup scoped to the task.

## Development and verification

- Use npm and keep `package-lock.json` in sync when dependencies change. Run `npm ci` to install the locked dependencies and `npm start` to open the Expo dev server.
- For app code changes, run `npm run lint` and `npx tsc --noEmit`. Smoke-test the affected flow on an Expo target when available and report any checks you could not run.
- Run `npm test` before completing each task once the repository has a test script. Until then, use the applicable lint, type, and smoke checks.
- For requested EAS builds, use `eas build --profile development` for development and `npm run build` for production. Both submit remote build jobs. Profiles are in [`eas.json`](eas.json).

## Approval boundaries

- Ask before adding npm dependencies, changing a database schema or migration, creating a React Context provider, or changing the Expo Router navigation structure.
- Ask before editing `.env`, `src/config/env.ts`, or `src/api/supabase/client.ts` if present.
- Get the user's explicit approval for each Git commit before creating it.

## Routes and game state

- Keep route definitions in [`src/app/`](src/app/) and feature screen state in a shared enum such as [`GameState`](src/types/game.ts). Type the state and setter with that enum and use its members in components, hooks, and tests.
- Keep game settings, group rotation, cumulative scores, and the word deck in [`GameContext`](src/context/GameContext/). Keep the timer, current turn score, swipe history, and undo in [`TurnContext`](src/context/TurnContext/).
- Keep route entry points focused on composition. Move provider readiness, game phase selection, and platform back handling into local components or hooks. The home tab delegates active phases to [`Game`](src/components/game/Game.tsx).
- For scoring or phase changes, check how swipe, undo, and turn-summary corrections affect the word index and scores. Exercise timer expiry with Last Word for All enabled and disabled when touching the timer. Group rotation checks the target score after the final group finishes the round.
- Put state-to-back-action decisions in a pure, tested local utility. Keep platform event registration and prompts in hooks or components. Android hardware Back should perform the visible back control's action or ask for localized exit confirmation when there is no visible back control. Keep visible back controls usable on iOS.
- For navigation changes, check the active-game tab press and quit confirmation flow in [`src/app/(tabs)/_layout.tsx`](src/app/(tabs)/_layout.tsx).

## External data and API calls

Use these layers when adding remote data fetching, mutations, or SDK calls. WordRush's current game state and word banks are local. React Query and Supabase would require adding dependencies.

1. **API (`src/api/`).** Write async SDK or HTTP wrappers with explicit parameter and return types. Use one file per domain. Put external services in `src/api/remotes/` and Supabase wrappers in `src/api/supabase/` if Supabase is adopted. Keep wrappers independent of React, UI, and app state. Throw on failure.
2. **React Query (`src/queries/`).** Put `keys.ts`, `queries.ts`, and `mutations.ts` in a folder per domain. Implement `useQuery` and `useMutation` hooks using `@/api/` wrappers. Invalidate related queries in mutation `onSuccess` or `onSettled`. Handle query failures through `error` and mutation failures through `error` or `onError`.
3. **Context, hooks, and UI.** Access remote data through query hooks from providers, feature hooks, and components. Keep providers and feature hooks focused on composing those hooks with local state. Call mutation hooks for imperative remote actions and show localized errors in the UI through an alert, toast, or existing error surface.

## Components and code placement

- Give each new feature component its own folder under its parent, such as [`src/components/game/`](src/components/game/). Start with `ComponentName.tsx`. Add `style.ts`, `types.ts`, `consts.ts`, `hooks/`, `utils/`, and `components/` as needed. Reuse themed primitives in [`src/components/common/`](src/components/common/).
- Keep state with the component that uses it. Move section-specific state and logic into that section's child component and pass props for values children genuinely share.
- Start helpers, types, and subcomponents in the owning feature. When an unrelated feature also needs them, move them to the appropriate shared `src/` folder before importing them there. Reserve `src/types/` for app-wide, API, and database types.
- Give each new utility its own folder with matching implementation and test files, such as `utils/formatScore/formatScore.ts` and `utils/formatScore/formatScore.test.ts`. Apply this to shared, component, and context utilities. Record any test execution gap while WordRush has no configured runner.

## Responsive styling

- Use flex and percentages for layout where they fit. Scale numeric style dimensions with `wp()` for horizontal sizes, spacing, radii, and gaps, `hp()` for vertical sizes and spacing, and `fp()` for all font sizes. Import the helpers used by the style file from `@/utils/responsive`. WordRush has no such module yet. Add it with the first styling change that needs these helpers.
- Use raw `0`, one-unit borders, percentages, flex values, and opacity where appropriate. Use logical spacing such as `marginStart`, `marginEnd`, and `paddingEnd` for direction-sensitive styles.

## TypeScript conventions

- Use arrow functions for components, hooks, helpers, and callbacks. Export route components as defaults to satisfy Expo Router. Use named exports elsewhere and `index.ts` barrels for folder entry points.
- Choose descriptive names such as `scoreIndex` and `error`. Use concrete types or narrow `unknown` with type guards. Export shared types from `types.ts` files.
- Use `@/` for imports across `src/` and relative imports within a feature.
- Keep source files around 150 lines or fewer. Split components around that size by UI responsibility. Keep providers around 100 lines or fewer. Aim for 100 lines in service and utility files and keep them within 150 lines.

## Localization and word banks

- Translate user-facing UI strings through [`useAppTranslation`](src/hooks/useAppTranslation.ts). Use that hook for UI language changes as well. Add matching keys to [`src/i18n/locales/en/`](src/i18n/locales/en/) and [`src/i18n/locales/he/`](src/i18n/locales/he/), following existing dotted keys such as `setup.start_game`. Register new resource files in [`src/i18n/index.ts`](src/i18n/index.ts).
- For layout changes, check English left-to-right and Hebrew right-to-left rendering.
- The Settings tab controls the persisted UI language. The game setup language selects the bundled deck in [`src/constants/wordBanks/`](src/constants/wordBanks/). Preserve the `words` array in each bank and keep swipe outcomes aligned with their on-screen hints in both UI languages.

## Agent workflows

- Track issues and specs in GitHub Issues for `tabash21/WordRush`. For triage, use `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, and `wontfix` as the default roles. Check the current labels before applying one.
- For domain terms and architecture decisions, use a single root `GLOSSARY.md` and keep ADRs in `docs/adr/`. Read relevant entries when those files exist.
