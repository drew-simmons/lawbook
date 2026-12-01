#!/usr/bin/env bash
# Stop hook: the LLM standards on the lines this turn changed, once per turn.
# Exit 2 hands the findings back to Claude; stop_hook_active stops a loop.
set -euo pipefail
[[ $(jq -r '.stop_hook_active // false') == true ]] && exit 0
root=$(git rev-parse --show-toplevel)
cd "$root"
git diff --quiet HEAD -- '*.ts' && [[ -z $(git ls-files --others --exclude-standard -- '*.ts') ]] && exit 0
if ! claude auth status >/dev/null 2>&1; then
  echo "lawbook: claude is not signed in, so the standards were skipped" >&2
  exit 1
fi

rules=(
  names-reveal-intent no-magic-values comments-say-why errors-are-handled-not-hidden
  dependencies-are-injected composition-over-inheritance no-speculative-generality
  no-duplication functions-do-one-thing deep-modules
)
code=0
report=$(node src/bin.ts check . -c scripts/claude/lawbook.yaml --changed --changed-lines --only "${rules[@]}") || code=$?
case "$code" in
  0) exit 0 ;;
  1) printf '%s\n' "$report" | grep -v '^PASS\|^SKIP' >&2; exit 2 ;;
  *) printf 'lawbook could not judge this turn:\n%s\n' "$report" >&2; exit 1 ;;
esac
