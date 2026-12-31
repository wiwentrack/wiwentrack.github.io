/* Wiwentrack — живой показ на первом экране.
   Комната — готовая картинка из Blender, предметы — настоящее 3D поверх неё, снятое той же камерой (studio/cams.json).
   Разметка лежит в index.html: [data-stage], внутри .pin, [data-side], [data-knob]. Состоянием (какая услуга выбрана) управляет js/main.js. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import cams from '../../studio/cams.json';

const RAD = Math.PI / 180, TAU = Math.PI * 2;
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)');
const TALL = matchMedia('(max-aspect-ratio: 4/5)');
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const mix = (a, b, t) => a + (b - a) * t;
const damp = (x, to, speed, dt) => mix(x, to, 1 - Math.exp(-speed * dt));
const soft = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const wrap = (a) => a - TAU * Math.round(a / TAU);
const V = (x, y, z) => new THREE.Vector3(x, z, -y); // оси Blender → оси three.js

/* ---------- места: центр, левая и правая тумбы, две невидимые кулисы ---------- */
const S = cams.side, D = cams.disc;
const SLOTS = {
  0: { at: V(0, 0, D.z), scale: 1, yaw: -16 * RAD, r: D.r },
  '-1': { at: V(-S.x, S.y, S.z), scale: S.scale, yaw: 14 * RAD, r: S.r },
  1: { at: V(S.x, S.y, S.z), scale: S.scale, yaw: -14 * RAD, r: S.r },
  '-2': { at: V(-S.x - 1.5, S.y + 1.2, S.z), scale: 0.001, yaw: 60 * RAD, r: S.r },
  2: { at: V(S.x + 1.5, S.y + 1.2, S.z), scale: 0.001, yaw: -60 * RAD, r: S.r },
};
const slotOf = (j, now, n) => { const k = (j - now + n) % n; return k <= n / 2 ? k : k - n; };

/* ---------- материалы: имена те же, что в studio/exhibits.py ---------- */
function materials(tex) {
  const std = (o) => new THREE.MeshStandardMaterial(o), phy = (o) => new THREE.MeshPhysicalMaterial(o);
  const make = {
    chrome: () => std({ color: '#e3e5ea', metalness: 1, roughness: 0.15 }),
    red: () => phy({ color: '#c20a10', roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.05 }),
    redmetal: () => phy({ color: '#d40d12', metalness: 0.7, roughness: 0.24, clearcoat: 1, clearcoatRoughness: 0.05 }),
    black: () => phy({ color: '#0a0a0b', roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.06 }),
    inkplate: () => phy({ color: '#070708', roughness: 0.4, clearcoat: 0.25, clearcoatRoughness: 0.2 }),
    matte: () => std({ color: '#141416', roughness: 0.55 }),
    steel: () => std({ color: '#b9bcc1', metalness: 1, roughness: 0.26 }),
    white: () => phy({ color: '#ececec', roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.1 }),
    rubber: () => std({ color: '#c4120d', roughness: 0.5 }),
    coatblack: () => std({ color: '#0f0f11', roughness: 0.42 }),
    visor: () => phy({ color: '#5a0406', metalness: 0.9, roughness: 0.07, clearcoat: 1, clearcoatRoughness: 0.02 }),
    glass: () => std({ color: '#050506', roughness: 0.08 }),
    livery: () => phy({ map: tex('livery'), roughness: 0.24, clearcoat: 1, clearcoatRoughness: 0.04 }),
    slatepic: () => std({ map: tex('slate'), roughness: 0.5 }),
    stripes: () => phy({ map: tex('stripes'), roughness: 0.3, clearcoat: 0.8 }),
    stripes2: () => phy({ map: tex('stripes2'), roughness: 0.3, clearcoat: 0.8 }),
    engraving: () => std({ color: '#d9dbe0', metalness: 1, roughness: 0.3, alphaMap: tex('engrave', false), alphaTest: 0.5 }),
    screen: () => std({ color: '#000', emissive: '#fff', emissiveMap: tex('screen'), roughness: 0.22, envMapIntensity: 0.5 }),
    phone: () => std({ color: '#000', emissive: '#fff', emissiveMap: tex('phone'), roughness: 0.22, envMapIntensity: 0.5 }),
  };
  [3, 2, 1].forEach((n, i) => { make[`cardpic${i + 1}`] = () => phy({ map: tex(`card${n}`), roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.05 }); });
  const got = {};
  return (name) => got[name] || (got[name] = (make[name] || make.matte)());
}

