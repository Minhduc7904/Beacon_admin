# Beacon Admin Copilot Instructions

Read `AGENTS.md` for project architecture and local skill usage.

Taste Skill files are vendored under `skills/`. For visual/frontend work, inspect `skills/llms.txt`, then open the relevant `skills/<skill-folder>/SKILL.md` before generating code.

Prefer the existing stack: Vite, React, TypeScript, Tailwind CSS, Redux Toolkit, React Router, and Axios. Keep code feature-based under `src/features`, shared UI under `src/shared/components`, and API access behind `src/services/httpClient.ts` or feature API modules.
