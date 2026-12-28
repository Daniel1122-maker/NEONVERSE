# NEONVERSE: RISE OF THE OUTLAW

A browser-based 3D open-world driving prototype. This is the first playable foundation, not the finished game.

## Current prototype
- Three.js 3D city district with roads, buildings, skyline and parked traffic
- Drivable sports coupe with acceleration, braking, steering and handbrake
- Follow camera with three camera modes
- Desktop keyboard controls and mobile touch controls
- HUD with mission briefing, district name and speed display

## Run locally
Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Controls
- W / Up: accelerate
- S / Down: brake / reverse
- A / Left and D / Right: steer
- Space: handbrake
- C: switch camera

On phones, use the on-screen controls.

## Planned next milestones
1. Improve driving physics, collisions and traffic AI.
2. Add player character, on-foot exploration and interaction.
3. Add mission system, rival gangs, combat and progression.
4. Add a separate Supabase project for accounts and saved progress.
5. Add authoritative multiplayer sessions and matchmaking.
6. Optimize graphics and performance for mobile browsers.


## Visual rendering techniques added
The prototype now uses these techniques, adapted to its city setting:
1. Procedural surface noise for asphalt and concrete instead of desert sand.
2. Normal mapping with generated surface detail for road and building surfaces.
3. Roughness maps to vary matte asphalt, concrete and glossy vehicle paint.
4. Ambient-occlusion mapping on building surfaces to deepen creases and contact areas.
5. Soft directional shadows from the sun light.
6. A back-lit, translucent fabric banner using a subsurface-scattering-inspired material response.
7. A planar reflector puddle that renders a live reflection of the city scene.
8. Animated caustic-like ripple lighting on the puddle surface.
9. Neon edge/rim lighting around the player car to separate it from the background.
10. Exponential scene fog plus lightweight drifting dust particles for atmospheric depth (not full volumetric ray-marched fog).
11. Unreal Bloom post-processing for emissive signs and headlights.
12. ACES filmic tone mapping to balance highlights and shadows.

These are first-pass real-time approximations. They are not a claim of photorealistic final graphics; quality and performance still need testing on target phones and desktop browsers.


## Reusable visual prompt skills
See [PROMPT_SKILLS.md](./PROMPT_SKILLS.md) for the 12 reusable visual-direction prompts covering procedural noise, normal and roughness mapping, ambient occlusion, soft shadows, subsurface scattering, planar reflections, water caustics, Fresnel rim lighting, volumetric fog, emissive bloom, and ACES filmic tone mapping. These are written as prompts for guiding future scene and asset creation, with guidance on when each effect is appropriate.

## Project isolation
NEONVERSE is an independent project. It does not connect to or reuse any supermarket-system database, credentials, tables or user accounts. No game database is configured in this prototype.
