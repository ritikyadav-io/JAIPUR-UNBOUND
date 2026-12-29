# Implementation status

**Phase 0 · Documentation drafted for review.** No gameplay implementation has begun.

The [documentation index](../README.md) covers the root rules, PRD, game design, world progression, 23 individual zone briefs, asset manifest, roadmap, decisions and issues. Murlipura Scheme is the planned first playable. The repository was empty at initialization. This baseline follows the visible brief pending reconciliation with the full master specification.

Documentation checks passed for 113 local links, 15 topics in each of 23 zones, the full route loop and all 11 requested street features.

No Unity build, runtime tests, visual inspection, gameplay validation or profiling has occurred. All assets are outstanding. See [known issues](KNOWN_ISSUES.md).

Next action: review the [first loop](GAME_DESIGN.md), supply the full specification and explicitly approve the next phase before proceeding.

## Vercel web edition

This update supersedes the initial documentation-only status for web. Added web/*.js, index.html, style.css, build.cjs, package.json and vercel.json. The course starts at 4.6 m/s and gradually approaches 9 m/s before sprint. Ten fictional stretches unlock at 200 m intervals. Seven simulated frame rates cleared 2.2 km each. Death and gesture checks passed. UI state smoke checks used substitute rendering and DOM objects. Next run Chromium checks and verify touch, cutouts, night visibility, audio and thermal performance on Android. No native build was tested.

### Browser verification

[GitHub Actions run 52318906256](https://github.com/ritikyadav-io/JAIPUR-UNBOUND/actions/runs/52318906256) passed on web revision eedd040. The build, movement checks and tests/mobile.cjs ran on Ubuntu 24.04 with Chrome and software WebGL. At 320×568, 390×844 and 430×932 the script navigated the runner, outfits, daily missions, awards, guide, map, settings, accessibility, run, pause, game over and results screens. It checked horizontal container overflow and browser errors. No screenshot review, physical device profiling, likeness approval or Vercel deployment is implied.

## Curved streets and oncoming buses

The current web version uses the 21-bone Prime Dariya draft in web/prime-data.js and web/runner.js. The web/city.js module adds curved street rendering, a traffic circle, architecture, pedestrians, buses and asphalt texture. Street groups keep animal scaling isolated. web/game.js and web/motor.js now support oncoming buses and automatic acceleration from 5.5 toward 11.1 m/s. No manual sprint input remains. Gold trails show the safe lane for autos and buses. A bus warning shows lane and closing distance. The neighbourhood starts and the existing save key are unchanged.

The build and simulated runs passed at 24, 30, 45, 60, 90, 120 and 144 fps. 56 additional bus tests passed. Chromium inspection covered the menu, residential street, market, gateway, lake, bus and palace. Next check swipe latency, contrast, shadows and performance on an Android handset.

## Start regression and 3D portrait

Fixed the first-frame crash in web/motor.js and web/game.js. Added the Runner → Face camera and refined the portrait, hairstyle, facial hair and checked shirt in web/prime-data.js, web/runner.js and web/ui.js. The motor tests exercise zero elapsed time. tests/mobile.cjs now injects a stale timestamp and verifies distance, score, camera, heading and leg rotation. A 482 × 797 Chromium replay advanced from score 4 to 47 with a lane change. Test the revised build on the original phone and review side and back views before final approval.
