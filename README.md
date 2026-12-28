# JAIPUR-UNBOUND

## Play the Vercel edition

Import **ritikyadav-io/JAIPUR-UNBOUND** in Vercel. Select **main**, leave Root Directory at the repository root and use **Other**. The included vercel.json runs `npm run build` and serves `dist`. No environment variables are required. Share the deployment URL after checking the game on your phone.

For local use run `npm install`, `npm run build` and open `dist/index.html`. The build bundles Three.js locally so the exported directory can run offline. Run `npm test` for movement checks.

Swipe to dodge, jump, vault or slide. Double tap for sprint. Keyboard controls use WASD or the arrows, Shift and P. Finish runs to record daily missions. Tap the location pill for the route map. Change weather in Settings and shirt colours under Runner.

This standalone web edition uses a procedural stylized character study. Private reference images, the Blender source, the native Unity workspace and music are excluded. See [current limitations](docs/KNOWN_ISSUES.md).

## Native project design

Jaipur Street Run is a native 3D Android endless runner planned around everyday Jaipur and its landmarks. The first playable route is planned for [Murlipura Scheme](docs/zones/murlipura-scheme.md).

Start with the [project rules](AGENTS.md) and [implementation status](docs/IMPLEMENTATION_STATUS.md).

- [Product requirements](docs/PRD.md)
- [Game design and first route](docs/GAME_DESIGN.md)
- [World design and 23 zone briefs](docs/WORLD_DESIGN.md)
- [Asset manifest and attribution](docs/ASSET_MANIFEST.md)
- [Development roadmap](docs/DEVELOPMENT_ROADMAP.md)
- [Decisions](docs/DECISIONS.md) and [known issues](docs/KNOWN_ISSUES.md)
