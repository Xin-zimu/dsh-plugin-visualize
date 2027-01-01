# Component catalog

The client uses `ToolCard` around settled HTML and OpenUI tool results. It
tracks visibility by session and call ID. `TurnCards` displays the answer
copy only while the corresponding tool result is hidden or unmounted.
DSH can keep a folded row mounted with `hidden="until-found"`.

HTML cards support inline `<span data-viz-tex>` and display `<div data-viz-tex>`
elements. Put raw LaTeX in the element's text without delimiters. The frame
renders each marked element once with bundled KaTeX 0.16.29 in MathML mode.
A single matching pair of dollar signs, double dollar signs, \(...\)
or \[...\] is accepted around marked TeX. Invalid formulas keep their text.
Use `\frac{a}{b}` and `e^{-\frac{t}{RC}}` for stacked fractions and powers.
The renderer also recognizes simple marked quotients such as `x^2/(1+x^2)`
and groups simple parenthesized exponents. Mixed sums and chained divisions
need explicit grouping. Ordinary text and code are left alone.
Keep live numeric readouts outside formulas.

Settled HTML cards also recognize common notation in `data-viz-keep`
sections, `figcaption`, `.viz-note`, and plot legends. Native MathML renders
subscripts, powers and quotients such as `V_C/V₀`, `e^(−t/τ)`, `dy/dx`
and `∂L/∂w`. Replacing a label's text refreshes the notation. Use
`data-viz-math` for a text region with a bare ratio like `a/b`. Use
`data-viz-plain` for literal strings. Links, code, editable regions, SVG
and explicit TeX are excluded. Use `data-viz-tex` for full equations.

Inline cards report the count of SVGs created by `dshViz.plot`.
Zero or one plot limits HTML card width to 840 CSS pixels, including
flow diagrams and formula cards. Two use up to 1080, three
or more up to 1320. Each can shrink with the chat column. The height
follows the measured content up to 1200 pixels for zero or one plot or 1440
for linked plots. Taller content still scrolls. Use automatic sizing on
the outer kept section and on each plot container. Wide and page modes
keep their previous sizing.

## OpenUI coverage

The renderer draws 48/48 OpenUI components. The inventory test compares
`src/backends/openui/signatures.ts` with `RENDERED_COMPONENTS` in
`src/client/OpenUICard.tsx`. The capability consistency test compares
the component rows below with those names.

### A declared name with no renderer now says so

Before 4A-1, `drawValue` returned `null` for a declared-but-undrawn component, so
a legal program drew a silently empty card — indistinguishable from a card that
was *meant* to be empty. The two are now different by construction:

| Case | What is drawn |
| --- | --- |
| Legal empty container, e.g. `Grid([])` | the container itself, e.g. `display:grid` with zero children |
| Declared component with no renderer — unreachable since 4A-5; the notice is `X is not drawn by this build`, carrying `data-openui-unrendered="X"` | a muted notice, so a renderer gap never looks like an intentional blank |
| Name the language does not declare, e.g. `Map` | nothing; the host rejects the program at validation (`VZO002`) |

The notice is not a substitute for the renderer — it is a diagnostic that stops a
renderer gap from looking like an intentional blank.

Arguments below follow the language declarations. A renderer can implement
a subset of optional arguments. The notes flag known discrepancies.

