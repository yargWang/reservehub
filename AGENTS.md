# ReserveHub development guide

## Product and architecture

- Customer handles public discovery and future booking flows. Restaurant Dashboard represents single-restaurant operations. Platform Admin represents platform-wide operations.
- Keep independent nested route boundaries for the three areas. Use named routes, typed title metadata and lazy management routes. Authorization belongs to a dedicated policy when implemented.
- Use Vue 3, Composition API with `<script setup lang="ts">`, TypeScript, Vite, Vue Router, Pinia, Axios, date-fns, lucide-vue-next, SCSS and Vitest. Follow existing ESLint, Oxlint and Prettier settings.

## Components and state

- Route layouts own area composition and navigation configuration. Views own page workflows. Reuse base presentation and shared domain components when responsibilities match.
- Use typed props, emits and slots. Avoid `any`, unnecessary dependencies and abstractions without consumers.
- Keep page and disclosure state local. Use Pinia for state shared across routes or independently mounted consumers. Put reusable reactive behavior in composables and HTTP concerns in services. Keep API boundary types explicit.
- Use scoped SCSS, BEM blocks, shared design tokens and existing mobile-first breakpoint mixins. Check narrow widths and constrain wide content at the relevant container.

## Accessibility and validation

- Use semantic landmarks, native controls, accessible names and visible keyboard focus. Keep the skip-link target unique and focusable. Preserve focus on initial and query-only navigation and move it to main content after path changes.
- Keep disclosure state and ARIA attributes synchronized. Verify Escape, focus restoration and breakpoint handoff. Give tables captions, header associations and named keyboard-scrollable regions when needed.
- Check WCAG AA contrast and reduced-motion behavior. Record browser, assistive technology and viewport details.
- Add regression tests for meaningful behavior. Use Vitest and Vue Test Utils for components and routes, and a browser for layout, focus rendering and accessibility trees.
- Before milestone commits, run `npm run format`, `npm run lint`, `npm run type-check`, `npm run test:unit -- --run`, `npm run build` and `git diff --check`.

## Workflow

- Inspect branch, worktree, remote tracking status and progress before changes. Preserve user edits, stop for unrelated uncommitted work and avoid destructive Git operations or history rewrites.
- Work autonomously within confirmed sprint scope. Escalate unclear product or architecture choices, external authorization, data-loss risk and unresolved validation failures.
- Use Conventional Commits for validated milestones. Push the feature branch after verification and request human review and Squash and Merge into `main`.
- Record milestone status, exact verification results and Pending Manual Validation in `docs/PROGRESS.md`. Record technical learning and exercises in `docs/LEARNING.md`.