/* отражение в лаке круга: перевёрнутая копия, видна только внутри круга и бледнеет с высотой */
function mirrored(m, u) {
  const c = m.clone(); c.blending = THREE.NoBlending;
  c.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWw;').replace('#include <project_vertex>', '#include <project_vertex>\nvWw = (modelMatrix * vec4(transformed, 1.)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWw; uniform vec4 uDisc; uniform float uShow;')
      .replace('#include <dithering_fragment>', `#include <dithering_fragment>
      vec3 ray = vWw - cameraPosition; vec3 hit = cameraPosition + ray * ((uDisc.y - cameraPosition.y) / ray.y);
      if (vWw.y > uDisc.y || distance(hit.xz, uDisc.xz) > uDisc.w * .985) discard;
      float k = uShow * mix(.1, .62, pow(1. - abs(normalize(ray).y), 3.)) * exp((vWw.y - uDisc.y) * .75); gl_FragColor = vec4(gl_FragColor.rgb * k, k);`);
  };
  return c;
}

/* ---------- кадры: идут, только пока показ на экране; медленный телефон получает картинку полегче ---------- */
function player(host, frame, quality) {
  let last = 0, raf = 0, step = 1 / 60, skip = 14, level = 0, before = 0, capped = false, took = [], since = 0;
  const me = { on: true, dead: false, go() { if (!raf && !me.dead) { last = performance.now(); raf = requestAnimationFrame(tick); } } };
  function set(l) { level = l; skip = 14; quality(l); }
  function judge(ms) {
    if (skip > 0) { skip -= Math.max(1, Math.floor(ms / 60)); took = []; since = 0; return; }
    took.push(ms); since += ms; if (took.length < 45 && (since < 1500 || took.length < 4)) return;
    const mid = took.sort((a, b) => a - b)[took.length >> 1]; took = []; since = 0;
    if (mid > 42) { if (level < 2) { before = 0; set(level + 1); } return; }
    if (capped || mid < 21) return;
    if (before && mid > before * 0.85) { capped = true; set(0); } else if (level < 2) { before = mid; set(level + 1); } else capped = true; // экономия заряда держит 30 кадров — качество тут ни при чём
  }
  function tick(now) {
    raf = 0; if (me.dead || !me.on || document.hidden) return;
    const ms = now - last; last = now; if (ms > 0 && ms < 5000) judge(ms);
    step += (clamp(ms / 1000, 0, 0.05) - step) * 0.2;
    if (frame(step) !== false) raf = requestAnimationFrame(tick);
  }
  new IntersectionObserver((e) => { me.on = e[e.length - 1].isIntersecting; if (me.on) me.go(); }).observe(host);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) me.go(); });
  return me;
}

