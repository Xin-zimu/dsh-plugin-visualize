# Migration matrix

Every upstream file that matters to this fork, where it went, how faithfully,
and what state it is in.

**Status vocabulary** — do not blur these:

| Status | Means |
| --- | --- |
| `kept` | Copied without change |
| `adapted` | Copied, then changed to fit the new seams |
| `rewritten` | Same behaviour, new implementation |
| `ported` | Translated to another language, behaviour preserved |
| `replaced` | Superseded by something this fork built instead |
| `pending` | Scheduled, not started |
| `dropped` | Deliberately not carried over, with a reason |

A row moves to `verified` only when a named test covers it and its output is
in `evidence/`.

## dsh-visualize (`cf6b3a3`)

| Upstream file | Fork location | How | Status |
| --- | --- | --- | --- |
| `src/index.ts` | `src/index.ts` | adapted — builds the backend registry, registers HTML first | verified (build + install) |
| `src/tool.ts` | `src/core/legacy-tool.ts` | rewritten — routed through the dispatcher | verified (`tests/tool.spec.ts`, `tests/lint-gate.spec.ts`) |
| `src/tool.ts` | `src/tool.ts` | adapted — compatibility wrapper accepting both call shapes | verified (`tests/tool.spec.ts`) |
| `src/fragment.ts` | `src/fragment.ts` | adapted — scan HTML `source` and legacy `fragment` | verified (`tests/fragment.spec.ts`) |
| `src/lint.ts` | `src/lint.ts` | kept | verified (`tests/lint*.spec.ts`) |
| `src/lint-gate.ts` | `src/lint-gate.ts` | adapted — report HTML warnings once with source positions, discourage cosmetic repair | verified (`tests/lint-gate.spec.ts`) |
| `src/shell.ts` | `src/shell.ts` | adapted — inert preview markup, local math and plot size reporting, sandbox and CSP | verified (`tests/shell.spec.ts`, `tests/frame-helpers.spec.ts`) |
| `src/frame-css.ts` | `src/frame-css.ts` | adapted for wrapping HTML legends and MathML label sizing | `tests/frame-helpers.spec.ts` |
| `src/window-doc.ts` | `src/window-doc.ts` | kept | verified |
| `src/images.ts` | `src/images.ts` | kept — SSRF guard untouched | verified (`tests/images.spec.ts`, partial on Windows) |
| `src/storage.ts` | `src/storage.ts` | kept | verified (`tests/storage.spec.ts`, partial on Windows) |
| `src/style.ts` | `src/style.ts` | kept | verified |
| `src/style-guide.ts` | `src/style-guide.ts` | adapted — disk guide fallback for hosts without scoped guidance or a registered skill tool | `tests/tool.spec.ts` |
| `src/style-files.ts` | `src/style-files.ts` | kept | verified (partial on Windows) |
| `src/self-repair.ts` | `src/self-repair.ts` | kept | verified (`tests/self-repair.spec.ts`) |
| `src/skill.ts` | `src/skill.ts` | adapted — backend section + generated language reference | covered by `tests/tool.spec.ts` and `tests/style.spec.ts` |
| `src/viz-helper.ts` | `src/viz-helper.ts`, `src/plot.ts`, `src/label-math.ts` | adapted with linked plots, legends and dynamic mathematical readouts | `tests/frame-helpers.spec.ts` |
| `src/client/index.tsx` | `src/client/index.tsx` | kept | verified |
| `src/client/TurnCards.tsx` | `src/client/TurnCards.tsx` | **adapted — nested-dispatch fix** | verified (`tests/turn-cards.spec.tsx`, +5) |
| `src/client/VisualizeCard.tsx` | same | adapted — settled HTML, frame-specific height reports and bounded inline widths including diagrams | verified (`tests/turn-cards.spec.tsx`, `tests/frame-state.spec.tsx`) |
| `src/client/StreamingPreview.tsx` | same | adapted — retain the dock through validation, retire previews on result or cancellation | verified (`tests/stream-assembly.spec.ts`, `tests/streaming-preview.spec.ts`) |
| `src/client/*` (rest) | same | kept | verified |
| `assets/visualize-skill.md` | same | adapted for dual backends and local interaction | `tests/tool.spec.ts` |
| `tsdown.config.ts` | same | kept | verified (build) |

The former preview executed completed scripts before validation. The preview
now shows markup and locally typeset formulas. Scripts run on the settled
surface, which avoids duplicate execution during generation. See the
[streaming evidence](../../evidence/dsh-0.4-desktop/plot-stream-edge.log).

## dsh-intelligent-ui (`0b08749`)

