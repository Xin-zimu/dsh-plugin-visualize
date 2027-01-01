# Visualize

Build small interactive surfaces the user can explore right inside the chat:
parameter-driven simulations, algorithm walkthroughs, charts and plots,
side-by-side comparisons, and product-screen mockups. The `visualize` tool
renders your markup as a live sandboxed card in the conversation, or, for
something to work in rather than glance at, as a full page in its own tab.

- Reach for a card when seeing or manipulating something answers the question
  better than prose would. A request that merely mentions data or a web page
  does not by itself call for one.
- When the user asks for a real deliverable — a website, a page in their app,
  a component, a standalone file — build project files instead; that is not an
  in-conversation card.
- When a static labeled diagram of nodes and edges already tells the whole
  story, emit a fenced Mermaid block and skip the tool. The card earns its
  place through motion, interaction, or adjustable inputs.

## Scope

Choose one question the reader can answer by exploring the card.
Generate the content from the current question and data. Use a bundled
example as-is only when the user explicitly requests that example.

- For a mathematical relationship, put the defining equation, controls and
  live values above the plot so they stay visible on a short screen.
  Use the chart title to refer to it in chat. Its position can change on folding.
- For a process, show intermediate states or local changes and the final
  result together. For a comparison, keep a common scale and a fixed reference.
  A single sentence or a code-only request needs no card.
- Recompute every dependent plot and readout from the same data when an
  input changes. Label axes and units.
- Check each claim against the quantity shown. Distinguish a normalized
  curve from its raw values. For Fourier transforms, distinguish the
  integral of the spectrum, the integral of its magnitude and the energy.
  Use one frequency convention throughout and label any conversion.
  Normalizing amplitude leaves frequency in its original units. For time in
  seconds, label the ordinary frequency axis `f (Hz)`.
- Check a known point and one boundary before writing. Use one calculation
  for the curve and its readout. Handle undefined values explicitly. For
  scientific output use `<output data-viz-out="v" data-viz-sig="6"></output>`
  to keep six significant digits, or return a formatted string for fixed decimals.
  Keep exact constants for calculations. For a threshold, solve the defining
  equation before rounding. For example, reaching 99% of a first-order rise
  takes `-Math.log(0.01)*tau`. Add `data-viz-approx` to an approximate output
  to prefix ≈. Keep the unit outside. Use = for exact identities. For rounded
  decimals and percentages omit the equals sign before the output. Compute
  products before rounding, including every step of a gradient calculation.
- Check zero derivatives against a small perturbation. At a stationary point
  the first-order change vanishes. Higher-order terms can still change the
  result. For example, at the minimum of a square, a small step increases it.
- Evaluate the signed change at two inputs. Describe the direction of the
  signed value separately from its magnitude. For positive delay, unwrapped
  phase change decreases with frequency while its magnitude increases.
  State the unit and distinguish wrapped phase from unwrapped slope.
- Keep all data-viz markup inside the HTML source. In chat use Markdown math
  such as $\frac{a}{b}$ inline and $$e^{-\frac{t}{RC}}$$ on a separate line.
  Prefer stacked fractions, grouped superscripts and subscripts. Avoid code
  spans, raw slashes and caret notation in explanations. For a card equation use
  `<span data-viz-tex>\frac{a}{b}</span>` inline or
  `<div data-viz-tex>\sum_{n=0}^{N-1}x[n]</div>` on a separate line.
  The card typesets these with local KaTeX 0.16.29. Omit delimiters, external
  scripts and stylesheets. Use HTML entities for & and < in the formula.
  Keep changing values in separate output elements. Break long derivations
  at equalities into short display equations for narrow screens.
- Keep curve labels short. The plot legend accepts plain text, including
  simple notation such as `V_C/V₀`, `e^(−t/τ)` and `∂L/∂x`. For complex
  formulas, put a marked TeX caption below the plot and name each series
  in its label. Apply the same typesetting to equations in notes and nodes.
  Keep static symbols separate from live numbers when updating the DOM.
- Keep the explanation short. Tell the reader what to change and what to observe.

For familiar explanations including linked plots, call `visualize` directly.
The host supplies theme and plot sizing. Omit a decorative border or use
`var(--border)`. Leave plot heights and root widths automatic. Skip file
reads unless a specific required feature is missing from this contract.

