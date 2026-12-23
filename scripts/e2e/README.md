# Isolated bilingual browser smoke

Use a disposable checkout and local test server only. Do not supply merchant credentials or payment secrets. Do not run against production.

Install the repository's pinned dependencies with Bun, build the server, and start the local server with test-only configuration. In a disposable external directory install a pinned Playwright test runner (for example `npm install --save-exact @playwright/test@1.51.1`), install Chromium with `npx playwright install chromium`, and copy `bilingual.spec.cjs` into that directory. Run `E2E_BASE_URL=http://localhost:3000 npx playwright test bilingual.spec.cjs --workers=1`.

The smoke checks six localized routes, reciprocal alternate links, document language and French order search initialization. It does not submit orders or make payments. Cart persistence and interactive language switching require additional fixture-backed browser tests. This runner is not yet wired into CI; no browser result is implied by the regular Vitest suite.
