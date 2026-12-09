# Your app

Created from [Agentic Web Starter](https://github.com/rodson/agentic-web-starter). The agent workflow contract is in `AGENTS.md`; the human-facing SOP is in `docs/WORKFLOW.md`.

```bash
npm install
npm run dev            # http://127.0.0.1:41731
npm run gate           # format, lint, typecheck, tests, build
npm run verify:browser # fresh production build + desktop/mobile Playwright
npm run feature:init -- <slug>  # start a spec for your first feature
```

Ask your coding agent to read `AGENTS.md` before it changes code. Everything under `src/app/api/example/` is a deletable reference vertical slice.
