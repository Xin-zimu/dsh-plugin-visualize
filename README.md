# dsh-unified-visualize

One DSH plugin that turns a model's answer into an interface you can use, with
two renderers behind one tool.

```
visualize({ backend: "html",   source: "<div id='sim'>…</div>" })
visualize({ backend: "openui", source: "$n = 3\nroot = Col([Slider($n, 0, 10)])" })
```

The first call renders sandboxed HTML. The second uses a library of OpenUI
components. The model picks, the host routes, and both cards share one store,
one theme and one replay path.

## Status

Package version `0.1.1` matches the last local release tag `v0.1.1`. A build from
the working tree can include newer changes. Record the commit and local
changes when comparing installations.

- **Tagged release.** One tool, HTML and OpenUI, persistent controls,
  48/48 OpenUI components and 73 function signatures. See [CHANGELOG](CHANGELOG.md).
- **Unreleased on main through `498cc5b`.** DSH Desktop 0.4.0-rc.1 trials,
  local LaTeX in HTML cards, responsive function plots and linked discrete samples.
- **Unreleased trial changes.** Original-position HTML edits, a paused preview
  experiment, concise plot authoring, responsive inline widths and explicit
  approximation markers for numeric readouts.
  [Trial notes](STAGE.md) distinguish local tests from desktop observations.

Use HTML for custom simulations and formulas. Use OpenUI for forms, tables
and other standard controls. A standalone `@CopyToClipboard` copies the visible
text on a press. It cannot run inside `Action([...])`. Use `Link` for HTTP(S)
links. `@OpenUrl` and `@ToAssistant` remain refused. See the
[component catalog](docs/specifications/COMPONENT_CATALOG.md) for details.
Maps, image search and cross-generation history replay remain outside this
trial. The [latest session entry](session-log.md) links to local test results.

## Install

Not on npm yet. From a checkout:

```sh
git clone https://github.com/Xin-zimu/dsh-plugin-visualize
cd dsh-plugin-visualize && pnpm install && pnpm run build
dsh plugin --profile desktop add "$(pwd)"
dsh --profile desktop --dump-config   # expect an id: dsh-visualize-unified row
```

**Build before adding.** `dsh plugin add` copies `lib/` at install time, so a
build made afterwards leaves the profile on the old bundle and the browser then
behaves exactly as the unfixed build would. If a change appears to have no effect,
compare the two hashes first:

```powershell
Get-FileHash lib/client.js -Algorithm SHA256
Get-FileHash <DSH_HOME>/profiles/<profile>/node_modules/@dsh-unified/visualize/lib/client.js -Algorithm SHA256
```

Restart DSH, then ask for something worth looking at.

### Uninstall

```sh
dsh plugin --profile desktop remove @dsh-unified/visualize
```

Cards already in a transcript stay readable: a card carries its own program,
and the HTML backend's frames are self-contained. Removing the plugin removes
the tool, not the history.

## Compatibility and limits

- **DSH** `>=0.2.1-alpha.4` (`engines.dsh`). The plugin uses `ctx.tools.register`,
  `ctx.fs`, `connection.fetch.register`, `ctx.inject(['settings'])` and
  `ctx.skills.registerProvider`; a host that lacks any of these fails to load it
  rather than degrading.
- **Browsers.** Verified on Edge 156. `navigator.clipboard.writeText` needs a
  secure context; on a non-secure origin `@CopyToClipboard` reports
  *"This browser has no clipboard access; nothing was copied"* instead of
  pretending it worked.
- **No `eval`, no `new Function`.** The OpenUI backend walks a fixed vocabulary.
  A name that is not in the component table can never become an element.
- **Test evidence.** [Stage 6](evidence/stage-6/) records the historical
  Windows and Linux CI comparison. For this checkout run `pnpm run check`.
  Windows can skip four containment tests without symlink privileges.
  See [platform findings](docs/testing/PLATFORM-FAILURES.md).
- **The build is reproducible across platforms.** `lib/client.js` has the same
  SHA-256 whether it is built on Windows or Linux, and CI asserts that every run.

## For agents

Read, in order: `HANDOFF.md` → `AGENTS.md` → `session-log.md` → `STAGE.md` →
`PLAN.md`. `AGENTS.md` is binding: it defines what "implemented" and "verified"
may be used to mean here.

`HANDOFF.md` exists because two things a new session needs are not in the usual
documents: the working tree may carry accepted-but-uncommitted work (so
`AGENTS.md` §2's "stop on a dirty tree" does **not** apply), and the browser
harness's daemon, server and session are all session-bound processes that must be
re-created before any measurement.

## Where everything is

| Question | File |
| --- | --- |
| What do I need before my first command? | `HANDOFF.md` |
| What is this project for? | `PLAN.md` |
| What are we doing right now? | `STAGE.md` |
| Where did the last session stop? | `session-log.md` |
| How do I work in this repo? | `AGENTS.md` |
| How do I verify in a browser? | `docs/testing/BROWSER_HARNESS.md` |
| How are the layers organised? | `docs/architecture/SYSTEM_ARCHITECTURE.md` |
| Where did this code come from? | `docs/upstream/UPSTREAM_BASELINE.md`, `MIGRATION_MATRIX.md` |
| Why is it built this way? | `docs/decisions/ADR-00*.md` |
| What is tested, and what fails? | `docs/testing/TEST_PLAN.md`, `evidence/` |
| What is in the language? | `docs/specifications/` |

## Licence

BSD-3-Clause; see `LICENSE`. This is a fork: `NOTICE` reproduces the three
upstream licences in full and `upstream/` holds their pinned sources.

The screenshots that used to sit under `evidence/` are not published — they were
full-window captures, and a public repo is the wrong place for another session's
desktop. The manifests, logs and measurements under `evidence/` are, and they
are what the claims actually rest on.
