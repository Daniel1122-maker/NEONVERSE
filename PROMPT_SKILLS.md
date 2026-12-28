# NEONVERSE — 12 Visual Prompt Skills

These twelve techniques are the visual foundation for NEONVERSE scenes, characters, planets, vehicles, water, structures and cinematic effects. Apply them according to material and environment; do not force water effects onto dry ground or subsurface scattering onto stone.

## Master world prompt — Veyra-9

Create a premium, realistic third-person science-fiction exploration game for **NEONVERSE: RISE OF THE OUTLAW**. The opening chapter takes place on Veyra-9, an unknown living planet. The player is an astronaut and sole known survivor of a spacecraft crash. Build an expansive alien wilderness with towering strange trees, layered foliage, luminous flowers, crystal fields, unusual rock formations, drifting spores, distant mountains, a ringed moon, a reflective lake, ancient monoliths and the wreckage of the exploration ship. The planet should feel beautiful, ancient, mysterious and alive, with the suggestion that something intelligent is watching. The astronaut wears a detailed white exploration suit, dark reflective visor, life-support backpack, gloves and heavy boots. Use believable scale, grounded movement, physically based materials, cinematic light, atmospheric depth and restrained visual effects. Keep the world readable and performant on mobile browsers. Avoid toy-like shapes, flat lighting, plastic surfaces, excessive bloom and clutter.

## The 12 visual techniques

1. **Procedural noise — surface character**  
   Apply subtle, scale-aware procedural variation to soil, stone, bark, leaves, metal, suit fabric and spacecraft hulls. Vary pattern by material and avoid obvious tiling.

2. **Normal mapping — physical surface detail**  
   Use tangent-space normal maps for soil grain, rock pores, bark grooves, leaf veins, suit weave, scratched hull panels and ancient carved surfaces. Fine detail must react to grazing light without changing silhouettes.

3. **Roughness mapping — material separation**  
   Distinguish dusty suit fabric, polished visor glass, scratched spacecraft metal, wet stones, soft leaves, crystalline surfaces and muddy soil with material-specific roughness maps.

4. **Ambient occlusion — grounded contact**  
   Add restrained screen-space or baked ambient occlusion around astronaut suit joints, under boots, between leaves, beneath rocks, around wreckage panels and at the base of ancient structures. Avoid dirty halos.

5. **Soft directional shadows — planetary sunlight**  
   Use a consistent warm key light with soft directional shadows, realistic shadow bias and grounded contact. Keep shadow cascades or map coverage around the player and mission area.

6. **Subsurface scattering — living translucent materials**  
   Simulate gentle light transmission through thin alien leaves, petals and suitable translucent suit details. Use backlighting and subtle transmission; never apply this look to rock or opaque metal.

7. **Planar reflection — mirrored alien water**  
   Use planar reflections selectively on the Glasswater Lake and smooth puddles. Reflect nearby trees, crystals, the sky and structures with appropriate fading and roughness. Do not mirror dry soil.

8. **Water caustics — refracted light**  
   Animate restrained caustic patterns beneath shallow clear water and onto submerged rocks. Make the patterns organic and slowly shifting; only show them where water and light exist.

9. **Fresnel rim lighting — edge definition**  
   Use view-angle-dependent Fresnel response on the astronaut visor, spacecraft glass, crystal edges, wet surfaces and selected alien plants. Keep rim highlights subtle and physically motivated, not permanent neon outlines.

10. **Volumetric fog — atmospheric depth**  
    Layer distance fog, low valley mist, drifting spores and subtle light shafts. Use depth-aware scattering where supported, while keeping the astronaut, landmarks and collectible objectives readable.

11. **Emissive bloom — living light sources**  
    Give luminous plants, crystals, suit status lights, ship beacons and alien runes restrained emissive intensity. Bloom only the brightest sources; preserve detail and avoid washing out the scene.

12. **ACES filmic tone mapping — final color balance**  
    Finish with ACES filmic tone mapping, balanced exposure, natural highlight roll-off, preserved shadow detail and a cohesive cinematic grade. Keep the world rich but believable.

## World and character direction

- **The crash site:** broken exploration ship, scattered equipment, scorched earth, emergency beacon and the astronaut waking alone.
- **The Luminous Wilds:** layered alien forest, giant leaves, glowing flowers, crystal growths, spores and unusual wildlife silhouettes.
- **Glasswater Lake:** calm reflective water, submerged rocks and animated caustics.
- **The Ancient Ruins:** monumental monoliths, worn carvings, faint alien runes and clues that the planet is inhabited or aware.
- **The astronaut:** readable silhouette, realistic suit proportions, reflective visor, life-support pack, grounded boots and expressive idle/walk animations.
- **Story objective:** recover three scattered ship power cores and trace a mysterious signal beneath the ruins.

## Quality rules

- These are visual targets; use real-time approximations where full effects are too expensive for mobile GPUs.
- Prefer scene-appropriate effects over stacking everything at maximum intensity.
- Preserve frame rate, readability, consistent art direction and player control responsiveness.
- Test on desktop and mobile browsers; lower reflection, ambient occlusion, shadow and bloom quality on weaker devices.