| Upstream file | Fork location | How | Status |
| --- | --- | --- | --- |
| `src/lang/tokenize.js` | `src/backends/openui/tokenize.ts` | ported — diagnostics given codes | verified (differential: `evidence/phase-2/differential.json`) |
| `src/lang/parse.js` | `src/backends/openui/parse.ts` | adapted — typed AST, call collection, multiline expressions inside delimiters | `tests/core.spec.ts` parse cases |
| `src/lang/signatures.js` | `src/backends/openui/signatures.ts` | generated from the upstream module — 48 components / 73 functions, names and order identical | verified (`tests/openui-signatures.spec.ts`) |
| `src/lang/evaluate.js` | `src/backends/openui/evaluate.ts` | ported — lazy resolution, cycles as diagnostics, stateDefaults independent of caller state | verified (`tests/openui-evaluate.spec.ts`, 25 tests) |
| `src/lang/functions.js` | `src/backends/openui/functions.ts` | ported — 72 implementations, every upstream quirk kept and commented | verified (`tests/openui-functions.spec.ts`, 64 tests) |
| `src/lang/spec.js` | — | replaced — skill text generated from our tables | done |
| `src/client/**` | — | dropped — the fork uses the host's card shell | dropped |
| `src/client/theme/**` (host token lookup) | `src/client/OpenUICard.tsx` `HOST_TOKENS` | rewritten — the fork mounts the card in the host document, so it must read the host's `--dsw-*` tokens; upstream only ever read its own scope | verified (`evidence/browser-phase-1/MANIFEST-1.3.json`) |
| `index.js` | — | dropped — the fork has one tool, not one per backend | dropped (ADR-002) |
| `scripts/build-client.mjs` | — | dropped — tsdown builds both halves | dropped |
| `test/lang.test.mjs` | `evidence/phase-2/differential.mjs` + `tests/fixtures/openui-corpus.json` | replaced — the corpus is extracted from it and run against the live upstream module | verified (31/31 programs, 0 differences) |

## Fork-only divergences

Rows here have no upstream counterpart; they exist because the fork changed the
shape of the problem. Recording them keeps "kept from upstream" honest.

| Divergence | Where | Why |
| --- | --- | --- |
| `HOST_TOKENS` bridge | `src/client/OpenUICard.tsx` | The OpenUI card is mounted **in the host document**, not inside a frame. `src/frame-css.ts` declares `--foreground`, `--primary` etc. inside the HTML backend's iframe `srcdoc`; those names do not exist in the host. DSH publishes only `--dsw-alias-*` / `--dsw-static-*`. Using the frame vocabulary on a host-mounted card silently resolves every variable to nothing. |
| `theme.ts` token list as the authority | `src/client/theme.ts` → `OpenUICard.tsx` | One file decides which host token means "foreground"; both renderers read it, so the two backends cannot drift apart again (D6 was exactly that drift). |
| OpenUI `$state` persistence | `src/client/openui-state.ts` (new), `src/client/OpenUICard.tsx` | Upstream dsh-intelligent-ui keeps `$state` in React only, so a reload re-evaluates from defaults. The fork persists it through the host's existing card-state store under a `:openui` key (ADR-006). Upstream has no equivalent, and no code was carried over: the record shape, hash and merge rules are original. |
| Action dispatch | `src/client/openui-actions.ts` (new) | Upstream runs actions from `30-render.js:599-647` against a mutable store. The fork's dispatcher is pure — it returns a patch that the card applies through its one state channel — so a Button and a Slider cannot diverge in validation or persistence. `@Set` and `Action([...])` keep upstream's semantics, including its pre-click snapshot contract. |
| `@Reset(...)` arguments | `src/client/openui-actions.ts` | **Divergence reproduced, not introduced.** Upstream's executor calls `store.reset()` with no argument (`20-store.js:112-118`), so `@Reset($a, $b)` resets everything and its bindings are never read. The fork does the same and emits an `action.reset-ignores-args` note so the gap is recorded; selecting variables by argument would be a semantic change needing its own decision. |

## Component coverage

The renderer draws 48/48 OpenUI components. See the
[component catalog](../specifications/COMPONENT_CATALOG.md) for all names
and `tests/openui-inventory.spec.tsx` for the measured comparison.
The rows below document early migration decisions. Later batches cover
[inputs](../reports/PHASE-4A-3-REPORT.md),
[media and data](../reports/PHASE-4A-4-REPORT.md) and
[drawing, disclosure and play](../reports/PHASE-4A-5-REPORT.md).

### 4A-1 rows (browser-verified)

| Upstream | Fork location | How | Status |
| --- | --- | --- | --- |
| `Box` (`layout-text.js:687-712`) | `src/client/OpenUICard.tsx` | **rewritten** — longhand border resolution so a shorthand cannot erase it, `box-sizing: border-box`, radius clips content only when set, semantic `background` painted as a 14% tint of its series | verified (`evidence/phase-4a-1/`, A1, A2) |
| `Grid` (`:714-737`) | same | **rewritten** — the three track branches (count / explicit CSS / `auto-fit`) keep upstream's intent; the `min(100%, …)` floor is added so a wide `minChildWidth` cannot overflow a narrow card | verified (A3, A4) |
| `Divider` (`:773-779`) | same | **adapted** — same role/aria contract, painted from the bridged `--border` rather than a frame-only class | verified (A5) |
| `Spacer` (`:781-787`) | same | **adapted** — `flex: 1 1 0` with a 4px floor, as upstream | verified (A6) |

