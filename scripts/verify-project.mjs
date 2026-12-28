import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';

const html = readFileSync('index.html', 'utf8');
const source = readFileSync('src/main.js', 'utf8');
const css = readFileSync('src/style.css', 'utf8');
const prompt = readFileSync('PROMPT_SKILLS.md', 'utf8');

const requiredIds = [
  'loading-screen','intro-screen','begin-button','game-ui','error-screen',
  'mission-title','mission-copy','core-count','oxygen-value','oxygen-fill',
  'coordinates','location','story-status','interact-button'
];
for (const id of requiredIds) {
  assert.ok(html.includes('id="' + id + '"'), 'Missing UI element #' + id);
}
for (const selector of requiredIds) {
  if (['loading-screen','game-ui','error-screen','intro-screen'].includes(selector)) continue;
  assert.ok(source.includes('#' + selector), 'Game code does not bind #' + selector);
}
assert.ok(source.includes("import * as THREE from 'three'"), 'Three.js import missing');
assert.ok(source.includes('EffectComposer'), 'Post-processing composer missing');
assert.ok(source.includes('SAOPass'), 'Ambient occlusion pass missing');
assert.ok(source.includes('UnrealBloomPass'), 'Bloom pass missing');
assert.ok(source.includes('ACESFilmicToneMapping'), 'ACES filmic tone mapping missing');
assert.ok(source.includes('normalMap'), 'Normal mapping setup missing');
assert.ok(source.includes('roughnessMap'), 'Roughness mapping setup missing');
assert.ok(source.includes('Reflector'), 'Planar water reflection missing');
assert.ok(source.includes('rimColor') && source.includes('visorRim'), 'Fresnel rim lighting missing');
assert.ok(source.includes('transmission'), 'Subsurface-style leaf transmission missing');
assert.ok(source.includes('caustics'), 'Animated water caustics missing');
assert.ok(source.includes('FogExp2'), 'Atmospheric fog missing');
assert.ok(source.includes('function makeTree'), 'Alien vegetation system missing');
assert.ok(source.includes('const astronaut = new THREE.Group()'), 'Astronaut character missing');
assert.ok(source.includes('corePositions'), 'Power core objectives missing');
assert.ok(source.includes('requestAnimationFrame(animate)'), 'Animation loop missing');
assert.ok(source.includes('function interact()'), 'Interaction handler missing');
assert.ok(css.includes('.mobile-controls'), 'Mobile controls styles missing');
for (const term of ['Procedural noise','Normal mapping','Roughness mapping','Ambient occlusion','Soft directional shadows','Subsurface scattering','Planar reflection','Water caustics','Fresnel rim lighting','Volumetric fog','Emissive bloom','ACES filmic tone mapping']) {
  assert.ok(prompt.toLowerCase().includes(term.toLowerCase()), 'Missing visual skill: ' + term);
}
assert.ok(existsSync('.github/workflows/ci.yml'), 'CI workflow missing');
console.log('NEONVERSE Veyra-9 source smoke checks passed.');
