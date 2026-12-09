#!/usr/bin/env bash
set -euo pipefail

# Claude Code discovers skills under .claude/skills/. Point each stage skill at
# the cross-agent source of truth in .agents/skills/ without duplicating content.
mkdir -p .claude/skills

for stage_dir in .agents/skills/*/; do
  name="$(basename "${stage_dir}")"
  target="../../.agents/skills/${name}"
  link=".claude/skills/${name}"

  if [ -L "${link}" ]; then
    if [ "$(readlink "${link}")" = "${target}" ]; then
      echo "ok: ${link}"
      continue
    fi
    rm "${link}"
  elif [ -e "${link}" ]; then
    echo "Error: ${link} exists but is not a symlink; resolve it manually." >&2
    exit 1
  fi

  ln -s "${target}" "${link}"
  echo "linked: ${link} -> ${target}"
done