/* ================================================================== */
async function start(host) {
  const cfg = JSON.parse(host.dataset.stage), room = host.querySelector('[data-room]'), poster = host.querySelector('[data-poster]'), canvas = host.querySelector('canvas');
  const pins = [...host.querySelectorAll('.pin')], sides = [...host.querySelectorAll('[data-side]')], knob = host.querySelector('[data-knob]'), arcs = host.querySelectorAll('[data-arc]'), grab = host.querySelector('[data-grab]');
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.setClearColor(0, 0);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, 0.5, 40);
  const sun = new THREE.DirectionalLight('#ffeeda', 5); sun.position.copy(V(-1, -0.3, 0.55)); scene.add(sun);
  const rim = new THREE.DirectionalLight('#fff4ea', 1.6); rim.position.copy(V(1.4, 2.4, 2.6)); scene.add(rim);

  const images = new THREE.TextureLoader(), max = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const tex = (n, color = true) => { const t = images.load(cfg.tex[n], () => { dirty = true; play.go(); }); t.flipY = false; t.anisotropy = max; if (color) t.colorSpace = THREE.SRGBColorSpace; return t; };
  const mat = materials(tex), shadowsTex = images.loadAsync(cfg.shadows), gltf = new GLTFLoader();
  let dirty = true, W = 1, H = 1, now = +host.dataset.now || 0, zoom = 1, zoomTo = 1, level = 0;

  /* ---------- отражения комнаты ---------- */
  async function reflections() {
    const t = await images.loadAsync(cfg.env); t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter;
    const rt = new THREE.WebGLRenderTarget(t.image.width, t.image.height, { type: THREE.HalfFloatType, depthBuffer: false });
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { t: { value: t } }, depthTest: false, toneMapped: false,
      vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: 'varying vec2 v; uniform sampler2D t; void main(){ gl_FragColor = vec4(pow(texture2D(t, v).rgb, vec3(2.2)) * 12., 1.); }' }));
    const s = new THREE.Scene(); s.add(quad); renderer.setRenderTarget(rt); renderer.render(s, new THREE.Camera()); renderer.setRenderTarget(null);
    rt.texture.mapping = THREE.EquirectangularReflectionMapping; const pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromEquirectangular(rt.texture).texture; pm.dispose(); rt.dispose(); t.dispose(); quad.geometry.dispose(); quad.material.dispose();
  }

  /* ---------- экспонаты ---------- */
  const N = cfg.models.length, items = cfg.models.map((url, i) => ({ i, url, ready: false, at: new THREE.Vector3(), scale: 0, yaw: 0, spin: 0, lift: 0, slot: 9, t: 1, from: null }));
  function place(it, slot) { const s = SLOTS[slot]; it.slot = slot; it.t = 1; it.at.copy(s.at); it.scale = s.scale; it.yaw = s.yaw; it.lift = 0; }
  async function load(it) {
    const [g, sh] = await Promise.all([gltf.loadAsync(it.url), shadowsTex]);
    const holder = new THREE.Group(), body = new THREE.Group(), flip = new THREE.Group(), twin = new THREE.Group();
    const disc = { uDisc: { value: new THREE.Vector4() }, uShow: { value: 0 } }, pairs = [], own = {};
    const model = g.scene; model.traverse((o) => { if (o.isMesh) { const m = mat(o.material.name); if (o.geometry.attributes.color) m.vertexColors = true; o.material = m; } });
    const copy = model.clone(); copy.traverse((o) => { if (o.isMesh) o.material = own[o.material.uuid] || (own[o.material.uuid] = mirrored(o.material, disc)); });
    for (const n of ['arm', 'playhead']) { const a = model.getObjectByName(n), b = copy.getObjectByName(n); if (a) { it[n] = { a, b, q: a.quaternion.clone(), x: a.position.x }; } }
    const st = sh.clone(); st.repeat.set(1 / N, 1); st.offset.set(it.i / N, 0); st.needsUpdate = true;
    const shade = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 2.3).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0, alphaMap: st, transparent: true, depthWrite: false, toneMapped: false })); shade.position.y = 0.002; shade.renderOrder = 2;
    body.add(model, shade); twin.add(copy); flip.scale.y = -1; flip.add(twin); holder.add(body, flip); scene.add(holder);
    Object.assign(it, { holder, body, twin, flip, shade, disc, pairs, ready: true, clap: 1.4 }); if (it.slot === 9) place(it, slotOf(it.i, now, N));
    renderer.compile(scene, camera); dirty = true;
  }

  /* ---------- кадрирование: место картинки задаёт CSS (.stage__pic), камера 3D встаёт точно так же ---------- */
  const rect = { x: 0, y: 0, w: 1, h: 1, cx: 0, cy: 0 }; let cam = cams.wide;
  function layout() {
    W = host.clientWidth; H = host.clientHeight; cam = TALL.matches ? cams.tall : cams.wide; SPAN = (TALL.matches ? 46 : 55) * RAD; const [iw, ih] = cam.size;
    rect.x = poster.offsetLeft; rect.y = poster.offsetTop; rect.w = poster.offsetWidth; rect.h = rect.w * ih / iw;
    camera.fov = cam.fov; camera.aspect = iw / ih; camera.position.copy(V(...cam.pos)); camera.lookAt(V(...cam.at)); camera.updateMatrixWorld();
    rect.cx = rect.x + rect.w * 0.5 + cam.shift * rect.h; rect.cy = rect.y + rect.h * 0.5; // сюда смотрит камера
    // у телефона экран маленький, а точки мелкие: картинка чётче, чтобы края предметов были ровными
    const px = Math.min(devicePixelRatio, [W * H < 420000 ? 2.25 : 2, 1.6, 1.15][level]); renderer.setPixelRatio(px); renderer.setSize(W, H, false); view(); track(); dirty = true;
  }
  const lens = { x: 0, y: 0, z: 1 };
  function view() { // приближение: одинаково для картинки и для 3D
    const z = zoom, x = rect.cx + (rect.x - rect.cx) * z + (W / 2 - rect.cx) * clamp((z - 1) / 0.5), y = rect.cy + (rect.y - rect.cy) * z + (H * 0.52 - rect.cy) * clamp((z - 1) / 0.5);
    lens.x = clamp(x, W - rect.w * z, 0); lens.y = clamp(y, H - rect.h * z, 0); lens.z = z;
    camera.setViewOffset(rect.w * z, rect.h * z, -lens.x - cam.shift * rect.h * z, -lens.y, W, H);
    host.style.setProperty('--room', `translate(${(lens.x - rect.x).toFixed(2)}px, ${(lens.y - rect.y).toFixed(2)}px) scale(${z.toFixed(4)})`);
  }
  const P = new THREE.Vector3(); const spot = (v) => { P.copy(v).project(camera); return [(P.x + 1) / 2 * W, (1 - P.y) / 2 * H]; };

  /* ---------- дуга с ручкой: лежит на полу вокруг круга ---------- */
  const R = 1.36; let SPAN = 62 * RAD; const ring = (a) => spot(V(Math.sin(a) * R, -Math.cos(a) * R, 0.01));
  function track() {
    let d = ''; for (let i = 0; i <= 40; i++) { const [x, y] = ring(mix(-SPAN, SPAN, i / 40)); d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; } arcs.forEach((a) => a.setAttribute('d', d));
    sides.forEach((b) => { const s = +b.dataset.side, c = SLOTS[s].at, a = spot(P.clone().set(c.x - 0.62, 0, c.z)), q = spot(new THREE.Vector3(c.x + 0.62, S.z + 1.05, c.z)); b.style.cssText = `left:${a[0].toFixed(1)}px;top:${q[1].toFixed(1)}px;width:${(q[0] - a[0]).toFixed(1)}px;height:${(a[1] - q[1]).toFixed(1)}px`; });
  }

  /* ---------- управление ---------- */
  const me = { drag: null, vel: 0, idle: 0, sway: 0, amp: 0, look: 0, lookTo: 0 };
  const main = () => items[now]; const wake = () => { play.go(); };
  function turnBy(a) { const it = main(); if (it.t < 1) return; it.yaw += a; me.idle = 0; wake(); }
  const knobX = (e) => { const [x0] = ring(-SPAN), [x1] = ring(SPAN); return clamp((e.clientX - host.getBoundingClientRect().left - x0) / (x1 - x0)) * 2 - 1; };
  function drag(el, kind) {
    el.addEventListener('pointerdown', (e) => { if (e.button || main().t < 1) return; me.drag = { id: e.pointerId, x: e.clientX, kind, t: e.timeStamp }; me.vel = 0; me.amp = 0; el.setPointerCapture(e.pointerId); host.classList.add('is-drag'); if (kind === 'knob') { e.preventDefault(); el.focus({ preventScroll: true }); } });
    el.addEventListener('pointermove', (e) => {
      if (!me.drag || me.drag.id !== e.pointerId || me.drag.kind !== kind) return;
      const dt = Math.max(8, e.timeStamp - me.drag.t) / 1000; let a;
      if (kind === 'knob') a = wrap(Math.asin(knobX(e) * Math.sin(SPAN)) / SPAN * Math.PI * 0.999 - wrap(main().yaw)); else a = (e.clientX - me.drag.x) / Math.min(W, 900) * 4.4;
      me.vel = mix(me.vel, a / dt, 0.35); me.drag.x = e.clientX; me.drag.t = e.timeStamp; turnBy(a); host.dispatchEvent(new CustomEvent('ww:turned'));
    });
    const end = (e) => { if (me.drag && me.drag.id === e.pointerId) { if (kind === 'knob' || e.timeStamp - me.drag.t > 90) me.vel = 0; me.drag = null; host.classList.remove('is-drag'); wake(); } };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  }
  drag(grab, 'grab'); drag(knob, 'knob');
  knob.addEventListener('keydown', (e) => { const k = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key]; if (k) { e.preventDefault(); e.stopPropagation(); me.push = (me.push || 0) + k * 15 * RAD; me.amp = 0; me.idle = 0; wake(); } else if (e.key === 'Home') { e.preventDefault(); front(); } });
  host.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') me.lookTo = ((e.clientX - host.getBoundingClientRect().left) / W - 0.5) * 14 * RAD; });
  function front() { const it = main(); me.push = wrap(SLOTS[0].yaw - it.yaw); me.vel = 0; me.amp = 0; me.idle = 0; wake(); }
  host.addEventListener('ww:go', (e) => go(e.detail.i)); host.addEventListener('ww:front', front);
  host.addEventListener('ww:spin', () => { me.push = (me.push || 0) + TAU; me.amp = 0; me.idle = 0; wake(); });
  host.addEventListener('ww:zoom', (e) => { zoomTo = e.detail.on ? (TALL.matches ? 1.28 : 1.42) : 1; if (REDUCED.matches) zoom = zoomTo; wake(); });

  function go(i) {
    if (i === now) return; now = i; me.vel = 0; me.push = 0; me.amp = 0; me.idle = 0; me.drag = null;
    items.forEach((it) => {
      if (!it.ready) { it.slot = 9; return; } const slot = slotOf(it.i, now, N); if (slot === it.slot && it.t >= 1) return;
      it.from = { at: it.at.clone(), scale: it.scale, yaw: it.yaw }; it.wasHidden = it.scale < 0.01; it.slot = slot; it.t = REDUCED.matches ? 1 : 0; it.turn = wrap(SLOTS[slot].yaw - it.yaw); if (slot === 0) it.turn += Math.sign(it.from.at.x || 1) * -Math.PI * 0.5 * (it.wasHidden ? 0 : 1) + 0; if (slot === 0) { it.yaw0 = SLOTS[0].yaw - it.turn; it.clap = 0.95; }
      if (it.t >= 1) place(it, slot);
    }); wake();
  }

  const q = new THREE.Quaternion(), Z = new THREE.Vector3(0, 0, 1); let time = 0;
  function frame(dt) {
    let moving = dirty; dirty = false; const calm = REDUCED.matches; time += dt;
    if (Math.abs(zoom - zoomTo) > 0.0005) { zoom = damp(zoom, zoomTo, 5, dt); moving = true; view(); track(); } else if (zoom !== zoomTo) { zoom = zoomTo; view(); track(); moving = true; }
    items.forEach((it) => {
      if (!it.ready) return;
      if (it.t < 1) { // перелёт на другое место
        moving = true; it.t = Math.min(1, it.t + dt / 1.05); const s = SLOTS[it.slot], e = soft(it.t), f = it.from, up = Math.sin(Math.PI * e) * (it.slot === 0 ? 0.34 : 0.62) * (Math.abs(it.slot) === 2 || it.wasHidden ? 0.2 : 1);
        it.at.lerpVectors(f.at, s.at, e); it.at.y += up; if (it.slot === 0) it.at.z += Math.sin(Math.PI * e) * 0.5; it.scale = mix(f.scale, s.scale, e); it.lift = clamp(up * 5 + Math.sin(Math.PI * e)); it.yaw = (it.slot === 0 ? it.yaw0 : f.yaw) + it.turn * e;
        if (it.t >= 1) { const y = it.yaw; place(it, it.slot); it.yaw = y; }
      }
      if (it.i === now && it.t >= 1) {
        me.idle += dt; if (me.push) { const s = me.push * (1 - Math.exp(-6 * dt)); it.yaw += s; me.push -= s; me.idle = 0; moving = true; if (Math.abs(me.push) < 0.002) me.push = 0; }
        if (!me.drag && Math.abs(me.vel) > 0.02) { it.yaw += me.vel * dt; me.vel *= Math.exp(-2.6 * dt); me.idle = 0; moving = true; }
        if (!calm && me.idle > 3.2) { me.amp = damp(me.amp, 1, 0.9, dt); me.sway += dt; it.yaw += wrap(SLOTS[0].yaw + 0.3 + Math.sin(me.sway * 0.5) * 0.42 - it.yaw) * (1 - Math.exp(-0.9 * me.amp * dt)); }
      }
      const look = it.i === now && !me.drag && !calm ? me.look : 0; it.holder.position.copy(it.at); it.holder.scale.setScalar(Math.max(it.scale, 0.001)); it.holder.visible = it.scale > 0.01;
      it.body.rotation.y = it.twin.rotation.y = it.yaw + look; const show = 1 - it.lift, s = SLOTS[it.slot]; it.shade.material.opacity = 0.62 * show * show; it.shade.visible = show > 0.02;
      it.flip.visible = show > 0.02 && level < (it.slot === 0 ? 2 : 1) && it.t >= 0.6; it.disc.uShow.value = show * show; it.disc.uDisc.value.set(s.at.x, s.at.y, s.at.z, s.r);
      if (it.playhead && !calm) { const x = it.playhead.x - 0.57 + ((time * 0.13 + 0.42) % 1) * 1.36; it.playhead.a.position.x = it.playhead.b.position.x = x - 0.0; }
      if (it.arm && it.i === now && it.t >= 1 && !calm) { it.clap -= dt; if (it.clap < -0.9) it.clap = 6; const c = it.clap > 0 ? 0 : it.clap > -0.12 ? soft(-it.clap / 0.12) : 1 - soft(clamp((-it.clap - 0.2) / 0.7)); q.setFromAxisAngle(Z, -16.5 * RAD * c); it.arm.a.quaternion.copy(it.arm.q).multiply(q); it.arm.b.quaternion.copy(it.arm.a.quaternion); }
    });
    me.look = damp(me.look, me.lookTo, 4, dt);
    renderer.render(scene, camera); overlay();
    return calm ? moving || !!me.drag || zoom !== zoomTo : true;
  }

  /* ---------- метки и ручка поверх 3D ---------- */
  const nrm = new THREE.Vector3(), pos = new THREE.Vector3(), eye = new THREE.Vector3(); pins.forEach((p) => { p.at = V(...p.dataset.at.split(',').map(Number)); p.nn = V(...p.dataset.n.split(',').map(Number)).normalize(); });
  function overlay() {
    const it = main(); if (!it.ready) return;
    pins.forEach((p) => {
      const mine = +p.dataset.ex === now && it.t >= 1; let on = false;
      if (mine) { it.body.updateWorldMatrix(true, false); pos.copy(p.at).applyMatrix4(it.body.matrixWorld); nrm.copy(p.nn).transformDirection(it.body.matrixWorld); eye.copy(camera.position).sub(pos).normalize(); on = nrm.dot(eye) > 0.3; const [x, y] = spot(pos); p.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; p.style.setProperty('--px', x.toFixed(0)); }
      if (p.on !== on) { p.on = on; p.classList.toggle('is-on', on); p.tabIndex = on ? 0 : -1; if (!on) host.dispatchEvent(new CustomEvent('ww:pin-off', { detail: { pin: p } })); }
    });
    const a = wrap(it.body.rotation.y), [x, y] = ring(clamp(a / Math.PI, -1, 1) * SPAN), deg = Math.round(a / RAD); knob.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; if (knob.deg !== deg) { knob.deg = deg; if (!me.drag || me.drag.kind === 'knob') knob.setAttribute('aria-valuenow', deg); }
  }

  const play = player(host, frame, (l) => { level = l; layout(); });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); play.dead = true; host.classList.remove('is-live'); }); // остаётся картинка
  /* ---------- запуск: сначала то, что в кадре ---------- */
  layout(); const pic = document.createElement('picture'), src = document.createElement('source'), img = new Image(), set = (a, w) => a.map((u, k) => `${u} ${w[k]}w`).join(', '); // пустая комната нужна только вместе с 3D
  src.media = '(max-aspect-ratio: 4/5)'; src.srcset = set(cfg.room.tall, [800, 1200]); src.sizes = '110vw'; img.alt = ''; img.sizes = '(min-aspect-ratio: 16/9) 100vw, 178vh'; img.srcset = set(cfg.room.wide, [1440, 2560]); pic.append(src, img); room.append(pic);
  const near = [0, 1, N - 1].map((k) => items[(now + k) % N]); await Promise.all([img.decode(), reflections(), ...near.map(load)]);
  layout(); new ResizeObserver(() => { layout(); wake(); }).observe(host); TALL.addEventListener('change', layout);
  frame(0); frame(1 / 60); requestAnimationFrame(() => { host.classList.add('is-live'); host.dispatchEvent(new CustomEvent('ww:live')); play.go(); });
  for (const it of items) if (!it.ready) { await load(it); wake(); }
  host.classList.add('is-full');
}
const host = document.querySelector('[data-stage]');
if (host) start(host).catch((e) => { host.classList.add('is-static'); console.warn('Показ остаётся картинкой:', e && e.message); });
