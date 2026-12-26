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

## 20 — Chromatic Jellyfish

`<glass-chromatic-jelly name="value"></glass-chromatic-jelly>`

Choose a real hue for an original glass jellyfish aquarium. Continuous spectral mixing illuminates the independently moving moon jellyfish, whose bell pulses and oral arms lag behind the contraction; exact CSS color is submitted.

- Readable properties: `hue`, `value`, `visualHue`.
- Writable properties: `hue`, `value`.

## 21 — Pearl Password

`<glass-password name="value"></glass-password>`

The pearl oyster is the actual visibility button: its hinged shell opens to reveal the pearl as the native password becomes visible; it closes and hides the field immediately on reversal. No storage or logging.

- Readable properties: `value`, `revealed`, `visualOpen`.
- Writable properties: `value`, `revealed`.

Do not log or persist the password. The demo redacts the value.

## 22 — Sea Star Rating

`<glass-sea-star-rating name="value"></glass-sea-star-rating>`

Choose one of five arms of an original ochre sea star to submit a real 0–5 rating. The chosen arms flex and color along their radial axes with small water ripples; reverse by choosing a lower arm or clear at the centre.

- Readable properties: `value`, `visualArms`.
- Writable properties: `value`.

## 23 — Seahorse Bookmark

`<glass-seahorse-bookmark name="value"></glass-seahorse-bookmark>`

Touch the original aquatic habitat to save or remove a real bookmark state. A separate golden seahorse swims toward its holdfast, eases its curled tail around the branch, and releases back into the water when unchecked.

- Readable properties: `checked`, `value`, `holdfastPosition`.
- Writable properties: `checked`, `value`.

## 24 — Anemone Disclosure

`<glass-anemone-disclosure name="value"></glass-anemone-disclosure>`

Open a native details panel directly from the original sea anemone. Its translucent tentacles expand and sway as the content becomes visible, then retract from their current state when closed. Keyboard, Escape and reduced-motion supported.

- Readable properties: `open`, `value`, `visualExtent`.
- Writable properties: `open`, `value`.

## 25 — Cuttlefish Copy

`<glass-ink-copy name="value"></glass-ink-copy>`

Touch the cuttlefish tank or copy button to copy an actual reference string. Only confirmed Clipboard API success triggers an underwater dispersing ink plume and reverse jet motion; denied access selects the text for manual copying.

- Readable properties: `text`, `value`, `busy`.
- Writable properties: `text`.

Clipboard access is attempted on explicit user gesture; failure never reports success.

## 26 — Specimen Bubble Filter

`<glass-bubble-filter name="value"></glass-bubble-filter>`

Choose any combination of three native filter spheres. Each original shell, coral or seaweed specimen floats to the surface in a refractive bubble with buoyancy and small water ripples; deselection lowers independently and Clear reverses all.

- Readable properties: `value`, `visualFloats`.
- Writable properties: `value`.

## 27 — Ocean Lens Zoom

`<glass-ocean-lens name="value"></glass-ocean-lens>`

Turn the actual optical ring to magnify an original mandarin dragonet photograph from 1.0 to 3.0 times using a true image crop. The mechanical ring and glass image scale ease together, with interruption, reversal and exact keyboard values.

- Readable properties: `value`, `visualZoom`.
- Writable properties: `value`.

## 28 — Hermit Pagination

`<glass-hermit-pagination name="value"></glass-hermit-pagination>`

Navigate five real content pages with accessible number and previous/next controls. An original hermit crab crosses its sandy aquarium, changing direction, walking its legs and disturbing sediment as the selected page changes.

- Readable properties: `value`, `crabPosition`.
- Writable properties: `value`.

## 29 — Octopus Notice

`<glass-octopus-notice name="value"></glass-octopus-notice>`

Dismiss a real caller-supplied notice by touching the octopus aquarium or its close button. The original octopus withdraws into its own rock cave and comes back out on reopening; the notice becomes inaccessible immediately on dismissal.

- Readable properties: `open`, `value`, `cavePosition`.
- Writable properties: `open`, `value`.

## 30 — Conch Volume

`<glass-conch-volume name="value"></glass-conch-volume>`

Tap the original conch to play or pause a locally synthesized non-musical surf sound. Drag its moving wave rail to control real audio gain from silence to full volume; audio is off until explicitly enabled.

- Readable properties: `value`, `playing`, `audioGain`.
- Writable properties: `value`.

Audio is off until explicit play; original non-musical generated surf, no downloaded track.

## 31 — Daylight Cycle

`<glass-daylight-cycle name="value"></glass-daylight-cycle>`

