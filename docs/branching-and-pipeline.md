# Branching and CI/CD approach

## Branch flow

```mermaid
flowchart TD
    F[feature/quality-form]
    D[dev]
    T[test]
    M[main - production]
    LIVE[Hosted application]

    F -->|Pull request + CI + reviewer approval| D
    D -->|Pull request + CI + Verification + reviewer approval| T
    T -->|Pull request + CI + Verification + reviewer approval| M
    M -->|CD after required checks and production approval| LIVE
```

## Pipeline stages

```mermaid
flowchart TD
    A[Pull request or push to main] --> B[CI]
    B --> B1[Checkout]
    B1 --> B2[Install dependencies]
    B2 --> B3[JavaScript syntax checks]
    B3 --> B4[Unit tests]
    B4 --> C{CI passed?}
    C -->|No| STOP[Stop: dependent jobs do not run]
    C -->|Yes| D[Verification]
    D --> D1[API integration tests]
    D1 --> E{Verification passed?}
    E -->|No| STOP
    E -->|Yes| F{Push to main?}
    F -->|No| END[Wait for PR review and merge]
    F -->|Yes| G[Production environment approval]
    G --> H[CD: trigger deployment]
    H --> I[Hosted application]
```

## Where each part is defined

| Requirement | Location |
|---|---|
| Application page | `public/index.html` |
| Page styling | `public/styles.css` |
| Browser-side behavior | `public/app.js` |
| API and database | `src/app.js` |
| Input validation | `src/validation.js` |
| Server startup | `server.js` |
| Unit tests | `tests/unit/validation.test.js` |
| Integration tests | `tests/integration/api.test.js` |
| CI, Verification, CD | `.github/workflows/pipeline.yml` |
| Pull request checklist | `.github/PULL_REQUEST_TEMPLATE.md` |
| Hosting blueprint | `render.yaml` |

## How to identify a failure
1. Open the repository on GitHub.
2. Select the **Actions** tab.
3. Open the latest **Quality Inspection CI-CD** run.
4. A red X means a job or step failed. A green check means it passed.
5. Open the failed job and expand the red step to read the error log.
6. Fix the code, commit, and push again. The workflow runs again for the new commit.

## Important branch-protection setup
Configure rules/rulesets for `dev`, `test`, and `main`:
- Require pull requests before merging.
- Require at least one approval (use a second GitHub account/team member as reviewer).
- Dismiss stale approvals when new commits are pushed, if available.
- Require the relevant Actions checks before merging.
- Restrict direct pushes to `main` where available.

For the demo, use a public repository if your GitHub plan does not offer required reviewers for private-repository environments. Repository rules and environment protection availability can vary by plan.
