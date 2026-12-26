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

## Specimen Counter

`glass-specimen-count`: integer value 0–6, default 3. `visibleCount` reports active specimens; exiting capsule sprites are not counted. Native number field, plus/minus buttons, change event, form reset and disabled state.

## Clarity Sweep

`glass-clarity-sweep`: integer 0–100 percentage clear, default 40. `dirtyPercentage` complements value to 100. Native range, input/change, actual form state and reset, optional contact sound.

## Specimen Finder

`glass-specimen-finder`: query string up to 80 characters; configurable items array of up to 30 strings; `results` getter returns exact case-insensitive substring matches. Enter fires a composed search CustomEvent with query and matching labels; no network. Native search input and actual form value.

## Habitat Tabs

`glass-habitat-tabs`: enum lagoon/grass/reef, default lagoon. Named slots for the actual tab panels; accessible roving focus, arrows/Home/End, form association, change event. Read-only specimenPosition and phase report the visual state.

## Buoy Check

`glass-buoy-check`: checked boolean, string native form value, default false. Read-only floatHeight reports the animated vertical coordinate. User toggles with pointer, Space or native checkbox semantics.

## Feeding Action

`glass-feeding-action`: native button with actual busy state, integer count of completed local cycles as form value; caller may cancel the `action` event and manage `busy`, or use local finite cycle (duration 1800ms, configurable 500–10000ms). `complete` event supplies local completed count. Reset cancels pending work. No claim of external save/upload.

## Glass Fill Progress
`<glass-fill-progress value="35" name="progress"></glass-fill-progress>` exposes numeric `value` (0–100) and read-only `visualValue`. Set the property from actual measured progress. Add `demo` only to expose local ±20% controls; these dispatch standard input/change events. The native progress element and form submission preserve exact supplied values.

## Tethered Hold Confirm
`<glass-hold-confirm name="confirmed"></glass-hold-confirm>` exposes Boolean `checked` and `value`, numeric `duration` in milliseconds (500–5000), and read-only `holdProgress`. Confirm and Undo emit standard input/change and a corresponding composed custom event. Setting the value externally does not emit events. The untimed review path is equivalent to holding.

## Density Target
`<glass-density-target name="density" value="1.015"></glass-density-target>` exposes numeric `value` (1.000–1.030, snapped to 0.001) and fixed three-digit `displayValue`. The native vertical range and decimal number input are synchronized; input/change propagate on user interaction. The displayed float is illustrative, not a calibrated instrument.

## Circulation Valve
`<glass-flow-valve name="flow" value="35"></glass-flow-valve>` accepts numeric `value` from 0–100, with integer percent steps and standard input/change events. The rotary gesture and keyboard operate the same underlying value. The illustration does not directly operate external hardware.

## Water Clock
`<glass-water-clock name="remaining" duration="15"></glass-water-clock>` has integer duration (1–3600 seconds), read-only `value` (remaining seconds), `running`, `remainingFraction`, and methods `start()`, `pause()`, `reset()`. Emits input per remaining-second update and a composed `complete` event once per completed countdown.

## Coral Specimen Choice
`<glass-coral-choice name="specimen" value="branch"></glass-coral-choice>` accepts `branch`, `fan`, or `brain`. The native radio group handles arrows and selection. User changes emit composed input/change; form reset restores the configured initial choice.

## Tide Band
`<glass-tide-band name="band" lower="25" upper="75"></glass-tide-band>` exposes numeric `lower`, `upper` and pair `value` (serialized as a JSON array in forms). Bounds are clamped to 0–100 and maintain a minimum five-point gap. Pair assignments sort reversed input; each individual limit constrains against the other.

## Etched Specimen Label
`<glass-specimen-label name="label" maxlength="32" required></glass-specimen-label>` exposes string `value` and numeric `maxLength` (1–120). Standard input/change events, composition-aware native entry, form reset, and optional required validation are supported.

## Specimen File Intake
`<glass-file-intake name="record"></glass-file-intake>` exposes read-only `file` and `value` (a File or null), `selectFile(file)`, and `clear()`. Accepts one CSV, JSON, TXT, PDF, PNG, JPEG or WebP file up to 8 MiB. Extension and size are validated, not file content; no upload or execution takes place. The form value is the actual File or empty string.

## Optical Comparison
`<glass-optical-compare name="comparison" value="50"></glass-optical-compare>` exposes integer `value` (0–100) and Boolean `swapped`; form value is a JSON object with both values. The images are illustrative original aligned observations, not real experimental measurements. User drag, keyboard changes and Swap emit standard input/change.

## Sample Date Register
`<glass-date-register name="date" value="2026-12-26"></glass-date-register>` exposes an ISO date string between 1900 and 2100 inclusive. Invalid external assignments are ignored. Native part selectors clamp day on month/year changes; form reset restores initial date.

## Specimen Vial Order
`<glass-vial-order name="order"></glass-vial-order>` exposes a copy of the ordered unique IDs via `value`; an array or serialized array is accepted only if all four IDs are present exactly once. `move(id,slot)` moves a record and emits input/change. Form value is the ordered JSON array; reset restores the initial catalog order.
