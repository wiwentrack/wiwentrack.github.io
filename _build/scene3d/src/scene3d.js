/* WIWENTRACK — 3D-сцена страницы 404 «сход с трассы» (three.js). Сборка: npm run build → js/scene3d.js */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const RED = 0xe10600;
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOBILE = window.matchMedia('(max-width: 900px)').matches;

/* ====================================================== сцена-обвязка */
function makeStage(host, { fov = 35, maxDpr = 2 } = {}) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) { return null; }
  if (!renderer.getContext()) return null;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MOBILE ? 1.5 : maxDpr));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 200);
  host.appendChild(canvas);

  // курсор отслеживаем по всему окну: на первом экране сцена лежит под текстом
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener('pointermove', (e) => {
    const r = host.getBoundingClientRect();
    if (e.clientY < r.top || e.clientY > r.bottom) return;
    pointer.tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
    pointer.ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
  }, { passive: true });

  let onResize = null;
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    if (onResize) onResize(w, h); else camera.updateProjectionMatrix();
    start(); // смена размера стирает холст — рисуем новый кадр
  }
  new ResizeObserver(resize).observe(canvas);

  // показываем 3D только после проверки, что кадр действительно нарисован
  let verified = false, failed = false, tries = 0;
  const gl = renderer.getContext();
  function verify() {
    const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight;
    if (w < 8 || h < 8) return;
    tries++;
    // шесть строк пикселей вместо всего кадра: полный кадр — это десятки мегабайт и рывок на старте
    const row = new Uint8Array(w * 4);
    let lit = 0;
    try {
      for (let k = 1; k <= 6; k++) {
        gl.readPixels(0, Math.floor((h * k) / 7), w, 1, gl.RGBA, gl.UNSIGNED_BYTE, row);
        for (let i = 3; i < row.length; i += 16) if (row[i] > 8 && row[i - 3] + row[i - 2] + row[i - 1] > 45) lit++;
      }
    } catch (e) { return giveUp(); }
    if (lit > (w * 6) / 4 * 0.02) { verified = true; host.classList.add('is-3d'); return; }
    if (tries >= 40) giveUp();
  }
  function giveUp() {
    failed = true; visible = false;
    if (raf) cancelAnimationFrame(raf);
    host.classList.remove('is-3d'); canvas.remove();
    try { renderer.dispose(); } catch (e) { }
  }
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); giveUp(); });

  let visible = true, raf = 0, tick = null, last = performance.now(), elapsed = 0;
  function loop(now) {
    raf = 0;
    if (failed) return;
    const dt = Math.max(0, Math.min((now - last) / 1000, 0.05)); last = now; elapsed += dt;
    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;
    if (tick) tick(elapsed, dt, pointer);
    renderer.render(scene, camera);
    if (!verified) verify();
    if (failed) return;
    if ((visible && !REDUCED) || (!verified && tries < 40)) raf = requestAnimationFrame(loop);
  }
  function start() { if (!raf && !failed) { last = performance.now(); raf = requestAnimationFrame(loop); } }
  new IntersectionObserver((en) => { visible = en[0].isIntersecting; if (visible) start(); }).observe(host);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && visible) start(); });

  resize(); start();
  return {
    scene, camera, renderer, host, canvas,
    set onTick(fn) { tick = fn; },
    set onResize(fn) { onResize = fn; resize(); },
    kick() { start(); },
    settle(sec) { if (REDUCED && tick) { tick(sec, sec, pointer); start(); } },
  };
}

/* ====================================================== материалы и текстуры */
const redMetal = () => new THREE.MeshPhysicalMaterial({ color: RED, metalness: 0.7, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.12, emissive: 0x2a0000 });
const chrome = () => new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 1, roughness: 0.12, clearcoat: 1 });

function canvasTex(w, h, draw, repeat, scale = 1) {
  const c = document.createElement('canvas'); c.width = w * scale; c.height = h * scale;
  const g = c.getContext('2d'); g.scale(scale, scale);
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  return t;
}

