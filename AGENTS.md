# AGENTS.md

## Project Identity

Jaipur Street Run is a premium native 3D mobile endless runner featuring a personalized human character and recognizable Jaipur-inspired environments.

## Engineering Rules

- Read the relevant project documentation before implementing any task.
- Inspect existing files before creating new implementations.
- Preserve existing working features.
- Never perform unrelated refactoring.
- Never introduce dependencies without justification.
- Prefer modular, maintainable and testable C# code.
- Use consistent naming conventions.
- Keep gameplay configuration separate from implementation.
- Use ScriptableObjects where appropriate.
- Avoid unnecessary per-frame allocations.
- Avoid repeated expensive scene searches.
- Use object pooling for frequently reused objects.
- Unsubscribe from events correctly.
- Handle initialization and cleanup explicitly.
- Do not suppress errors without resolving their causes.
- Do not hardcode secrets or credentials.
- Do not delete user-created assets without approval.

## Visual Quality Rules

- Use actual 3D models for production gameplay.
- Never represent flat images as completed 3D characters.
- Maintain character likeness and approved art direction.
- Maintain recognizable Jaipur architectural characteristics.
- Avoid generic low-poly visuals unless approved.
- Clearly identify placeholder assets.
- Maintain consistent model scale, materials and lighting.
- Use appropriately licensed assets.
- Validate model rigging, animation and collision volumes.
- Do not fabricate completed asset files.

## Mobile Development Rules

- Prioritize Android portrait gameplay.
- Respect mobile safe areas.
- Maintain responsive swipe input.
- Support different aspect ratios.
- Avoid excessive rendering costs.
- Support pause and resume during mobile lifecycle changes.
- Ensure offline functionality.
- Provide configurable graphics and audio settings.
- Validate performance using Unity Profiler and physical devices.

## Workflow

For every task:

1. Read AGENTS.md and relevant documentation.
2. Inspect the current implementation.
3. Identify dependencies and risks.
4. Propose a focused implementation plan.
5. Implement only the approved scope.
6. Run available tests and validation.
7. Inspect visual results when possible.
8. Fix introduced regressions.
9. Update documentation and implementation status.
10. Report completed work and remaining blockers.

## Definition of Done

A feature is complete only when:

- Required source files exist.
- The implementation compiles.
- Required assets are present or explicitly identified as missing.
- Relevant tests pass when executable.
- Gameplay behaviour is validated.
- Existing functionality is preserved.
- Performance implications are considered.
- Documentation is updated.
- Known limitations are disclosed.

## Reporting Rules

Every development report must include:

- Changes implemented.
- Files created or modified.
- Tests actually executed.
- Test results.
- Visual or gameplay validation performed.
- Remaining blockers.
- Known issues.
- Next recommended action.

Never invent successful builds, performance metrics, screenshots or test results.

## Scope Control

Do not move to the next development phase without explicit approval.

When an external asset, Unity Editor action, modelling tool or physical device is required, explain exactly what the developer must do.

Maintain docs/IMPLEMENTATION_STATUS.md, docs/DECISIONS.md and docs/KNOWN_ISSUES.md throughout development.
