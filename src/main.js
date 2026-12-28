import * as THREE from 'three';
import './style.css';

const $ = (s) => document.querySelector(s);
const loading = $('#loading-screen');
const ui = $('#game-ui');
const errorScreen = $('#error-screen');
const errorMessage = $('#error-message');

try {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x080d18);
  scene.fog = new THREE.FogExp2(0x101a2a, 0.00165);
  const camera = new THREE.PerspectiveCamera(68, innerWidth / innerHeight, 0.1, 1800);
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  $('#app').appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xa9c9f4, 0x1a202b, 1.9));
  const moon = new THREE.DirectionalLight(0xb8d6ff, 2.1);
  moon.position.set(-90, 130, 65);
  moon.castShadow = true;
  moon.shadow.mapSize.set(2048, 2048);
  moon.shadow.camera.left = -180; moon.shadow.camera.right = 180;
  moon.shadow.camera.top = 180; moon.shadow.camera.bottom = -180;
  scene.add(moon);
  const cityGlow = new THREE.PointLight(0x245cff, 85, 220);
  cityGlow.position.set(0, 38, 0); scene.add(cityGlow);

  const mats = {
    road: new THREE.MeshStandardMaterial({ color: 0x171c26, roughness: .92 }),
    pavement: new THREE.MeshStandardMaterial({ color: 0x555d68, roughness: .95 }),
    stripe: new THREE.MeshStandardMaterial({ color: 0xd7d5c7, roughness: .75 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x14283b, metalness: .55, roughness: .12, transparent: true, opacity: .92 }),
    neon: new THREE.MeshStandardMaterial({ color: 0x70eaff, emissive: 0x1687d8, emissiveIntensity: 2.2 }),
    gold: new THREE.MeshStandardMaterial({ color: 0xffc45d, emissive: 0x9b4c0a, emissiveIntensity: 1.1 })
  };
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), new THREE.MeshStandardMaterial({ color: 0x222a32, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -.18; ground.receiveShadow = true; scene.add(ground);

  function addRoad(x, z, w, d) {
    const r = new THREE.Mesh(new THREE.BoxGeometry(w, .13, d), mats.road);
    r.position.set(x, -.08, z); r.receiveShadow = true; scene.add(r);
    const horizontal = w > d;
    for (let p = -Math.max(w,d)/2 + 5; p < Math.max(w,d)/2 - 4; p += 15) {
      const dash = new THREE.Mesh(new THREE.BoxGeometry(horizontal ? 5 : .13, .025, horizontal ? .13 : 5), mats.stripe);
      dash.position.set(x + (horizontal ? p : 0), .005, z + (horizontal ? 0 : p)); scene.add(dash);
    }
  }
  addRoad(0, 0, 1100, 18); addRoad(0, 0, 18, 1100);
  addRoad(0, -145, 1100, 14); addRoad(145, 0, 14, 1100); addRoad(-145, 0, 14, 1100);
  addRoad(0, 145, 1100, 14);

  const buildingColors = [0x273448,0x354052,0x202d3b,0x3c3b45,0x293c43,0x454b59];
  const windows = new THREE.MeshStandardMaterial({ color: 0x80bfe7, emissive: 0x265b83, emissiveIntensity: .7, metalness: .35, roughness: .22 });
  for (let x = -330; x <= 330; x += 42) for (let z = -330; z <= 330; z += 42) {
    if (Math.abs(x) < 25 || Math.abs(z) < 25 || Math.abs(Math.abs(x)-145)<17 || Math.abs(Math.abs(z)-145)<17) continue;
    const w = 17 + Math.random()*12, d = 17 + Math.random()*12, h = 18 + Math.random()*105;
    const b = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), new THREE.MeshStandardMaterial({ color: buildingColors[Math.floor(Math.random()*buildingColors.length)], roughness: .78, metalness: .16 }));
    b.position.set(x,h/2,z); b.castShadow = true; b.receiveShadow = true; scene.add(b);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(w+.6,.6,d+.6), new THREE.MeshStandardMaterial({ color: 0x111925, metalness: .35, roughness: .6 }));
    roof.position.set(x,h+.2,z); scene.add(roof);
    for (let y=5;y<h-3;y+=7) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(w*.72,.85,.08), windows);
      strip.position.set(x,y,z+d/2+.06); scene.add(strip);
    }
    if (Math.random()>.72) {
      const sign = new THREE.Mesh(new THREE.BoxGeometry(w*.75,1.3,.2), mats.neon);
      sign.position.set(x,Math.min(h-4,12),z+d/2+.2); scene.add(sign);
    }
  }

  // Elevated highway pylons and industrial structures add scale to the skyline.
  const concrete = new THREE.MeshStandardMaterial({ color: 0x59616c, roughness: .9 });
  for (let x=-260;x<=260;x+=52) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(3,15,3),concrete);
    pillar.position.set(x,7.5,-225); pillar.castShadow=true; scene.add(pillar);
  }
  const deck = new THREE.Mesh(new THREE.BoxGeometry(600,2,13),new THREE.MeshStandardMaterial({color:0x252d39,metalness:.25,roughness:.8}));
  deck.position.set(0,16,-225); deck.receiveShadow=true; scene.add(deck);
  for(let i=0;i<22;i++){
    const tower = new THREE.Mesh(new THREE.ConeGeometry(40+Math.random()*35,45+Math.random()*60,7),new THREE.MeshStandardMaterial({color:0x263b50,roughness:1}));
    tower.position.set((Math.random()-.5)*1100,15,-520-Math.random()*250); scene.add(tower);
  }

  // Premium fictional hypercar.
  const car = new THREE.Group();
  const paint = new THREE.MeshPhysicalMaterial({ color: 0x9eff28, metalness: .82, roughness: .19, clearcoat: 1, clearcoatRoughness: .12 });
  const carbon = new THREE.MeshStandardMaterial({ color: 0x080c12, metalness: .7, roughness: .28 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.35,.62,4.8),paint); body.position.y=.78; body.castShadow=true; car.add(body);
  const nose = new THREE.Mesh(new THREE.BoxGeometry(2.2,.22,1.15),paint); nose.position.set(0,.98,1.78); car.add(nose);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.72,.76,2.1),mats.glass); cabin.position.set(0,1.35,-.3); car.add(cabin);
  const spoiler = new THREE.Mesh(new THREE.BoxGeometry(2.15,.12,.42),carbon); spoiler.position.set(0,1.38,-2.1); car.add(spoiler);
  const frontLip = new THREE.Mesh(new THREE.BoxGeometry(2.4,.16,.28),carbon); frontLip.position.set(0,.48,2.35); car.add(frontLip);
  const wheelMeshes = [];
  for (const x of [-1,1]) for (const z of [-1.55,1.55]) {
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(.47,.47,.32,24),carbon); tire.rotation.z=Math.PI/2; tire.position.set(x*1.18,.48,z); tire.castShadow=true; car.add(tire); wheelMeshes.push(tire);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(.25,.25,.34,20),new THREE.MeshStandardMaterial({color:0xc1cad5,metalness:.95,roughness:.16})); rim.rotation.z=Math.PI/2; rim.position.set(x*1.19,.48,z); car.add(rim);
  }
  const lamp = new THREE.MeshStandardMaterial({color:0xe6f5ff,emissive:0x9ccfff,emissiveIntensity:3});
  for(const x of [-.78,.78]) { const l=new THREE.Mesh(new THREE.BoxGeometry(.55,.13,.07),lamp); l.position.set(x,.83,2.4); car.add(l); }
  const tail = new THREE.MeshStandardMaterial({color:0xff263d,emissive:0xff1029,emissiveIntensity:2.5});
  const rear = new THREE.Mesh(new THREE.BoxGeometry(1.8,.12,.06),tail); rear.position.set(0,.84,-2.42); car.add(rear);
  car.position.set(0,0,0); scene.add(car);

  // Mission markers, rival security drones and collectible tech caches.
  const targets = [];
  const targetMat = new THREE.MeshStandardMaterial({color:0xff4b67,emissive:0xa20b2a,emissiveIntensity:1.4,metalness:.55,roughness:.3});
  for(let i=0;i<7;i++){
    const drone = new THREE.Group();
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15,1),targetMat); core.castShadow=true; drone.add(core);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.65,.07,8,32),new THREE.MeshStandardMaterial({color:0xff6379,emissive:0xff183f,emissiveIntensity:1.6}));
    ring.rotation.x=Math.PI/2; drone.add(ring);
    drone.position.set((i%2?1:-1)*(45+Math.random()*85),7+Math.random()*7,-75-i*34); scene.add(drone);
    targets.push({group:drone,hp:3,alive:true,phase:Math.random()*6});
  }
  const caches=[];
  const cacheMat = new THREE.MeshStandardMaterial({color:0xffc45d,emissive:0xff8a19,emissiveIntensity:1.8,metalness:.6,roughness:.25});
  for(let i=0;i<6;i++){
    const cache = new THREE.Mesh(new THREE.OctahedronGeometry(1.3),cacheMat);
    cache.position.set((i%2?1:-1)*(28+i*15),1.8,65+i*42); cache.castShadow=true; scene.add(cache); caches.push(cache);
  }
  const checkpointMat = new THREE.MeshStandardMaterial({color:0x65f4ff,emissive:0x149bb9,emissiveIntensity:2});
  const checkpoints=[];
  for(let i=0;i<5;i++){
    const ring=new THREE.Mesh(new THREE.TorusGeometry(5,.3,12,48),checkpointMat);
    ring.position.set(i%2?95:-95,5,-90+i*50); ring.rotation.x=Math.PI/2; scene.add(ring); checkpoints.push(ring);
  }

  // Fictional pulse weapon: arcade projectiles only, no real-world weapon simulation.
  const projectiles=[];
  const pulseMat=new THREE.MeshBasicMaterial({color:0x72f7ff});
  const raycaster=new THREE.Raycaster();
  const center=new THREE.Vector2(0,0);
  let ammo=36, cash=2500, rep=1, destroyed=0, collected=0, checkpointCount=0;
  let speed=0, heading=0, cameraMode=0, last=performance.now(), missionStage=0;
  const keys=new Set();
  const keyMap={w:'ArrowUp',s:'ArrowDown',a:'ArrowLeft',d:'ArrowRight',' ':'Space'};
  let fireQueued=false;
  addEventListener('keydown',e=>{
    const k=keyMap[e.key.toLowerCase()]||e.key;
    if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(k)){keys.add(k);e.preventDefault();}
    if(e.key.toLowerCase()==='c') cameraMode=(cameraMode+1)%3;
    if(e.key.toLowerCase()==='f') fireQueued=true;
    if(e.key.toLowerCase()==='r') { ammo=36; updateHud(); }
  });
  addEventListener('keyup',e=>{const k=keyMap[e.key.toLowerCase()]||e.key;keys.delete(k);});
  document.querySelectorAll('[data-key]').forEach(btn=>{
    const k=btn.dataset.key;
    btn.addEventListener('pointerdown',e=>{e.preventDefault();keys.add(k);btn.setPointerCapture(e.pointerId);});
    const release=()=>keys.delete(k);
    btn.addEventListener('pointerup',release);btn.addEventListener('pointercancel',release);btn.addEventListener('lostpointercapture',release);
  });
  $('#fire-button').addEventListener('pointerdown',e=>{e.preventDefault();fireQueued=true;});
  $('#reload-button').addEventListener('click',()=>{ammo=36;updateHud();});
  $('#camera-button').addEventListener('click',()=>{cameraMode=(cameraMode+1)%3;});
  function updateHud(){
    $('#cash').textContent='$'+cash.toLocaleString('en-US');
    $('#rep').textContent=String(rep).padStart(3,'0');
    $('#ammo').textContent=String(ammo).padStart(2,'0');
    $('#targets').textContent=destroyed+'/'+targets.length;
    $('#caches').textContent=collected+'/'+caches.length;
  }
  function firePulse(){
    if(ammo<=0){$('#weapon-status').textContent='EMPTY · TAP RELOAD';return;}
    ammo--; updateHud(); $('#weapon-status').textContent='PULSE CARBINE · FIRING';
    const origin=new THREE.Vector3(); camera.getWorldDirection(origin);
    const start=camera.position.clone().add(origin.clone().multiplyScalar(2));
    const bolt=new THREE.Mesh(new THREE.SphereGeometry(.16,8,8),pulseMat);
    bolt.position.copy(start); scene.add(bolt);
    projectiles.push({mesh:bolt,dir:origin.clone(),life:1.1});
    raycaster.setFromCamera(center,camera);
    const live=targets.filter(t=>t.alive);
    const hits=raycaster.intersectObjects(live.flatMap(t=>t.group.children),true);
    if(hits.length){
      const target=live.find(t=>t.group===hits[0].object.parent || t.group.children.includes(hits[0].object));
      if(target){target.hp--; if(target.hp<=0){target.alive=false;scene.remove(target.group);destroyed++;cash+=500;rep++;$('#weapon-status').textContent='TARGET NEUTRALIZED · +$500';updateHud();}}
    }
  }
  function updateMission(){
    if(destroyed>=targets.length){missionStage=2;$('#mission-title').textContent='CITY SECURITY BROKEN';$('#mission-copy').textContent='All hostile drones disabled. The district is yours.';return;}
    if(collected>=3){missionStage=1;$('#mission-title').textContent='DISABLE THE SECURITY GRID';$('#mission-copy').textContent='Find and disable the hostile security drones.';}
  }
  function updateHudLocation(){
    const dist=Math.hypot(car.position.x,car.position.z);
    $('#location').textContent=dist<90?'NEON CITY · CENTRAL DISTRICT':Math.abs(car.position.x)>145?'NEON CITY · INDUSTRIAL ZONE':dist>250?'NEON CITY · OUTER RING':'NEON CITY · EAST DISTRICT';
  }

  const cameraOffset=new THREE.Vector3(), desiredCamera=new THREE.Vector3();
  function animate(now){
    requestAnimationFrame(animate);
    const dt=Math.min((now-last)/1000,.04); last=now;
    const accelerating=keys.has('ArrowUp'), braking=keys.has('ArrowDown'), left=keys.has('ArrowLeft'), right=keys.has('ArrowRight'), handbrake=keys.has('Space');
    if(accelerating)speed+=27*dt; else if(braking)speed-=39*dt; else speed*=Math.pow(.982,dt*60);
    if(handbrake)speed*=Math.pow(.94,dt*60);
    speed=THREE.MathUtils.clamp(speed,-14,62);
    const steer=(left?1:0)-(right?1:0);
    heading+=steer*dt*(.58+Math.min(Math.abs(speed)/25,1.5))*(speed<0?-1:1);
    car.rotation.y=heading;
    const nextX=car.position.x+Math.sin(heading)*speed*dt;
    const nextZ=car.position.z+Math.cos(heading)*speed*dt;
    car.position.x=THREE.MathUtils.clamp(nextX,-480,480);
    car.position.z=THREE.MathUtils.clamp(nextZ,-480,480);
    wheelMeshes.forEach(w=>{w.rotation.x+=speed*dt*1.7;});
    $('#speed').textContent=String(Math.round(Math.abs(speed)*3.6)).padStart(3,'0');
    updateHudLocation();

    targets.forEach(t=>{if(t.alive){t.group.position.y=8+Math.sin(now*.0018+t.phase)*1.2;t.group.rotation.y+=dt*.7;t.group.rotation.z=Math.sin(now*.001+t.phase)*.18;}});
    caches.forEach((c,i)=>{c.rotation.y+=dt*.8;c.position.y=1.8+Math.sin(now*.002+i)*.3;if(c.visible&&c.position.distanceTo(car.position)<5){c.visible=false;collected++;cash+=250;rep++;updateHud();updateMission();}});
    checkpoints.forEach((c,i)=>{c.rotation.z+=dt*.4;if(c.visible&&c.position.distanceTo(car.position)<8){c.visible=false;checkpointCount++;cash+=150;updateHud();$('#mission-copy').textContent='Checkpoint secured. Keep moving through the city.';}});
    projectiles.forEach((p,i)=>{p.mesh.position.addScaledVector(p.dir,95*dt);p.life-=dt;if(p.life<=0){scene.remove(p.mesh);projectiles.splice(i,1);}});
    if(fireQueued){fireQueued=false;firePulse();}
    if(cameraMode===0)desiredCamera.set(car.position.x-Math.sin(heading)*11,6.5,car.position.z-Math.cos(heading)*11);
    else if(cameraMode===1)desiredCamera.set(car.position.x-Math.sin(heading)*19,12,car.position.z-Math.cos(heading)*19);
    else desiredCamera.set(car.position.x,24,car.position.z+.1);
    cameraOffset.lerp(desiredCamera,1-Math.pow(.001,dt)); camera.position.copy(cameraOffset);
    camera.lookAt(car.position.x,1.1,car.position.z);
    renderer.render(scene,camera);
  }
  camera.position.set(0,7,-13); camera.lookAt(0,0,0);
  updateHud();
  setTimeout(()=>{loading.classList.add('hidden');ui.classList.remove('hidden');},700);
  requestAnimationFrame(animate);
  addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));});
} catch(error) {
  console.error(error);
  loading.classList.add('hidden'); errorScreen.classList.remove('hidden');
  errorMessage.textContent=error?.message||'Your browser could not start the 3D renderer.';
}
