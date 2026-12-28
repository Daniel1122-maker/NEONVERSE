# NEONVERSE — 12 Visual Prompt Skills

Use these as a reusable visual-direction prompt whenever creating or improving NEONVERSE scenes, vehicles, environments, effects, trailers, or AI-generated assets. Apply the techniques where physically appropriate; do not force water effects into dry scenes or fabric effects onto hard surfaces.

## Master visual prompt

Create a premium, realistic open-world action-driving game scene for **NEONVERSE: RISE OF THE OUTLAW**. Use physically based materials, believable scale, detailed surfaces, cinematic lighting, grounded vehicle contact with the road, atmospheric depth, and a cohesive color grade. The world should feel lived-in and explorable, with a distinctive modern city identity. Avoid toy-like proportions, flat lighting, plastic-looking materials, excessive bloom, and visual clutter. Keep performance suitable for real-time browser rendering and mobile devices.

## The 12 prompt skills

1. **Procedural noise — surface character**  
   Prompt: "Use subtle, scale-aware procedural noise across asphalt, concrete, dirt, painted metal, and other surfaces. Vary the pattern by material so roads do not look like uniform sand; keep texture detail natural and avoid obvious repetition."

2. **Normal mapping — physical surface detail**  
   Prompt: "Add detailed normal maps for fine asphalt grain, concrete pores, brick joints, tire texture, small dents, and weathering. Surface detail should respond correctly to grazing light without changing the underlying silhouette."

3. **Roughness mapping — material separation**  
   Prompt: "Use varied roughness maps to distinguish glossy automotive paint, polished chrome, brushed metal, dusty glass, rubber, wet patches, and rust. Reflections must be broad on rough surfaces and sharp on polished surfaces."

4. **Ambient occlusion — grounded contact**  
   Prompt: "Add restrained ambient occlusion in creases, under vehicle bodies, around tires, beneath props, and where buildings meet the ground. Keep contact shadows believable and avoid dirty halos or overly dark corners."

5. **Soft directional shadows — sun and headlights**  
   Prompt: "Use soft directional sunlight with consistent shadow direction, realistic shadow softness, and contact shadows beneath cars and street objects. Add controlled headlight-cast shadows at night; avoid harsh detached or floating shadows."

6. **Subsurface scattering — translucent materials**  
   Prompt: "For suitable thin materials such as flags, leaves, skin, and certain plastics, simulate light scattering through the material. Show gentle back-light transmission and preserve believable opacity; do not apply this effect to concrete or metal."

7. **Planar reflection — mirrored surfaces**  
   Prompt: "Use planar reflections selectively on smooth wet roads, puddles, glass-like floors, and other flat reflective surfaces. Reflect nearby scene elements accurately, with appropriate distortion, fading, and roughness. Do not mirror dry asphalt."

8. **Water caustics — light through water**  
   Prompt: "Where water is present, add subtle animated caustic patterns from refracted light onto submerged surfaces and nearby objects. Keep the movement organic and restrained; do not add caustics to dry ground."

9. **Fresnel rim lighting — edge definition**  
   Prompt: "Use physically motivated Fresnel response and subtle rim lighting to define vehicle contours, glass edges, character silhouettes, and wet surfaces. Let the rim intensity respond to viewing angle; avoid permanent neon outlines."

10. **Volumetric fog — atmospheric depth**  
    Prompt: "Create layered atmospheric fog, dust, exhaust, or mist with depth-aware light scattering. Use thicker haze in distant streets and shafts of light where appropriate, while keeping the player, road, and mission targets readable."

11. **Emissive bloom — controlled bright sources**  
    Prompt: "Make neon signs, brake lights, headlights, sparks, and other true light sources emissive, then apply restrained bloom only to the brightest highlights. Preserve readable details and avoid washing out the scene."

12. **ACES filmic tone mapping — final color balance**  
    Prompt: "Finish with ACES-style filmic tone mapping, balanced exposure, natural highlight roll-off, preserved shadow detail, and a consistent cinematic grade. Keep colors rich but believable; do not crush blacks or clip bright signs."

## Scene-specific use

- **Dry daytime city:** prioritize 1–5, 9, 10, and 12; keep 7–8 minimal or absent.
- **Rainy night street race:** prioritize 2–5, 7, 9–12; use reflections and bloom carefully.
- **Desert or dusty off-road race:** prioritize 1–5, 9–10, and 12; add dust haze, but only use water caustics if water exists.
- **Garage / car showcase:** prioritize 2–4, 7, 9, 11, and 12; emphasize accurate paint, chrome, glass, and studio reflections.
- **Character close-up:** prioritize 4–6, 9–10, and 12; use skin-appropriate scattering and soft key lighting.

## Quality rules

- These are visual direction prompts, not a guarantee that every renderer supports every effect.
- Prefer physically based, scene-appropriate use over stacking all effects at maximum strength.
- Preserve frame rate, mobile performance, readability, and consistent art direction.
- Test each scene in the actual browser build; tune quality levels for desktop and mobile separately.
