# Asset manifest and attribution

All entries are requests. No model, recording, map extract, photograph or likeness release has been received or cleared. Each [zone brief](WORLD_DESIGN.md) extends this register with its own models and photo list in items 12 and 14.

| Kit | Required content | Review before use |
|---|---|---|
| Runner | Consented head, hair, clothing, shoes, rig and run, change-lane, jump, slide, stumble and idle clips | Compare front, profile and three-quarter views. Check skin weights, foot slide, capsule and landing. |
| Shared street | Modular road, verges, corners, three-lane forks, building shells, shop bays, signs, lights, generic adult extras | Match metre scale, pivots, seams, lighting, material response and lower-detail meshes. |
| Slice buildings | Residential houses, painted gates, balconies, local shops, tea counter, shutters, narrow side streets and blue pots | Vary frontage silhouettes. Test camera clearance at the turn. |
| Slice vehicles | Parked scooters, autos and cars | Match visible bounds to obstacles. Omit readable plates and logos. |
| Slice animals | Rigged cows and street dogs with rest and idle clips | Keep animation bounds in the setback. No contact or chase behaviour. |
| Slice fixtures | Striped speed breakers, electric poles, generic school-area signage | Check jump clearance, pole placement and legibility without school branding. |
| Presentation | Swipe prompts, distance HUD, pause and retry UI, footfalls, tea stall, traffic and animal ambience | Check rights, volume controls and silent play. |
| Expansion | Zone-specific models, lighting variants, rain, haze and wind effects | Budget overlapping zones together. Clear each source before production. |

## Source register

| Source | Current status | Required record and credit |
|---|---|---|
| [OpenStreetMap](https://www.openstreetmap.org/copyright) | No data imported | For a licensed extract record provider, download URL, date, extent, version, transformations and ODbL 1.0 terms. |
| User photographs | None supplied | Record photographer, permission for adaptation and distribution, allowed uses, required wording and release evidence. |
| Third-party models, textures, fonts and sound | None selected | Record author, asset ID, source, licence version, proof of commercial game rights, modifications and exact credit. |

Use OSM only where useful for broad layout checks. Never scrape proprietary maps, imagery or street views. If OSM data is used, display **© OpenStreetMap contributors** with **https://www.openstreetmap.org/copyright** in accessible offline credits and near any map. Identify the [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) and review [attribution guidance](https://osmfoundation.org/wiki/Licence/Attribution_Guidelines). For public use of a derivative database, meet share-alike and offer the database or qualifying changes under the licence. Document the distinction between a rendered work and its source database before distribution.

Request empty public viewpoints. Remove location metadata, faces, plates and house numbers from working copies. Store releases privately and record only a reference ID here. Never use identifiable students or private individuals without permission. Keep the school anonymous pending confirmation and rights review. Do not infer a school address from photos.

## Vercel web edition

The web edition uses code-generated geometry, clothing patterns and synthesized effects. Visual cues from the previous photo review include utility wires, balconies, striped market shade, arched windows, lakeside pavilions and camel silhouettes. No photo pixels, map tiles, real voices or recordings are included. Render with Three.js 0.160.0 under MIT. The build copies its license into dist.

## Curved streets and oncoming buses

See [web/credits.html](../web/credits.html) for the five photographers, licence and Commons source links. The originals were matched by SHA-256 to the supplied register and the five licence and photographer strings checked against the corresponding Commons pages. Image 4 supplies market masonry, 11 supplies bangles and 25 supplies palace lattice windows via UV selection. Images 15 and 19 provide lake and gate reference views in the gallery. The photograph licences apply to their rendered excerpts. The character data is a skinned derivative of the separate draft Blender asset. Do not infer that the entire game or personal model is licensed under the photograph terms.
