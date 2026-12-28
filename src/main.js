import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { SAOPass } from 'three/addons/postprocessing/SAOPass.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import './style.css';

const $ = (s) => document.querySelector(s);
const loading = $('#loading-screen');
const intro = $('#intro-screen');
const ui = $('#game-ui');
const errorScreen = $('#error-screen');
const errorMessage = $('#error-message');

try {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x101a2b);
  scene.fog = new THREE.FogExp2(0x91a99a, 0.0025);
  const camera = new THREE.PerspectiveCamera(66, innerWidth / innerHeight, 0.1, 2200);
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  $('#app').appendChild(renderer.domElement);

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const sao = new SAOPass(scene, camera, false, true);
  sao.params.saoIntensity = 0.012;
  sao.params.saoScale = 6;
  sao.params.saoKernelRadius = 12;
  composer.addPass(sao);
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.55, 0.55, 0.82));
  composer.addPass(new OutputPass());

  scene.add(new THREE.HemisphereLight(0xc8e6ff, 0x30402f, 2.1));
  const sun = new THREE.DirectionalLight(0xffe5bd, 3.2);
  sun.position.set(-120, 180, 80);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -150; sun.shadow.camera.right = 150;
  sun.shadow.camera.top = 150; sun.shadow.camera.bottom = -150;
  sun.shadow.bias = -0.00018;
  scene.add(sun);
  const fill = new THREE.PointLight(0x65c9ff, 110, 180);
  fill.position.set(35, 22, -35); scene.add(fill);

  // Procedural surface maps: noise colour, tangent-space normal and roughness.
  function makeSurfaceMaps(base, rough = 0.82) {
    const canvas = document.createElement('canvas'); canvas.width = canvas.height = 256;
    const ctx = canvas.getContext('2d');
    const pixels = ctx.createImageData(256, 256);
    for (let i = 0; i < pixels.data.length; i += 4) {
      const n = Math.random() * 32 - 16;
      pixels.data[i] = Math.max(0, Math.min(255, base[0] + n));
      pixels.data[i + 1] = Math.max(0, Math.min(255, base[1] + n));
      pixels.data[i + 2] = Math.max(0, Math.min(255, base[2] + n));
      pixels.data[i + 3] = 255;
    }
    ctx.putImageData(pixels, 0, 0);
    const color = new THREE.CanvasTexture(canvas);
    color.wrapS = color.wrapT = THREE.RepeatWrapping;
    color.repeat.set(9, 9);
    color.colorSpace = THREE.SRGBColorSpace;
    const normalCanvas = document.createElement('canvas'); normalCanvas.width = normalCanvas.height = 256;
    const nctx = normalCanvas.getContext('2d');
    const normal = nctx.createImageData(256, 256);
    for (let i = 0; i < normal.data.length; i += 4) {
      normal.data[i] = 128 + (Math.random() - .5) * 35;
      normal.data[i + 1] = 128 + (Math.random() - .5) * 35;
      normal.data[i + 2] = 250;
      normal.data[i + 3] = 255;
    }
    nctx.putImageData(normal, 0, 0);
    const normalMap = new THREE.CanvasTexture(normalCanvas);
    normalMap.wrapS = normalMap.wrapT = THREE.RepeatWrapping;
    normalMap.repeat.set(9, 9);
    const roughCanvas = document.createElement('canvas'); roughCanvas.width = roughCanvas.height = 128;
    const rctx = roughCanvas.getContext('2d');
    rctx.fillStyle = '#b8b8b8'; rctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 1800; i++) {
      rctx.fillStyle = `rgba(20,20,20,${Math.random() * .25})`;
      rctx.fillRect(Math.random() * 128, Math.random() * 128, 2, 2);
    }
    const roughnessMap = new THREE.CanvasTexture(roughCanvas);
    roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
    roughnessMap.repeat.set(9, 9);
    return { color, normalMap, roughnessMap, rough };
  }
  const soilMaps = makeSurfaceMaps([83, 105, 78], .94);
  const soilMat = new THREE.MeshStandardMaterial({ map: soilMaps.color, normalMap: soilMaps.normalMap, normalScale: new THREE.Vector2(.24, .24), roughnessMap: soilMaps.roughnessMap, roughness: .94 });
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x687d79, roughness: .91, metalness: .05 });
  const barkMat = new THREE.MeshStandardMaterial({ color: 0x43564b, roughness: .9 });
  const leafMat = new THREE.MeshPhysicalMaterial({ color: 0x75bd83, roughness: .62, side: THREE.DoubleSide, transmission: .06, thickness: .35 });
  const glowLeafMat = new THREE.MeshStandardMaterial({ color: 0x78f0c1, emissive: 0x1d986f, emissiveIntensity: .8, roughness: .38, side: THREE.DoubleSide });
  const crystalMat = new THREE.MeshPhysicalMaterial({ color: 0x8deaff, emissive: 0x1c709e, emissiveIntensity: 1.3, metalness: .38, roughness: .16, transmission: .22, thickness: 1.1 });
  const groundGeo = new THREE.PlaneGeometry(1800, 1800, 180, 180);
  const pos = groundGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i);
    const hills = Math.sin(x * .018) * 4 + Math.cos(y * .022) * 3 + Math.sin((x + y) * .009) * 6;
    const ridge = Math.max(0, Math.sin(x * .006 + y * .012)) * 7;
    pos.setZ(i, hills + ridge);
  }
  groundGeo.computeVertexNormals();
  const ground = new THREE.Mesh(groundGeo, soilMat);
  ground.rotation.x = -Math.PI / 2; ground.position.y = -1; ground.receiveShadow = true; scene.add(ground);

  // Alien horizon, distant mountains and a ringed moon.
  for (let i = 0; i < 34; i++) {
    const h = 35 + Math.random() * 85;
    const mountain = new THREE.Mesh(new THREE.ConeGeometry(28 + Math.random() * 40, h, 7), rockMat);
    mountain.position.set((Math.random() - .5) * 1500, h / 2 - 8, -380 - Math.random() * 430);
    mountain.rotation.y = Math.random() * 4; scene.add(mountain);
  }
  const moon = new THREE.Mesh(new THREE.SphereGeometry(31, 48, 48), new THREE.MeshStandardMaterial({ color: 0xd6d7c4, roughness: 1 }));
  moon.position.set(-210, 155, -520); scene.add(moon);
  const halo = new THREE.Mesh(new THREE.TorusGeometry(48, .8, 8, 100), new THREE.MeshBasicMaterial({ color: 0x8bd6e5, transparent: true, opacity: .55 }));
  halo.position.copy(moon.position); halo.rotation.x = .7; halo.rotation.y = -.35; scene.add(halo);

  // Strange trees, broad alien leaves, glowing flowers, mushrooms and crystals.
  const flora = [];
  function makeTree(x, z, scale = 1, type = 0) {
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.35 * scale, .7 * scale, 6 * scale, 9), barkMat);
    trunk.position.y = 3 * scale; trunk.castShadow = true; tree.add(trunk);
    const count = type === 1 ? 8 : 5;
    for (let j = 0; j < count; j++) {
      const angle = j / count * Math.PI * 2;
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), j % 3 === 0 ? glowLeafMat : leafMat);
      leaf.scale.set((1.7 + Math.random()) * scale, (.35 + Math.random() * .3) * scale, (.72 + Math.random() * .4) * scale);
      leaf.position.set(Math.cos(angle) * 1.9 * scale, (4.6 + Math.random() * 2.5) * scale, Math.sin(angle) * 1.9 * scale);
      leaf.rotation.z = Math.cos(angle) * .35; leaf.rotation.y = -angle; leaf.castShadow = true; tree.add(leaf);
    }
    tree.position.set(x, 0, z); scene.add(tree); flora.push(tree);
  }
  for (let i = 0; i < 145; i++) {
    const x = (Math.random() - .5) * 760, z = (Math.random() - .5) * 760;
    if (Math.hypot(x, z) < 15 || (Math.abs(x) < 14 && Math.abs(z) < 120)) continue;
    makeTree(x, z, .7 + Math.random() * 1.8, Math.random() > .7 ? 1 : 0);
  }
  for (let i = 0; i < 115; i++) {
    const plant = new THREE.Group();
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(.08, .16, 1.8, 7), glowLeafMat); stem.position.y = .9; plant.add(stem);
    for (let k = 0; k < 4; k++) {
      const petal = new THREE.Mesh(new THREE.SphereGeometry(.38, 10, 8), k % 2 ? leafMat : glowLeafMat);
      petal.scale.set(.4, 1.5, .35); petal.position.set(Math.cos(k * Math.PI / 2) * .42, 1.75, Math.sin(k * Math.PI / 2) * .42); petal.rotation.z = -.35; plant.add(petal);
    }
    plant.position.set((Math.random() - .5) * 420, 0, (Math.random() - .5) * 420); scene.add(plant); flora.push(plant);
  }
  for (let i = 0; i < 65; i++) {
    const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(1.2 + Math.random() * 3, 0), crystalMat);
    crystal.scale.y = 1.7 + Math.random(); crystal.position.set((Math.random() - .5) * 520, 1.8, (Math.random() - .5) * 520);
    crystal.rotation.set(Math.random(), Math.random(), Math.random()); crystal.castShadow = true; scene.add(crystal);
  }
  for (let i = 0; i < 55; i++) {
    const boulder = new THREE.Mesh(new THREE.DodecahedronGeometry(2 + Math.random() * 6, 1), rockMat);
    boulder.position.set((Math.random() - .5) * 620, 0, (Math.random() - .5) * 620);
    boulder.scale.y = .5 + Math.random() * .5; boulder.castShadow = true; boulder.receiveShadow = true; scene.add(boulder);
  }

  // Reflective alien lake: planar reflection plus animated caustic light patterns.
  const water = new Reflector(new THREE.PlaneGeometry(210, 155), {
    clipBias: .003, textureWidth: Math.min(1024, innerWidth), textureHeight: Math.min(1024, innerHeight),
    color: 0x8ac9d4, multisample: 2
  });
  water.rotation.x = -Math.PI / 2; water.position.set(95, .22, -105); scene.add(water);
  const caustics = new THREE.Mesh(new THREE.PlaneGeometry(205, 150), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { time: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader: 'varying vec2 vUv; uniform float time; void main(){vec2 p=vUv*12.0;float a=sin(p.x*2.1+time)*cos(p.y*2.7-time*0.8);float b=sin((p.x+p.y)*3.1-time*1.2);float c=pow(max(0.0,a*b),5.0);gl_FragColor=vec4(0.36,0.9,1.0,c*0.24);}'
  }));
  caustics.rotation.x = -Math.PI / 2; caustics.position.set(95, .24, -105); scene.add(caustics);

  // Ancient landing site, broken alien monoliths and the crashed ship.
  const structureMat = new THREE.MeshStandardMaterial({ color: 0x334a57, metalness: .68, roughness: .3 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xd5a75b, metalness: .8, roughness: .22, emissive: 0x57330e, emissiveIntensity: .25 });
  for (let i = 0; i < 9; i++) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(3 + Math.random() * 2, 16 + Math.random() * 22, 3), structureMat);
    pillar.position.set(-95 + i * 24, pillar.geometry.parameters.height / 2 - 1, -175 + Math.sin(i) * 12);
    pillar.rotation.z = (Math.random() - .5) * .18; pillar.castShadow = true; scene.add(pillar);
    const rune = new THREE.Mesh(new THREE.BoxGeometry(.18, 5, .18), glowLeafMat);
    rune.position.set(pillar.position.x, pillar.position.y + 1, pillar.position.z + 1.6); scene.add(rune);
  }
  const ship = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.CapsuleGeometry(3.5, 13, 8, 16), new THREE.MeshPhysicalMaterial({ color: 0xb8c5cc, metalness: .78, roughness: .26, clearcoat: .8 }));
  hull.rotation.x = Math.PI / 2; hull.position.y = 3; hull.rotation.z = -.16; hull.castShadow = true; ship.add(hull);
  const cockpit = new THREE.Mesh(new THREE.SphereGeometry(2.6, 24, 16), new THREE.MeshPhysicalMaterial({ color: 0x17364b, metalness: .5, roughness: .1, transparent: true, opacity: .82 }));
  cockpit.scale.set(1, .55, 1.5); cockpit.position.set(0, 5, -1); ship.add(cockpit);
  for (let i = 0; i < 3; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(.5, 1.4, 6), goldMat);
    fin.position.set(i === 0 ? -4 : i === 1 ? 4 : 0, 2, 4); ship.add(fin);
  }
  ship.position.set(-25, 0, 35); ship.rotation.y = -.65; scene.add(ship);

  // Astronaut character model, built as a small articulated suit rig.
  const astronaut = new THREE.Group();
  const suitMat = new THREE.MeshPhysicalMaterial({ color: 0xe5e8df, metalness: .24, roughness: .38, clearcoat: .5 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1b2b36, metalness: .55, roughness: .28 });
  const visorMat = new THREE.MeshPhysicalMaterial({ color: 0x142f49, metalness: .82, roughness: .1, clearcoat: 1, emissive: 0x092b42, emissiveIntensity: .35 });
  const face = new THREE.Mesh(new THREE.SphereGeometry(.34,20,16),new THREE.MeshStandardMaterial({color:0xb97854,roughness:.78}));
  face.scale.set(.82,1.08,.62); face.position.set(0,3.25,.18); astronaut.add(face);
  const eyeMat=new THREE.MeshStandardMaterial({color:0x171b20});
  for(const side of [-1,1]){const eye=new THREE.Mesh(new THREE.SphereGeometry(.035,10,8),eyeMat);eye.position.set(side*.115,3.31,.45);astronaut.add(eye);}
  const clearHelmet=new THREE.Mesh(new THREE.SphereGeometry(.68,32,24),new THREE.MeshPhysicalMaterial({color:0xbceaff,roughness:.06,transmission:.94,thickness:.12,transparent:true,opacity:.24,ior:1.18,clearcoat:1,side:THREE.DoubleSide,depthWrite:false}));
  clearHelmet.position.set(0,3.29,0); astronaut.add(clearHelmet);
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(.62, .95, 5, 10), suitMat); torso.position.y = 2.15; torso.castShadow = true; astronaut.add(torso);
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(.59, 24, 20), suitMat); helmet.position.y = 3.28; helmet.castShadow = true; astronaut.add(helmet);
  const visor = new THREE.Mesh(new THREE.SphereGeometry(.48, 24, 18, 0, Math.PI * 2, .2, Math.PI * .65), visorMat);
  visor.scale.set(1.02, .78, .5); visor.position.set(0, 3.3, .43); astronaut.add(visor);
  // View-angle Fresnel halo gives the helmet a subtle physically inspired rim.
  const visorRim = new THREE.Mesh(new THREE.SphereGeometry(.625, 24, 20), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending,
    uniforms: { rimColor: { value: new THREE.Color(0x73dfff) }, power: { value: 2.6 } },
    vertexShader: 'varying vec3 vNormal; varying vec3 vView; void main(){vec4 mv=modelViewMatrix*vec4(position,1.0);vNormal=normalize(normalMatrix*normal);vView=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
    fragmentShader: 'uniform vec3 rimColor; uniform float power; varying vec3 vNormal; varying vec3 vView; void main(){float f=pow(1.0-max(dot(normalize(vNormal),normalize(vView)),0.0),power);gl_FragColor=vec4(rimColor,f*.38);}'
  }));
  visorRim.position.copy(helmet.position); visorRim.scale.set(1.02, .8, .58); astronaut.add(visorRim);
  const pack = new THREE.Mesh(new THREE.BoxGeometry(.85, 1.15, .48), darkMat); pack.position.set(0, 2.18, -.62); astronaut.add(pack);
  const oxygenGlass=new THREE.MeshPhysicalMaterial({color:0x8bdcff,roughness:.08,transmission:.88,thickness:.45,transparent:true,opacity:.62});
  const oxygenCore=new THREE.MeshStandardMaterial({color:0x8fffd1,emissive:0x2cb987,emissiveIntensity:.9});
  for(const side of [-1,1]){const tank=new THREE.Mesh(new THREE.CylinderGeometry(.19,.19,.92,20),oxygenGlass);tank.position.set(side*.43,2.22,-.7);astronaut.add(tank);const gas=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.56,16),oxygenCore);gas.position.set(side*.43,2.15,-.7);astronaut.add(gas);}
  const shoulderParts = [], legParts = [];
  for (const side of [-1, 1]) {
    const arm = new THREE.Group(); arm.position.set(side * .78, 2.55, 0);
    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(.2, .68, 4, 8), suitMat); upper.position.y = -.38; upper.rotation.z = side * -.13; arm.add(upper);
    const glove = new THREE.Mesh(new THREE.SphereGeometry(.23, 12, 10), darkMat); glove.position.set(side * -.04, -.88, .08); arm.add(glove);
    astronaut.add(arm); shoulderParts.push(arm);
    const leg = new THREE.Group(); leg.position.set(side * .32, 1.35, 0);
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(.25, .65, 4, 8), suitMat); thigh.position.y = -.36; leg.add(thigh);
    const boot = new THREE.Mesh(new THREE.BoxGeometry(.48, .35, .72), darkMat); boot.position.set(0, -.88, .16); leg.add(boot);
    astronaut.add(leg); legParts.push(leg);
  }
  const chest = new THREE.Mesh(new THREE.BoxGeometry(.54, .45, .14), darkMat); chest.position.set(0, 2.32, .58); astronaut.add(chest);
  const chestLight = new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 8), glowLeafMat); chestLight.position.set(0, 2.35, .68); astronaut.add(chestLight);
  astronaut.position.set(-25, 0, 49); scene.add(astronaut);

  // Three glowing power cores drive the first story objective.
  const cores = [];
  const coreMat = new THREE.MeshPhysicalMaterial({ color: 0x8ef5ff, emissive: 0x1b9bb8, emissiveIntensity: 2.1, metalness: .45, roughness: .18 });
  const corePositions = [[-72, 1.5, -42], [130, 1.5, -25], [12, 1.5, -210]];
  for (const [x, y, z] of corePositions) {
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(1.6, 1), coreMat);
    core.position.set(x, y, z); core.castShadow = true; scene.add(core); cores.push(core);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.5, .08, 8, 32), glowLeafMat);
    ring.position.set(x, y, z); scene.add(ring);
  }
  const dust = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ color: 0xb7f7d8, size: .45, transparent: true, opacity: .55 }));
  const dustCount = 650, dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) { dustPos[i*3]=(Math.random()-.5)*650; dustPos[i*3+1]=Math.random()*55; dustPos[i*3+2]=(Math.random()-.5)*650; }
  dust.geometry.setAttribute('position', new THREE.BufferAttribute(dustPos, 3)); scene.add(dust);
  // 1,000 extra procedural environment details, drawn in four instanced batches.
  const detailSpecs=[[new THREE.ConeGeometry(.34,1.15,5),glowLeafMat],[new THREE.DodecahedronGeometry(.42,0),rockMat],[new THREE.SphereGeometry(.24,8,7),crystalMat],[new THREE.CylinderGeometry(.06,.12,.75,6),barkMat]];
  const detailDummy=new THREE.Object3D();
  detailSpecs.forEach(([geometry,material],type)=>{const batch=new THREE.InstancedMesh(geometry,material,250);batch.castShadow=type===1;for(let i=0;i<250;i++){detailDummy.position.set((Math.random()-.5)*740,.3+Math.random()*.45,(Math.random()-.5)*740);detailDummy.rotation.set(Math.random()*.4,Math.random()*Math.PI*2,Math.random()*.4);const s=.55+Math.random()*1.5;detailDummy.scale.set(s,s*(.7+Math.random()),s);detailDummy.updateMatrix();batch.setMatrixAt(i,detailDummy.matrix);}batch.instanceMatrix.needsUpdate=true;scene.add(batch);});

  const keys = new Set();
  const keyMap = { w: 'ArrowUp', s: 'ArrowDown', a: 'ArrowLeft', d: 'ArrowRight' };
  let joystickX=0,joystickY=0,cameraYaw=Math.PI,cameraPitch=.32,cameraDistance=9,cameraMode=0;
  const cameraModes=['FOLLOW','ORBIT','PLANET VIEW'],stickBase=$('#move-pad'),stick=$('#move-stick');let stickPointer=null;
  function moveStick(e){const r=stickBase.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,limit=r.width*.34,len=Math.max(1,Math.hypot(dx,dy)),scale=Math.min(1,limit/len);joystickX=dx/limit*scale;joystickY=dy/limit*scale;stick.style.transform=`translate(${dx*scale}px,${dy*scale}px)`;}
  stickBase.addEventListener('pointerdown',e=>{e.preventDefault();stickPointer=e.pointerId;stickBase.setPointerCapture(e.pointerId);moveStick(e);});
  stickBase.addEventListener('pointermove',e=>{if(e.pointerId===stickPointer)moveStick(e);});
  const releaseStick=()=>{stickPointer=null;joystickX=joystickY=0;stick.style.transform='translate(0,0)';};stickBase.addEventListener('pointerup',releaseStick);stickBase.addEventListener('pointercancel',releaseStick);
  let cameraPointer=null,lastPX=0,lastPY=0;
  renderer.domElement.addEventListener('pointerdown',e=>{cameraPointer=e.pointerId;lastPX=e.clientX;lastPY=e.clientY;renderer.domElement.setPointerCapture(e.pointerId);});
  renderer.domElement.addEventListener('pointermove',e=>{if(cameraPointer!==e.pointerId)return;cameraYaw-=(e.clientX-lastPX)*.006;cameraPitch=THREE.MathUtils.clamp(cameraPitch+(e.clientY-lastPY)*.004,-.05,1.05);lastPX=e.clientX;lastPY=e.clientY;});
  const releaseCamera=()=>{cameraPointer=null;};renderer.domElement.addEventListener('pointerup',releaseCamera);renderer.domElement.addEventListener('pointercancel',releaseCamera);
  $('#camera-button').addEventListener('click',()=>{cameraMode=(cameraMode+1)%3;$('#camera-button').textContent=cameraModes[cameraMode];cameraDistance=cameraMode===2?190:9;cameraPitch=cameraMode===2?.92:.32;});
  $('#zoom-in').addEventListener('click',()=>{cameraDistance=Math.max(3,cameraDistance-3);cameraMode=1;$('#camera-button').textContent='ORBIT';});
  $('#zoom-out').addEventListener('click',()=>{cameraDistance=Math.min(240,cameraDistance+5);cameraMode=cameraDistance>45?2:1;$('#camera-button').textContent=cameraModes[cameraMode];});
  addEventListener('keydown', e => {
    const k = keyMap[e.key.toLowerCase()] || e.key;
    if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(k)) { keys.add(k); e.preventDefault(); }
    if (e.key.toLowerCase() === 'e') interact();
  });
  addEventListener('keyup', e => { const k = keyMap[e.key.toLowerCase()] || e.key; keys.delete(k); });
  document.querySelectorAll('[data-key]').forEach(btn => {
    const k = btn.dataset.key;
    btn.addEventListener('pointerdown', e => { e.preventDefault(); keys.add(k); btn.setPointerCapture(e.pointerId); });
    const release = () => keys.delete(k);
    btn.addEventListener('pointerup', release); btn.addEventListener('pointercancel', release); btn.addEventListener('lostpointercapture', release);
  });
  $('#interact-button').addEventListener('click', interact);
  $('#begin-button').addEventListener('click', () => { intro.classList.add('hidden'); ui.classList.remove('hidden'); });
  let collected = 0, oxygen = 100, walkingTime = 0, last = performance.now(), started = false;
  function interact() {
    let nearest = null, distance = 9;
    for (const core of cores) if (core.visible && core.position.distanceTo(astronaut.position) < distance) { nearest = core; distance = core.position.distanceTo(astronaut.position); }
    if (nearest) {
      nearest.visible = false; collected++;
      $('#core-count').textContent = collected + '/3';
      $('#story-status').textContent = collected === 3 ? 'ALL CORES FOUND · TRANSMISSION RESTORED' : 'POWER CORE RECOVERED · ' + (3-collected) + ' REMAINING';
      $('#mission-title').textContent = collected === 3 ? 'A SIGNAL FROM THE DEEP' : 'RECOVER THE SHIP CORES';
      $('#mission-copy').textContent = collected === 3 ? 'A voice is coming from beneath the ancient ruins. Something on this planet knows your name.' : 'The crash scattered your ship’s power cores across the valley. Find the glowing markers.';
    } else {
      $('#story-status').textContent = 'NO INTERACTION IN RANGE';
    }
  }
  function updateLocation() {
    const p = astronaut.position;
    if (Math.hypot(p.x + 25, p.z - 49) < 35) $('#location').textContent = 'CRASH SITE · VEYRA-9';
    else if (p.z < -150) $('#location').textContent = 'THE ANCIENT RUINS';
    else if (p.x > 55 && p.z < -30) $('#location').textContent = 'THE GLASSWATER LAKE';
    else if (Math.abs(p.x) > 190 || Math.abs(p.z) > 190) $('#location').textContent = 'THE LUMINOUS WILDS';
    else $('#location').textContent = 'THE GREEN VEIL · VEYRA-9';
  }
  const desiredCamera = new THREE.Vector3();
  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min((now - last) / 1000, .04); last = now;
    const forward=keys.has('ArrowUp')||joystickY<-.16,back=keys.has('ArrowDown')||joystickY>.16,left=keys.has('ArrowLeft'),right=keys.has('ArrowRight');
    const moving=forward||back,turn=(left?1:0)-(right?1:0)+joystickX,pace=forward?15:back?-9:0;
    if (moving) astronaut.rotation.y += turn * dt * 1.9;
    else if (turn) astronaut.rotation.y += turn * dt * .85;
    const nextX = astronaut.position.x + Math.sin(astronaut.rotation.y) * pace * dt;
    const nextZ = astronaut.position.z + Math.cos(astronaut.rotation.y) * pace * dt;
    astronaut.position.x = THREE.MathUtils.clamp(nextX, -390, 390);
    astronaut.position.z = THREE.MathUtils.clamp(nextZ, -390, 390);
    walkingTime += moving ? dt * 10 : dt * 2;
    legParts.forEach((leg, i) => { leg.rotation.x = moving ? Math.sin(walkingTime + i * Math.PI) * .48 : Math.sin(walkingTime + i * Math.PI) * .025; });
    shoulderParts.forEach((arm, i) => { arm.rotation.x = moving ? -Math.sin(walkingTime + i * Math.PI) * .3 : 0; });
    astronaut.position.y = moving ? Math.abs(Math.sin(walkingTime * 2)) * .07 : 0;
    oxygen = Math.max(0, oxygen - dt * .012);
    $('#oxygen-fill').style.width = oxygen + '%';
    $('#oxygen-value').textContent = Math.floor(oxygen) + '%';
    $('#coordinates').textContent = Math.round(astronaut.position.x) + ' / ' + Math.round(astronaut.position.z);
    updateLocation();
    cores.forEach((core, i) => { core.rotation.y += dt * .65; core.position.y = 1.5 + Math.sin(now * .0015 + i) * .35; });
    flora.forEach((plant, i) => { if (i % 3 === 0) plant.rotation.z = Math.sin(now * .0005 + i) * .025; });
    caustics.material.uniforms.time.value = now * .001;
    const dpos = dust.geometry.attributes.position;
    for (let i = 1; i < dustCount; i++) dpos.array[i*3+1] += Math.sin(now * .0003 + i) * .0007;
    dpos.needsUpdate = true;
    const target=new THREE.Vector3(astronaut.position.x,cameraMode===2?0:2.15,astronaut.position.z);
    desiredCamera.set(target.x+Math.sin(cameraYaw)*Math.cos(cameraPitch)*cameraDistance,target.y+Math.sin(cameraPitch)*cameraDistance+(cameraMode===2?18:1.5),target.z+Math.cos(cameraYaw)*Math.cos(cameraPitch)*cameraDistance);
    camera.position.lerp(desiredCamera,1-Math.pow(.001,dt));camera.lookAt(target);
    composer.render();
  }
  camera.position.set(-34, 7, 62); camera.lookAt(-25, 2, 49);
  $('#core-count').textContent = '0/3';
  setTimeout(() => { loading.classList.add('hidden'); intro.classList.remove('hidden'); }, 650);
  requestAnimationFrame(animate);
  addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight); composer.setSize(innerWidth, innerHeight);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  });
} catch (error) {
  console.error(error);
  loading.classList.add('hidden'); errorScreen.classList.remove('hidden');
  errorMessage.textContent = error?.message || 'Your browser could not start the 3D planet renderer.';
}
