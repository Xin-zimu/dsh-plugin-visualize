# Function catalog

OpenUI exposes 73 function signatures. The skill generates its complete list
from [signatures.ts](../../src/backends/openui/signatures.ts). The evaluator
handles `@Each` and the function table implements the other 72. The table
below is a selection of common functions.

| Function | Signature | Behaviour |
| --- | --- | --- |
| `@Count` | `@Count(list)` | Item count, 0 for null |
| `@Sum` | `@Sum(nums)` | Total, skipping null and blank |
| `@Avg` | `@Avg(nums)` | Mean, 0 when empty |
| `@Min` | `@Min(nums)` | Smallest, null when empty |
| `@Max` | `@Max(nums)` | Largest, null when empty |
| `@Round` | `@Round(num, dec?)` | Round to N places |
| `@Abs` | `@Abs(num)` | Absolute value |
| `@Floor` | `@Floor(num)` | Round down |
| `@Ceil` | `@Ceil(num)` | Round up |
| `@Clamp` | `@Clamp(num, min, max)` | Constrain to a range |
| `@Format` | `@Format(value, kind?, dec?, currency?)` | `kind`: number \| currency \| percent \| compact |
| `@Join` | `@Join(list, sep?, field?)` | Join into one string |
| `@Each` | `@Each(list, "varName", template)` | Map a list to rows |
| `@Range` | `@Range(start, end, step?)` | List of numbers |
| `@Toggle` | `@Toggle(list, item)` | Add or remove an item |
| `@Includes` | `@Includes(list, item)` | Membership test |
| `@Default` | `@Default(value, fallback)` | Fallback when null |

## Action steps

Buttons support `@Set`, `@Reset`, `Action([...])` and a standalone
`@CopyToClipboard`. The dispatcher refuses `@OpenUrl` and `@ToAssistant`.
See the [component catalog](COMPONENT_CATALOG.md) for the action rules.

## Format conventions to keep in mind

`@Format(x, "percent")` and `@Percent` take **0–100** units (`45` → "45%"),
while a Chart's `format: "percent"` expects a **fraction** (`0.45` → 45%).
Upstream documents this trap; it is carried here deliberately rather than
silently unified.

## HTML frame helper

`dshViz.bind(root, render)` passes current controls to one callback. Return
named values for `data-viz-out`. An explicit null or undefined result clears
a stale number to a dash. Use `data-viz-sig="6"` for six significant digits.
Integers 1–21 select precision. Missing or invalid settings retain default
formatting. Strings retain the author's formatting. Add `data-viz-approx`
to a `data-viz-out` element to prefix its value with ≈. Empty and missing
values stay unmarked. Omit the relation sign from the label. A plain trailing
= or ≈ in the immediately preceding text node is removed to avoid duplicate
signs. This marker is explicit.
Calculate with the exact expression and round at display time.

`dshViz.plot(target, [xmin, xmax, xlabel], [ymin, ymax, ylabel])` is the short
form for two axes. Labels are optional. Both forms share validation, sampling
and redraw. Ticks add precision when adjacent labels would otherwise coincide.
Curve labels remain plain-text inputs. The wrapping HTML legend follows
the SVG and uses the same series colors. Simple notation is typeset as
described in the [component catalog](COMPONENT_CATALOG.md). Changes to
the curves alone retain the legend. Disposing a plot removes both elements.

`dshViz.plot(target, { x, y })` takes a container or selector and two axes
with increasing finite `domain: [min, max]` and optional short `label` strings.
The returned handle accepts `update({ curves, highlight })` and `dispose()`.
Updates replace the data. The latest update draws on the next animation frame.
Removing the target releases the observers.

- A series has an optional label and either `value(x)` or `samples: [[x,y], …]`.
  The latter draws stems from zero, clamped to the visible range.
- Supply the limit at a removable singularity. Nonfinite values and declared
  `breaks` split the path. `keyPoints` inserts and marks exact abscissas.
  `highlight: [lo, hi]` shades the visible part of an interval and samples
  its two visible edges on each continuous curve. Only keys get markers.
- Each plot takes up to six series. Each function uses at most 1,601 regular
  points plus 128 keys, 128 breaks and two band edges. Each sample series takes
  up to 512 pairs.

## HTML card revisions

The client hook `useCardRevision` reads the current session's turn data by
path and call ID. A successful HTML update supplies the latest descriptor
at the original call. A later copy yields its display while that call is
loaded. The original state key remains shared across the tool row and tail.