Scrub an actual 00:00–23:59 schedule or enter an exact time. The original aquarium dims into night, warms at dawn and dusk, and brightens through the day with moving underwater light and an independently swimming blue tang.

- Readable properties: `minutes`, `value`, `visualMinutes`.
- Writable properties: `minutes`, `value`.

## 32 — Puffer Strength Meter

`<glass-puffer-strength name="value"></glass-puffer-strength>`

An original pufferfish inflates and retracts according to a local length-and-variety practice estimate as sample password text changes. The form only returns a 0–4 illustrative score; no password is logged, stored or submitted, and the estimate is not a security guarantee.

- Readable properties: `value`, `visualPuff`.
- Writable properties: `password`.

Local length/variety/repetition heuristic, not security assurance; no submitted secret.

## 33 — Manta Heading

`<glass-manta-heading name="value"></glass-manta-heading>`

Rotate the original top-down manta ray in a circular observation pool to choose a genuine 0–359 degree heading. Its body turns along the shortest path, fins flex and a soft wake follows, with precise numeric and native keyboard input.

- Readable properties: `value`, `visualHeading`.
- Writable properties: `value`.

## 34 — Reef Color Loupe

`<glass-color-loupe name="value"></glass-color-loupe>`

Drag an actual optical loupe across an original underwater reef photograph. It magnifies the chosen texture and returns the exact image pixel color as CSS hex, with a movable glass lens, true sampling coordinates and keyboard control.

- Readable properties: `ready`, `value`, `coordinates`, `visualCoordinates`.
- Writable properties: `coordinates`.

## 35 — Sea Glass Tags

`<glass-sea-glass-tags name="value"></glass-sea-glass-tags>`

Create up to six real custom tags as frosted sea-glass pebbles. Each original material specimen drops into the water when added and lifts out when removed; duplicate prevention, exact form JSON and reversible Undo retain state.

- Readable properties: `value`.
- Writable properties: `value`.

## 36 — Nautilus Steps

`<glass-nautilus-steps name="value"></glass-nautilus-steps>`

Unlock real workflow steps along the original nautilus shell’s chambers. Confirm each stage to illuminate and enable the next; revisiting and clearing an earlier stage invalidates downstream completion, keeping the form state exact.

- Readable properties: `step`, `completed`, `value`, `visualStep`, `visualCompleted`.

## 37 — Tidepool Scrubber

`<glass-tide-scrubber name="value"></glass-tide-scrubber>`

Scrub a genuine local 12-second tidepool animation, play, pause or explicitly loop. An original shoreline scene is refracted by a moving transparent waterline, with exact timeline values and reduced-motion support.

- Readable properties: `value`, `playing`, `loop`.
- Writable properties: `value`, `loop`.

## 38 — Pearl Allocation

`<glass-pearl-allocation name="value"></glass-pearl-allocation>`

Distribute twelve conserved pearls between two connected original glass basins. Tap either basin or drag the exact allocation slider; individually animated pearls roll through the open shared channel and settle in the chosen basin. Total never changes.

- Readable properties: `left`, `right`, `value`, `renderedPearls`, `settled`.
- Writable properties: `left`, `value`.

## 39 — Message Bottle Export

`<glass-bottle-export name="value"></glass-bottle-export>`

Lift a real corked message bottle through the open rim of an original glass basin as a genuine caller-supplied JSON export is initiated. The bottle rises with spring buoyancy and surface droplets; return reverses motion. No upload or network request.

- Readable properties: `payload`, `filename`, `value`, `bottleLift`.
- Writable properties: `payload`.

Caller controls payload and filename; actual local Blob download initiation, not remote persistence.

## 40 — Sponge Notes

`<glass-sponge-notes name="value"></glass-sponge-notes>`

Write a real bounded observation note. Its porous original marine barrel sponge darkens and absorbs the exact utilized capacity, with a moving meniscus and small droplets. Delete or drain to reverse; Undo restores the actual note.

- Readable properties: `maxLength`, `value`, `saturation`, `visualSaturation`.
- Writable properties: `value`.

## 41 — Turtle Wayfinding

`<glass-turtle-wayfinding name="value"></glass-turtle-wayfinding>`

Navigate three genuine local-fragment destinations with browser Back and Forward. An independently rendered sea turtle turns and swims through one connected glass reef to the selected habitat; matching content and exact form value follow the actual route.

- Readable properties: `prefix`, `value`, `visualPosition`, `heading`.

## 42 — Reef School Picker

`<glass-reef-school name="value"></glass-reef-school>`