| Component | Group | Declared args | Notes |
| --- | --- | --- | --- |
| `Col` | Layout | `children, gap?, align?` | Vertical stack with stretch alignment |
| `Row` | Layout | `children, gap?, align?, justify?, wrap?` | Wraps and centers items. The renderer currently checks the third argument for `between`, although `justify` is declared fourth. |
| `Card` | Layout | `children, variant?, padding?, gap?` | `variant`: soft \| outlined \| elevated |
| `Box` | Layout | `children?, direction?, gap?, padding?, background?, radius?, border?, width?, height?, flex?, align?, justify?, wrap?` | Flex container, column by default. A semantic `background` paints a 14% tint of that series; `border`: true \| number \| `l1` \| `l2` \| CSS shorthand; `radius` clips content only when set |
| `Grid` | Layout | `children, columns?, minChildWidth?, gap?` | 2 equal columns by default. `columns` may be a count or a CSS track list; `minChildWidth` uses `auto-fit` with a `min(100%, …)` floor, so tracks drop as the card narrows |
| `Divider` | Layout | — | 1px rule in the host border colour |
| `Spacer` | Layout | — | `flex: 1 1 0` with a 4px floor; elastic in a Row |
| `Title` | Text | `text, size?, color?` | `size`: sm…3xl |
| `Text` | Text | `text, size?, color?, weight?, italic?, lineThrough?, tabularNums?, maxLines?` | The renderer reads through `weight`. |
| `Caption` | Text | `text, color?` | Secondary text |
| `Label` | Text | `text` | Field or group label: 12px, medium weight |
| `Badge` | Text | `text, color?` | Status pill. `color`: info \| success \| warning \| danger \| purple \| pink. Colour rides on a 6px dot plus a 16% tint; the text stays foreground, because tinted text at 11px fails AA |
| `Link` | Text | `text, url` | **ADR-008.** Renders `<a target="_blank" rel="noreferrer noopener">` **only** for an absolute `http:`/`https:` URL, parsed with `new URL`. Everything else (`javascript:`, `data:`, `file:`, `blob:`, `mailto:`, `tel:`, `//host/x`, relative paths, fragments) degrades to plain text with its label still visible |
| `List` | Text | `items, marker?, timeline?` | `marker`: bullet \| number \| dash \| check \| none. An entry may be a string, a `ListItem`, or a drawn node. Capped at 200 rows, and a truncated list says so rather than ending silently |
| `ListItem` | Text | `title, description?, marker?, children?` | One list row. Nested in a `List` it supplies its own marker; drawn directly it is a single row |
| `Quote` | Text | `text, cite?` | `<blockquote>` with a 2px brand-colour side rule |
| `Code` | Text | `code, language?` | Monospace block with a language label and a copy button. The copy is best-effort and a refused permission never throws. Text is never interpreted as markup |
| `Button` | Inputs | `label, action?, variant?, color?, size?, icon?, disabled?, block?` | A plain button needs an explicit action. Its renderer currently reads `disabled` from argument six, whereas the declaration places it seventh. Avoid relying on that option. |
| `Slider` | Inputs | `value, min, max, step?, label?, unit?, marks?` | Binds a `$variable`. The renderer reads through `label`. Include units in that label. |
| `IconButton` | Inputs | `icon, action?, label?, variant?` | The button displays the icon name in a bordered square. Runs its action through `write.runAction`, the same channel `Button` uses |
| `Pressable` | Inputs | `children, action?, selected?, padding?, background?, radius?` | A clickable region: `role="button"`, `tabIndex=0`, Enter and Space both run the action. Without an action it is inert rather than focusable and dead |
| `Input` | Inputs | `value, label?, type?, placeholder?` | Binds `$state`. A `number` field writes a **number**, so `$n + 1` stays arithmetic instead of concatenating |
| `TextArea` | Inputs | `value, label?, placeholder?, rows?` | `rows` clamped to 1…24 so a program cannot push the card past the viewport |
| `Select` | Inputs | `value, options, label?, placeholder?` | Reads `options` from the raw argument list; writes the option's **original** value, so `{value: 1}` writes `1`, not `"1"` |
| `SegmentedControl` | Inputs | `value, options, block?` | Two to four short choices as one `radiogroup` |
| `Checkbox` | Inputs | `checked, label, lineThrough?` | Writes a boolean; `lineThrough` strikes the label when checked |
| `RadioGroup` | Inputs | `value, options, label?, variant?` | Cards add a description line; one `radiogroup` per group |
| `DatePicker` | Inputs | `value, label?, min?, max?` | Writes `YYYY-MM-DD` |
| `Timer` | Inputs | `seconds, label?` | The only control that writes on a clock: one interval writes the bound seconds every second, so a sibling `Text` counts down with it and a reload resumes where it stopped. `role="timer"` and `role="progressbar"` |
| `Form` | Inputs | `children` | Groups fields. Never submits — a submit would navigate the host pane away from the conversation |
| `Table` | Media and data | `columns, rows` | One `<tr>` per row and exactly one `<td>` per **column**, so a short row is padded rather than shifting later cells. Header survives an empty body, which then says `no rows`. No columns draws a stated refusal, not an empty table |
| `Chart` | Media and data | `type, data, x?, series?, format?, currency?, stacked?, height?` | **ADR-010.** Row objects in, countable inline SVG out: one `data-chart-mark` element per datum. `type`: bar \| line \| area \| pie \| donut \| scatter, unknown falls back to bar. Invalid data draws a stated refusal; a non-finite value is a counted **gap**, never a coerced zero. A legend appears only with more than one series |
| `Icon` | Media and data | `name, size?, color?` | No icon set ships in this build, so a narrow glyph renders its own name in a bordered box — visibly a glyph, never an empty square. `size`: sm \| md \| lg \| xl. `role="img"` with the name as its accessible label |
| `Image` | Media and data | `src, alt, aspectRatio?, radius?, fit?` | **ADR-009.** A real `<img>` **only** for an absolute `http:`/`https:` URL, parsed with `new URL`. `data:`, `blob:`, `file:`, `javascript:`, protocol-relative and relative sources render the alt text plus the reason, and produce **no `<img>` element at all**. Adds `loading=lazy`, `decoding=async`, `referrerPolicy=no-referrer`; a failed load degrades to the same visible refusal |
| `Svg` | Drawing | `children, viewBox, width?, height?` | **ADR-011.** `viewBox` must be four numbers with a positive width and height; anything else draws a stated notice, because a drawing with no extent is indistinguishable from a failed component |
| `G` | Drawing | `children, transform?, opacity?` | `transform` is parsed as the SVG grammar (translate/scale/rotate/skewX/skewY/matrix, at most four) and re-emitted from its numbers. A malformed transform refuses the **whole** argument: half a transform draws a shape nobody asked for |
| `Circle` | Drawing | `cx, cy, r, fill?, stroke?, strokeWidth?, opacity?` | Default fill is `currentColor`, not SVG's black, so a shape is legible on a dark card |
| `Ellipse` | Drawing | `cx, cy, rx, ry, fill?, stroke?, strokeWidth?, opacity?` | Same defaults as `Circle` |
| `Rect` | Drawing | `x, y, width, height, fill?, stroke?, strokeWidth?, opacity?, rx?` | Same defaults as `Circle`; `rx` is optional and its absence is not a refusal |
| `Line` | Drawing | `x1, y1, x2, y2, stroke?, strokeWidth?, opacity?` | Default stroke is `currentColor`, 2 px |
| `Path` | Drawing | `d, fill?, stroke?, strokeWidth?, opacity?` | `d` must start with a move and contain only path commands and numbers; a half argument group is refused rather than left for the browser to truncate into a different shape. Filled only when a fill is given |
| `Polyline` | Drawing | `points, stroke?, strokeWidth?, fill?, opacity?` | At least one and at most 256 coordinate pairs; any letter refuses it |
| `Polygon` | Drawing | `points, fill?, stroke?, strokeWidth?, opacity?` | Same grammar as `Polyline`; closed and filled by default |
| `SvgText` | Drawing | `text, x, y, size?, fill?, anchor?, weight?` | A text node, never markup: React escapes it. `anchor`: start \| middle \| end, unknown falls back to start. Weight maps to a numeric weight, because the host's stack resolves `normal` and `medium` to the same face |
| `Carousel` | Layout | `children, itemWidth?, gap?` | A snap scroller with one fixed-width wrapper per child. `itemWidth` is clamped to 80–640 px. The track is focusable (`tabindex=0`) because a scroll container is not, and a keyboard user could otherwise not reach items beyond the first. Scroll position is transient: not `$state`, not persisted |
| `Popover` | Layout | `trigger, content` | **ADR-012.** Inline and non-modal: `position: absolute` inside the card, no portal, no focus trap, `aria-modal="false"`. Placement comes from the pure function in `src/client/openui-popover.ts` and is clamped to the card's measured rectangle — below, then above, then height-limited, then expanded over the card. Escape closes and returns focus; an outside press closes; two cards do not affect each other; unmounting removes both listeners |
| `Flashcard` | Play | `front, back, hint?` | Both faces stay mounted, with the inactive one `aria-hidden` and transparent, so the flip is a state change rather than a content swap and the card does not resize. `aria-pressed` reports which face is showing. The hint stays visible after the flip |
| `Celebration` | Play | `when` | Fires on the **false→true transition**, not on the value being true, so a re-render does not retrigger it and a card that loads already true does not celebrate. Draws 36 pieces inside the card (never a portal) and clears itself after 2.2 s from one effect whose cleanup is the only cancel path |

