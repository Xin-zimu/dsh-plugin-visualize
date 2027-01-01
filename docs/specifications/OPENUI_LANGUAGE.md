# openui-lang, as implemented here

The renderer draws 48/48 OpenUI components. The skill derives its list of
73 function signatures from [the language tables](../../src/backends/openui/signatures.ts).
The [component catalog](COMPONENT_CATALOG.md) records action support.

## Shape

Start each assignment on a new line. A newline inside parentheses, brackets
or braces continues the expression. Strings stay on a single physical line.

```text
name = expression          // a computed value
$name = expression         // state the user can change
root = Col([...])          // the entry point the card draws
```

A statement may reference one defined later; names resolve at evaluation time.
``//`` starts a comment to end of line.

## Values and operators

```text
"text"  123  1.5  true  false  null
[a, b]  {key: value}  name  $name  Name(args)  @Name(args)
```

Operators, lowest precedence first: `?: , || , && , == != , < <= > >= ,
+ - , * / % , unary ! - , then .prop and [index]`. `+` joins text when either
side is text.

## Names are ASCII

`$total`, not `$总价`. An object key that is not a bare ASCII identifier must be
quoted:

```text
row = {"年份": 1}      // accepted
row = {年份: 1}        // error: unexpected character
```

## Arguments are positional

`Col([Text("a")], 2)` — the second argument is the gap. `Col([...], gap: 2)` is
an error, not a silent default.

## Enum arguments

A wrong enum value is a diagnostic here. Upstream fell back silently, which made
a wrong value look like a working card; this fork rejects it, because a silent
fallback is the failure mode hardest to notice and hardest to report.

## Diagnostics

Every finding is `{ code, severity, message }` with `VZO…` codes and a line in
the message. Parsing never throws: a hostile program produces diagnostics, not an
exception, because the host calls the parser outside a `try`.

## Evaluation

The evaluator resolves references, local state and `@Each` templates.
Unknown names produce diagnostics. The action dispatcher handles local
changes and standalone clipboard presses. It refuses `@OpenUrl` and
`@ToAssistant` even though the language recognizes both names.
