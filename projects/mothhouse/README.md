# Mothhouse

A lantern puzzles its way through an abandoned glasshouse. Turn a mirror with a tap or click. With a keyboard, tab to a mirror and press Enter or Space. H highlights a turn on a shortest path. R resets the room. The optional sound button plays short glass clicks.

The first room introduces reflection. A gold prism in the second room sends a second ray straight through the glass. The violet mirrors in the third are driven by one switch. Light every flower at the same time to open the last window. A personal best is kept locally where storage is available. There are no analytics calls, ads or online scores.

## How it works

The beam walks a grid of directed edges. Before visiting a cell, the solver records its incoming direction to break loops without losing other paths. For each room, it caches every solved actuator state. The hint compares those states against the current switch mask, counts differing switches and chooses one from a minimum-distance solution. It prefers a switch that the beam already reaches. Both violet mirrors count as one switch.

Serve the directory over HTTP. A current browser with JavaScript modules is sufficient. Run `node --test light.test.mjs` for exhaustive switch, loop and shortest-path checks. For a clean run the three rooms need 3, 5 and 7 turns respectively.

## Credits and disclosure

Created for Slow Cook, Three Rooms. OpenAI Codex designed and implemented the puzzles, wrote the interface and tests and directed the Motion Studio short. The conservatory, moth, brass lantern, flower and mirror are original OpenAI ImageGen artwork. Sound effects use the browser's Web Audio API. Source Serif 4 and Inter are included with their SIL Open Font Licenses in assets. The third-room paired controls have a visible infinity symbol so they can be identified without color.
