/* WIWENTRACK v2 — 3D-сцены (three.js). Сборка: npm run build → js/scene3d.js
   track    — гоночная трасса с рекламными щитами (первый экран)
   showroom — поворотный подиум с форматами работ
   crash    — «сход с трассы» для страницы 404 */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import LOGO_URL from './logo-tex.jpg';

const RED = 0xe10600;
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOBILE = window.matchMedia('(max-width: 900px)').matches;
const FD = '"Unbounded", "Arial Black", Arial, sans-serif';
const FB = '"Manrope", "Segoe UI", Arial, sans-serif';

/* ====================================================== сцена-обвязка */
function makeStage(host, { fov = 35, maxDpr = 2, bloom = null, clear = 0x000000 } = {}) {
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
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 200);
  host.appendChild(canvas);

  // свечение ярких огней — только на компьютерах
  let composer = null;
  if (bloom && !MOBILE) {
    renderer.setClearColor(clear, 1);
    const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 });
    composer = new EffectComposer(renderer, rt);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(256, 256), bloom.strength, bloom.radius, bloom.threshold));
    composer.addPass(new OutputPass());
  }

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
    if (composer) { composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, h); }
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
    const px = new Uint8Array(w * h * 4);
    try { gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px); } catch (e) { return giveUp(); }
    let lit = 0;
    for (let i = 3; i < px.length; i += 28) if (px[i] > 8 && px[i - 3] + px[i - 2] + px[i - 1] > 45) lit++;
    if (lit > (w * h) / 7 * 0.02) { verified = true; host.classList.add('is-3d'); return; }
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
    if (composer) composer.render(dt); else renderer.render(scene, camera);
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
    set onTick(fn) { tick = fn; }, set onResize(fn) { onResize = fn; resize(); },
    kick() { start(); },
    settle(sec) { if (REDUCED && tick) { tick(sec, sec, pointer); start(); } },
  };
}

/* ====================================================== материалы и текстуры */
const redMetal = () => new THREE.MeshPhysicalMaterial({ color: RED, metalness: 0.7, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.12, emissive: 0x2a0000 });
const chrome = () => new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 1, roughness: 0.12, clearcoat: 1 });
const darkSurface = () => new THREE.MeshStandardMaterial({ color: 0x0b0b0e, metalness: 0.35, roughness: 0.55, envMapIntensity: 0.3 });
const blackMetal = () => new THREE.MeshPhysicalMaterial({ color: 0x0f0f12, metalness: 0.85, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.25 });

const TS = MOBILE ? 1 : 2;
function canvasTex(w, h, draw, repeat, scale = 1) {
  const c = document.createElement('canvas'); c.width = w * scale; c.height = h * scale;
  const g = c.getContext('2d'); g.scale(scale, scale);
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  return t;
}
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function para(g, x, y, w, h, s) { g.beginPath(); g.moveTo(x + s, y); g.lineTo(x + w, y); g.lineTo(x + w - s, y + h); g.lineTo(x, y + h); g.closePath(); }
function chromeFill(g, y0, y1) { const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, '#fff'); gr.addColorStop(.4, '#d6d6dc'); gr.addColorStop(.5, '#85858e'); gr.addColorStop(.62, '#f2f2f5'); gr.addColorStop(1, '#a9a9b1'); return gr; }

