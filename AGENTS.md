# Beacon Admin Agent Instructions

## Project Stack

- Vite, React, TypeScript
- Tailwind CSS
- Redux Toolkit and React Redux
- React Router
- Axios via `src/services/httpClient.ts`

## Local Skills

This project vendors Taste Skill files under `skills/`. When a task is about UI, visual design, frontend implementation quality, image-to-code, or output completeness, inspect `skills/llms.txt` first and then open the relevant `skills/<skill-folder>/SKILL.md`.

Use this routing:

- `skills/redesign-skill/SKILL.md` for improving existing admin screens.
- `skills/minimalist-skill/SKILL.md` for clean, dense admin/product UI.
- `skills/soft-skill/SKILL.md` for polished, premium visual direction.
- `skills/gpt-tasteskill/SKILL.md` for stricter frontend design and motion work.
- `skills/image-to-code-skill/SKILL.md` when implementing from a design image.
- `skills/output-skill/SKILL.md` when the request requires complete, unabridged code.
- `skills/taste-skill/SKILL.md` for landing pages, portfolios, and redesigns. Do not blindly apply it to data tables or routine admin CRUD screens.

## Implementation Rules

- Keep admin code feature-based under `src/features`.
- Keep shared UI in `src/shared/components`.
- Keep route declarations in `src/routes`.
- Use `@/` imports for app source files.
- Use existing Tailwind patterns before adding new CSS.
- Keep backend access behind `src/services/httpClient.ts` or feature-specific API modules.
