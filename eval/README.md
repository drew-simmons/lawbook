# Deterministic rules versus `standard` rules

This benchmark asks whether ast-grep, oxlint, jscpd, and regex rules can
replace the LLM `standard` rules in `examples/clean-code.lawbook.yaml`. It is
not part of the published package.

## Layout

- `corpus/<rule>/cNN.ts`: 20 TypeScript cases per standard rule, 10 that
  meet it and 10 that break it. Names are neutral because lawbook sends the
  path to the model.
- `corpus/<rule>/labels.tsv`: the label and the reason for each case.
- `corpus/labels.csv`: every label with its split. `split.ts` assigns half of
  each label to `dev` and half to `test` by a seeded hash.
- `detectors/<rule>/`: `oxlint.json`, `ast-grep.yml`, `regex.json`, or
  `jscpd.json`. A case fails when any detector reports on it.
- `results/corpus-before-detectors.sha256`: the corpus hash taken before any
  detector existed.

## Run

```sh
pnpm --dir eval install
node eval/split.ts          # rewrites corpus/labels.csv; the output is stable
node eval/build-config.ts   # writes lawbook.dev.yaml and lawbook.test.yaml
node eval/run.ts            # scores detectors, and the LLM runs if present
node eval/run.ts --show     # lists dev cases a detector gets wrong
node eval/realism.ts        # runs detectors over lawbook's own src and tests
node eval/report.ts eval/report.html out.html  # builds the report page from results/
node eval/fast-check.ts src/cli.ts  # the Claude Code fast tier, on changed lines
```

The LLM baseline is lawbook's own `test` command, one request per case:

```sh
pnpm run build
node dist/bin.mjs test eval -c eval/lawbook.test.yaml --no-cache --format json \
  > eval/results/llm-test-run1.json
```

`run.ts` reads up to three such runs and reports run-to-run flips.

## Rules for tuning

Tune detectors on `dev` only. `--show` prints `dev` cases and never `test`
cases. Keep each change general: an ignore list, a threshold, or a rule that
follows the standard's text. Never write a rule that matches one case.
