# Jaipur Street Run · Game design

Proposed loop: auto-run, read the street, swipe to avoid obstacles, choose optional detours and improve distance on retry. One horizontal swipe moves one lane. Swipe up to jump and down to slide. A solid obstacle hit ends the run with distance and local best shown. Pause freezes movement and input. Resume with a countdown. Restart at the home gate.

## First playable walkthrough · Murlipura Scheme

Dry daylight, 180 fictional metres per loop. Start at a proposed 6 m/s. Keep speed fixed for the introductory loop. No slide is required here.

| Distance | What the player sees | Player action and review |
|---|---|---|
| 0–40 m | Residential houses with painted gates, electric poles along the verge and parked scooters | Start centrally. Cue a scooter in the centre well ahead. Either side is open. Keep poles clear of the camera. |
| 40–90 m | Local shops, a tea counter, parked autos and cars in recesses | Show a striped speed breaker across the road at 70 m. Teach jump with an unobstructed landing. |
| 90–130 m | Generic school-area signage, cows in a setback and street dogs in shade | Give a quiet recovery stretch. Keep animals outside collision lanes and signs free of names and crests. |
| 130–180 m | Narrow side streets marked with blue pots | Enter the left lane before the fork for a 6 m clear side path or continue straight. Both paths stay clear and meet before the painted gates. |

For slice testing, loop locally. In the expanded world, the same gates lead to [Murlipura](zones/murlipura.md). Award equal distance for both branches. Never reward contact with people or animals.

## Fairness checks for future builds

- Allow at least two seconds from first readable cue to required action. At 6 m/s this requires 12 m of clear view. Recalculate at each speed change.
- Reserve a clear landing and at least one reachable path across every seam. Reject combinations requiring a second input during a locked action. Test every incoming lane and both fork outcomes.
- Pair markings with shape cues. Check cues on a muted phone, at night and in rain. Disable decorative effects that obscure the next decision.
- Increase pattern complexity by [zone](WORLD_DESIGN.md), with recovery stretches between districts. Tune speed only after measuring swipe latency and playtesting.
