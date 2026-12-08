Problem: Jabalpur residents face irregular garbage pickup, with no shared view of waste spots.

Solution: I built Project Swachh to collect waste reports and plan a pickup route. I kept it simple
so anyone can report quickly. It has no backend or API key. Only map images come from OpenStreetMap.
Without heavy graphics, it should stay quick on older phones.

Demo: 1. See the map, route, and simulated data label. 2. Select Napier Town, pick Overflowing bin,
and click Submit report. The route updates. 3. Click Mark collected on that row. The route changes
back. 4. Tab past Ward to show the error. 5. Toggle Hindi and English, then click Reset demo.

How I built it: I gave Antigravity the specification for a static Next.js app. Reset demo left the
saved message visible, so I added a reset key.

Next: With more time I would add collection schedules.