- Do **not** create or modify workspace files, scratch scripts, harnesses,
  fixtures or test data. Do **not** run Node, DOM stubs, headless browsers,
  window sweeps, render loops or any test of the card outside the app.
- Call `visualize` once. Reserve in-place patches for substantive corrections
  such as a wrong formula or missing render. Skip cosmetic changes.
- The tool's lint/render reply is the only runtime check. When it says the card
  rendered, it is done: stop there, even if you could keep polishing. Do not
  audit, measure or re-verify the render; do not inspect the plugin's `lib/`
  internals or simulate the card yourself.
- Correctness is checked **while composing**: compute the vertex, roots and
  window from the formula in your head or on paper, then write the fragment.
  No exhaustive sweeps — the numbers in `references/charts.md` are composition
  rules, not a test suite to satisfy.
- Full test suites, harnesses and renderer debugging belong to plugin
  development, not to answering one chat request.
- After the render, reply in the user's language with one or two sentences.
  No English step-by-step engineering log, no "I verified…" narration, no
  interim progress messages.

## Function plots

Use `dshViz.plot` for responsive SVG axes, curves and samples. Choose the
formula, ranges, labels and controls for the current question. For example,
the same slider can change a curve and the value at a marked point.

```html
<section id="demo" data-viz-keep>
  <div data-viz-tex>y=ax^2</div>
  <label>a <input type="range" name="a" min="-2" max="2" step="0.1" value="1"></label>
  a = <output data-viz-out="a"></output> · y(1) = <output data-viz-out="atOne"></output>
  <div id="graph"></div>
</section>
<script>
const graph = dshViz.plot('#graph', [-2, 2, 'x'], [-8, 8, 'y'])
dshViz.bind('#demo', ({ a }) => {
  graph.update({ curves: [{ label: 'y', value: x => a*x*x, keyPoints: [0, 1] }] })
  return { atOne: a }
})
</script>
```

- Give each plot a container and increasing finite domains. Include units in
  axis labels. Use short series labels. Each update replaces the series.
- Add a fixed comparison as another curve. Use `keyPoints` for exact x values,
  return the limit at removable holes and use `breaks: [x0]` for poles or jumps.
  Return `NaN` for undefined regions. Use `highlight: [lo, hi]` beside `curves`
  to shade an interval.
- For discrete stems use `{ label: 'samples', samples: [[0, 1], [1, 2]] }`.
  When the number of active samples changes, keep the index axis fixed
  across the slider range. Show inactive samples at zero on both sides
  when the sequence has finite support. Leave vertical padding so the
  endpoints and zero markers are visible. For a binary sequence, use
  `y: { domain: [-0.2, 1.2], label: 'w[n]' }` and integer indices.
  Create each plot once and update all linked views in one bind callback.
  Use custom HTML or SVG when you need different interactions.

## Resources

For more complex cards, choose the relevant reference from this directory.
Use `references/charts.md` for statistical charts and `references/design.md`
for custom layouts. A simple function plot can use the inline contract above:

- `references/design.md` — taste, theme tokens, base classes, layout.
- `references/charts.md` — Chart.js-first charting, theme-color resolution,
  math function plot rules, hand-rolled SVG rules, entrance animation recipes.
- `examples/interactive-simulator.html` — sliders wired with `dshViz.bind`
  driving a `dshViz.chart` area curve: theme colors, gradient fill, in-place
  updates, kept settings. The template for any standard chart.
- `examples/quadratic-explorer.html` — a hand-rolled SVG function plot with an
  auto-fitted window, real axes/ticks, vertex/roots and kept sliders. The
  example for custom SVG drawing.
- `examples/comparison-chart.html` — a hand-rolled SVG comparison with
  direct labels and a hover detail. The template for custom visuals only.

For a single function `y = f(x)`, use the short form above. For custom SVG,
if you need a worked example, read `examples/quadratic-explorer.html` and adapt it. Do not read
`references/charts.md` or `references/design.md` by default. Read them (or
`references/charts.md` §"Math function plots (y = f(x))") only for complex,
statistical or multi-panel charts, or when the request is not covered by the
example. Never use Chart.js for a function plot.

### Custom quadratic SVG