## Actions — declared, and two refused

An action is the step a `Button` carries. Four work; two are refused.

| Action | Validates | Executes | Notes |
| --- | --- | --- | --- |
| `@Set($var, value)` | yes | **yes** | Writes one declared variable |
| `@Reset()` | yes | **yes** | Returns variables to their declared defaults |
| `Action([...])` | yes | **yes** | Runs several steps in order |
| `@CopyToClipboard(text)` | yes | **yes** | **ADR-013.** Copies its text on a press, and the Button then shows that text in full so the reader sees exactly what will be copied. Refused inside `Action([...])`; capped at 32 KiB, refused not truncated |
| `@OpenUrl(url)` | yes | **no** | **Deferred.** The host capability exists but is a sidebar tab, not an external open — see below. ADR-014 §10 |
| `@ToAssistant(message)` | yes | **no** | **Deferred.** Message attribution remains a prerequisite under ADR-016. |

The two refused actions are declared by the language so that a program naming one
**validates** rather than failing with `VZO002`. They are then refused at dispatch,
and the Button displays a refusal when pressed.

That combination is deliberate but easy to get wrong, so the skill text says so
explicitly and `tests/skill-actions-consistency.spec.ts` pins the two together:
a documentation change that drops the warning, or a dispatcher change that
silently starts executing one of them, fails that test.

