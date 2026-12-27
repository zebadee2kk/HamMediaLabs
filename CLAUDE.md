# CLAUDE.md

HamMediaLabs is a system for launching small AI-assisted media brands, measuring them, and scaling only the ones that work. It is in the planning and architecture phase. Treat nothing as live.

## Where to look

- `docs/PROJECTHYDRA-MASTER-PLAN.md`: the main strategy. It wins over the numbered files in `docs/`.
- `ARCHITECTURE.md`: a one-page summary.
- `core/`: TypeScript for the model router, scoring, jobs and CLI. `brands/`: brand profiles and Astro sites.

## Checks

Node 22.12 or later.

```sh
npm install
npm run typecheck
npm test
```

CI also builds `dashboards/app`, `brands/templates/site` and `brands/brand-a-aiescape/site`, and runs gitleaks.

## Making a change

- Work on a branch named `claude/<short-description>-<token>` and open a pull request, even for one file. See `CONTRIBUTING.md`.
- Check that CI passes before you report the work as complete.
- Record each non-trivial choice in `docs/15-decision-log.md`.

## Do not

- Commit or push to `main`. Permission given in one session does not carry over to the next.
- Commit a real secret. `.env.example` is the only `.env` file allowed.
- Remove the AI disclosure from a brand site. CI checks for it.
- Use emoji in code or commits.