const TEX = {};
function textures() {
  if (TEX.road) return TEX;
  TEX.kerbV = canvasTex(16, 128, (g, w, h) => { g.fillStyle = '#d40500'; g.fillRect(0, 0, w, 64); g.fillStyle = '#cfcfd4'; g.fillRect(0, 64, w, 64); }, true);
  TEX.road = canvasTex(128, 256, (g, w, h) => {
    g.fillStyle = '#18181c'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1400; i++) { const v = 20 + Math.random() * 30; g.fillStyle = `rgba(${v},${v},${v + 4},.6)`; g.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5); }
    g.fillStyle = '#e10600'; g.fillRect(4, 0, 4, h); g.fillRect(w - 8, 0, 4, h);
    g.fillStyle = '#f4f4f6'; g.fillRect(w / 2 - 3, 0, 6, h * 0.45);
  }, true);
  TEX.glow = canvasTex(128, 256, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.fillStyle = '#ff1a0a'; g.fillRect(4, 0, 4, h); g.fillRect(w - 8, 0, 4, h); g.fillStyle = '#555'; g.fillRect(w / 2 - 3, 0, 6, h * 0.45); }, true);
  TEX.glow.colorSpace = THREE.SRGBColorSpace;
  return TEX;
}
function glowSprite(size, color = 'rgba(225,6,0,1)', opacity = 0.5) {
  const t = canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, color); gr.addColorStop(.35, color.replace(/[\d.]+\)$/, '.35)')); gr.addColorStop(1, color.replace(/[\d.]+\)$/, '0)')); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending }));
  s.scale.set(size, size, 1); return s;
}
/* Лента вдоль кривой: ширина w, смещение от оси off, v-координата — по длине */
function ribbon(curve, w, off, mat, { segs = 600, y = 0, vScale = 1 } = {}) {
  const len = curve.getLength(), pos = [], uv = [], idx = [], up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i <= segs; i++) {
    const u = i / segs, p = curve.getPointAt(u % 1), t = curve.getTangentAt(u % 1);
    const side = new THREE.Vector3().crossVectors(t, up).normalize();
    const a = p.clone().addScaledVector(side, off - w / 2), b = p.clone().addScaledVector(side, off + w / 2);
    pos.push(a.x, a.y + y, a.z, b.x, b.y + y, b.z);
    const v = u * len * vScale; uv.push(0, v, 1, v);
    if (i < segs) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return new THREE.Mesh(g, mat);
}

