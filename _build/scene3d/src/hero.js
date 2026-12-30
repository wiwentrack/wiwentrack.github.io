/* WIWENTRACK — первый экран: логотип из трёх слоёв в потоке карточек, поверх — направляющие дизайнера.
   Сборка: npm run build → js/hero3d.js. Загружается последней; до этого видна картинка img/hero-poster.webp. */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { BokehPass } from 'three/examples/jsm/postprocessing/BokehPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import CONTOURS from './logo-contours.json';

const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SMALL = matchMedia('(max-width: 900px)');
const RED = '#a5080c';
const CAM_Z = 14, FOV = 36, FAR = -52, NEAR = 12.5;

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;
// повторяемая случайность: первый кадр всегда совпадает с картинкой-заставкой
function seeded(n) { let s = n >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

/* ====================================================== карточка со скруглением */
function slab(w, h, d, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  const b = d * 0.32;
  const g = new THREE.ExtrudeGeometry(s, { depth: d - b * 2, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 5, curveSegments: 10 });
  g.translate(0, 0, -(d - b * 2) / 2);
  const p = g.attributes.position, uv = g.attributes.uv; // развёртка по лицевой стороне
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
  return g;
}
/* штрих дорожной разметки — как в логотипе */
function dash() {
  const s = new THREE.Shape(); s.moveTo(-0.5, -0.16); s.lineTo(0.32, -0.16); s.lineTo(0.5, 0.16); s.lineTo(-0.32, 0.16); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 }); g.center(); return g;
}

/* ====================================================== логотип: три слоя из фото
   Координаты — в кадре 1672 × 941. Матрица [a, b, c, d, e, f] переводит слой на место в собранном знаке. */
const PLACE = { front: [1, 0, 0, 1, 290, -84], frame: [1, 0, 0, 1, 0, 0], plate: [0.9005, -0.0364, 0.044, 1.1434, -440.7, 130.9] };
const DEPTH = { front: 1, frame: 0, plate: -1 };
const CX = 748, CY = 491; // середина собранного знака

