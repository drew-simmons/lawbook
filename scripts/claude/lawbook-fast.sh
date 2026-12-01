#!/usr/bin/env bash
# PostToolUse hook: deterministic checks on the lines an edit changed.
# Exit 2 sends stderr back to Claude so it fixes the file in the same turn.
set -euo pipefail
root=$(git rev-parse --show-toplevel)
file=$(jq -r '.tool_input.file_path // empty')
case "$file" in
  "$root"/eval/* | "$root"/docs/*) exit 0 ;;
  "$root"/*.ts) ;;
  *) exit 0 ;;
esac
[[ -f "$file" ]] || exit 0

status=0
node "$root/eval/fast-check.ts" "$file" || status=$?
if ! report=$(node "$root/src/bin.ts" check "$root" -c "$root/scripts/claude/lawbook.yaml" --no-llm --files "$file" \
  --baseline "$root/scripts/claude/lawbook-baseline.json" 2>&1); then
  printf '%s\n' "$report" | grep -A20 '^FAIL' >&2 || printf '%s\n' "$report" >&2
  status=2
fi
exit "$status"