/* ====================================================== 404: сход с трассы */
function digitShape(ch) {
  const s = new THREE.Shape();
  if (ch === '0') {
    rrPath(s, -0.75, -1.1, 1.5, 2.2, 0.7);
    const hole = new THREE.Path(); rrPath(hole, -0.32, -0.62, 0.64, 1.24, 0.3, true); s.holes.push(hole);
  } else {
    s.moveTo(0.15, 1.1); s.lineTo(0.62, 1.1); s.lineTo(0.62, -0.08); s.lineTo(0.85, -0.08); s.lineTo(0.85, -0.5);
    s.lineTo(0.62, -0.5); s.lineTo(0.62, -1.1); s.lineTo(0.12, -1.1); s.lineTo(0.12, -0.5); s.lineTo(-0.85, -0.5); s.lineTo(-0.85, -0.12); s.closePath();
    const h = new THREE.Path(); h.moveTo(0.12, -0.08); h.lineTo(0.12, 0.55); h.lineTo(-0.36, -0.08); h.closePath(); s.holes.push(h);
  }
  return s;
}
function rrPath(p, x, y, w, h, r, rev) {
  if (!rev) { p.moveTo(x + r, y); p.lineTo(x + w - r, y); p.quadraticCurveTo(x + w, y, x + w, y + r); p.lineTo(x + w, y + h - r); p.quadraticCurveTo(x + w, y + h, x + w - r, y + h); p.lineTo(x + r, y + h); p.quadraticCurveTo(x, y + h, x, y + h - r); p.lineTo(x, y + r); p.quadraticCurveTo(x, y, x + r, y); }
  else { p.moveTo(x + r, y); p.quadraticCurveTo(x, y, x, y + r); p.lineTo(x, y + h - r); p.quadraticCurveTo(x, y + h, x + r, y + h); p.lineTo(x + w - r, y + h); p.quadraticCurveTo(x + w, y + h, x + w, y + h - r); p.lineTo(x + w, y + r); p.quadraticCurveTo(x + w, y, x + w - r, y); p.lineTo(x + r, y); }
}
function cone() {
  const g = new THREE.Group();
  const orange = new THREE.MeshPhysicalMaterial({ color: RED, roughness: 0.4, clearcoat: 0.6 });
  const white = new THREE.MeshPhysicalMaterial({ color: 0xf4f4f6, roughness: 0.4 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.28, 0.8, 32, 1, true), orange); body.position.y = 0.45; g.add(body);
  [0.3, 0.55].forEach((y) => { const r = 0.28 - (y - 0.05) * 0.29; const band = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.035, r + 0.005, 0.1, 32, 1, true), white); band.position.y = y; g.add(band); });
  const foot = new THREE.Mesh(new RoundedBoxGeometry(0.7, 0.07, 0.7, 3, 0.03), orange); foot.position.y = 0.035; g.add(foot);
  return g;
}
function crashScene(host) {
  const st = makeStage(host, { fov: 30 });
  if (!st) return;
  const { scene, camera } = st;
  const T = textures();
  scene.add(new THREE.HemisphereLight(0xffffff, 0x220000, 0.7));
  const key = new THREE.DirectionalLight(0xffffff, 1.8); key.position.set(4, 8, 6); scene.add(key);
  const redL = new THREE.PointLight(RED, 70, 16); redL.position.set(-3, 2, 3); scene.add(redL);

  const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(-9, 0, 2), new THREE.Vector3(-3, 0, 0.6), new THREE.Vector3(3, 0, -0.6), new THREE.Vector3(9, 0, -2)]);
  const road = ribbon(curve, 1.6, 0, new THREE.MeshStandardMaterial({ map: T.road, roughness: 0.9, envMapIntensity: 0.12, emissive: 0xffffff, emissiveMap: T.glow, emissiveIntensity: 1 }), { segs: 80, vScale: 0.5 });
  road.position.set(0, -1.3, 0.8); scene.add(road);
  const kerbMat = new THREE.MeshStandardMaterial({ map: T.kerbV, roughness: 0.8, envMapIntensity: 0.15, emissive: 0xffffff, emissiveMap: T.kerbV, emissiveIntensity: 0.05 });
  [-0.9, 0.9].forEach((o) => { const k = ribbon(curve, 0.2, o, kerbMat, { segs: 80, y: 0.01, vScale: 2 }); k.position.copy(road.position); scene.add(k); });
  // следы торможения
  const skidMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.75 });
  const skid = new THREE.CatmullRomCurve3([new THREE.Vector3(-6, 0, 1.2), new THREE.Vector3(-3, 0, 0.9), new THREE.Vector3(-0.8, 0, 1.6), new THREE.Vector3(0.6, 0, 2.8)]);
  [-0.18, 0.18].forEach((o) => { const s = ribbon(skid, 0.12, o, skidMat, { segs: 60, y: 0.02 }); s.position.copy(road.position); scene.add(s); });

  const digits = ['4', '0', '4'].map((ch, i) => {
    const g = new THREE.ExtrudeGeometry(digitShape(ch), { depth: 0.55, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.05, bevelSegments: 4, curveSegments: 24 });
    g.center();
    const m = new THREE.Mesh(g, i === 1 ? chrome() : redMetal());
    m.position.set((i - 1) * 2.05, 0.2, 0); scene.add(m); return m;
  });
  const cones = [[-3.4, -1.3, 1.6, 0], [3.3, -1.3, 1.2, 0], [1.3, -1.12, 2.6, 1]].map(([x, y, z, fallen]) => {
    const c = cone(); c.position.set(x, y, z); if (fallen) { c.rotation.set(0, 0.7, Math.PI / 2.1); c.position.y = -1.0; } c.scale.setScalar(0.9); scene.add(c); return c;
  });

  // дымок у сбитого конуса
  const smokeTex = canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(200,200,210,.55)'); gr.addColorStop(1, 'rgba(200,200,210,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
  const puffs = Array.from({ length: 7 }, (_, i) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeTex, transparent: true, depthWrite: false, opacity: 0 })); sp.userData.o = i / 7; scene.add(sp); return sp; });
  scene.add(glowSprite(5.5, 'rgba(225,6,0,1)', 0.35));

  let glitch = 0;
  st.onTick = (t, dt, p) => {
    camera.position.set(Math.sin(t * 0.2) * 1.2 + p.x * 1.4, 1.6 - p.y * 0.6, 10);
    camera.lookAt(0, -0.3, 0);
    if (!REDUCED && Math.random() < 0.006) glitch = 0.16;
    glitch = Math.max(glitch - dt, 0);
    digits.forEach((d, i) => {
      d.position.y = 0.2 + Math.sin(t * 1.3 + i * 1.2) * 0.15;
      d.rotation.y = Math.sin(t * 0.7 + i) * 0.3;
      d.rotation.z = i === 2 ? -0.12 + Math.sin(t) * 0.03 : 0;
      d.position.x = (i - 1) * 2.05 + (glitch ? (Math.random() - 0.5) * 0.25 : 0);
    });
    cones[2].rotation.y = 0.7 + Math.sin(t * 0.9) * 0.05;
    puffs.forEach((sp) => { const k = (t * 0.22 + sp.userData.o) % 1; sp.position.set(1.3 + k * 0.6 + Math.sin(k * 6 + sp.userData.o * 9) * 0.15, -1.0 + k * 1.6, 2.4); sp.scale.setScalar(0.4 + k * 1.3); sp.material.opacity = Math.sin(k * Math.PI) * 0.35; });
  };
  st.settle(1);
}


/* ====================================================== запуск */
document.querySelectorAll('[data-scene="crash"]').forEach((host) => {
  try { crashScene(host); } catch (e) {
    console.warn('3D scene failed', e);
    host.classList.remove('is-3d'); const c = host.querySelector('canvas'); if (c) c.remove();
  }
});
