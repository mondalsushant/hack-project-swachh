Problem: Jabalpur residents and sanitation staff face irregular garbage collection without a shared
view of waste spots.

Solution: I built Project Swachh, an app that collects waste reports and plans a pickup route. I
kept it simple so anyone can report quickly. It has no backend, paid API, or API key. Only the map
images come from OpenStreetMap. With no animation or heavy graphics, it should stay quick on older
phones.

Demo: 1. See the simulated data label, map, and route. 2. Select Napier Town, pick Overflowing bin,
and click Submit report. The route updates. 3. Click Mark collected on that new row. The route
changes back. 4. Tab past Ward to show the error. 5. Toggle Hindi and English, then click Reset
demo.

How I built it: I gave Antigravity the specification for a static Next.js app. Reset demo left the
saved message visible, so I added a reset key.

Next: With more time I would add ward collection schedules.
