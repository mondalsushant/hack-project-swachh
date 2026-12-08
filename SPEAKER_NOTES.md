Problem: Residents and sanitation staff in Jabalpur face irregular garbage collection because they
lack a shared view of waste spots and pickup order.

Solution: I built Project Swachh, an app that collects waste spot reports and plans a pickup route.
Let me show you.

Demo: 1. Look at the simulated data label, the map, and the planned route. 2. Select Napier Town,
pick Overflowing bin, and click Submit report to see the route update. 3. Click Mark collected on a
Badanpur, Shakti Nagar row to recompute the route. 4. Tab past Ward without picking one to show the
error state. 5. Toggle Hindi and English, then click Reset demo.

How I built it: I gave Antigravity the specification to build the static Next.js app. Reset demo
left the saved message visible, so I added a reset key.

Next: With more time I would add ward-level collection schedules.