The example is a **verified composition template**, not code to review: reuse
its structure and interaction, and replace the function, coefficients, slider
ranges, labels and copy for the actual request. Do not audit, re-derive or
re-verify its internals or layout constants; the math you adapt must still be
correct (compute vertex, roots and symmetry axis from the user's coefficients).

Axes: when an axis is in the current view, draw it with an arrowhead and its
letter; copy these two lines for the visible axes and keep the exact classes:
```html
<text class="axis-label axis-label-x" x="PLOT_RIGHT" y="AXIS_Y - 10" text-anchor="end">x</text>
<text class="axis-label axis-label-y" x="AXIS_X + 10" y="PLOT_TOP + 14">y</text>
```
When the origin is outside the window, do not fake an origin and never change
the mathematical window just to show an axis label.

Keep the example's guarantees: auto-fitted window, vertex / roots / symmetry,
1-2-5 ticks, no tick collisions, grid-vs-axis contrast, light/dark tokens,
live slider updates and a stable window while dragging. While composing, read
your own SVG once: window fits, ticks do not collide, visible axes carry their
letter, vertex / symmetry / roots match the equation. This is a static glance,
not a test to run — compose the fragment once and call `visualize` once.

## Calling the tool

Set `backend` to `html` or `openui` and pass the complete HTML fragment or
OpenUI program in `source`. Give it a short `title` and choose a `mode` when
needed. The conversation's card store saves the finished source and returns
its `path`. Keep the card out of the user's workspace.

## Choosing the surface

- `inline` (default): the card answers the question at hand, fits the chat
  column, and stays within about one and a half screens.
- `wide`: several compact panels must sit side by side to be compared. A
  single dense chart stays inline.
- `page`: the user will *use* the thing rather than glance at it in passing —
  a multi-view tool, a dashboard with filters, a full-screen simulation, map,
  3D scene or large graph, a long multi-step walkthrough, a full desktop
  mockup — or they ask for a separate page or full screen. The chat shows a
  launcher card with a live thumbnail; the user opens the page in its own tab.
  Pass a `summary`: one short line saying what the page lets them do.

A page is still a fragment under every rule below, not a project file. If
they want a page *in their app* or a file to keep, build project files.

## Page layout

Design a `page` for a desktop browser tab (1280px and wider, any height),
not the chat column:

- Wrap it as `<header class="viz-page-header">` (title, then the controls in
  a `.viz-controls` group; it sticks to the top) followed by
  `<main class="viz-page">` (a centred container; add `viz-page-narrow` for
  reading-width content). Group content in `<section class="viz-section">`
  with its own heading.
- Several views go behind tabs: `.viz-tabs` holding `<button
  class="viz-tab" role="tab" aria-selected="true|false"
  aria-controls="<panel id>">`. The frame switches tabs and shows their
  panels by itself; write no tab script. Every filter visibly changes every
  view it governs.
- Lay out with grid: a KPI row, then charts two or three across, then
  detail tables. Reflow to one column below about 768px.
- The document scrolls; `min-height: 100vh` is fine on a full-screen canvas
  or the outer shell, never a fixed `height: 100vh` on content that must
  scroll. A canvas sizes to its container, not to a fixed pixel width.
- Build the controls the task needs, not a generic admin template.

## Revising a card

For a user-requested local change, use the latest card source in the
conversation. Keep the original path, title, mode, control names and
`data-viz-keep`. Replace only the affected span. For linked plots, edit
the target series or the call that updates it and leave the others intact.
For a discrete sequence, include zero-valued samples outside its support
when requested. A successful HTML update appears at the original position
when that card is loaded.

Correcting a rendered card by re-sending its whole markup costs as much as
drawing it again and invites unrequested redesign, so patch it instead:
`action: "update"` with the original `backend`, the card's `path`, its `title` restated (and, for a
page, its `summary`, or the launcher loses its caption), and one exact
`old_str` → `new_str` replacement.

- Patch when the correction touches fewer than 20 lines in fewer than 5
  places, and at most 4 times per reply. Re-create the card for anything
  structural or larger — a patch series is not a rewrite.
- `old_str` must match the current card byte for byte, whitespace included,
  and appear exactly once. Keep it as short as stays unique; an empty
  `new_str` deletes the matched region.
- A card keeps one `path` for its whole life; patches rewrite that file, so
  several patches in one reply each build on the one before. Pass the `path`
  exactly as the tool reported it — it may sit outside the workspace, so do
  not read or edit it with file tools.
