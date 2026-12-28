import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';

const html = readFileSync('index.html', 'utf8');
const source = readFileSync('src/main.js', 'utf8');
const css = readFileSync('src/style.css', 'utf8');

const requiredIds = [
  'loading-screen','game-ui','error-screen','mission-title','mission-copy',
  'cash','rep','targets','caches','location','speed','ammo','weapon-status',
  'reload-button','camera-button','fire-button'
];
for (const id of requiredIds) {
  assert.ok(html.includes('id="' + id + '"'), 'Missing UI element #' + id);
}
for (const selector of requiredIds) {
  if (selector !== 'loading-screen' && selector !== 'game-ui' && selector !== 'error-screen') {
    assert.ok(source.includes("#" + selector), 'Game code does not bind #' + selector);
  }
}
assert.ok(source.includes("import * as THREE from 'three'"), 'Three.js import missing');
assert.ok(source.includes('requestAnimationFrame(animate)'), 'Animation loop missing');
assert.ok(source.includes('function firePulse()'), 'Pulse weapon handler missing');
assert.ok(source.includes('targets.length'), 'Hostile target system missing');
assert.ok(source.includes('caches.length'), 'Collectible cache system missing');
assert.ok(css.includes('.mobile-controls'), 'Mobile controls styles missing');
assert.ok(existsSync('.github/workflows/ci.yml'), 'CI workflow missing');
console.log('NEONVERSE source smoke checks passed.');
