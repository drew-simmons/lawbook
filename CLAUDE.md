# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with
code in this repository.

## Commands

```sh
pnpm run lint
pnpm run typecheck
pnpm test
pnpm pack --dry-run
```

`pnpm run schema` rewrites `lawbook.schema.json` after a change to
`src/config.ts`.

`pnpm run lint` runs oxlint and checks formatting with oxfmt;
`pnpm run format` applies both tools' fixes. `pnpm test` builds `dist/` first,
because one test runs the built binary.

`uvx prek run -a` runs the same three checks plus the file hygiene hooks,
and is what CI runs.

The docs site in `docs/` is a [Blume](https://useblume.dev) project with its
own `package.json` and lockfile. Behavior docs live in `docs/content/`; the
README is a landing page that links to them. The `Docs` workflow builds and
validates the site on pull requests and deploys `main` to GitHub Pages:

```sh
pnpm --dir docs install
pnpm --dir docs run build
pnpm --dir docs run validate
```

Run one test by name:

```sh
pnpm exec vitest run -t "version prints package version"
```

Score the package with poly-crap, which is also the CI gate:

```sh
pnpm run coverage
poly-crap --language typescript --coverage coverage/lcov.info --threshold 5 --fail-above --exclude 'eval/**'
```

The Node.js version is pinned to 24 in `.node-version`; the package supports
22.12 and newer. The pnpm version is pinned in `package.json`.

## Architecture

One binary over one library. `src/bin.ts` is the entry and only calls `run`
in `src/cli.ts`, which parses the CLI; logic belongs in library modules
under `src/` that take plain data. tsdown bundles `src/bin.ts` and
`src/index.ts` into `dist/`.

- `src/config.ts` holds the zod schema for one `lawbook.yaml` and
  `loadConfig`, which resolves `extends` (paths relative to the file, or
  package specifiers through `createRequire`) depth-first, inherits only
  `rules`, and rejects cycles and duplicate ids across files. Each rule
  schema adds a `kind` so `src/check.ts` can dispatch through a lookup
  table instead of a chain of `if`s. New rule kinds add a schema, a runner
  in `src/rules/`, and a table entry. A `standard` rule may carry its own
  `llm`; `ruleLlm` merges it over the top-level `llm` and `check` builds one
  judge per distinct provider and model, handed to rules by id through
  `JudgeContext.judges`.
- `src/candidates.ts` turns `--files`, `--changed`, `--since`, and the
  `.gitignore` listing into the candidate set; `src/plan.ts` is `--dry-run`,
  which selects files the way `check` does but reads nothing and builds no
  judge; it stats a `standard` rule's files to leave out empty ones.
- `src/schema.ts` turns `configSchema` into the JSON Schema `lawbook schema`
  prints. `lawbook.schema.json` at the repo root is that output, committed
  for editors and shipped in the package; `pnpm run schema` regenerates it
  and a test fails when it is stale.
- `src/fixtures.ts` is `lawbook test`: it judges each `standard` rule's
  `fixtures` one file per request through `judgesFor`, the rule's `context`,
  and the cache, and reports the fixtures on the wrong side of `threshold`.
  `FIXTURE_FORMATTERS` in `src/formats.ts` prints it as text or JSON.
- `src/budget.ts` enforces `llm.maxRequests` and `--max-requests`: `check`
  runs the plan first and stops with a `CliError` before a client is built
  when the request count is over the cap.
- `src/files.ts` globs the files a rule selects and, when `check` was given
  `--files`, `--changed`, or `--since`, keeps only the candidates in
  `RuleContext.candidates`; with none given, inside a git work tree, the
  candidates are what `git ls-files` lists, so `.gitignore` applies. That
  listing also travels as `RuleContext.listed`, which `exists` and `absent`
  honor whatever the selectors say, through `matchPaths`. It
  reads files once as a Buffer and drops binary ones (a NUL in the first
  8 KiB). `src/git.ts` runs git under the root and rebases the paths it
  reports onto the root; tests build real repositories in a temp dir with
  `gitRepo()` from `tests/helpers.ts`.
- `src/baseline.ts` records a report's findings in a baseline file, keyed
  per rule kind without line numbers, and drops the recorded ones from a
  later report; `check --baseline` and `--update-baseline` in `src/cli.ts`
  wrap the report before it is formatted, so the exit code sees the rest.
- `src/suppress.ts` parses `lawbook-disable-next-line|line|file <ids>`
  comments; `forbid` drops suppressed lines, `require` passes a file that
  disables it, and `standard` lists such a file as skipped without a request.
- `src/rules/deterministic.ts` implements `forbid`, `require`, `exists`, and
  `absent`. Runners take a rule and a `RuleContext` and return a `RuleResult`
  from `src/result.ts`. `src/rules/llm.ts` implements `standard` through a
  `Judge`, and skips when the context has none (`--no-llm`). It judges up
  to `llm.concurrency` files at once through `mapLimit` in `src/pool.ts`,
  which keeps results in input order, drops blank files (empty or only
  whitespace) unlisted, and lists files over `llm.maxBytes`
  under `RuleResult.skipped` instead of sending them. A `scope: set` rule
  sends every file in one request and gets one `decision`; the scope picks
  the runner, the guards, and the result shape through lookup tables. A
  `JudgeRequest` always carries `files`, one for `scope: file`, and carries
  `context` only when the rule names reference files, which every adapter
  appends to the system texts ahead of the files.
- `src/judge/` holds the `Judge` interface and the answer schema in
  `judge.ts`, the system prompt and prompt blocks every provider shares in
  `prompt.ts`, and one adapter per CLI, each spawning the command once per
  request in an empty scratch directory through the `Exec` function and
  `inScratchDir` in `cli.ts` (tests pass a fake `Exec`, so no test runs a
  CLI): `claude-code.ts` runs `claude -p` with the answer schema as
  `--json-schema` and reads `structured_output` from the JSON envelope;
  `codex.ts` runs `codex exec` with the schema in a file, reads the answer
  file it writes, and the token counts from the `--json` events; `kiro.ts`
  writes a workspace agent file holding the prompt with no tools, runs
  `kiro-cli chat --no-interactive --output-format stream-json`, and parses
  the JSON object out of the `runFinished` event's `finalText`, since Kiro
  has no schema or system-prompt flag; `ANSWER_INSTRUCTION` in `prompt.ts`
  is the sentence that asks it for JSON. `cache.ts` is a `Judge` wrapper
  that answers from `node_modules/.cache/lawbook` when the hash of model,
  prompt, standard, context, path, and content matches. Every `Verdict`
  carries the provider's token `usage`, summed per rule and in the summary;
  Kiro meters credits, so its usage is `NO_USAGE`. `run`
  takes the factories as its `deps` argument; tests inject fakes. The judge
  returns a `Verdict`: a noul decision in the Jev decision schema plus a
  reason; `src/rules/llm.ts` compares the probability to the rule's
  `threshold`.
- `src/result.ts` turns findings into a `RuleResult`: a rule's `level`
  decides whether findings make it `fail` or `warn`, and only `fail` counts
  toward the exit code.
- `src/report.ts` formats a `Report` as text or JSON; `src/github.ts`,
  `src/sarif.ts`, and `src/gitlab.ts` add GitHub workflow commands, SARIF,
  and a GitLab code quality report. `src/formats.ts`
  is the `--format` table, and every formatter takes the report plus a
  `ReportMeta` (version, root, and config) even if it ignores it.
- `src/errors.ts` has `CliError` for problems the user can act on; the CLI
  prints its message without a stack and exits 2.

**Exit codes carry meaning.** 0 success, 1 a requested check failed, 2
anything wrong with usage, input, or output. `src/cli.ts` maps these: a
`CommanderError` with code 0 is help or version, any other error is 2, and
`check` returns 1 or 2 through `exitCodeFor`, and `test` 1 through
`exitCodeForFixtures`. A provider error on a file is
not thrown: `src/rules/llm.ts` records it as that file's finding, halts the
rest of the rule, and gives the rule status `error`, so the report still
prints before the run exits 2.

## Conventions

- CI fails the build when any function scores above CRAP 5. Keep functions
  short and test them.
- No test may need network access, credentials, or machine state.
- Tests call every command through the `lawbook()` helper in
  `tests/helpers.ts`, which runs the CLI in process, captures its output,
  and scrubs `NO_COLOR`, `CLICOLOR`, and `CLICOLOR_FORCE`. `useTempDir()`
  gives each test an empty directory to pass as the root; never
  `process.chdir`. `lawbook()` refuses to build a judge; tests that need
  one use `fakeJudge()` with `lawbookWith()`.
- Conventional Commit subjects. The project squash-merges, so the PR title
  becomes the commit on `main` and drives release-please.
- Never add `Co-Authored-By` or AI attribution to commits.
