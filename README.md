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

## Project isolation
NEONVERSE is an independent project. It does not connect to or reuse any supermarket-system database, credentials, tables or user accounts. No game database is configured in this prototype.
