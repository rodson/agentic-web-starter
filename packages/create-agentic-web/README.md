# create-agentic-web

Dependency-free CLI for [Agentic Web Starter](https://github.com/rodson/agentic-web-starter).

```bash
create-agentic-web create ../my-new-app     # full template copy
create-agentic-web adopt ../existing-app    # harness only, never clobbers files
```

`--force` allows merging into a non-empty target / overwriting colliding harness files. `.git`, `node_modules`, build artifacts and `.env.local` are never copied.

## Publishing checklist (not yet published)

1. `npm run cli:pack` — writes `packages/create-agentic-web/template/`.
2. `npm publish packages/create-agentic-web` from a maintainer account with npm publish rights.
3. Verify `npx create-agentic-web@latest --help` and `npx create-agentic-web@latest create smoke-app` in a clean directory, then remove the smoke app.
4. Tag the release and update `CHANGELOG.md`.

The CLI resolves the template from the repo root when run in a clone, and from `./template` when installed from npm.
