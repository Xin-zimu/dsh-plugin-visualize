# Function catalog

The openui backend's `@function` table, mirrored from
`src/backends/openui/signatures.ts`. **17 of 73.**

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
| `@Format` | `@Format(value, kind?, dec?)` | `kind`: number \| currency \| percent \| compact |
| `@Join` | `@Join(list, sep?)` | Join into one string |
| `@Each` | `@Each(list, "name", template)` | Map a list to rows |
| `@Range` | `@Range(start, end, step?)` | List of numbers |
| `@Toggle` | `@Toggle(list, item)` | Add or remove an item |
| `@Includes` | `@Includes(list, item)` | Membership test |
| `@Default` | `@Default(value, fallback)` | Fallback when null |

## Action steps

`@Set`, `@Reset`, `@OpenUrl`, `@CopyToClipboard`, `@ToAssistant`, `@Action` —
recognised as Button actions. Evaluating them is stage 2/3 work.

## Format conventions to keep in mind

`@Format(x, "percent")` and `@Percent` take **0–100** units (`45` → "45%"),
while a Chart's `format: "percent"` expects a **fraction** (`0.45` → 45%).
Upstream documents this trap; it is carried here deliberately rather than
silently unified.

## HTML frame helper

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
