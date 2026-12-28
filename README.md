# NEONVERSE: RISE OF THE OUTLAW

A browser-based 3D open-world action-driving game prototype. The current milestone expands the original driving scene into a playable arcade-style city operation. It is not yet a finished commercial open-world game.

## Current playable systems

- Three.js 3D city with downtown blocks, industrial/highway structures, distant skyline, roads and atmospheric fog.
- Fictional Vortex-style hypercar with metallic paint, glass, spoiler, rims, headlights and rear lights.
- Driving physics prototype: acceleration, braking/reverse, steering, handbrake and three camera views.
- Desktop keyboard and mobile touch controls.
- Fictional pulse-carbine arcade mechanic with ammo, reload, projectile visuals and hostile drone targets.
- Seven hostile security drones with hit points and rewards.
- Six collectible encrypted tech caches that reward cash and reputation.
- Five driving checkpoints with cash rewards.
- HUD for cash, reputation, speed, ammo, hostile targets and collectibles.
- Separate browser-only game state; no supermarket-system data, accounts or credentials are used.

## Controls

- W / Up: accelerate
- S / Down: brake and reverse
- A / Left and D / Right: steer
- Space: handbrake
- F: fire fictional pulse weapon
- R: reload
- C: change camera
- Mobile: on-screen steering, throttle, brake, fire and camera controls

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

A GitHub Actions workflow at `.github/workflows/ci.yml` runs dependency installation and the Vite production build on pushes and pull requests.

## Known limitations — do not mistake this milestone for a finished game

- The city and vehicles are currently generated from Three.js primitives; licensed, high-detail vehicle and environment assets have not been integrated.
- Weapon combat is a simple arcade prototype, not a full combat system.
- Drones are stationary/hovering targets; advanced enemy AI, pathfinding and tactical behaviors are not implemented.
- There is no on-foot character, animation system, vehicle garage, vehicle selection, traffic AI, police pursuit, save system, account system, multiplayer, matchmaking, voice chat or server authority yet.
- Cash and reputation exist only in the current browser session and reset on refresh.
- No Supabase project or game database is configured. Any future database must be a new, separate project.
- Browser build checks do not prove stable frame rates or correct behavior on every phone, browser or GPU. Manual device testing is still required.

## Visual direction

Use [PROMPT_SKILLS.md](./PROMPT_SKILLS.md) for the 12 reusable visual prompt skills. The renderer uses ACES filmic tone mapping and soft shadows; other advanced effects remain visual-direction goals until implemented and measured.

## Project isolation

NEONVERSE is independent from the supermarket system. It does not connect to or reuse supermarket databases, tables, credentials or user accounts.
