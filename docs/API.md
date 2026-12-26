# API

## `glass-habitat-switch`

Native form associated custom element, no runtime dependencies.
- `checked`: boolean equivalent of switch.
- `value`: string "true" or "false".
- `specimenPosition`: read-only current visual horizontal position (normalized 0–1).
- composed `change` event on genuine user state changes.
- native form association and reset; disabled fieldset supported.
- sound enabled locally by an independent optional button (default silent).

The visual state does not delay or modify the submitted value. Use `name` to include it in a form.
