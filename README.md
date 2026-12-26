# Glasswater Habitat UI

> Clear glass, living motion and tactile controls that really work.

An original, independently branded library of 63 planned aquatic controls. Each component is a useful web control rather than an animation pasted on top of one. Artwork is embedded, and the component is a single JavaScript file. No framework, remote script, or runtime dependency.

**[Opening gallery](https://brajesh31-dev.github.io/glasswater-habitat-ui/)** · [Install](docs/INSTALL.md) · [Choreography](docs/CHOREOGRAPHY.md) · [Accessibility](docs/ACCESSIBILITY.md)

## Contents
- [Catalog](#catalog)
- [Use](#use)
- [Design rules](#design-rules)
- [Verification](#verification)
- [Development](#development)
- [License](#license)

## Catalog
52 of 63 planned controls. This number describes the source catalog, not release status.

| No. | Control | Function |
|---:|---|---|
| 1 | [Habitat Switch](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-habitat-switch) | A real lighting switch. The violet-and-gold specimen swims to its actual state, with independently rendered glass, reflections, and fin movement. |
| 2 | [Specimen Counter](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-specimen-count) | A real 0–6 quantity counts live blue-green chromis. The transfer capsule enters and leaves over the rim; quiet idle swimming keeps every specimen in the tank. |
| 3 | [Clarity Sweep](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-clarity-sweep) | The direct magnetic cleaner is the slider thumb: precisely reveal the clean front glass behind it, with organic film returning on reversal. |
| 4 | [Specimen Finder](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-specimen-finder) | A native search field integrated into a clear observation channel, live local results, and an independently swimming clownfish that follows the caret. |
| 5 | [Habitat Tabs](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-habitat-tabs) | Real tab panels with one independently animated butterflyfish. It rises through an open shared water corridor, swims to the selected habitat, and settles. |
| 6 | [Buoy Check](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-buoy-check) | Release a hollow nacre sampling float to check the box; a tether lowers it again on unchecked. Original clear glass cube and float artwork. |
| 7 | [Feeding Action](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-feeding-action) | A real action button with caller-owned busy state or a finite local feeding cycle. Two yellow tang specimens converge on the activated position. |
| 8 | [Glass Fill Progress](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-fill-progress) | Actual supplied progress raises or drains a measured water level in an original clear vessel. A transient stream and meniscus settle into the exact value; demo adjustments never simulate a download. |
| 9 | [Tethered Hold Confirm](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-hold-confirm) | The brass-and-porcelain seal moves down its guide shaft only while held. Release early to cancel; dock to confirm. Accessible untimed review and reversible Undo are included. |
| 10 | [Density Target](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-density-target) | Set a precise relative-density target using the glass sample column or exact decimal input. The hydrometer rises with a damped buoyancy response, rocks gently and disturbs the contained water meniscus as the nominal density changes. It is a setpoint, not a sensor. |
| 11 | [Circulation Valve](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-flow-valve) | Rotate the actual brass valve to select 0–100% circulation. Clear-pipe particles accelerate and decelerate with continuous liquid inertia, pressure waves dissipate as the valve turns, and flow settles to zero when closed. Exact keyboard values are supported. |
| 12 | [Water Clock](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-water-clock) | A real 1–3600 second countdown. Tap its centre collar to start, pause or resume; water transfers between matched glass chambers and remaining time is preserved on pause. |
| 13 | [Coral Specimen Choice](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-coral-choice) | Three original aquatic specimen capsules act as native radio choices. Selected glass lifts with water displacement and an independently rendered shrimp rises through that capsule; the previous one descends and its shrimp returns. |
| 14 | [Tide Band](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-tide-band) | Two independently adjustable brass limit stops delimit a real selected range inside the original glass gauge. Constrained native sliders preserve a minimum five-point gap and exact lower/upper values; the contained selected interval now shows bounded, dissipating meniscus waves. |
| 15 | [Etched Specimen Label](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-specimen-label) | Enter a specimen name on the aquarium’s frosted glass strip. The independently animated nerite snail crawls along the waterline and clears condensation in proportion to actual text length, turns on deletion and settles. |
| 16 | [Specimen File Intake](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-file-intake) | Choose or drop a local record into an open-top observation tank. Its sealed glass carrier descends through the water surface, releases ripples, docks on the sand cradle and reverses on removal. Actual File stays local. |
| 17 | [Optical Comparison](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-optical-compare) | Two aligned original underwater image layers appear through a brass optical frame. Drag its moving glass divider to reveal the precise split; the optical seam refracts the underlying images and responds to drag velocity before settling. Swap reverses the paired views. |
| 18 | [Sample Date Register](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-date-register) | Three submerged ceramic date drums roll on independent brass spindles and release small rising bubbles. Actual native calendar values preserve leap-year and month boundaries. |
| 19 | [Specimen Vial Order](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-vial-order) | Lift and tilt each glass vial along its rack; water sloshes with the drag, adjacent vials glide aside as a preview, and the exact order commits only on release. Keyboard movement and Undo remain available. |
| 20 | [Chromatic Jellyfish](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-chromatic-jelly) | Choose a real hue for an original glass jellyfish aquarium. Continuous spectral mixing illuminates the independently moving moon jellyfish, whose bell pulses and oral arms lag behind the contraction; exact CSS color is submitted. |
| 21 | [Pearl Password](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-password) | The pearl oyster is the actual visibility button: its hinged shell opens to reveal the pearl as the native password becomes visible; it closes and hides the field immediately on reversal. No storage or logging. |
| 22 | [Sea Star Rating](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-sea-star-rating) | Choose one of five arms of an original ochre sea star to submit a real 0–5 rating. The chosen arms flex and color along their radial axes with small water ripples; reverse by choosing a lower arm or clear at the centre. |
| 23 | [Seahorse Bookmark](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-seahorse-bookmark) | Touch the original aquatic habitat to save or remove a real bookmark state. A separate golden seahorse swims toward its holdfast, eases its curled tail around the branch, and releases back into the water when unchecked. |
| 24 | [Anemone Disclosure](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-anemone-disclosure) | Open a native details panel directly from the original sea anemone. Its translucent tentacles expand and sway as the content becomes visible, then retract from their current state when closed. Keyboard, Escape and reduced-motion supported. |
| 25 | [Cuttlefish Copy](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-ink-copy) | Touch the cuttlefish tank or copy button to copy an actual reference string. Only confirmed Clipboard API success triggers an underwater dispersing ink plume and reverse jet motion; denied access selects the text for manual copying. |
| 26 | [Specimen Bubble Filter](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-bubble-filter) | Choose any combination of three native filter spheres. Each original shell, coral or seaweed specimen floats to the surface in a refractive bubble with buoyancy and small water ripples; deselection lowers independently and Clear reverses all. |
| 27 | [Ocean Lens Zoom](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-ocean-lens) | Turn the actual optical ring to magnify an original mandarin dragonet photograph from 1.0 to 3.0 times using a true image crop. The mechanical ring and glass image scale ease together, with interruption, reversal and exact keyboard values. |
| 28 | [Hermit Pagination](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-hermit-pagination) | Navigate five real content pages with accessible number and previous/next controls. An original hermit crab crosses its sandy aquarium, changing direction, walking its legs and disturbing sediment as the selected page changes. |
| 29 | [Octopus Notice](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-octopus-notice) | Dismiss a real caller-supplied notice by touching the octopus aquarium or its close button. The original octopus withdraws into its own rock cave and comes back out on reopening; the notice becomes inaccessible immediately on dismissal. |
| 30 | [Conch Volume](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-conch-volume) | Tap the original conch to play or pause a locally synthesized non-musical surf sound. Drag its moving wave rail to control real audio gain from silence to full volume; audio is off until explicitly enabled. |
| 31 | [Daylight Cycle](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-daylight-cycle) | Scrub an actual 00:00–23:59 schedule or enter an exact time. The original aquarium dims into night, warms at dawn and dusk, and brightens through the day with moving underwater light and an independently swimming blue tang. |
| 32 | [Puffer Strength Meter](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-puffer-strength) | An original pufferfish inflates and retracts according to a local length-and-variety practice estimate as sample password text changes. The form only returns a 0–4 illustrative score; no password is logged, stored or submitted, and the estimate is not a security guarantee. |
| 33 | [Manta Heading](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-manta-heading) | Rotate the original top-down manta ray in a circular observation pool to choose a genuine 0–359 degree heading. Its body turns along the shortest path, fins flex and a soft wake follows, with precise numeric and native keyboard input. |
| 34 | [Reef Color Loupe](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-color-loupe) | Drag an actual optical loupe across an original underwater reef photograph. It magnifies the chosen texture and returns the exact image pixel color as CSS hex, with a movable glass lens, true sampling coordinates and keyboard control. |
| 35 | [Sea Glass Tags](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-sea-glass-tags) | Create up to six real custom tags as frosted sea-glass pebbles. Each original material specimen drops into the water when added and lifts out when removed; duplicate prevention, exact form JSON and reversible Undo retain state. |
| 36 | [Nautilus Steps](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-nautilus-steps) | Unlock real workflow steps along the original nautilus shell’s chambers. Confirm each stage to illuminate and enable the next; revisiting and clearing an earlier stage invalidates downstream completion, keeping the form state exact. |
| 37 | [Tidepool Scrubber](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-tide-scrubber) | Scrub a genuine local 12-second tidepool animation, play, pause or explicitly loop. An original shoreline scene is refracted by a moving transparent waterline, with exact timeline values and reduced-motion support. |
| 38 | [Pearl Allocation](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-pearl-allocation) | Distribute twelve conserved pearls between two connected original glass basins. Tap either basin or drag the exact allocation slider; individually animated pearls roll through the open shared channel and settle in the chosen basin. Total never changes. |
| 39 | [Message Bottle Export](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-bottle-export) | Lift a real corked message bottle through the open rim of an original glass basin as a genuine caller-supplied JSON export is initiated. The bottle rises with spring buoyancy and surface droplets; return reverses motion. No upload or network request. |
| 40 | [Sponge Notes](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-sponge-notes) | Write a real bounded observation note. Its porous original marine barrel sponge darkens and absorbs the exact utilized capacity, with a moving meniscus and small droplets. Delete or drain to reverse; Undo restores the actual note. |
| 41 | [Turtle Wayfinding](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-turtle-wayfinding) | Navigate three genuine local-fragment destinations with browser Back and Forward. An independently rendered sea turtle turns and swims through one connected glass reef to the selected habitat; matching content and exact form value follow the actual route. |
| 42 | [Reef School Picker](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-reef-school) | Select up to three out of four individually swimming original reef fish. The native checkbox hit areas follow the animals as they move into or out of the observation school; the selected set, limit, keyboard choices and Clear are genuine. |
| 43 | [Shell Sort](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-shell-sort) | Sort four actual specimen records by name, length or collection date and reverse direction. Original shells lift, glide across the connected glass water tray and reseat into matching labelled rests. Equal keys preserve original order; exact sort and record IDs are submitted. |
| 44 | [Thermal Conversion](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-thermal-conversion) | Adjust an actual water temperature by dragging the original clear capillary or entering a number. Real Celsius/Fahrenheit conversion retains canonical Celsius when switching units; the fluid level and hue settle naturally in both directions. |
| 45 | [Moonpool Date Span](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-date-span) | Choose two actual civil dates with native date fields and independently draggable floating markers in an original overhead moonpool. The highlighted water span follows the inclusive day count; bounds and ordering remain exact even across leap years. |
| 46 | [Crab Tooltip](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-crab-tooltip) | Reveal a genuine accessible description through hover, focus or touch. An original porcelain crab emerges from its stone shelter and lifts the frosted annotation, then retreats when dismissed with Escape or pointer exit. |
| 47 | [Octopus Format](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-octopus-format) | Three genuine native formatting toggles independently change the caller-supplied text preview and exact form marks. Three animated lower octopus arms flex into their corresponding keys; all marks may be combined and reversed. |
| 48 | [Nudibranch Position](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-nudibranch-position) | Select a genuine bounded X/Y coordinate by dragging directly on the original observation dish, using the keyboard or editing native number fields. A lavender nudibranch turns, ripples its mantle and follows the target; a cancelled gesture restores the original coordinate. |
| 49 | [Lanternfish Email](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-lanternfish-email) | Enter an actual native email field with syntax, pattern and optional required validation. A lanternfish swims into the visible channel and its photophores illuminate on valid syntax, reversing when input becomes invalid. No network or deliverability claim. |
| 50 | [Sea Glass Contrast](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-sea-glass-contrast) | Choose two actual native foreground and background colors. Real sRGB luminance contrast and an exact text sample update immediately; two frosted original sea-glass discs change tint and exchange their physical seats when swapped. |
| 51 | [Coral Branch Check](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-coral-branch-check) | Three native child checkboxes on an original branching soft coral and one genuinely indeterminate parent. Separate branches illuminate and retract with the exact selected set; the parent selects or clears all. |
| 52 | [Reef Crop](https://brajesh31-dev.github.io/glasswater-habitat-ui/demo.html?control=glass-reef-crop) | Drag the actual glass optical crop frame over an original reef photograph, choose size, aspect and exact position, or load a local image. The real selected pixel preview and PNG download follow the selection; no upload or network dependency. |

## Use

Download a standalone module from the gallery or use the planned individual installation command:

```html
<script type="module" src="./glass-habitat-switch.js"></script>
<form>
  <glass-habitat-switch name="lighting"></glass-habitat-switch>
</form>
```

Set and read the native-equivalent property `checked`. Listen to the composed `change` event. Form submission, keyboard support and reset are implemented. Sound is opt-in and local.

## Design rules

The object must perform the control's actual job. Use original material photography or renders, separate art layers, spatially plausible motion, stateful interruption/reversal, reduced motion, and legible styling at rest. No decorative image standing in for a real control. A specimen stays inside its glass habitat. The value is the source of truth.

See [the design specification](docs/DESIGN-SPEC.md) and [motion choreography](docs/CHOREOGRAPHY.md).

## Verification
Source syntax, asset integrity, offline installation and browser tests cover all independent modules. Browser CI checks 930, 390 and 320-pixel viewports in ordinary and reduced-motion settings. The gallery is deployed using GitHub Actions. No registry publication is claimed before the release workflow verifies it.

## Development

Run `npm run check`, install the test tooling, and run `npm test`. Archive candidates can be generated offline with `node scripts/pack-local.mjs /tmp/glasswater-archives` and independently installed using `node scripts/verify-install.mjs /tmp/glasswater-archives`.

## License

MIT for original code and original project artwork; see [NOTICE](NOTICE.md) for provenance.