function layerGeometry(c) {
  const shapes = c.s.map((sh) => {
    const pts = (a) => { const v = []; for (let i = 0; i < a.length; i += 2) v.push(new THREE.Vector2(a[i], a[i + 1])); return v; };
    const s = new THREE.Shape(pts(sh.o)); (sh.h || []).forEach((h) => s.holes.push(new THREE.Path(pts(h)))); return s;
  });
  const g = new THREE.ShapeGeometry(shapes), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / c.w, 1 - p.getY(i) / c.h);
  return g;
}
function layerMaterial(map, glint) {
  const m = new THREE.MeshBasicMaterial({ map, side: THREE.DoubleSide });
  m.onBeforeCompile = (sh) => { // блик, пробегающий по металлу
    sh.uniforms.uGlint = glint;
    sh.fragmentShader = 'uniform float uGlint;\n' + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
      float band = exp(-pow((vMapUv.x + vMapUv.y * 0.45 - uGlint) * 7.0, 2.0));
      float shine = smoothstep(0.18, 0.9, dot(diffuseColor.rgb, vec3(0.34)));
      diffuseColor.rgb += diffuseColor.rgb * band * shine * 0.85;`);
  };
  return m;
}

/* ====================================================== подписи: одна текстура, строка на подпись */
class Labels {
  constructor(rows) {
    this.rows = rows; this.w = 1024; this.rowH = 44;
    this.canvas = document.createElement('canvas'); this.canvas.width = this.w; this.canvas.height = rows * this.rowH;
    this.g = this.canvas.getContext('2d'); this.text = [];
    this.tex = new THREE.CanvasTexture(this.canvas); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.generateMipmaps = false; this.tex.minFilter = THREE.LinearFilter;
    this.mat = new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
  }
  /* строка высотой h (в мировых единицах), якорь — левый нижний угол или правый */
  mesh(row, h, right) {
    const w = h * this.w / this.rowH, g = new THREE.PlaneGeometry(w, h); g.translate(right ? -w / 2 : w / 2, h / 2, 0);
    const uv = g.attributes.uv; for (let i = 0; i < 4; i++) uv.setY(i, 1 - (row + 1 - uv.getY(i)) / this.rows);
    const m = new THREE.Mesh(g, this.mat); m.userData.row = row; m.userData.right = right; return m;
  }
  set(row, text, right) {
    if (this.text[row] === text) return;
    this.text[row] = text; const g = this.g, y = row * this.rowH;
    g.clearRect(0, y, this.w, this.rowH); g.font = '600 27px Manrope, sans-serif'; g.fillStyle = '#fff'; g.textAlign = right ? 'right' : 'left'; g.textBaseline = 'middle';
    g.fillText(text, right ? this.w - 2 : 2, y + this.rowH / 2); this.tex.needsUpdate = true;
  }
}

/* ====================================================== сцена */
class Hero {
  constructor(host) {
    this.host = host; this.p = 0; this.time = 0; this.level = 0; this.on = true; this.phone = innerWidth <= 900;
    this.pointer = new THREE.Vector2(); this.eye = new THREE.Vector2();
    const canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true');
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.toneMapping = THREE.NeutralToneMapping; this.renderer.toneMappingExposure = 1.06; this.renderer.autoClear = true;
    this.canvas = canvas;
    this.scene = new THREE.Scene(); this.scene.fog = new THREE.FogExp2('#170609', 0.021);
    this.camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 90);
    this.environment(); this.backdrop(); this.lights(); this.flow(); this.dust(); this.logo(); this.guides(); this.post();
    this.resize(); this.move(0); host.appendChild(canvas);
  }
  environment() { // мягкие студийные панели: холодная справа сверху, красная слева снизу
    const s = new THREE.Scene(); s.background = new THREE.Color('#0c0b0d');
    const g = new THREE.PlaneGeometry(1, 1);
    [['#eaf2f7', 5, [8, 8, 5], [10, 5]], ['#ff2b26', 2.2, [-8, -4, 4], [6, 9]], ['#cfe0ea', 3, [4, 5, -9], [12, 4]], ['#ffffff', 2.4, [-5, 9, 2], [3, 8]]].forEach(([c, k, pos, size]) => {
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide }));
      m.position.set(...pos); m.scale.set(size[0], size[1], 1); m.lookAt(0, 0, 0); s.add(m);
    });
    const pm = new THREE.PMREMGenerator(this.renderer); this.scene.environment = pm.fromScene(s, 0.03).texture; pm.dispose();
  }
  backdrop() {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 600; const g = c.getContext('2d');
    g.fillStyle = '#0b0608'; g.fillRect(0, 0, 1024, 600);
    [[960, -40, 760, '96,112,124', 0.95], [1060, 150, 420, '150,168,178', 0.42], [40, 560, 620, '150,10,14', 0.62], [520, 300, 420, '120,8,12', 0.34]].forEach(([x, y, r, rgb, a]) => {
      const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${rgb},${a})`); q.addColorStop(0.5, `rgba(${rgb},${a * 0.36})`); q.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = q; g.fillRect(0, 0, 1024, 600);
    });
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; this.scene.background = t;
  }
  lights() {
    const add = (c, k, x, y, z) => { const l = new THREE.DirectionalLight(c, k); l.position.set(x, y, z); this.scene.add(l); };
    add('#eef6fb', 2.6, 6, 8, 6); add('#ff2a22', 1.5, -7, -3, 4); add('#d6e6ef', 3.4, 5, 5, -8);
    this.scene.add(new THREE.HemisphereLight('#aebfca', '#3a0508', 0.35));
  }
  flow() {
    const rnd = seeded(41), small = SMALL.matches;
    const lacquer = new THREE.MeshPhysicalMaterial({ color: RED, roughness: 0.36, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.5 });
    const black = new THREE.MeshPhysicalMaterial({ color: '#0d0d10', roughness: 0.32, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 1.2 });
    this.bodies = [];
    const body = (o) => { const q = { ...o, a: rnd() * Math.PI * 2, r: 3.7 + Math.pow(rnd(), 0.8) * 6.2, z: mix(FAR, NEAR, rnd()), v: 0.8 + rnd() * 0.5, ph: rnd() * 6.28, spin: (rnd() - 0.5) * 0.5, rx: rnd() * 6.28, ry: rnd() * 6.28, rz: rnd() * 6.28 }; this.bodies.push(q); return q; };
    // красные лаковые карточки трёх пропорций — как форматы на сайте
    [[1.5, 1.5], [1.2, 1.6], [2.1, 1.1]].forEach(([w, h], k) => {
      const n = small ? [8, 3, 7][k] : [18, 6, 15][k], m = new THREE.InstancedMesh(slab(w, h, 0.15, 0.24), k === 1 ? black : lacquer, n);
      m.frustumCulled = false; this.scene.add(m);
      for (let i = 0; i < n; i++) body({ mesh: m, i, s: 0.7 + rnd() * 0.8 });
    });
    // первый кадр: несколько крупных карточек ставим на свои места
    [[0, 2.5, 6.6, 1.5, 1.9, 0.5, -0.5, 0.35], [1, 3.62, 6.4, 3.4, 1.55, -0.9, 0.35, -0.5], [2, 5.72, 7.2, 5.6, 1.9, 0.45, 0.55, 0.3], [3, 0.42, 7.4, 2.2, 1.5, 0.35, -0.7, -0.35], [4, 1.2, 6.2, -3, 1.6, -0.5, 0.5, 0.6], [5, 4.35, 6.6, 4.6, 1.2, 0.8, -0.4, 0.2]].forEach(([i, a, r, z, s, rx, ry, rz]) => Object.assign(this.bodies[i], { a, r, z, s, rx, ry, rz, spin: 0.1 - i * 0.03, v: 0.8 }));
    // карточки с работами: крутятся мало, чтобы картинку было видно
    const loader = new THREE.TextureLoader(), base = this.host.dataset.img || 'img/';
    this.works = [];
    [['work-card-1', 1.5, 2.0], ['work-banner-wide', 2.7, 1.41], ['work-video-poster', 1.24, 2.2], ['work-banner-square', 1.8, 1.8], ['work-card-3', 1.4, 1.87], ['work-card-2', 1.4, 1.87]].slice(0, small ? 4 : 6).forEach(([name, w, h], k) => {
      const map = loader.load(`${base}${name}.webp`, () => this.wake()); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
      const face = new THREE.MeshPhysicalMaterial({ map, roughness: 0.4, clearcoat: 0.6, clearcoatRoughness: 0.2, envMapIntensity: 0.5, emissive: '#ffffff', emissiveMap: map, emissiveIntensity: 0.22 });
      const m = new THREE.Mesh(slab(w, h, 0.12, 0.12), [face, lacquer]); this.scene.add(m); this.works.push(m);
      const q = body({ mesh: m, s: 1.16, work: true }); q.a = [5.62, 2.5, 3.55, 1.72, 0.3, 4.5][k]; q.z = [0.6, -5, -12, -17, -21, -31][k]; q.r = [5.5, 5.4, 5.2, 5.4, 6, 5.4][k]; q.v = 0.9; // светлые карточки — справа, чтобы не спорили с текстом слева
    });
    // мелочь: белые штрихи разметки и красные крошки
    const steel = new THREE.MeshPhysicalMaterial({ color: '#c3c8cd', metalness: 0.7, roughness: 0.5, envMapIntensity: 0.6 });
    [[dash(), steel, small ? 22 : 46, 0.34], [slab(1, 1, 0.24, 0.2), lacquer, small ? 20 : 44, 0.16]].forEach(([g, mat, n, size]) => {
      const m = new THREE.InstancedMesh(g, mat, n); m.frustumCulled = false; this.scene.add(m);
      for (let i = 0; i < n; i++) { const q = body({ mesh: m, i, s: size * (0.6 + rnd() * 0.9) }); q.r = 2.4 + rnd() * 8; q.v = 1.1 + rnd() * 0.8; q.spin *= 2.6; }
    });
    this.o = new THREE.Object3D();
    this.bodies.forEach((b) => { b.z0 = b.z; b.a0 = b.a; }); // первый кадр — для картинки-заставки
  }
  dust() {
    const n = 700, rnd = seeded(7), a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { a[i * 3] = (rnd() - 0.5) * 30; a[i * 3 + 1] = (rnd() - 0.5) * 20; a[i * 3 + 2] = mix(FAR, NEAR, rnd()); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3));
    const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'), q = x.createRadialGradient(16, 16, 0, 16, 16, 16); q.addColorStop(0, '#fff'); q.addColorStop(1, '#fff0'); x.fillStyle = q; x.fillRect(0, 0, 32, 32);
    this.dustPoints = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.075, map: new THREE.CanvasTexture(c), color: '#d9c9cb', transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.dustPoints.frustumCulled = false; this.scene.add(this.dustPoints);
  }
  logo() {
    this.mark = new THREE.Group(); this.scene.add(this.mark);
    this.glint = { value: -0.6 };
    const loader = new THREE.TextureLoader(), base = this.host.dataset.img || 'img/'; let left = 3;
    this.layers = Object.keys(PLACE).map((name) => {
      const c = CONTOURS[name], map = loader.load(`${base}build-${name}-2x.webp`, () => { if (!--left) this.ready(); });
      map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
      const mesh = new THREE.Mesh(layerGeometry(c), layerMaterial(map, this.glint)); mesh.matrixAutoUpdate = false; mesh.frustumCulled = false; this.mark.add(mesh);
      return { name, c, mesh, m: PLACE[name], depth: DEPTH[name] };
    });
    this.toWorld = new THREE.Matrix4();
  }
  /* где точка слоя (пиксели фото) окажется при разносе s: 1 — слои врозь, 0 — знак собран */
  affine(l, s) { const m = l.m, k = 1 - s; return [mix(1, m[0], k), m[1] * k, m[2] * k, mix(1, m[3], k), m[4] * k, m[5] * k]; }
  setLayers(s) {
    this.spread = s;
    this.layers.forEach((l) => {
      const [a, b, c, d, e, f] = this.affine(l, s), z = l.depth * (0.16 + s * 1.5), near = (CAM_Z - z) / CAM_Z; // ближний слой чуть уменьшаем, чтобы вид совпадал с фото
      l.z = z;
      const M = new THREE.Matrix4().set(a, c, 0, a * l.c.x + c * l.c.y + e - CX, b, d, 0, b * l.c.x + d * l.c.y + f - CY, 0, 0, 1, 0, 0, 0, 0, 1);
      l.mesh.matrix.makeScale(this.unit * near, -this.unit * near, 1).multiply(M); l.mesh.matrix.elements[14] = z; l.mesh.matrixWorldNeedsUpdate = true;
    });
  }
  guides() { // направляющие: рамка выделения, линейки, опорные точки с координатами
    this.hud = new THREE.Scene(); this.hudRoot = new THREE.Group(); this.hud.add(this.hudRoot);
    const line = (max, color, opacity) => { const g = new THREE.BufferGeometry(), a = new Float32Array(max * 6); g.setAttribute('position', new THREE.BufferAttribute(a, 3).setUsage(THREE.DynamicDrawUsage)); const o = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false, toneMapped: false })); o.frustumCulled = false; o.userData = { a, n: 0 }; this.hudRoot.add(o); return o; };
    this.lnFrame = line(420, '#ffffff', 0.55); this.lnTicks = line(520, '#ffffff', 0.7); this.lnPts = line(200, '#ffffff', 0.95); this.lnHandles = line(60, '#ff6a62', 0.95);
    this.labels = new Labels(12);
    const T = (row, h, right) => { const m = this.labels.mesh(row, h, right); this.hudRoot.add(m); return m; };
    this.tl = T(0, 0.2); this.bl = T(1, 0.2); this.br = T(2, 0.2, true);
    // опорные точки: слой и координата в исходном фото
    this.anchors = [['frame', 404, 140], ['frame', 735, 91], ['frame', 1002, 262], ['frame', 1081, 660], ['frame', 1033, 891], ['front', 168, 233], ['front', 444, 300], ['front', 672, 752]].map(([n, x, y], i) => ({ l: this.layers.find((q) => q.name === n), x, y, label: T(3 + i, 0.17) }));
    this.labels.set(0, 'ЛОГОТИП / 3 СЛОЯ'); this.labels.set(1, '681 × 806 PX');
  }
  seg(o, x1, y1, x2, y2, z = 0) { const u = o.userData, k = u.n++ * 6; if (k + 6 > u.a.length) return; u.a[k] = x1; u.a[k + 1] = y1; u.a[k + 2] = z; u.a[k + 3] = x2; u.a[k + 4] = y2; u.a[k + 5] = z; }
  drawGuides() {
    const all = [this.lnFrame, this.lnTicks, this.lnPts, this.lnHandles]; all.forEach((o) => { o.userData.n = 0; });
    const s = this.spread, u = this.unit, z = 0.5, W = mix(2.62, 3.9, s), H = 3.05;
    const L = -W - s * 0.25, R = W + s * 0.9, step = 0.12;
    for (let x = L; x < R; x += step * 2) { this.seg(this.lnFrame, x, H, Math.min(x + step, R), H, z); this.seg(this.lnFrame, x, -H, Math.min(x + step, R), -H, z); }
    for (let y = -H; y < H; y += step * 2) { this.seg(this.lnFrame, L, y, L, Math.min(y + step, H), z); this.seg(this.lnFrame, R, y, R, Math.min(y + step, H), z); }
    const n = Math.round((R - L) / 0.075);
    for (let i = 0; i <= n; i++) { const x = mix(L, R, i / n), t = i % 10 === 0 ? 0.2 : i % 5 === 0 ? 0.13 : 0.07; this.seg(this.lnTicks, x, H + 0.1, x, H + 0.1 + t, z); this.seg(this.lnTicks, x, -H - 0.1, x, -H - 0.1 - t, z); }
    const q = 0.075, box = (o, x, y, zz, k = q) => { this.seg(o, x - k, y - k, x + k, y - k, zz); this.seg(o, x + k, y - k, x + k, y + k, zz); this.seg(o, x + k, y + k, x - k, y + k, zz); this.seg(o, x - k, y + k, x - k, y - k, zz); };
    [[L, H], [0, H], [R, H], [L, 0], [R, 0], [L, -H], [0, -H], [R, -H]].forEach(([x, y]) => box(this.lnPts, x, y, z, 0.09));
    this.anchors.forEach((a, i) => {
      const [m0, m1, m2, m3, m4, m5] = this.affine(a.l, s), px = m0 * a.x + m2 * a.y + m4, py = m1 * a.x + m3 * a.y + m5, k = (CAM_Z - a.l.z) / CAM_Z;
      const x = (px - CX) * u * k, y = -(py - CY) * u * k, zz = a.l.z + 0.03;
      box(this.lnPts, x, y, zz, 0.06);
      if (i % 3 === 1) { const c = Math.cos(this.time * 0.5 + i) * 0.16, dx = 0.62, dy = 0.2 + c; this.seg(this.lnHandles, x - dx, y - dy, x + dx, y + dy, zz); box(this.lnHandles, x - dx, y - dy, zz, 0.035); box(this.lnHandles, x + dx, y + dy, zz, 0.035); }
      this.labels.set(3 + i, `X ${Math.round(px)}  Y ${Math.round(py)}`); a.label.position.set(x + 0.13, y + 0.07, zz); a.label.visible = !(i === 5 && s < 0.2); // в собранном знаке две точки совпадают
    });
    this.tl.position.set(L, H + 0.4, z); this.bl.position.set(L, -H - 0.62, z); this.br.position.set(R, -H - 0.62, z);
    const done = Math.round((1 - s / this.spread0) * 100); this.labels.set(2, done >= 100 ? 'ЗНАК СОБРАН' : `СЛОИ СВЕДЕНЫ НА ${done} %`, true);
    all.forEach((o) => { o.geometry.setDrawRange(0, o.userData.n * 2); o.geometry.attributes.position.needsUpdate = true; });
  }
  post() {
    const small = SMALL.matches;
    this.composer = new EffectComposer(this.renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: small ? 0 : 4 }));
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bokeh = new BokehPass(this.scene, this.camera, { focus: CAM_Z, aperture: 0.0021, maxblur: 0.0115 });
    const draw = this.bokeh.render.bind(this.bokeh); // пыль и фон в карту глубины не попадают
    this.bokeh.render = (...a) => { const bg = this.scene.background; this.scene.background = null; this.dustPoints.visible = false; draw(...a); this.scene.background = bg; this.dustPoints.visible = true; };
    this.bokeh.enabled = !small; this.composer.addPass(this.bokeh);
    this.composer.addPass(new OutputPass());
    this.composer.addPass(new ShaderPass({ // виньетка и лёгкое зерно
      uniforms: { tDiffuse: { value: null }, uT: { value: 0 } },
      vertexShader: 'varying vec2 v; void main() { v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform sampler2D tDiffuse; uniform float uT; varying vec2 v;
        float h(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 45758.5); }
        void main() { vec3 c = texture2D(tDiffuse, v).rgb; float d = distance(v, vec2(0.5));
          c *= 1.0 - smoothstep(0.32, 0.86, d) * 0.5; c += (h(gl_FragCoord.xy + uT) - 0.5) * 0.018; gl_FragColor = vec4(c, 1.0); }`,
    }));
    this.depthOnly = new THREE.MeshBasicMaterial({ colorWrite: false });
  }
  resize() {
    const w = this.host.clientWidth, h = this.host.clientHeight, small = SMALL.matches; if (!w || !h) return;
    // 0 — полное качество; 1 — без размытия, пиксель в пиксель; 2 — чуть мягче, но подписи ещё читаются
    const full = Math.min(devicePixelRatio || 1, small ? 1.4 : 1.5), dpr = this.level ? Math.min(full, small ? 1.2 : 1) * (this.level === 2 ? 0.85 : 1) : full;
    this.bokeh.enabled = !this.level && !small;
    this.renderer.setPixelRatio(dpr); this.renderer.setSize(w, h, false); this.composer.setPixelRatio(dpr); this.composer.setSize(w, h);
    this.camera.aspect = w / h;
    // знак держим целиком в кадре: на узком экране отъезжаем и ставим его ниже текста
    this.camera.zoom = small ? Math.min(1, (w / h) / 0.86) : clamp((w / h) / 1.84, 0.7, 0.96);
    this.shiftY = small ? 0.17 : -0.03; this.shiftX = small ? 0 : -0.052;
    this.camera.setViewOffset(w, h, w * this.shiftX, -h * this.shiftY, w, h); this.camera.updateProjectionMatrix();
    this.unit = 4.75 / 803; this.spread0 = small ? 0.3 : 0.42;
    this.wake();
  }
  place(b, dt) {
    b.z += dt * b.v * 1.55; if (b.z > NEAR) { b.z = FAR; if (!b.work) b.a += 2.4; }
    const t = this.time, clear = b.r < 4.4 ? smooth(-16, -4, b.z) * 3.9 : smooth(-16, -4, b.z) * 1.6; // у логотипа поток расступается
    const r = Math.hypot(b.r, clear), a = b.a + b.z * 0.012 + Math.sin(t * 0.13 + b.ph) * 0.1;
    const o = this.o; o.position.set(Math.cos(a) * r * 1.22 + Math.sin(t * 0.3 + b.ph) * 0.18, Math.sin(a) * r * 0.78 + Math.cos(t * 0.26 + b.ph) * 0.18, b.z);
    if (b.work) o.rotation.set(Math.sin(t * 0.21 + b.ph) * 0.34, Math.sin(t * 0.17 + b.ph * 2) * 0.5 - Math.cos(a) * 0.3, Math.sin(t * 0.13 + b.ph) * 0.24);
    else o.rotation.set(b.rx + t * b.spin, b.ry + t * b.spin * 0.8, b.rz + t * b.spin * 0.35);
    const grow = smooth(FAR, FAR + 16, b.z); o.scale.setScalar(Math.max(0.0001, b.s * grow));
    if (b.mesh.isInstancedMesh) { o.updateMatrix(); b.mesh.setMatrixAt(b.i, o.matrix); b.mesh.instanceMatrix.needsUpdate = true; } else { b.mesh.position.copy(o.position); b.mesh.rotation.copy(o.rotation); b.mesh.scale.copy(o.scale); }
  }
  move(dt) {
    this.time += dt; this.bodies.forEach((b) => this.place(b, dt));
    const d = this.dustPoints.geometry.attributes.position; for (let i = 2; i < d.array.length; i += 3) { d.array[i] += dt * 1.3; if (d.array[i] > NEAR) d.array[i] = FAR; } d.needsUpdate = true;
    const p = this.p, calm = 1 - smooth(0.08, 0.4, p), back = smooth(0.42, 0.78, p) * 2.7;
    this.setLayers(this.spread0 * (1 - smooth(0.02, 0.42, p)));
    this.eye.lerp(this.pointer, 1 - Math.exp(-dt * 2.4));
    this.camera.position.set(this.eye.x * 1.5 * calm, -this.eye.y * 0.9 * calm, CAM_Z + back); this.camera.lookAt(0, 0, 0);
    this.bokeh.uniforms.focus.value = CAM_Z + back;
    this.mark.rotation.set(Math.sin(this.time * 0.35) * 0.035, Math.sin(this.time * 0.27) * 0.075 + this.eye.x * 0.1 * calm, 0); this.hudRoot.rotation.copy(this.mark.rotation);
    this.glint.value = ((this.time * 0.22) % 2.6) - 0.6;
    this.drawGuides();
  }
  render() {
    this.composer.passes[this.composer.passes.length - 1].uniforms.uT.value = (this.time * 60) % 97;
    this.composer.render();
    // направляющие поверх кадра: чёткие, но карточки перед ними их закрывают
    const r = this.renderer, bg = this.scene.background; r.autoClear = false; r.setRenderTarget(null); r.clearDepth();
    this.scene.background = null; this.dustPoints.visible = false; this.scene.overrideMaterial = this.depthOnly; r.render(this.scene, this.camera);
    this.scene.overrideMaterial = null; this.scene.background = bg; this.dustPoints.visible = true; r.render(this.hud, this.camera); r.autoClear = true;
  }
  ready() {
    this.move(0); this.render(); this.shown = true; this.host.classList.add('is-3d');
    if (!REDUCED) this.loop();
  }
  wake() { if (this.shown && !this.dead) { this.move(0); this.render(); } }
  loop() {
    let last = performance.now(), slow = 0, seen = 0; const tick = (now) => {
      this.raf = 0; if (this.dead) return;
      const ms = now - last;
      if (this.phone && ms < 30) { this.raf = requestAnimationFrame(tick); return; } // на телефоне хватает 30 кадров в секунду
      last = now;
      if (!this.on || document.hidden) return;
      // следим за скоростью: если кадры тяжёлые — снижаем чёткость, потом убираем размытие
      // не помогло — останавливаем полёт, кадр обновляется только при прокрутке
      if (ms < 1500 && (++seen > 20 || ms > 250)) {
        slow = slow * 0.95 + (ms > 250 ? 0.3 : ms > (this.phone ? 48 : 30) ? 0.05 : 0);
        if (slow > 0.6) { this.level++; slow = 0; seen = 0; if (this.level > 2) { this.still = true; this.level = 1; } this.resize(); if (this.still) return; }
      }
      this.move(Math.min(ms / 1000, 0.05)); this.render(); this.raf = requestAnimationFrame(tick);
    };
    this.go = () => { if (!this.raf && !this.dead && !this.still) { last = performance.now(); this.raf = requestAnimationFrame(tick); } }; this.go();
  }
  stop() { this.dead = true; this.host.classList.remove('is-3d'); this.canvas.remove(); this.renderer.dispose(); }
}

/* ====================================================== запуск */
const host = document.querySelector('[data-hero3d]');
if (host) {
  let hero = null;
  try {
    hero = new Hero(host);
    new ResizeObserver(() => hero.resize()).observe(host);
    new IntersectionObserver((e) => { hero.on = e[e.length - 1].isIntersecting; if (hero.on && hero.go) hero.go(); }).observe(host);
    document.addEventListener('visibilitychange', () => { if (!document.hidden && hero.go) hero.go(); });
    addEventListener('ww:hero', (e) => { hero.p = e.detail; if (REDUCED || hero.still) hero.wake(); });
    if (matchMedia('(hover: hover) and (pointer: fine)').matches && !REDUCED) addEventListener('pointermove', (e) => hero.pointer.set(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1), { passive: true });
    hero.canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); hero.stop(); });
    host.hero = hero; // нужен скрипту, который снимает картинку-заставку
  } catch (e) { console.warn('3D не запустилось, остаётся картинка', e); if (hero) hero.stop(); }
}
