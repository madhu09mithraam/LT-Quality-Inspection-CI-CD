# L&T Quality Inspection Management System (Sample)

A deliberately small L&T-inspired sample application built to demonstrate Git branching, pull requests, CI, verification, approvals, and CD. This is a training/demo project, not an official L&T system.

## Features
- Record a Product ID, Inspector Name, PASS/FAIL result, and remarks.
- Store inspection records in a SQLite database.
- View previously saved inspection records.
- Validate required fields and accepted inspection results.

## Technology
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js + Express
- Database: SQLite (`better-sqlite3`)
- Tests: Jest + Supertest
- CI/CD: GitHub Actions

## Run locally
1. Install Node.js 20 or later and Git.
2. Open this project folder in VS Code.
3. Open Terminal > New Terminal.
4. Run `npm install` the first time.
5. Run `npm start`.
6. Open `http://localhost:3000`.

The local database is created automatically at `data/quality-inspections.db`.

## Tests
- `npm run check` — JavaScript syntax checks.
- `npm run test:unit` — input validation unit tests.
- `npm run test:integration` — API and SQLite integration tests.
- `npm test` — all Jest tests.

## Branching approach
- `feature/<short-name>`: developer work.
- `dev`: integration of feature work.
- `test`: verification/UAT candidate.
- `main`: production-ready code.

Typical promotion:
1. Feature branch -> `dev`: PR, CI checks, reviewer approval, merge.
2. `dev` -> `test`: PR, CI + Verification checks, reviewer approval, merge.
3. `test` -> `main`: PR, CI + Verification checks, reviewer approval, merge.
4. A successful push to `main` starts CD. The `production` GitHub Environment can require a manual reviewer before the deploy job starts.

## GitHub Actions workflow
Workflow file: `.github/workflows/pipeline.yml`

Jobs:
1. `ci`: checkout, set up Node, install dependencies, syntax-check JavaScript, run unit tests.
2. `verification`: waits for CI; on PRs targeting `test` or `main` (and on production push), runs API integration tests against a temporary SQLite database.
3. `deploy`: runs only after CI and Verification succeed and only after code reaches `main`. It uses a Render deploy hook stored as a GitHub Actions secret.

If a required job fails, dependent jobs are skipped. The `deploy` job also waits at the `production` environment if required reviewers are configured.

## Deployment note
The included `render.yaml` is a simple demonstration blueprint. The free Render filesystem is ephemeral: SQLite records may be lost when the service restarts or redeploys. For durable production data, configure a persistent disk (paid hosting feature) or use a managed database. Do not use the free ephemeral SQLite setup for important real data.

To connect the CD workflow to Render:
- Add repository secret `RENDER_DEPLOY_HOOK` containing the Render deploy hook URL.
- Add repository variable `APP_URL` containing the deployed app URL.
- Create a GitHub Environment named `production` and configure required reviewers where your repository plan/settings support it.
- Keep the Render service's automatic deploy setting coordinated with the workflow so you do not accidentally deploy twice.

## Important
This project uses sample records only. Do not enter confidential company, employee, supplier, or production information.

## Feature Development

This branch is used to develop and improve inspection record
management features before submitting changes to the dev branch.

Planned improvements:
- Improve inspection record management.
- Enhance inspection result tracking.
- Prepare changes for review and testing.