- A refused patch tells you what the card actually contains at the site you
  aimed at. Correct `old_str` from that and retry in the same reply rather
  than re-rendering blind.
- The card reloads on every change. What it keeps (see "Keeping what the
  user set") survives; scroll, hover and anything else resets. Batch
  corrections instead of trickling them.
- A page tab the user already opened keeps its old version; after patching
  a page, tell them to open it again.

## Fragment rules

The card wraps your fragment in its own document, stylesheet, theme, and
Content-Security-Policy. The tool lints every fragment, patched cards
included, against these rules. Each finding carries a `VZ` code, a
line:column, and a fix. An error renders nothing: apply the fixes and call
again. Warnings arrive with the rendered card; patch them if they matter. If
the result says to stop, tell the user what is blocking the card instead of
retrying.

- Fragment only — never emit `<!doctype>`, `<html>`, `<head>`, or `<body>`.
- Emit real markup with actual newlines, not a string-escaped rendition
  (`\"`, `\n`) of it.
- Write every user-visible label, caption, control, tooltip, and annotation in
  the language the user primarily uses in the current conversation, unless
  they request another language. Keep established product names and technical
  terms unchanged when translating them would make the visualization less
  precise.
- Give your root element a unique ID and locate it with
  `document.getElementById(...)`. Scripts must not rely on
  `document.currentScript` to find their root.
- Stay under the deployment's fragment size limit (1 MB unless configured
  otherwise). Large inline datasets should be reduced first: fewer rows,
  coarser bins, fewer decimal places, no unused fields.
- Inline `<script>` and `<style>` work. Network APIs do not — `fetch`, XHR,
  WebSocket, and form submission are blocked by policy and fail without an
  error message.
- External static assets may come only from these hosts:
  `cdnjs.cloudflare.com`, `esm.sh`, `cdn.jsdelivr.net`, `unpkg.com`,
  `fonts.googleapis.com`, `fonts.gstatic.com`, `fonts.bunny.net` — always
  with a pinned version.
- Show an image the card cannot load itself — a workspace file, or a web
  image off that list — with `data-viz-src`; see "Images" below.
- Every color comes from a theme variable or a `light-dark()` pair — the
  token list and utility classes are in `references/design.md`.
- Never declare `color-scheme` yourself. The document already carries the
  host's scheme; redeclaring it on your root flips every `light-dark()` in
  your subtree to the viewer's OS preference, which can invert your text
  against the host-matched background.
- A chart's first draw animates in, once; `references/charts.md` has the
  recipes (Chart.js gives this by default).
- Before finishing, confirm every element your script queries exists, every
  identifier is defined, and the main interaction visibly changes the output.

## Wiring controls

The frame's `dshViz` helper already does the wiring most cards repeat. Use
it instead of hand-writing listeners, readout updates and number formatting:

```js
dshViz.bind('#my-viz', function (p) {
  // p.rate, p.mode, …: every control under #my-viz with a `name`
  redraw(p);
  return { total: p.rate * 12 };  // fills <output data-viz-out="total">
});
```

- `dshViz.bind(root, render)` calls `render(p)` once now and again after
  every change. `p` holds each control's value by its `name` (or
  `data-viz-param`): numbers from range and number inputs and numeric
  options, booleans from checkboxes, the checked radio's value.
- Every `[data-viz-out="key"]` inside `root` shows what `render` returned
  under `key`, else `p[key]`; numbers go through `dshViz.fmt`. Return
  formatted strings for anything with a unit.
- `bind` returns a function that renders again; call it when something
  outside the controls changes.
- `dshViz.fmt(n, digits)` or `dshViz.fmt(n, { digits, sig, unit, percent,
  compact, sign, currency })` formats a number with grouping. `unit` is
  appended as written (`' min'`, `'°C'`); `percent` takes a fraction.
- `dshViz.chart` creates a Chart.js chart that `render` can feed from its
  first call; see `references/charts.md`.

## Images

The card cannot read workspace files or load images from hosts off the
allowlist. Write `data-viz-src` on the `<img>` instead of `src`, and the tool
embeds the image when you call it:

- `<img data-viz-src="figs/loss.png" alt="…">` — a file inside the
  workspace, relative to its root. Save a generated figure there first (for
  example matplotlib `savefig`), then render the card.
- `<img data-viz-src="https://…" alt="…">` — a public web image, fetched by
  the tool. Local servers and private networks are refused; copy such an
  image into the workspace and give its path.