Select up to three out of four individually swimming original reef fish. The native checkbox hit areas follow the animals as they move into or out of the observation school; the selected set, limit, keyboard choices and Clear are genuine.

- Readable properties: `value`, `settled`.
- Writable properties: `value`.

## 43 — Shell Sort

`<glass-shell-sort name="value"></glass-shell-sort>`

Sort four actual specimen records by name, length or collection date and reverse direction. Original shells lift, glide across the connected glass water tray and reseat into matching labelled rests. Equal keys preserve original order; exact sort and record IDs are submitted.

- Readable properties: `records`, `sorted`, `value`, `settled`.
- Writable properties: `records`.

## 44 — Thermal Conversion

`<glass-thermal-conversion name="value"></glass-thermal-conversion>`

Adjust an actual water temperature by dragging the original clear capillary or entering a number. Real Celsius/Fahrenheit conversion retains canonical Celsius when switching units; the fluid level and hue settle naturally in both directions.

- Readable properties: `celsius`, `unit`, `value`, `visualCelsius`, `fahrenheit`.
- Writable properties: `celsius`, `unit`.

## 45 — Moonpool Date Span

`<glass-date-span name="value"></glass-date-span>`

Choose two actual civil dates with native date fields and independently draggable floating markers in an original overhead moonpool. The highlighted water span follows the inclusive day count; bounds and ordering remain exact even across leap years.

- Readable properties: `min`, `max`, `value`, `settled`.
- Writable properties: `value`.

## 46 — Crab Tooltip

`<glass-crab-tooltip name="value"></glass-crab-tooltip>`

Reveal a genuine accessible description through hover, focus or touch. An original porcelain crab emerges from its stone shelter and lifts the frosted annotation, then retreats when dismissed with Escape or pointer exit.

- Readable properties: `text`, `value`, `visualReveal`.
- Writable properties: `text`.

## 47 — Octopus Format

`<glass-octopus-format name="value"></glass-octopus-format>`

Three genuine native formatting toggles independently change the caller-supplied text preview and exact form marks. Three animated lower octopus arms flex into their corresponding keys; all marks may be combined and reversed.

- Readable properties: `value`, `visualArms`.
- Writable properties: `value`.

## 48 — Nudibranch Position

`<glass-nudibranch-position name="value"></glass-nudibranch-position>`

Select a genuine bounded X/Y coordinate by dragging directly on the original observation dish, using the keyboard or editing native number fields. A lavender nudibranch turns, ripples its mantle and follows the target; a cancelled gesture restores the original coordinate.

- Readable properties: `value`, `visualPosition`.
- Writable properties: `value`.

## 49 — Lanternfish Email

`<glass-lanternfish-email name="value"></glass-lanternfish-email>`

Enter an actual native email field with syntax, pattern and optional required validation. A lanternfish swims into the visible channel and its photophores illuminate on valid syntax, reversing when input becomes invalid. No network or deliverability claim.

- Readable properties: `value`, `syntaxState`, `luminance`.
- Writable properties: `value`.

Validity is native email syntax only, not delivery verification.

## 50 — Sea Glass Contrast

`<glass-sea-glass-contrast name="value"></glass-sea-glass-contrast>`

Choose two actual native foreground and background colors. Real sRGB luminance contrast and an exact text sample update immediately; two frosted original sea-glass discs change tint and exchange their physical seats when swapped.

- Readable properties: `value`, `ratio`, `settled`.
- Writable properties: `value`.

## 51 — Coral Branch Check

`<glass-coral-branch-check name="value"></glass-coral-branch-check>`

Three native child checkboxes on an original branching soft coral and one genuinely indeterminate parent. Separate branches illuminate and retract with the exact selected set; the parent selects or clears all.

- Readable properties: `value`, `visualBranches`.
- Writable properties: `value`.

## 52 — Reef Crop

`<glass-reef-crop name="value"></glass-reef-crop>`

Drag the actual glass optical crop frame over an original reef photograph, choose size, aspect and exact position, or load a local image. The real selected pixel preview and PNG download follow the selection; no upload or network dependency.

- Readable properties: `ready`, `value`, `settled`.

## 53 — Urchin Shortcut

`<glass-urchin-shortcut name="value"></glass-urchin-shortcut>`

Record a real local keyboard chord only while the native button is armed. An original urchin extends independent radial spine sectors to respond to modifier keys; Escape and blur cancel, Clear resets, and the exact chord is submitted. No global registration.

- Readable properties: `value`, `recording`, `visualArmed`.
- Writable properties: `value`.

## 54 — Glass Split Pane

`<glass-split-pane name="value"></glass-split-pane>`

