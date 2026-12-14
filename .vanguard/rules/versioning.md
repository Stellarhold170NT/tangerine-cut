# Versioning and Release

Adapted from `vanguard-lint/vanguard-spec` (`.vanguard/rules/versioning.md`).
The tangerine-cut CLI is a long-lived tool: harnesses pin it in production
pipelines, so version numbers are a contract. This rule exists so versions
move only when meaning moves — never as decoration.

## Scheme

- Releases follow semantic versioning: `MAJOR.MINOR.PATCH`.
- Before 1.0 (the `0.y.z` era):
  - a breaking change — any change an existing invocation (CLI command,
    skill prompt, ledger schema, harness install) can observe as a different
    result — bumps **MINOR** (`0.1.0` → `0.2.0`);
  - new features and notable fixes bump **PATCH** only when they break
    nothing (`0.1.0` → `0.1.1`);
  - `0.0.x` is reserved for the bootstrap phase and must never appear after
    the first public release.
- From 1.0 onward: strict semver. Breaking changes bump MAJOR and require a
  migration note in the release notes.

## Versioned contracts inside the repo

Contracts that move with the CLI version, each with its own rule:

| Contract | Where | Rule |
|---|---|---|
| Ledger schema | `ledger/schema/` (19 tables) | Adding an optional field = same version; removing, renaming, or changing a constraint = next MINOR before 1.0, and `tangerine ledger validate` rejects the old shape |
| Pricing rules | `catalog/` pricing_rules map | New optional keys = same version; removing a standard key or changing the map grammar = MINOR |
| Harness installs | `bin/tangerine.js harness add` | A new harness or scope = PATCH; an install that silently skips agents/skills/commands it previously installed = MINOR |
| Commands | `commands/`, `playbooks/` | Renaming or removing a public slash command = MINOR |

## Source of truth

- The version of a release comes from exactly one place: the git tag
  `vX.Y.Z` on the main branch.
- The release workflow stamps `package.json` version from the tag at
  publish time. A release-prep commit never bumps a version string.
- A build made from a working tree with no tag reports the committed
  placeholder — never a number that looks released. Requiring the number to
  come from the tag makes "which build am I debugging" answerable from the
  artifact alone.

## Process — how a version may move

1. Work lands on main as ordinary commits. No commit ever bumps a version
   string in `package.json`.
2. When the accumulated changes justify a release, the maintainer:
   - writes release notes grouped as Added / Changed / Fixed / Breaking,
     generated from the commit history — every user-visible change is
     listed;
   - tags `vX.Y.Z` (annotated) with the bump level chosen strictly by the
     tables above;
   - pushes the tag; the release workflow tests, packs, publishes the
     GitHub release, and (when `secrets.NPM_TOKEN` exists) npm-publishes.
3. Re-tagging a pushed version is forbidden. A broken release is fixed by a
   new PATCH version; if a release is unusable before anyone consumes it,
   delete the GitHub release and tag together, then re-tag once.
4. Hotfixes branch from the released tag, fix, and land as a PATCH bump —
   never by re-releasing the same number with different bytes.

## Release notes

The release notes are the tag annotation: the release workflow extracts the
annotation and publishes it as the release body. A published body that reads
as a commit message means the extraction silently fell back — that is a bug,
and the run must fail, never publish.

- Notes speak to the user of the CLI, grouped as Added / Changed / Fixed /
  Breaking; every user-visible change is listed.
- Each Breaking entry carries its migration step — an incompatibility
  without a migration is an unfinished entry.
- Plain text only: no emoji, no icons, no decorative banners.
- An Install section lists how to get the release; a compare link closes
  the notes.
- The extraction reads the annotation from the tag object and fails loud
  when it cannot — a lightweight tag, a missing tag object, or an empty
  annotation each fail the release. A commit message is never a release
  body.
- The publish step sets the body explicitly on every run: an upload step
  that leaves an existing release body untouched re-publishes stale notes
  under a fresh tag.

## What is forbidden

- Bumping a version because a date passed, a milestone closed, or "it felt
  ready" — the bump level is a function of the diff, not the calendar.
- Shipping a version whose release notes are empty or copied from the last
  release.
- Hand-editing a version string into a built artifact.
- Two artifacts with the same version but different content.