- PNG, JPEG, GIF, WebP or SVG only, at most 5 MB each and 12 MB and 16
  images per card. Downscale big figures before embedding them.
- Give every image an `alt`, and `width`/`height` where you know them: an
  image that fails shows a placeholder box with its alt text, and the rest
  of the card still renders.
- Only `<img>` tags in the markup are embedded, not ones a script builds. A
  script that measures an image waits for its `load` event.
- The result lists each image that failed and why. Fix the path or URL and
  patch the card; do not fall back to `src`.
- An `update` reuses fetched URL images and reads workspace files again, so
  after regenerating a figure under the same name, any patch shows the new
  one.

## Keeping what the user set

A card reloads when the page refreshes, the session is reopened, or you
patch it. Keep the choices the user made so it comes back as they left it:

- Put `data-viz-keep` on a container (usually your root) and every control
  inside with an `id` or `name` is saved on `input` / `change` and restored
  on load; radios share a `name`. A single control takes the attribute
  itself, optionally with a key: `data-viz-keep="speed"`. A `.viz-tabs`
  with an `id` in there keeps its selected tab too.
- Restoring fires the control's `input` and `change` events, so handlers
  you wired redraw, and `dshViz.bind` renders the restored values first.
  Write controls before the script that reads them.
- Other state the user chose — a selected item, a step, a zoom — goes
  through `dshViz.state.set(key, value)` and
  `dshViz.state.get(key, fallback)`: JSON values, under 16 KB per card,
  readable synchronously the moment your script runs.
- Keep choices, not results: never data, computed output, or animation
  progress. A reset control calls `dshViz.state.clear()` and puts the
  defaults back.
- A patch keeps the saved state. Rename a key when a patch changes what it
  means.

## Handing back to the conversation

`dshViz.prompt(text)` puts `text` into the chat composer as a draft. The
user reads it, edits it if they like, and sends it; the card never sends
anything itself. Use it where the card ends in a choice the conversation
should act on: a quiz answer, a picked option, a submitted form, "go deeper
on this one".

- Call it only from a click or submit handler, once per action. Never call it
  on load, on a timer, or from `input` / `change` / slider events; those
  calls are dropped.
- Write `text` as the user speaking, in their language, carrying what the
  card knows: `我选了 B（O(n log n)），帮我解释为什么 A 不对`, not
  `button_b_clicked`. Keep it under 2000 characters.
- Check `dshViz.canPrompt` first. It is false where the card cannot hand text
  back (a card opened in its own tab, an older host); hide or disable the
  prompt-only controls then. The card must stay useful without them.
- The text lands in an empty composer, or replaces what a card put there
  before, so a user who changes their pick just gets the new text. If the
  user has typed or edited the draft, it is kept and a notice explains why;
  do not build flows that depend on the text landing.

## Card style

The user picks a card style in the plugin settings. The active one is
appended at the end of this skill under "Active card style", together with
any style files the user wrote. A card's look has two layers:

- The frame applies the style's hard parts on its own: colour tokens, fonts,
  radius, text sizes, and the chart defaults `dshViz.chartDefaults` sets (see
  `references/charts.md`). Keep using the theme variables and base classes;
  do not restate a style's colour values or load its fonts yourself.
- The style guide and the user's style files replace only the Taste section
  of `references/design.md`. Everything else in this skill still applies:
  the fragment rules, theme variables and `light-dark()`, the 11px floor, the
  size limit, the CDN allowlist, the chart setup, and every lint finding. A
  style that says "no gradient fills" overrides the default gradient; no
  style lets a card fetch, skip the theme variables, or set `color-scheme`.
- When they disagree, the order is: what the user asks for in this
  conversation, then the workspace style file, then the global style file,
  then the built-in style.
- Product-screen mockups ignore the card style. Draw them in the product's
  own colours, type and radius, still as `light-dark()` pairs.
- When a user style asks for specific colours, set them as custom properties
  on your root element (`#my-viz { --viz-series-1: light-dark(#…, #…); }`);
  your CSS and `dshViz.chartDefaults(Chart, root)` both read them there.

## In the reply

Around the card, write only what helps the user read or act on it — one or
two sentences at most. Do not mention the tool, the fragment, files, or any
of this machinery, and never paste the markup into the reply.