const TEX = {};
function textures() {
  if (TEX.banner) return TEX;
  TEX.banner = canvasTex(512, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#ff2a1a'); gr.addColorStop(1, '#5c0200');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 6;
    for (let i = 0; i < 14; i++) { g.beginPath(); g.moveTo(-40 + i * 50, h); g.lineTo(200 + i * 50, 0); g.stroke(); }
    g.fillStyle = '#fff'; g.font = `800 40px ${FD}`; g.fillText('СКИДКА', 40, 96);
    g.save(); g.transform(1, 0, -0.14, 1, 20, 0); g.fillStyle = chromeFill(g, 140, 300); g.font = `900 150px ${FD}`; g.fillText('-30%', 26, 290); g.restore();
    g.fillStyle = 'rgba(255,255,255,.85)'; g.font = `700 28px ${FB}`; g.fillText('на всю коллекцию', 42, 346);
    g.fillStyle = '#fff'; para(g, 40, 386, 250, 70, 16); g.fill();
    g.fillStyle = '#e10600'; g.font = `800 30px ${FD}`; g.fillText('КУПИТЬ', 82, 433);
    for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? '#fff' : '#e10600'; g.fillRect(i * 32, h - 16, 32, 16); }
  }, false, TS);
  TEX.card = canvasTex(384, 512, (g, w, h) => {
    g.fillStyle = '#0c0c0f'; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(255,255,255,.035)'; g.lineWidth = 3;
    for (let i = -30; i < 40; i++) { g.beginPath(); g.moveTo(i * 12, 0); g.lineTo(i * 12 + 300, h); g.stroke(); }
    const rg = g.createRadialGradient(w / 2, 250, 10, w / 2, 250, 200); rg.addColorStop(0, 'rgba(225,6,0,.55)'); rg.addColorStop(1, 'rgba(225,6,0,0)');
    g.fillStyle = rg; g.fillRect(0, 0, w, h);
    const bx = 150; const bg2 = g.createLinearGradient(bx, 0, bx + 84, 0); bg2.addColorStop(0, '#8f0400'); bg2.addColorStop(.45, '#ff3b30'); bg2.addColorStop(1, '#7a0300');
    g.fillStyle = chromeFill(g, 112, 152); rr(g, bx + 22, 112, 40, 42, 6); g.fill();
    g.fillStyle = bg2; rr(g, bx, 150, 84, 178, 22); g.fill();
    g.fillStyle = '#fff'; rr(g, bx + 14, 206, 56, 64, 6); g.fill();
    g.fillStyle = '#e10600'; g.font = `900 26px ${FD}`; g.textAlign = 'center'; g.fillText('W', bx + 42, 248); g.textAlign = 'left';
    g.fillStyle = '#e10600'; para(g, 20, 24, 96, 38, 10); g.fill(); g.fillStyle = '#fff'; g.font = `800 18px ${FD}`; g.fillText('ХИТ', 44, 50);
    [176, 232, 288].forEach((y) => { g.fillStyle = '#e10600'; para(g, 268, y - 14, 28, 28, 6); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.moveTo(275, y); g.lineTo(281, y + 6); g.lineTo(291, y - 6); g.stroke(); g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(304, y - 5, 56, 10); });
    g.fillStyle = '#fff'; g.font = `800 28px ${FD}`; g.fillText('НАЗВАНИЕ', 20, 392);
    g.fillStyle = 'rgba(255,255,255,.45)'; g.fillRect(20, 410, 230, 10);
    g.fillStyle = '#e10600'; para(g, 20, 438, 190, 50, 14); g.fill();
    g.fillStyle = '#fff'; g.font = `800 26px ${FD}`; g.fillText('1 990 ₽', 44, 473);
  }, false, TS);
  TEX.video = canvasTex(640, 360, (g, w, h) => {
    g.fillStyle = '#060607'; g.fillRect(0, 0, w, h);
    const rg = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, 330); rg.addColorStop(0, 'rgba(225,6,0,.5)'); rg.addColorStop(1, 'rgba(225,6,0,0)');
    g.fillStyle = rg; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(255,255,255,.1)'; g.lineWidth = 2; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(0, 40 + i * 30); g.lineTo(w, 20 + i * 30); g.stroke(); }
    g.save(); g.transform(1, 0, -0.14, 1, 24, 0); g.fillStyle = chromeFill(g, 90, 170); g.font = `900 78px ${FD}`; g.textAlign = 'center'; g.fillText('MOTION', w / 2, 168); g.restore();
    g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(40, 300, w - 80, 8);
    g.fillStyle = '#e10600'; g.fillRect(40, 300, 260, 8);
    [120, 210, 300, 430, 520].forEach((x, i) => { g.fillStyle = i % 2 ? '#fff' : '#e10600'; g.save(); g.translate(x, 268); g.rotate(Math.PI / 4); g.fillRect(-7, -7, 14, 14); g.restore(); });
  }, false, TS);
  TEX.logo = new THREE.TextureLoader().load(LOGO_URL); TEX.logo.colorSpace = THREE.SRGBColorSpace; TEX.logo.anisotropy = 8;
  TEX.kerb = canvasTex(128, 16, (g, w, h) => { g.fillStyle = '#e10600'; g.fillRect(0, 0, 64, h); g.fillStyle = '#f2f2f4'; g.fillRect(64, 0, 64, h); }, true);
  TEX.kerbV = canvasTex(16, 128, (g, w, h) => { g.fillStyle = '#d40500'; g.fillRect(0, 0, w, 64); g.fillStyle = '#cfcfd4'; g.fillRect(0, 64, w, 64); }, true);
  TEX.road = canvasTex(128, 256, (g, w, h) => {
    g.fillStyle = '#18181c'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1400; i++) { const v = 20 + Math.random() * 30; g.fillStyle = `rgba(${v},${v},${v + 4},.6)`; g.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5); }
    g.fillStyle = '#e10600'; g.fillRect(4, 0, 4, h); g.fillRect(w - 8, 0, 4, h);
    g.fillStyle = '#f4f4f6'; g.fillRect(w / 2 - 3, 0, 6, h * 0.45);
  }, true);
  TEX.glow = canvasTex(128, 256, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.fillStyle = '#ff1a0a'; g.fillRect(4, 0, 4, h); g.fillRect(w - 8, 0, 4, h); g.fillStyle = '#555'; g.fillRect(w / 2 - 3, 0, 6, h * 0.45); }, true);
  TEX.glow.colorSpace = THREE.SRGBColorSpace;
  TEX.check = canvasTex(64, 16, (g) => { for (let x = 0; x < 8; x++) for (let y = 0; y < 2; y++) { g.fillStyle = (x + y) % 2 ? '#111' : '#f4f4f6'; g.fillRect(x * 8, y * 8, 8, 8); } }, true);
  TEX.check.magFilter = THREE.NearestFilter;
  return TEX;
}
function glowSprite(size, color = 'rgba(225,6,0,1)', opacity = 0.5) {
  const t = canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, color); gr.addColorStop(.35, color.replace(/[\d.]+\)$/, '.35)')); gr.addColorStop(1, color.replace(/[\d.]+\)$/, '0)')); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending }));
  s.scale.set(size, size, 1); return s;
}
function workPanel(tex, w, h, depth = 0.08, glow = 0.55) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new RoundedBoxGeometry(w + 0.1, h + 0.1, depth, 4, 0.035), blackMetal()));
  const m = new THREE.MeshPhysicalMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: glow, roughness: 0.5, clearcoat: 0.6, clearcoatRoughness: 0.2, envMapIntensity: 0.25 });
  const f = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); f.position.z = depth / 2 + 0.002; g.add(f);
  const b = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); b.rotation.y = Math.PI; b.position.z = -depth / 2 - 0.002; g.add(b);
  const edge = new THREE.Mesh(new THREE.BoxGeometry(w + 0.12, 0.03, depth + 0.02), new THREE.MeshBasicMaterial({ color: RED }));
  edge.position.y = -(h + 0.1) / 2; g.add(edge);
  g.userData.face = m;
  return g;
}
function dust(count, spread, size = 0.04, color = 0xff3322) {
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(count * 3), spd = new Float32Array(count);
  for (let i = 0; i < count; i++) { pos[i * 3] = (Math.random() - 0.5) * spread; pos[i * 3 + 1] = Math.random() * spread * 0.4; pos[i * 3 + 2] = (Math.random() - 0.5) * spread; spd[i] = 0.1 + Math.random() * 0.3; }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const p = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending }));
  p.userData.update = (dt) => { for (let i = 0; i < count; i++) { pos[i * 3 + 1] += spd[i] * dt; if (pos[i * 3 + 1] > spread * 0.4) pos[i * 3 + 1] = 0; } geo.attributes.position.needsUpdate = true; };
  return p;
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

