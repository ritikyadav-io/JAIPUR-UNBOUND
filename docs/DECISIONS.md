# Decisions

| Decision | Basis | Consequence |
|---|---|---|
| Start in Murlipura Scheme | Requested change | Everyday Jaipur anchors the first playable. Landmark districts come later. |
| Keep the world fictional | Requested geographic integrity | Use named inspirations with invented connections. Require evidence before describing real geography. |
| Bypass Lotus School by default | Exact location unconfirmed | Use generic school-area signage in the slice independently of this zone. |
| Three lanes, 180 m loop and 30 fps baseline | Design proposals for review | Validate dimensions, timings and budgets on hardware before locking them. |
| Documentation only | Explicit scope | No Unity setup, gameplay or asset production until approved. |

## Vercel web edition

Deploy browser code from web via a root Vercel configuration. Pin Three.js for WebGL meshes, articulated joints and instanced scenery. Store progress and control settings locally. Keep original photographs and private models outside the public repository.

## Curved streets and oncoming buses

Keep collision and steering in lane coordinates. Offset vertices by travel and forward distance in the shared shader so turns are automatic. Street circles are scenic islands beside the playable path. A bus covers 1.55 times the player's travel relative to the runner. Its front and rear share the lane collision period. Geometry stays within one lane at the runner. Turn off dynamic shadows in Battery saver.

Only the packed animated game mesh is required at runtime. Do not distribute personal photo references, private source files or unreviewed photographs. Shop labels are fictional. The routes are designed for play and do not claim verified road layouts.

## First-frame handling

Use a monotonic clock and clamp elapsed time to 0–100 ms. Never depend on movement having occurred to initialize the HUD. Use the same skinned model in the close-up, outfit preview and chase view. Keep original photographs and editable Blender files outside the public source tree.
