# PLAN.md — what this project is

The project goals and architecture are long-lived. Changes to either require
an ADR. The proposals below record possible work within those goals.

## Why this exists

Three projects solved overlapping parts of one problem and could not be used
together:

- **dsh-visualize** — a finished DSH plugin. It owns everything a card needs to
  be safe and durable, but it can render exactly one thing: a model-written HTML
  fragment. Every layout a card shows, the model writes by hand, so it needs a
  1,800-line linter and a same-turn self-repair loop to catch the mistakes that
  hand-written HTML reliably produces.
- **dsh-intelligent-ui** — a finished DSH plugin with the opposite trade. A
  constrained language and a component library mean the model cannot produce a
  broken layout, but it also cannot produce anything the 48 components do not
  cover, and it has none of the host integration above.
- **open-intelligent-ui** — not a plugin. A Next.js application demonstrating
  the same idea with capabilities the other two lack: maps, image search,
  sandboxed HTML-in-HTML, maths. It cannot be installed into DSH.

A user who wants "can it draw things" currently has to choose which half of the
answer to lose.

## What we are building

One DSH plugin, one tool, several render backends.

```
model ──▶ visualize({ backend, source }) ──▶ host core ──▶ backend A | backend B
```

The model faces one tool. The host picks the renderer. Adding a third backend
is a registration, not a second tool, a second store, or a second replay path.

## Goals and acceptance

| Goal | Acceptance |
| --- | --- |
| Unified host | One DSH plugin to install; one `visualize` tool registered |
| Two backends | An HTML fragment and an openui-lang program both render |
| Session compatibility | Calls and cards written before the fork still replay |
| Extensibility | A third backend needs only `core/registry.ts` plus its own module |
| Security preserved | Each backend keeps its own boundary; neither is weakened |
| Maintainability | Each backend is testable and upgradable without the other |

## In scope

- The unified tool, its registry, its router and its persisted envelope.
- The HTML backend, inherited from dsh-visualize, kept working unchanged.
- The openui-lang language core and its renderer, inherited from
  dsh-intelligent-ui.
- Capability parity work driven by open-intelligent-ui: maps, image search,
  sandboxed sub-documents, maths, embeds — each gated by its own security review.
- One skill that teaches both dialects and how to choose between them.

## Out of scope

- Shipping open-intelligent-ui's Next.js application, its API routes, or its
  React 19 runtime. It is a reference for capability design, not a code source.
- A second tool per backend. Rejected in ADR-002.
- Executing model-authored programs with `eval` or `new Function`, in any
  backend. Rejected permanently in ADR-004.
- Web/desktop parity beyond what DSH itself provides: cards remain a Web-only
  surface, and degrade to text elsewhere.

## Architecture in one paragraph

`core/` holds the vocabulary (`render-contract.ts`), the registry, the router
and the tool. `backends/<id>/` holds one renderer each, and knows nothing about
the others. `client/` keeps the host's card shell, theme, state and replay. The
persisted `RenderDescriptor` is a versioned envelope: it names the backend and
carries that backend's own fields opaquely, so a card outlives the code that
drew it. See `docs/architecture/SYSTEM_ARCHITECTURE.md`.

## Proposed work — model-authored interactive explanations