Resize two genuine caller-slotted content panes with the original transparent divider, keyboard arrows or exact native number field. The pane widths and form value are real; the displaced light ripples while existing content stays intact.

- Readable properties: `value`.
- Writable properties: `value`.

## 55 — Ammonite History

`<glass-ammonite-history name="value"></glass-ammonite-history>`

Record genuine bounded snapshots, undo, redo or scrub the actual history cursor. A pearly original ammonite spiral winds and unwinds with the exact record; new snapshots correctly invalidate a discarded redo branch.

- Readable properties: `value`, `history`, `settled`.

## 56 — Specimen Seal Dialog

`<glass-specimen-seal name="value"></glass-specimen-seal>`

Lift an original ceramic closure to open a genuine native confirmation dialog with focus containment and Escape cancellation. Confirm seats the lid and changes the actual form state; Undo reverses the seal.

- Readable properties: `value`, `isOpen`, `lidLift`.

## 57 — Kelp Week

`<glass-kelp-week name="value"></glass-kelp-week>`

Select actual recurring weekdays over seven original glass propagation sockets. Each kelp frond extends and gently sways with its native checkbox; genuine weekday/weekend presets and Clear update the exact selected day set.

- Readable properties: `value`, `visualDays`.
- Writable properties: `value`.

## 58 — Dive Chronograph

`<glass-dive-chronograph name="value"></glass-dive-chronograph>`

An original silver dive chronograph tracks real monotonic elapsed time. Tap its glass to start, pause or resume; capture measured cumulative laps, then reset with a genuine backward mechanical sweep. The exact elapsed milliseconds and laps are submitted.

- Readable properties: `elapsed`, `running`, `value`, `sweepAngle`.
- Custom events: `lap`.

start(), pause(), lap(), reset() use monotonic performance.now; laps are cumulative milliseconds and form state is JSON. Paused times are exact snapshots.

## 59 — Reading Loupe

`<glass-reading-loupe name="value"></glass-reading-loupe>`

Slide an original optical ring along the native range. Real caller-supplied sample text resizes from 75% to 200%, with accessible fine step controls and exact form value; the physical ring rolls with movement and returns on reset.

- Readable properties: `value`, `visualScale`.
- Writable properties: `value`.

sample attribute accepts caller text; value is snapped to increments of five, 75–200 percent.

## 60 — Pipefish Motion

`<glass-pipefish-motion name="value"></glass-pipefish-motion>`

Three genuine radio choices set a local animation preference. An original pipefish changes swim speed, gradually comes to rest and resumes from the same phase; the device reduced-motion setting always overrides decorative movement.

- Readable properties: `value`, `effectiveMotion`, `motionPhase`, `motionSpeed`.
- Writable properties: `value`.

Device reduced-motion preference always wins; motion state is local, not an operating-system configuration change.

## 61 — Sample Retrieval

`<glass-sample-retrieval name="value"></glass-sample-retrieval>`

An original pulley raises a marine sample only when a genuine caller-supplied asynchronous task runs and resolves. Cancel aborts its signal; a late result cannot overwrite cancellation. Failure lowers the vial and enables retry. The gallery uses a clearly labeled local example.

- Readable properties: `value`, `running`, `visualHeight`, `attempt`, `task`.
- Writable properties: `task`.
- Custom events: `complete`, `taskerror`, `cancel-task`.

Assign task = signal => Promise; cancellation aborts signal and ignores late settlement. Demo attribute explicitly enables the deterministic local example. No remote action is built in.

## 62 — Tide Brush

`<glass-tide-brush name="value"></glass-tide-brush>`

Drag a genuine rectangular selection across an original translucent specimen slide. Real caller-defined 2D points become glass beads; direct point taps and equivalent native checkboxes select the exact IDs, while cancelled gestures preserve the last committed selection.

- Readable properties: `points`, `value`, `brushBox`.
- Writable properties: `points`, `value`.

points accepts up to 20 unique bounded {id,x,y,label} records; invalid records throw. On pointer cancellation, committed selection remains unchanged.

## 63 — Field Docket

`<glass-field-docket name="value"></glass-field-docket>`

An original ceramic specimen tray and archival clasp make the final record-review action physical. Review the actual label and count, confirm that exact snapshot, then undo the local approval. Any edit invalidates the previous review and confirmation.

- Readable properties: `value`, `snapshot`, `visualSeal`.
- Custom events: `confirm-record`.

review(), confirm(), undo() act on actual current local record; snapshot is a copy of the confirmed label/count. Editing invalidates approval. The fixed tray imagery is illustrative; the record count is the native number value.
