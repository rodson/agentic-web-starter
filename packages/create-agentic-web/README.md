# create-agentic-web

Dependency-free CLI for [Agentic Web Starter](https://github.com/rodson/agentic-web-starter).

```bash
create-agentic-web ../my-new-app          # full template copy (default)
create-agentic-web adopt ../existing-app  # harness only, never clobbers files
```

`--force` allows merging into a non-empty target / overwriting colliding harness files. `.git`, `node_modules`, build artifacts and `.env.local` are never copied.

## Publishing (not yet published)

The single ordered publish/verify/launch checklist is [docs/LAUNCH.md](../../docs/LAUNCH.md); follow it instead of keeping a second list here.

The CLI resolves the template from the repo root when run in a clone, and from `./template` when installed from npm. The packer ships `.gitignore` as `_gitignore` because npm drops `.gitignore` from tarballs; `create()` renames it back and recreates `.claude/skills` symlinks in the new app.
