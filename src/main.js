import * as THREE from 'three';
import './style.css';

const loading = document.querySelector('#loading-screen');
const ui = document.querySelector('#game-ui');
const errorScreen = document.querySelector('#error-screen');
const errorMessage = document.querySelector('#error-message');

try {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x8999ad);
  scene.fog = new THREE.FogExp2(0x8999ad, 0.0018);

  const camera = new THREE.PerspectiveCamera(65, innerWidth / innerHeight, 0.1, 1500);
  camera.position.set(0, 7, 13);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  document.querySelector('#app').appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xc7ddff, 0x33313b, 2.0));
  const sun = new THREE.DirectionalLight(0xffe4c2, 3.0);
  sun.position.set(-80, 120, 60);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -100; sun.shadow.camera.right = 100;
  sun.shadow.camera.top = 100; sun.shadow.camera.bottom = -100;
  scene.add(sun);

  const groundMat = new THREE.MeshStandardMaterial({ color: 0x343a42, roughness: 0.95 });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1000, 1000), groundMat);
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.12; ground.receiveShadow = true; scene.add(ground);

  // City blocks and roads
  const roadMat = new THREE.MeshStandardMaterial({ color: 0x171c24, roughness: 0.94 });
  const lineMat = new THREE.MeshStandardMaterial({ color: 0xd9d0a7, roughness: 0.8 });
  const sidewalkMat = new THREE.MeshStandardMaterial({ color: 0x777d82, roughness: 1 });
  function road(x,z,w,d) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, .12, d), roadMat);
    m.position.set(x, -.02, z); m.receiveShadow = true; scene.add(m);
    if (w > d) {
      for(let p=-w/2+4;p<w/2-2;p+=10){const dash=new THREE.Mesh(new THREE.BoxGeometry(4,.025,.12),lineMat);dash.position.set(x+p,.05,z);scene.add(dash);}
    } else {
      for(let p=-d/2+4;p<d/2-2;p+=10){const dash=new THREE.Mesh(new THREE.BoxGeometry(.12,.025,4),lineMat);dash.position.set(x,.05,z+p);scene.add(dash);}
    }
  }
  road(0,0,1000,15); road(0,0,15,1000);
  road(0,-105,1000,12); road(115,0,12,1000); road(-115,0,12,1000);

  const buildingMats = [0x303c50,0x46515c,0x293344,0x4b4549,0x35434a,0x4a5360].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:.8}));
  const windowMat = new THREE.MeshStandardMaterial({color:0x9bc8d9,emissive:0x35566b,emissiveIntensity:.35,metalness:.25,roughness:.3});
  const neonMat = new THREE.MeshStandardMaterial({color:0xb8ff35,emissive:0x79b51d,emissiveIntensity:1.8});
  const buildingPositions = [];
  for(let x=-180;x<=180;x+=30){
    for(let z=-180;z<=180;z+=30){
      if(Math.abs(x)<20 || Math.abs(z)<20 || (Math.abs(z+105)<12) || (Math.abs(x-115)<12) || (Math.abs(x+115)<12)) continue;
      const w=12+Math.random()*8, d=12+Math.random()*8, h=12+Math.random()*65;
      buildingPositions.push({x,z,w,d,h});
      const mat=buildingMats[Math.floor(Math.random()*buildingMats.length)];
      const buildingGeometry=new THREE.BoxGeometry(w,h,d); buildingGeometry.setAttribute('uv2',buildingGeometry.attributes.uv);
      const b=new THREE.Mesh(buildingGeometry,mat);
      b.position.set(x,h/2,z); b.castShadow=true;b.receiveShadow=true;scene.add(b);
      const roof=new THREE.Mesh(new THREE.BoxGeometry(w+.3,.35,d+.3),new THREE.MeshStandardMaterial({color:0x171d29,roughness:.8}));
      roof.position.set(x,h+.1,z);scene.add(roof);
      // Window strips on the street-facing side
      for(let y=4;y<h-2;y+=5){
        const win=new THREE.Mesh(new THREE.BoxGeometry(w*.72,.65,.08),windowMat);
        win.position.set(x,y,z+d/2+.05);scene.add(win);
      }
      if(Math.random()>.68){
        const sign=new THREE.Mesh(new THREE.BoxGeometry(w*.7,1.1,.22),neonMat);
        sign.position.set(x,Math.min(h-3,9),z+d/2+.2);scene.add(sign);
      }
    }
  }

  // Distant skyline and hills
  const hillMat = new THREE.MeshStandardMaterial({color:0x536578,roughness:1});
  for(let i=0;i<18;i++){
    const hill=new THREE.Mesh(new THREE.ConeGeometry(35+Math.random()*35,35+Math.random()*50,7),hillMat);
    hill.position.set((Math.random()-.5)*700,12,-300-Math.random()*250);hill.rotation.y=Math.random()*2;scene.add(hill);
  }

  // Player car: custom low-poly sports coupe with glossy paint
  const car = new THREE.Group();
  const paint = new THREE.MeshStandardMaterial({color:0xc7ff35,metalness:.72,roughness:.24});
  const dark = new THREE.MeshStandardMaterial({color:0x10151c,metalness:.55,roughness:.28});
  const glass = new THREE.MeshStandardMaterial({color:0x14283a,metalness:.45,roughness:.12});
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.25,.58,4.25),paint);
  body.position.y=.72;body.castShadow=true;car.add(body);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.65,.72,2.05),glass);
  cabin.position.set(0,1.32,-.22);cabin.castShadow=true;car.add(cabin);
  const hood = new THREE.Mesh(new THREE.BoxGeometry(2.12,.18,1.05),paint);hood.position.set(0,1.03,1.35);car.add(hood);
  const bumper = new THREE.Mesh(new THREE.BoxGeometry(2.2,.22,.18),dark);bumper.position.set(0,.48,2.15);car.add(bumper);
  for(const x of [-1,1]) for(const z of [-1.35,1.35]){
    const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.43,.43,.28,20),dark);
    wheel.rotation.z=Math.PI/2;wheel.position.set(x*1.12,.48,z);wheel.castShadow=true;car.add(wheel);
    const rim=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.3,16),new THREE.MeshStandardMaterial({color:0xb8c0c8,metalness:.85,roughness:.2}));
    rim.rotation.z=Math.PI/2;rim.position.set(x*1.13,.48,z);car.add(rim);
  }
  const headlightMat=new THREE.MeshStandardMaterial({color:0xe7f5ff,emissive:0x9ccfff,emissiveIntensity:2});
  for(const x of [-.72,.72]){const lamp=new THREE.Mesh(new THREE.BoxGeometry(.48,.15,.06),headlightMat);lamp.position.set(x,.83,2.14);car.add(lamp);}
  car.position.set(0,0,0);scene.add(car);

  // Parked traffic for a little city life
  const trafficMat = [0xd64b50,0x2866a8,0xdddddd,0x272b32].map(c=>new THREE.MeshStandardMaterial({color:c,metalness:.5,roughness:.35}));
  for(let i=0;i<18;i++){
    const t=new THREE.Group();const m=new THREE.Mesh(new THREE.BoxGeometry(1.9,.65,3.7),trafficMat[i%trafficMat.length]);m.position.y=.55;m.castShadow=true;t.add(m);
    const top=new THREE.Mesh(new THREE.BoxGeometry(1.45,.55,1.8),glass);top.position.set(0,1.08,-.2);t.add(top);
    const side=i%2?1:-1;t.position.set(side*(11+Math.random()*2),0,-140+Math.random()*280);t.rotation.y=side>0?Math.PI/2:-Math.PI/2;scene.add(t);
  }

  const keys = new Set();
  const keyMap = {w:'ArrowUp',s:'ArrowDown',a:'ArrowLeft',d:'ArrowRight', ' ':'Space'};
  addEventListener('keydown',e=>{const k=keyMap[e.key.toLowerCase()]||e.key;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(k)){keys.add(k);e.preventDefault();}if(e.key.toLowerCase()==='c') cameraMode=(cameraMode+1)%3;});
  addEventListener('keyup',e=>{const k=keyMap[e.key.toLowerCase()]||e.key;keys.delete(k);});
  document.querySelectorAll('[data-key]').forEach(btn=>{
    const k=btn.dataset.key;
    btn.addEventListener('pointerdown',e=>{e.preventDefault();keys.add(k);btn.setPointerCapture(e.pointerId);});
    const release=()=>keys.delete(k);
    btn.addEventListener('pointerup',release);btn.addEventListener('pointercancel',release);btn.addEventListener('lostpointercapture',release);
  });

  let speed=0, heading=0, cameraMode=0, last=performance.now();
  const speedLabel=document.querySelector('#speed');
  const cameraOffset=new THREE.Vector3();
  const desiredCamera=new THREE.Vector3();
  const clock=new THREE.Clock();
  function animate(now){
    requestAnimationFrame(animate);
    const dt=Math.min((now-last)/1000,.04);last=now;
    const accelerating=keys.has('ArrowUp'), braking=keys.has('ArrowDown'), left=keys.has('ArrowLeft'), right=keys.has('ArrowRight'), handbrake=keys.has('Space');
    if(accelerating)speed+=22*dt;else if(braking)speed-=34*dt;else speed*=Math.pow(.985,dt*60);
    if(handbrake)speed*=Math.pow(.94,dt*60);
    speed=THREE.MathUtils.clamp(speed,-12,48);
    const steer=(left?1:0)-(right?1:0);
    heading+=steer*dt*(.65+Math.min(Math.abs(speed)/24,1.5))*(speed<0?-1:1);
    car.rotation.y=heading;
    car.position.x+=Math.sin(heading)*speed*dt;
    car.position.z+=Math.cos(heading)*speed*dt;
    // Keep the car inside the demo district for this first build
    car.position.x=THREE.MathUtils.clamp(car.position.x,-220,220);
    car.position.z=THREE.MathUtils.clamp(car.position.z,-220,220);
    speedLabel.textContent=String(Math.round(Math.abs(speed)*3.6)).padStart(3,'0');

    const distance=car.position.length();
    document.querySelector('#location').textContent=distance<75?'NEON CITY · DOWNTOWN':distance<170?'NEON CITY · EAST DISTRICT':'NEON CITY · OUTER STREETS';
    if(cameraMode===0){desiredCamera.set(car.position.x-Math.sin(heading)*10,6.3,car.position.z-Math.cos(heading)*10);}
    else if(cameraMode===1){desiredCamera.set(car.position.x-Math.sin(heading)*17,11,car.position.z-Math.cos(heading)*17);}
    else{desiredCamera.set(car.position.x,20,car.position.z+.1);}
    cameraOffset.lerp(desiredCamera,1-Math.pow(.001,dt));
    camera.position.copy(cameraOffset);
    const look=new THREE.Vector3(car.position.x,1.1,car.position.z);
    camera.lookAt(look);
    renderer.render(scene,camera);
  }
  camera.position.set(0,7,-12);camera.lookAt(0,0,0);
  setTimeout(()=>{loading.classList.add('hidden');ui.classList.remove('hidden');},900);
  requestAnimationFrame(animate);

  addEventListener('resize',()=>{
    camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
    renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
  });
} catch (error) {
  console.error(error);
  loading.classList.add('hidden');
  errorScreen.classList.remove('hidden');
  errorMessage.textContent=error?.message||'Your browser could not start the 3D renderer.';
}