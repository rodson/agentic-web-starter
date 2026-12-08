#!/usr/bin/env bash
set -euo pipefail

if [ $# -lt 1 ]; then
  echo "Usage: npm run feature:init -- <kebab-case-slug>" >&2
  exit 1
fi

RAW_SLUG="$1"
SLUG="$(echo "$RAW_SLUG" | tr '[:upper:]' '[:lower:]' | sed -E 's/[^a-z0-9-]+/-/g; s/^-+//; s/-+$//')"

if [ -z "$SLUG" ]; then
  echo "Error: invalid feature slug '$RAW_SLUG'." >&2
  exit 1
fi

TARGET_DIR="docs/specs/${SLUG}"
TODAY="$(date +%Y-%m-%d)"

if [ -d "$TARGET_DIR" ]; then
  echo "Error: '$TARGET_DIR' already exists." >&2
  exit 1
fi

mkdir -p "$TARGET_DIR"

sed -e "s/<slug>/${SLUG}/g" \
    -e "s/<YYYY-MM-DD>/${TODAY}/g" \
    -e "s/<Feature Title>/${SLUG}/g" \
    docs/templates/SPEC.md > "${TARGET_DIR}/SPEC.md"

sed -e "s/<slug>/${SLUG}/g" \
    -e "s/<YYYY-MM-DD>/${TODAY}/g" \
    -e "s/<Feature Title>/${SLUG}/g" \
    docs/templates/PLAN.md > "${TARGET_DIR}/PLAN.md"

echo "Initialized feature workspace:"
echo "  - ${TARGET_DIR}/SPEC.md"
echo "  - ${TARGET_DIR}/PLAN.md"
echo ""
echo "Next step: run Stage 1 (.agents/skills/01-spec-clarify/SKILL.md) and get Human Gate 1 approval."