Two bridged host tokens were **wrong** on first browser run and are recorded as
D17/D18 in the 4A-1 manifest: `--dsw-static-purple-500` and
`--dsh-font-family-text-default` do not exist in the DSH host. Both had
fallbacks, so the card looked correct while resolving to nothing — the D6/D7
defect class. Fixed and re-verified in both themes.

### 4A-2 rows (browser-verified)

The Text group. Only `Link` is a meaningful divergence; the rest are close
adaptations of upstream's renderers.

| Upstream | Fork location | How | Status |
| --- | --- | --- | --- |
| `Label` (`layout-text.js:843-849`) | `src/client/OpenUICard.tsx` | **adapted** — 12px medium weight, `overflow-wrap: anywhere`; upstream's `.iui-lt-label` class becomes inline styles | verified (`evidence/phase-4a-2/`) |
| `Badge` (`:851-876`) | same | **rewritten** — upstream paints the text in the series colour and adds a dot; the fork keeps the text foreground and carries colour by dot + 16% tint, because upsteam's own comment records that tinted 11px text failed contrast | verified; AA in both schemes |
| `Link` (`:878-887`, `iuiLtAnchor`) | same | **rewritten — security boundary, ADR-008.** Upstream's predicate `/^(https?:\/\/|mailto:|tel:|\/|#)/i` is replaced by parsing with `new URL` and requiring `http:`/`https:` | verified; refusal cases measured in the live host |
| `List` (`:889-941`) | same | **adapted** — marker vocabulary, item shapes and the truncation notice follow upstream; the 500-row cap becomes a stated 200-row cap with a visible notice. **Defect D20 fixed here:** the row must consult the raw descriptor, or a nested `ListItem` renders two rows | verified |
| `ListItem` (`:943-958`) | same | **adapted** — title/description/marker/children order preserved | verified |
| `Quote` (`:960-972`) | same | **adapted** — `<blockquote>` with a 2px brand side rule and an optional cite line | verified |
| `Code` (`:974-980`, `IuiLtCodeView`) | same | **adapted** — language label, copy button and `<pre><code>`; the clipboard call is local and best-effort, independent of the standalone `@CopyToClipboard` action | verified |

Two upstream capabilities are **deliberately refused** by `Link`, recorded in
ADR-008 rather than dropped silently: protocol-relative `//host/x`, `mailto:`,
`tel:`, root-relative paths and fragments. The fork's allowlist is a strict
subset of upstream's, so this narrows the fork's surface rather than widening it.

A third bridged token was found wrong before it shipped, not after: the frame
vocabulary's `--font-mono` **does not exist in the host**. `Code` is the first
component to need a mono stack, so the candidates were measured first and the
bridge went to `--dsw-font-markdown-code-font-family` (D21).

### Action support

`ACTION_STEPS` declares six steps. Four execute. The other two are listed in
`UNSUPPORTED_STEPS` (`src/client/openui-actions.ts`) so a program that uses one
gets an `action.unsupported` refusal naming it, rather than a silent no-op.

| Action | Upstream behaviour (`30-render.js`) | Fork status | Gate |
| --- | --- | --- | --- |
| `@Set` | `store.set(binding.name, value(args[1]))` (`:609-616`) | **implemented**, reproduced | — |
| `@Reset` | `store.reset()`, arguments ignored (`:618-620`) | **implemented**, divergence recorded | — |
| `Action([...])` | runs each step in order (`:639-642`) | **implemented**, reproduced | — |
| `@OpenUrl` | protocol-checked `window.open` (`:622-629`) | **refused** | external open deferred under ADR-014 |
| `@CopyToClipboard` | `navigator.clipboard.writeText` + legacy fallback (`:631-634`, `:649-…`) | **implemented** | standalone press only, ADR-013 |
| `@ToAssistant` | `toAssistant(utilRawText(...))` (`:635-638`) | **refused** | message attribution required under ADR-016 |

## open-intelligent-ui (`16ef264`)

| Upstream capability | Fork location | How | Status |
| --- | --- | --- | --- |
| `src/lib/library.ts` (48 components) | `src/client/OpenUICard.tsx` `COMPONENTS` | rewritten — all declared components drawn | see component coverage |
| `src/lib/functions/` | — | **dropped — reference only.** The fork's `functions.ts` is ported from `dsh-intelligent-ui`'s `src/lang/functions.js` (row above); comparing both snapshots found no implementation shared with this one | dropped |
| `src/lib/components/map/` | — | pending — needs a network policy ADR first | pending |
| `src/lib/components/media.tsx` (`SearchImage`) | — | pending — needs its own service | pending |
| `src/lib/components/html-view.tsx` | — | pending — its sandbox+CSP pattern is the reference | pending |
| `src/lib/components/chart.tsx` | — | replaced — HTML backend already has Chart.js | replaced |
| `src/app/**` (Next.js shell, API routes) | — | dropped — not installable into DSH | dropped |
| `src/generated/*.json` | — | dropped — our skill text is generated from our tables | dropped |
| `docs/openui-chatgpt-comparison.{mp4,jpg}` | — | dropped — a ChatGPT comparison video is a third-party-mark asset its MIT licence cannot convey, and the plugin does not use it | dropped |