**Use `Link("label", "https://…")` to offer a URL** — it is a link the reader
clicks, subject to ADR-008's protocol allowlist, and it is what `@OpenUrl` would
have produced on a user's press.

### Why the two are deferred, corrected 2026-11-06

Both were deferred on the stated ground that the host exposes no relevant API.
**That was wrong**, and the corrections are recorded in ADR-014 §10 and ADR-015 §10
rather than quietly edited away. Neither verdict changed; only the reason did.

**`@OpenUrl`.** A host-mediated open *does* exist —
`ctx.sidebarRight.openTab('browser', { params: { url } })` — and it is the call the
host's own link gesture makes. It is **not this action**: it docks a tab inside the
DSH window instead of opening the page in the reader's browser, and an iframe
refusal in that tab is unobservable, which is the silent failure ADR-014 exists to
prevent. It stays refused pending an upstream plugin-callable open-external API,
and is not re-pointed at the sidebar in the meantime.

**`@ToAssistant`.** Stage 7B demonstrated host-controlled confirmation.
ADR-016 still requires host-provided message attribution before submission
can be enabled. This is the last recorded decision for this plugin.

Both remain refused at dispatch, and the refusal notice is unchanged.

## Not yet available — validated but not drawn

**Nothing.** As of 4A-5 every name `signatures.ts` declares has a renderer, so
the rendered set equals the declared set: **48 / 48**.

The "not drawn by this build" notice still exists and is still tested, because the
gap it reports is created by adding a signature without a renderer — a two-file
mistake no test can prevent, and one that would otherwise ship as a silently blank
card. `tests/openui-layout-4a1.spec.tsx` asserts both that the notice renders and
that it is currently unreachable.

The authoritative list is measured, not typed: `tests/openui-inventory.spec.tsx`.
If this table and that output disagree, the output is right.
