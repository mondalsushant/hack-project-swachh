Problem: Jabalpur residents face irregular garbage pickup, with no shared view of waste spots.

Solution: I built Project Swachh to collect waste reports and plan a pickup route. It is easy to
use, light on older phones, and needs no backend or API key. All data is simulated.

Demo: 1. Tab past Ward to show the error. Then select Napier Town, pick Overflowing bin, and click
Submit report. 2. Scroll to the map. The route now includes Napier Town. 3. Click the Napier Town
bar, then Mark collected. The route changes back. 4. Show the line charts. They are projections, not
results. 5. Toggle Hindi, then click Reset demo.

How I built it: I gave Antigravity the specification for a static Next.js app. Reset demo left the
saved message visible, so I added a reset key.

Next: With more time I would add collection schedules.
