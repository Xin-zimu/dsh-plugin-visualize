# ADR-017 — Cross-turn HTML repairs

**Accepted for the owner's 2026-12-30 local repair trial.** A successful
HTML update should appear where the original card was shown, including
after the conversation reopens.

## Decision

Keep the single `visualize` tool and its exact-text patch. The validated
HTML descriptor for an update carries an optional `action: "update"` marker.
The client resolves revisions from the current session's loaded turn data.
The first matching card owns the position. Its tool row and folded tail
render the last successful update to that path. Later update rows yield
their card when the original is present. A history window containing only
the update can show it until the original loads.

Use the original call for visibility and the existing session/path key
for saved values. Keep full source in each result so replay needs no disk
read. Errors and partial arguments never replace a settled card. Legacy
descriptors without the marker retain their existing presentation. A new
create can reuse a content-addressed path and starts its own display.

## Scope

This is a client projection over the existing turn data. No new backend,
state store, wire tool or expression evaluator. Keep the sandbox, CSP and
OpenUI lifecycle. The exact match is the precondition for a local edit.
