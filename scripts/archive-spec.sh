#!/usr/bin/env bash
set -euo pipefail

if [ $# -lt 1 ]; then
  echo "Usage: npm run spec:archive -- <kebab-case-slug>" >&2
  exit 1
fi

SLUG="$1"
if ! printf '%s' "$SLUG" | grep -Eq '^[a-z0-9]+(-[a-z0-9]+)*$'; then
  echo "Invalid feature slug '$SLUG' (expected lowercase kebab-case)." >&2
  exit 1
fi

SOURCE_DIR="docs/specs/${SLUG}"
SPEC_FILE="${SOURCE_DIR}/SPEC.md"
CURRENT_SPEC="docs/specs/CURRENT.md"
TODAY="$(date +%Y-%m-%d)"
ARCHIVE_DIR="docs/specs/archive/${SLUG}-${TODAY}"

if [ ! -f "$SPEC_FILE" ]; then
  echo "Missing spec: $SPEC_FILE" >&2
  exit 1
fi
if ! grep -Eq '\*\*Status\*\*:[[:space:]]*Implemented' "$SPEC_FILE"; then
  echo "Refusing to archive: $SPEC_FILE must have '**Status**: Implemented' before archiving." >&2
  exit 1
fi
if [ ! -f "$CURRENT_SPEC" ]; then
  echo "Missing living spec: $CURRENT_SPEC" >&2
  exit 1
fi
if [ -e "$ARCHIVE_DIR" ]; then
  echo "Archive target already exists: $ARCHIVE_DIR" >&2
  exit 1
fi

mkdir -p docs/specs/archive
mv "$SOURCE_DIR" "$ARCHIVE_DIR"
printf -- '- %s (%s): shipped vertical slice, see `docs/specs/archive/%s-%s/SPEC.md`\n' \
  "$SLUG" "$TODAY" "$SLUG" "$TODAY" >> "$CURRENT_SPEC"

echo "Archived ${SOURCE_DIR} -> ${ARCHIVE_DIR}"
echo "Updated ${CURRENT_SPEC} (living spec is the source of truth for current behavior)."
