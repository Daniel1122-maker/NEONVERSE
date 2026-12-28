# NEONVERSE: RISE OF THE OUTLAW

A browser-based 3D planetary exploration story prototype. The opening chapter is set on **Veyra-9**, an unknown living planet where an astronaut survives a spacecraft crash and searches for three missing power cores.

## Opening story

You are an astronaut and sole known survivor of an expedition ship. After crashing on Veyra-9, you wake beneath a strange sky with a damaged suit and a silent ship. Glowing forests, crystal fields, a reflective alien lake and ancient ruins surround the crash site. Recover three power cores to restore the ship's signal and uncover a mysterious transmission beneath the ruins.

## Current playable prototype

- Intro story screen, planet identity, mission objective and astronaut character.
- Human astronaut with a visible face behind a transparent pressure helmet, twin glass oxygen canisters and life-support backpack.
- Analog mobile thumbstick, keyboard movement, drag-to-look camera, FOLLOW / ORBIT / PLANET VIEW modes and zoom controls.
- 1,000 additional procedural environment-detail instances batched into four GPU-friendly groups.
- Procedurally generated alien terrain, distant mountains, ringed moon, strange trees, glowing plants, crystals, rocks and drifting atmosphere particles.
- Crash-landed spacecraft, ancient monoliths, reflective lake and three collectible power cores.
- HUD for oxygen, location, coordinates, mission status and core collection.
- Three.js physically based materials with procedural noise textures, normal maps and roughness maps.
- Soft directional shadows, ambient lighting and screen-space ambient occlusion.
- Reflector-based planar water reflections and animated water caustics.
- Fresnel-style reflective materials, translucent leaf materials, volumetric-style atmospheric fog and restrained emissive bloom.
- ACES filmic tone mapping.
- Twelve visual prompt skills documented in [PROMPT_SKILLS.md](./PROMPT_SKILLS.md).

## Controls

- W / Up: walk forward
- S / Down: walk backward
- A / Left and D / Right: turn
- E: interact with a nearby power core
- Mobile: on-screen thumbstick to move; drag the 3D scene to rotate the view; use camera and zoom controls to inspect the world

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
npm run build
```

## Important prototype limitations

This is an early playable chapter, not a finished AAA game. The astronaut is a procedural human-like Three.js character, not a scanned/production character asset. The 1,000 extra details are repeated procedural instances, not 1,000 unique handcrafted gameplay systems. There is no full character animation rig, enemy AI, combat, vehicle system, save persistence, accounts, multiplayer, matchmaking, voice chat or server-authoritative world yet. Oxygen is currently a visual HUD prototype and does not yet cause a fail state. The game needs a production build and real-device performance testing before claiming compatibility across phones.

## Visual techniques

The project targets all twelve requested techniques: procedural noise, normal mapping, roughness mapping, ambient occlusion, soft directional shadows, subsurface-scattering-inspired leaf materials, planar reflection, water caustics, Fresnel response, atmospheric volumetric-style fog, emissive bloom and ACES filmic tone mapping. Some are real-time approximations designed to keep the browser prototype practical on mobile GPUs.

## Project isolation

NEONVERSE remains separate from the supermarket system. It does not connect to or reuse supermarket databases, tables, credentials or user accounts.