**2026-12-30.** This proposal extends the [Stage 7D plot work](STAGE.md#stage-7d--math-function-plot-quality)
and the [desktop trials](evidence/dsh-0.4-desktop/README.md). The owner
decides when to start development. The [daily trial](STAGE.md#daily-trial--real-use-validation-started-2026-11-08)
continues under its existing rules.

The model should recognise an ordinary question that benefits from a visual,
choose the mathematical model from the conversation, and author a fresh
example through `visualize`. The reader should be able to change one quantity
and immediately see what follows. Respect requests for a short or text-only
answer. Keep the one tool, both backends, the existing replay format and the
HTML iframe sandbox and CSP. Use the current OpenUI components for standard
controls and data tables. Keep free-form HTML available for custom simulations.

### 1. Give HTML cards a reusable function plot

Start with a plotting helper inside the existing HTML frame. The model supplies
the formula, domain, units, parameters, curves and annotations. The helper
handles sampling, axes, clipping, label spacing and responsive layout. Reuse
`dshViz.bind` for input and state, the frame's theme tokens and local LaTeX
rendering. Put the equation, controls and live values before the plot. Use one
parameter state for every linked view and readout. Sliding a control should
work locally without another model request.

- Support continuous curves and discrete samples. Preserve a fixed reference
  curve when comparison helps. Recompute key points, shaded intervals and
  labels from the current parameters on every change.
- Use bounded sampling and explicit handling of discontinuities. A removable
  singularity needs a supplied limit. Leave a gap at a true discontinuity.
  Insert known critical points exactly instead of inferring them from pixels.
- Keep the common authoring instructions short. The model should be able to
  use the helper directly without loading a worked example. If a formula
  language is needed, restrict it to named inputs and approved operations
  with bounded evaluation. Preserve the prohibition on dynamic code evaluation.

The [VIE chart contract](https://github.com/alccs/dsh-visual-intelligence-engine/blob/9c4d0e8/src/shared/chart.js)
and [sampling code](https://github.com/alccs/dsh-visual-intelligence-engine/blob/9c4d0e8/src/shared/chart-sampling.js)
are design references. In an independent sampling check, the raw sinc ratio
gave a missing value at zero. Supplying the limit restored the peak. At
$T=2$ s the closest sampled point to the first positive zero was
0.50039 Hz. The exact zero is 0.5 Hz. Use this as a regression case.

#### Proposed first implementation

Start with one continuous plot and one parameter. Add discrete samples and
linked views after the first plot passes the checks below. The names in this
example are proposed API names. The model writes this small fragment for the
current question. The plugin supplies the drawing code.

```html
<section id="window-demo" data-viz-keep>
  <div data-viz-tex>\Delta f=\frac{2}{T}</div>
  <label>窗长 (s) <input type="range" name="T" min="0.5" max="8" step="0.25" value="2"></label>
  <output data-viz-out="T"></output> s · 主瓣宽度 <output data-viz-out="width"></output> Hz
  <div id="spectrum"></div>
</section>
<script>
const plot = dshViz.plot('#spectrum', {
  x: { domain: [-3, 3], label: 'f (Hz)' },
  y: { domain: [0, 1], label: '|G(f)|/T' }
})
dshViz.bind('#window-demo', ({ T }) => {
  const zero = 1 / T
  plot.update({
    curves: [{
      label: '归一化幅度',
      value: f => f === 0 ? 1 : Math.abs(Math.sin(Math.PI * f * T) / (Math.PI * f * T)),
      keyPoints: [-zero, 0, zero]
    }],
    highlight: [-zero, zero]
  })
  return { width: 2 * zero }
})
</script>
```

1. In [the frame helper](src/viz-helper.ts), expose the proposed plot helper
   alongside `bind`, `fmt` and `chart`. Create one SVG per target and reuse
   it on redraw. Keep the callback in the existing sandboxed fragment script.
   The helper receives a function and numeric inputs. It needs no expression
   parser for this first version.
2. Compute the visible domain, insert in-range key points, then sample each
   interval. Use a bounded number of samples and refine where the midpoint
   deviates visibly from the segment. Split the path at non-finite values
   and declared breaks. Clip paths to the plotting area. Use the same scale
   for the curve, zero markers and shaded band.
3. Use the frame's [axis and series tokens](src/frame-css.ts). Recalculate
   tick spacing when the container changes width. Keep text readable in CSS
   pixels. Use a single resize observer per plot and coalesce rapid input
   updates into one draw per animation frame. Release observers when the
   plot is removed. The [frame shell](src/shell.ts) already measures the body.
4. Teach the short form in [the tool description](src/core/legacy-tool.ts)
   and [the skill](assets/visualize-skill.md) only after the helper works.
   Keep the example topic-neutral in the model-facing instructions. The
   rectangle above is a test case. For discrete sequences, draw stems at
   integer sample indices and use the same state to update the spectrum.

Extend [frame helper tests](tests/frame-helpers.spec.ts) with three slider
positions. At $T=2,4,8$ s the positive zero should be $0.5,0.25,0.125$ Hz.
Assert that the curve contains the center and both exact zeros, the band
edges align with them, and the width readout is $1,0.5,0.25$ Hz. Check that
the peak stays at 1 and the SVG count stays at one. Test a pole separately
to catch a line drawn across a discontinuity. Use a real browser for label
overlap, clipping and resize checks. Verify that reloading restores the
slider and redraws the same curve.

### 2. Show the explanation where the reader needs it

Investigate how the installed DSH version places tool calls in a conversation.
Use the [VIE ordering approach](https://github.com/alccs/dsh-visual-intelligence-engine/blob/9c4d0e8/src/view/flow-answer.js)
as a reference for keeping each figure beside its explanation. For a multi-step
answer, let the model introduce the next figure when it reaches that step.
Use chart names in prose so the explanation remains accurate when rows fold.

Explore a single in-place preview that becomes interactive when the call
settles. Start with visible markup and keep partial scripts inert. Reconcile
the completed document and execute its scripts once, following the
[dsh-visualizer stream lifecycle](https://github.com/abiddotdev/dsh-visualizer/blob/af61080/src/client/shell.ts).
Check that the host can support this lifecycle before changing the existing
preview dock. Test both folding before completion and folding after completion.
Each call should show exactly one settled card when expanded or collapsed.
Check replay, dark mode, narrow windows and the space above the composer.

#### Proposed preview handoff

The current [stream reducer](src/client/StreamingPreview.tsx) publishes the
latest streaming call for a turn. The input dock sends updates every 150 ms
and caps the preview at 300 px. The [settled view](src/client/TurnCards.tsx)
uses tool results and the visible tool rows. First check whether DSH exposes
a chat location that survives both tool completion and folding. Test two
calls separated by prose, including a replay from a closed session.

| Event | Proposed behaviour |
| --- | --- |
| First visible fragment | Use the session and call ID to claim one display location. Keep the layout stable as the title, formula and controls arrive. |
| More argument chunks | Reuse the [fragment scanner](src/fragment.ts). Show only complete markup. Keep all scripts and event handlers inactive during preview, including complete scripts that arrive before the result. |
| Successful tool result | Use the validated result as the final source. Restore saved inputs, run the final scripts once and enable interaction. Discard any queued preview update for that call. |
| Cancellation or rejected result | Remove the partial view and surface the tool error. Do not save partial content as a replayable card. |
| Fold, expand or reload | Use [tool row visibility](src/client/tool-card-visibility.tsx) to select the visible copy. Rebuild from the saved result on replay and restore state by session and path. |

If the host cannot keep one location mounted, retain the current dock and
hand the validated result to the settled view. Test both paths with
[stream assembly](tests/stream-assembly.spec.ts), [preview](tests/streaming-preview.spec.ts)
and [turn cards](tests/turn-cards.spec.tsx). Count visible cards and script
executions per call. Include late chunks, two consecutive calls, both fold
timings and a theme change. A partial plot may show its axes and caption
before the final script draws the curve. Record those milestones separately.

### 3. Repair one part of an interactive explanation

The owner started the HTML repair trial on 2026-12-30. The
[cross-turn decision](docs/decisions/ADR-017-CROSS-TURN-HTML-REPAIR.md)
uses the original card's position and the latest validated result.

Build on the existing `update` operation. Explore stable block identifiers
and revision checks for correcting one curve, annotation or control. Validate
the change before replacing the saved card. A failed or stale update should
leave the last valid version available. Preserve unrelated blocks and the
reader's compatible input values across repair and reload. See
[VIE's revision handling](https://github.com/alccs/dsh-visual-intelligence-engine/blob/9c4d0e8/src/document-tool.js)
and [dsh-visualizer's runtime error prompt](https://github.com/abiddotdev/dsh-visualizer/blob/af61080/src/client/fix-prompt.ts).

#### Proposed repair sequence

The current [update path](src/core/legacy-tool.ts) reads the latest stored
fragment and replaces a unique `old_str` with `new_str`. Updates already run
serially. Start by giving each independently editable section a stable ID,
then use the existing exact-text patch for a single section. Keep the
original path, title and mode. The [state key](src/client/card-state.ts)
uses the session and path, so compatible controls can keep their values.

For example, if the spectrum's width label is wrong, replace just the
readout block. Recheck the complete candidate with the existing validation
and lint gates before writing. If the source has changed since the model
read it, reject the stale patch and return the current target for a retry.
Only consider an explicit revision field if exact matching proves inadequate.
That field would require a separate compatibility decision.

Test a successful patch, a missing or repeated target, a stale edit after
another update and a failed validation. Compare the saved source before and
after each rejected edit. Confirm that the corrected card replays with its
slider value and that unrelated blocks still render. Use [tool tests](tests/tool.spec.ts)
and [frame state tests](tests/frame-state.spec.tsx) for these cases.

### Acceptance for the proposal

Use ordinary prompts without a slash command, a named template or a request
for a diagram. Test each change in fresh desktop conversations.

| Prompt | What to check |
| --- | --- |
| 为什么矩形窗越长，频谱主瓣越窄？ | In DTFT context, vary the sample count $N$. The first zeros are $\pm 2\pi/N$ and the width is $4\pi/N$ rad/sample. For a continuous window of duration $T$, use $\pm 1/T$ and $2/T$ Hz. Check the unit peak, moving zeros and fixed comparison curve. |
| 为什么时移只改变相位？ | Change the delay. The magnitude stays fixed and the phase slope changes with the delay. Check the sign and units against the chosen transform convention. |
| 反向传播中梯度是怎么传递的？ | Let the model choose a network and a step-by-step explanation. Changing an input should update the relevant local derivatives and the resulting gradient. |
| 用一句话解释 DTFT。 | Return a single sentence without a card. |

For each trial, use submission as time zero. Count a figure as visible when
the first meaningful curve or diagram appears. Count a control as usable
when moving it changes the plotted result. Record the time to each milestone
and the time to turn completion. Note which timestamps come from the desktop
recording and which come from the session log. Match viewport, prompt,
conversation context, model and reasoning setting for each pair. Record
failed or text-only responses without assigning them a time to first figure.

Record tool calls, output tokens, total tokens and cache
reads separately. Repeat trials and report the range. Compare authoring cost
and waiting time separately. The previous continuous-window trial took 48 s
and 67,147 total tokens. It is a reference observation, not a performance
target. Use the existing desktop evidence procedure, including the installed
bundle hash check. Any change to the architecture or a frozen decision needs
an ADR before implementation.

## Final acceptance

The project is done when a user installs one plugin and, in one session, the
model answers a request with a hand-built interactive simulation and a second
request with a component-library form, both render, both survive a reload, and
both replay from the session log without the model being called again.