/* ====================================================== ТРАССА */
function trackScene(host) {
  const st = makeStage(host, { fov: 34, maxDpr: 1.75, bloom: { strength: 0.7, radius: 0.25, threshold: 1.45 }, clear: 0x030304 });
  if (!st) return;
  const { scene, camera } = st;
  const T = textures();
  scene.fog = new THREE.Fog(0x030304, 20, 48);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x220000, 0.25));
  const key = new THREE.DirectionalLight(0xffffff, 1.1); key.position.set(6, 10, 6); scene.add(key);
  const redL = new THREE.PointLight(RED, 90, 26); redL.position.set(-4, 3, 2); scene.add(redL);

  const pts = [[-6.5, 0], [-5.6, -3.4], [-2.2, -4.6], [1.4, -3.4], [4.4, -4.6], [7.2, -2.4], [7, 1.6], [3.8, 2.8], [1, 1.4], [-2, 3.8], [-5.4, 3.2]]
    .map(([x, z], i) => new THREE.Vector3(x, Math.sin(i * 1.7) * 0.25, z));
  const curve = new THREE.CatmullRomCurve3(pts, true, 'catmullrom', 0.5);

  const roadMat = new THREE.MeshStandardMaterial({ map: T.road, roughness: 0.9, metalness: 0, envMapIntensity: 0.12, emissive: 0xffffff, emissiveMap: T.glow, emissiveIntensity: MOBILE ? 1.1 : 3.2 });
  const road = ribbon(curve, 1.15, 0, roadMat, { vScale: 0.6 }); scene.add(road);
  const kerbMat = new THREE.MeshStandardMaterial({ map: T.kerbV, roughness: 0.8, envMapIntensity: 0.15, emissive: 0xffffff, emissiveMap: T.kerbV, emissiveIntensity: 0.05 });
  scene.add(ribbon(curve, 0.16, -0.66, kerbMat, { y: 0.012, vScale: 2.2 }));
  scene.add(ribbon(curve, 0.16, 0.66, kerbMat, { y: 0.012, vScale: 2.2 }));

  const ground = new THREE.Mesh(new THREE.CircleGeometry(40, 64), new THREE.MeshStandardMaterial({ color: 0x07070a, roughness: 0.9 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.45; scene.add(ground);
  const grid = new THREE.GridHelper(60, 60, 0x3a0000, 0x1a0000); grid.position.y = -0.44; scene.add(grid);

  // стартовая арка с логотипом
  const gantry = new THREE.Group();
  const p0 = curve.getPointAt(0.33), t0 = curve.getTangentAt(0.33);
  gantry.position.copy(p0); gantry.lookAt(p0.clone().add(t0));
  [-1, 1].forEach((s) => { const pil = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.7, 0.16), blackMetal()); pil.position.set(s * 1.05, 0.85, 0); gantry.add(pil); });
  const beam = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.5, 0.18), blackMetal()); beam.position.y = 1.75; gantry.add(beam);
  const chk = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.14), new THREE.MeshBasicMaterial({ map: T.check, side: THREE.DoubleSide })); T.check.repeat.set(6, 1);
  chk.position.set(0, 1.46, 0.1); gantry.add(chk);
  const logoBoard = workPanel(T.logo, 0.9, 0.9, 0.08, 0.7); logoBoard.position.set(0, 2.5, 0); gantry.add(logoBoard);
  const beamLight = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.06, 0.2), new THREE.MeshBasicMaterial({ color: 0xff2a1a })); beamLight.position.set(0, 2.02, 0); gantry.add(beamLight);
  scene.add(gantry);

  // рекламные щиты с работами вдоль трассы
  const boards = [[T.banner, 1.5, 1.5, 0.16, 1], [T.card, 1.2, 1.6, 0.5, -1], [T.video, 2.1, 1.18, 0.72, 1]];
  const center = new THREE.Vector3(0.6, 0, -0.6);
  const CAM_A = 1.3, CAM_R = 14;
  const camMean = new THREE.Vector3(center.x + Math.sin(CAM_A) * CAM_R, 0, center.z + Math.cos(CAM_A) * CAM_R);
  boards.forEach(([tex, w, h, u, side]) => {
    const p = curve.getPointAt(u), t = curve.getTangentAt(u);
    const s = new THREE.Vector3().crossVectors(t, new THREE.Vector3(0, 1, 0)).normalize().multiplyScalar(side * 1.6);
    const b = new THREE.Group(), panel = workPanel(tex, w, h); panel.position.y = 0.9 + h / 2; b.add(panel);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.9 + 0.05, 12), blackMetal()); pole.position.y = 0.45; b.add(pole);
    b.position.copy(p).add(s);
    b.lookAt(camMean.x, b.position.y, camMean.z); // щит смотрит лицом в сторону камеры
    scene.add(b);
  });

  // световые следы машин
  const trails = [];
  const N = 46;
  for (let k = 0; k < 8; k++) {
    const head = k % 2 === 0;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array((N + 1) * 2 * 3), col = new Float32Array((N + 1) * 2 * 3), idx = [];
    for (let i = 0; i < N; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.setIndex(idx);
    const c = new THREE.Color(head ? 0xffffff : 0xff1a0a).multiplyScalar(MOBILE ? 1 : 2.6);
    for (let i = 0; i <= N; i++) { const f = Math.pow(1 - i / N, 1.6); for (let j = 0; j < 2; j++) { col.set([c.r * f, c.g * f, c.b * f], (i * 2 + j) * 3); } }
    const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    mesh.frustumCulled = false; scene.add(mesh);
    const spark = glowSprite(0.55, head ? 'rgba(255,255,255,1)' : 'rgba(255,40,20,1)', 0.9); scene.add(spark);
    trails.push({ mesh, pos, spark, s: k / 8, v: 0.045 + (k % 3) * 0.012, lane: (k % 2 ? 0.27 : -0.27), len: 0.085 });
  }
  const up = new THREE.Vector3(0, 1, 0), tmpP = new THREE.Vector3(), tmpT = new THREE.Vector3(), side = new THREE.Vector3();
  function updateTrail(tr) {
    for (let i = 0; i <= N; i++) {
      let u = tr.s - (i / N) * tr.len; u -= Math.floor(u);
      curve.getPointAt(u, tmpP); curve.getTangentAt(u, tmpT);
      side.crossVectors(tmpT, up).normalize();
      const w = 0.05 * (1 - i / N) + 0.008;
      const cx = tmpP.x + side.x * tr.lane, cz = tmpP.z + side.z * tr.lane, cy = tmpP.y + 0.06;
      tr.pos.set([cx - side.x * w, cy, cz - side.z * w, cx + side.x * w, cy, cz + side.z * w], i * 6);
      if (i === 0) tr.spark.position.set(cx, cy + 0.03, cz);
    }
    tr.mesh.geometry.attributes.position.needsUpdate = true;
  }
  // фонари вдоль трассы
  const lampMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xfff3e6).multiplyScalar(MOBILE ? 1 : 4) });
  const lampGlow = [];
  [0.06, 0.27, 0.41, 0.6, 0.86, 0.95].forEach((u, i) => {
    const p = curve.getPointAt(u), t = curve.getTangentAt(u);
    const sd = new THREE.Vector3().crossVectors(t, new THREE.Vector3(0, 1, 0)).normalize().multiplyScalar(i % 2 ? 1.05 : -1.05);
    const lamp = new THREE.Group(); lamp.position.copy(p).add(sd);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 1.35, 8), blackMetal()); pole.position.y = 0.67; lamp.add(pole);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.04, 0.04), blackMetal()); arm.position.set(0, 1.33, 0); lamp.add(arm);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 0.1), lampMat); head.position.set(0, 1.3, 0); lamp.add(head);
    lamp.lookAt(p.x, lamp.position.y, p.z); arm.position.z = 0; arm.rotation.y = Math.PI / 2; head.position.z = 0.15; arm.position.z = 0.08;
    const gl = glowSprite(0.9, 'rgba(255,236,214,1)', 0.55); gl.position.set(0, 1.28, 0.15); lamp.add(gl); lampGlow.push(gl);
    scene.add(lamp);
  });
  const specks = dust(160, 22, 0.05); scene.add(specks);
  const tmpW = new THREE.Vector3();

  let off = { x: 0, y: 0 };
  st.onResize = (w, h) => {
    const portrait = w / h < 1.05;
    camera.fov = portrait ? 48 : 34;
    off = portrait ? { x: 0, y: h * 0.2 } : { x: -w * 0.19, y: h * 0.04 };
    camera.setViewOffset(w, h, off.x, off.y, w, h);
    camera.updateProjectionMatrix();
  };
  st.onTick = (t, dt, p) => {
    const a = CAM_A + Math.sin(t * 0.08) * 0.3 + p.x * 0.22;
    camera.position.set(center.x + Math.sin(a) * CAM_R, 6.6 - p.y * 1.1, center.z + Math.cos(a) * CAM_R);
    camera.lookAt(center.x, -0.2, center.z);
    trails.forEach((tr) => { tr.s = (tr.s + tr.v * dt) % 1; updateTrail(tr); });
    beamLight.material.color.setRGB(2.6 + Math.sin(t * 6) * 0.5, 0.12, 0.05);
    logoBoard.getWorldPosition(tmpW); logoBoard.lookAt(camera.position.x, tmpW.y, camera.position.z);
    redL.intensity = 80 + Math.sin(t * 2) * 15;
    lampGlow.forEach((g, i) => { g.material.opacity = 0.5 + Math.sin(t * 3 + i * 2) * 0.05; });
    specks.userData.update(dt);
  };
  st.settle(3);
}

