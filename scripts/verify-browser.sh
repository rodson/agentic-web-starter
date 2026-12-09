#!/usr/bin/env bash
set -euo pipefail

PORT="${PLAYWRIGHT_PORT:-41732}"
BASE_URL="${PLAYWRIGHT_BASE_URL:-http://127.0.0.1:${PORT}}"

echo "========================================"
echo "  Stage 4 — Real Browser Verification"
echo "========================================"

if [ "${PLAYWRIGHT_SKIP_BUILD:-}" = "1" ] && [ -f ".next/BUILD_ID" ]; then
  echo "Reusing existing production build (.next/BUILD_ID found; PLAYWRIGHT_SKIP_BUILD=1)."
else
  echo "Running npm run build so browser verification always targets a fresh production build..."
  npm run build
fi

mkdir -p artifacts/verification

echo "Running Playwright across desktop (1280x800) and mobile (390x844) against ${BASE_URL}..."
PLAYWRIGHT_PORT="${PORT}" PLAYWRIGHT_BASE_URL="${BASE_URL}" npm run test:e2e

echo ""
echo "BROWSER VERIFICATION PASSED."
echo "Screenshots saved to artifacts/verification/ (gitignored)."