/* ====================================================== ПОДИУМ */
function showroomScene(host) {
  const st = makeStage(host, { fov: 32 });
  if (!st) return;
  const { scene, camera } = st;
  const T = textures();
  camera.position.set(0, 2.4, 8.6); camera.lookAt(0, 1.15, 0);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x200000, 0.35));
  const spot = new THREE.SpotLight(0xffffff, 70, 20, 0.5, 0.6); spot.position.set(0, 7, 4); spot.target.position.set(0, 1, 0); scene.add(spot, spot.target);
  const redL = new THREE.PointLight(RED, 60, 14); redL.position.set(-3, 1, 2); scene.add(redL);
  const floorGlow = glowSprite(7, 'rgba(225,6,0,1)', 0.45); floorGlow.position.set(0, 0.2, -0.5); scene.add(floorGlow);

  const podium = new THREE.Group(); scene.add(podium);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.85, 0.32, 96), darkSurface()); base.position.y = 0.16; podium.add(base);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.72, 0.035, 12, 160), new THREE.MeshBasicMaterial({ color: 0xff2a1a })); ring.rotation.x = Math.PI / 2; ring.position.y = 0.33; podium.add(ring);
  const kerb = new THREE.Mesh(new THREE.CylinderGeometry(2.86, 2.86, 0.1, 96, 1, true), new THREE.MeshStandardMaterial({ map: T.kerb, roughness: 0.8, envMapIntensity: 0.2, emissive: 0xffffff, emissiveMap: T.kerb, emissiveIntensity: 0.15, side: THREE.DoubleSide }));
  T.kerb.repeat.set(24, 1); kerb.position.y = 0.06; kerb.visible = false;

  const turn = new THREE.Group(); turn.position.y = 0.33; podium.add(turn);
  const specs = [[T.banner, 1.55, 1.55], [T.card, 1.25, 1.67], [T.video, 2.05, 1.15]];
  const panels = [];
  specs.forEach(([tex, w, h], i) => {
    const a = (i / 3) * Math.PI * 2;
    const pnl = workPanel(tex, w, h); pnl.position.set(Math.sin(a) * 1.25, h / 2 + 0.12, Math.cos(a) * 1.25); pnl.rotation.y = a;
    turn.add(pnl); panels.push(pnl);
  });


  let target = 0, current = 0, idx = 0, lastUser = -99, time = 0, drag = null;
  let push = 0;
  const snap = (i) => { push = 1; idx = ((i % 3) + 3) % 3; const step = -Math.PI * 2 / 3; const k = Math.round((current - idx * step) / (Math.PI * 2)); target = idx * step + k * Math.PI * 2; st.kick(); };
  document.addEventListener('ww:format', (e) => { lastUser = time; snap(e.detail.index); });
  host.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, c: current }; host.setPointerCapture(e.pointerId); lastUser = time; });
  host.addEventListener('pointermove', (e) => { if (!drag) return; current = target = drag.c + (e.clientX - drag.x) * 0.01; st.kick(); });
  const release = () => {
    if (!drag) return; drag = null; lastUser = time;
    const step = -Math.PI * 2 / 3; const i = Math.round(current / step);
    snap(i); document.dispatchEvent(new CustomEvent('ww:format-scene', { detail: { index: idx } }));
  };
  host.addEventListener('pointerup', release); host.addEventListener('pointercancel', release);
  host.style.cursor = 'grab'; host.style.touchAction = 'pan-y';

  let autoAt = 5;
  st.onTick = (t, dt, p) => {
    time = t;
    if (!drag && !REDUCED && t - lastUser > 9 && t > autoAt) {
      autoAt = t + 5; snap(idx + 1);
      document.dispatchEvent(new CustomEvent('ww:format-scene', { detail: { index: idx } }));
    }
    if (!drag) current += (target - current) * Math.min(1, dt * 4);
    turn.rotation.y = current;
    podium.rotation.y = p.x * 0.12;
    push *= Math.exp(-dt * 1.6);
    camera.position.y = 2.4 - p.y * 0.3;
    camera.position.z = 8.6 - Math.sin(Math.min(push, 1) * Math.PI) * 0.45;
    spot.position.x = Math.sin(t * 0.5) * 2.2;
    panels.forEach((pn, i) => { const f = pn.userData.face; f.emissiveIntensity += ((i === idx ? 0.85 : 0.3) - f.emissiveIntensity) * Math.min(1, dt * 4); });
    camera.lookAt(0, 1.15, 0);
    ring.material.color.setHSL(0, 1, 0.48 + Math.sin(t * 3) * 0.06);
  };
  st.settle(1);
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
const SCENES = { track: trackScene, showroom: showroomScene, crash: crashScene };
function fontsReady() {
  if (!document.fonts || !document.fonts.load) return Promise.resolve();
  const wait = Promise.all([document.fonts.load(`800 40px ${FD}`), document.fonts.load(`900 40px ${FD}`), document.fonts.load(`700 28px ${FB}`)]).catch(() => { });
  return Promise.race([wait, new Promise((r) => setTimeout(r, 1500))]);
}
function init() {
  fontsReady().then(() => {
    document.querySelectorAll('[data-scene]').forEach((host) => {
      const fn = SCENES[host.dataset.scene];
      if (fn) { try { fn(host); } catch (e) { console.warn('3D scene failed', e); host.classList.remove('is-3d'); const c = host.querySelector('canvas'); if (c) c.remove(); } }
    });
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
