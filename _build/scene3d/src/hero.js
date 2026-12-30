/* WIWENTRACK — первый экран: логотип из трёх слоёв в потоке карточек, поверх — направляющие дизайнера.
   Сборка: npm run build → js/hero3d.js. Загружается последней; до этого видна картинка img/hero-poster.webp. */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import CONTOURS from './logo-contours.json';
import { REDUCED, SMALL, clamp, smooth, mix, damp, settle, seeded, slab, dash, calm, lacquer, black, steel, studio, player } from './kit.js';

const CAM_Z = 14, FOV = 36, FAR = -52, NEAR = 12.5;

/* ====================================================== логотип: три слоя из фото
   Координаты — в кадре 1672 × 941. Матрица [a, b, c, d, e, f] переводит слой на место в собранном знаке. */
const PLACE = { front: [1, 0, 0, 1, 290, -84], frame: [1, 0, 0, 1, 0, 0], plate: [0.9005, -0.0364, 0.044, 1.1434, -440.7, 130.9] };
const DEPTH = { front: 1, frame: 0, plate: -1 };
// слои садятся на рамку по очереди: сначала подложка, потом надпись
const JOIN = { plate: [0.02, 0.32], frame: [0.06, 0.36], front: [0.12, 0.42] };
const CX = 748, CY = 491; // середина собранного знака
const PAD = 0.3; // отступ рамки от знака

function layerGeometry(c) {
  const shapes = c.s.map((sh) => {
    const pts = (a) => { const v = []; for (let i = 0; i < a.length; i += 2) v.push(new THREE.Vector2(a[i], a[i + 1])); return v; };
    const s = new THREE.Shape(pts(sh.o)); (sh.h || []).map(pts).forEach((h) => { if (Math.abs(THREE.ShapeUtils.area(h)) > 400) s.holes.push(new THREE.Path(h)); }); return s; // мелкие просветы между буквами — шум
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

/* ====================================================== подписи: одна текстура, строка на подпись
   Рисуются в пикселях экрана, поэтому текст всегда ровный и чёткий. */
/* у трёх углов рамки стоят подписи: пластины облетают эти направления, чтобы не проходить под текстом */
const CORNERS = [[1.8, 2.5], [4, 4.6], [4.95, 5.6]], TURN = Math.PI * 2;
const aside = (a) => { const t = ((a % TURN) + TURN) % TURN, c = CORNERS.find(([p, q]) => t > p && t < q); return c ? (t < (c[0] + c[1]) / 2 ? c[0] : c[1]) : a; };

class Labels {
  constructor(rows) {
    this.rows = rows; this.w = 210; this.rowH = 18; this.text = []; this.right = []; this.size = 11;
    this.canvas = document.createElement('canvas'); this.g = this.canvas.getContext('2d');
    this.tex = new THREE.CanvasTexture(this.canvas); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.generateMipmaps = false; this.tex.minFilter = THREE.LinearFilter;
    this.mat = new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false });
  }
  mesh(row, right) {
    const g = new THREE.PlaneGeometry(this.w, this.rowH); g.translate(right ? -this.w / 2 : this.w / 2, 0, 0);
    const uv = g.attributes.uv; for (let i = 0; i < 4; i++) uv.setY(i, 1 - (row + 1 - uv.getY(i)) / this.rows);
    this.right[row] = right; const m = new THREE.Mesh(g, this.mat); m.renderOrder = 2; return m;
  }
  scale(dpr, size) {
    if (dpr === this.dpr && size === this.size) return;
    this.dpr = dpr; this.size = size; this.canvas.width = Math.round(this.w * dpr); this.canvas.height = Math.round(this.rows * this.rowH * dpr);
    this.tex.dispose(); const t = this.text; this.text = []; t.forEach((x, i) => this.set(i, x));
  }
  set(row, text) {
    if (this.text[row] === text || !this.dpr) { this.text[row] = text; return; }
    this.text[row] = text; const g = this.g, right = this.right[row], y = row * this.rowH;
    g.setTransform(this.canvas.width / this.w, 0, 0, this.canvas.height / (this.rows * this.rowH), 0, 0);
    g.clearRect(0, y, this.w, this.rowH); g.font = `600 ${this.size}px Manrope, sans-serif`; g.fillStyle = '#fff'; g.textAlign = right ? 'right' : 'left'; g.textBaseline = 'middle';
    g.fillText(text, right ? this.w : 0, y + this.rowH / 2 + 0.5); this.tex.needsUpdate = true;
  }
}

/* ====================================================== размытие по глубине
   Размывается только поток карточек: логотип рисуется поверх, поэтому каймы вокруг него не бывает.
   Выборка — по спирали; резкое не затекает в размытое. */
const LENS = `uniform sampler2D tColor, tDepth; uniform vec2 uPx; uniform float uFocus, uScale, uMax; varying vec2 v;
  float dist(vec2 p) { float d = texture2D(tDepth, p).x; return 9.0 / (90.0 - d * 89.9); }
  float blurOf(float z) { return clamp(abs(1.0 / uFocus - 1.0 / z) * uScale - 0.35, 0.0, uMax); }`;
const FLAT = 'varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }';
const GATHER = `${LENS}
  void main() {
    float z = dist(v), size = blurOf(z), total = 1.0, cover = 0.0, r = uMax * uMax / 112.0; vec3 c = texture2D(tColor, v).rgb; float grow = r;
    for (float a = 0.0; a < 400.0; a += 2.39996323) {
      if (r >= uMax) break;
      vec2 p = v + vec2(cos(a), sin(a)) * uPx * r; float zz = dist(p), s = blurOf(zz); vec3 q = texture2D(tColor, p).rgb;
      if (zz > z) s = min(s, size * 2.0);
      float m = smoothstep(r - 0.5, r + 0.5, s); c += mix(c / total, q, m); if (zz < 80.0) cover += m; total += 1.0; r += grow / r;
    }
    gl_FragColor = vec4(c / total, min(1.0, cover / total * 5.0));
  }`;
const COMPOSE = `${LENS} uniform sampler2D tBlur; uniform float uOn;
  void main() {
    vec3 c = texture2D(tColor, v).rgb;
    if (uOn > 0.5) {
      vec2 h = uPx * 0.6; vec4 b = (texture2D(tBlur, v + h) + texture2D(tBlur, v - h) + texture2D(tBlur, v + vec2(h.x, -h.y)) + texture2D(tBlur, v + vec2(-h.x, h.y))) * 0.25;
      float z = dist(v); c = mix(c, b.rgb, max(b.a, z < 80.0 ? smoothstep(0.1, 0.9, blurOf(z)) : 0.0));
    }
    gl_FragColor = vec4(c, 1.0);
  }`;

/* ====================================================== сцена */
class Hero {
  constructor(host) {
    this.host = host; this.p = this.p0 = 0; this.level = 0; this.pointer = new THREE.Vector2(); this.eye = new THREE.Vector2(); this.rewind();
    const canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true');
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.toneMapping = THREE.NeutralToneMapping; this.renderer.toneMappingExposure = 1.06; this.renderer.autoClear = true;
    this.canvas = canvas;
    this.scene = new THREE.Scene(); this.scene.fog = new THREE.FogExp2('#170609', 0.021);
    this.camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 90);
    this.top = new THREE.Scene(); // логотип и пыль: рисуются поверх размытого потока
    studio(this.renderer, this.scene); this.flow(); this.dust(); this.logo(); this.guides(); this.post();
    this.resize(); this.move(0); host.appendChild(canvas);
  }
  /* начальное состояние: из него снимается картинка-заставка, с него же начинается полёт */
  rewind() {
    this.time = 0; this.run = 0; this.rush = 0; this.snap = 0; this.sweep = -0.6; this.joined = false; this.cursor = null; this.eye.set(0, 0);
    if (this.bodies) this.bodies.forEach((b) => { b.z = b.z0; b.a = b.a0; });
  }
  flow() {
    const rnd = seeded(41), small = SMALL.matches;
    const red = lacquer(), dark = black(); this.bodies = [];
    const body = (o) => { const q = { ...o, a: rnd() * Math.PI * 2, r: 3.7 + Math.pow(rnd(), 0.8) * 6.2, z: mix(FAR, NEAR, rnd()), v: 0.8 + rnd() * 0.5, ph: rnd() * 6.28, spin: (rnd() - 0.5) * 0.5, rx: rnd() * 6.28, ry: rnd() * 6.28, rz: rnd() * 6.28 }; this.bodies.push(q); return q; };
    // красные лаковые карточки трёх пропорций — как форматы на сайте
    [[1.5, 1.5], [1.2, 1.6], [2.1, 1.1]].forEach(([w, h], k) => {
      const n = small ? [8, 3, 7][k] : [18, 6, 15][k], m = new THREE.InstancedMesh(slab(w, h, 0.15, 0.24), k === 1 ? dark : red, n);
      m.frustumCulled = false; this.scene.add(m);
      for (let i = 0; i < n; i++) body({ mesh: m, i, s: 0.7 + rnd() * 0.8 });
    });
    // первый кадр: несколько крупных карточек ставим на свои места
    [[0, 2.5, 6.6, 1.5, 1.9, 0.5, -0.5, 0.35], [1, 3.95, 7.4, 3.4, 1.55, -0.9, 0.35, -0.5], [2, 5.72, 7.2, 5.6, 1.9, 0.45, 0.55, 0.3], [3, 0.42, 7.4, 2.2, 1.5, 0.35, -0.7, -0.35], [4, 1.2, 6.2, -3, 1.6, -0.5, 0.5, 0.6], [5, 4.35, 6.6, 4.6, 1.2, 0.8, -0.4, 0.2]].forEach(([i, a, r, z, s, rx, ry, rz]) => Object.assign(this.bodies[i], { a, r, z, s, rx, ry, rz, spin: 0.1 - i * 0.03, v: 0.8 }));
    // карточки с работами: крутятся мало, чтобы картинку было видно
    const loader = new THREE.TextureLoader(), base = this.host.dataset.img || 'img/';
    this.works = [];
    [['work-card-1', 1.5, 2.0], ['work-banner-wide', 2.7, 1.41], ['work-video-poster', 1.24, 2.2], ['work-banner-square', 1.8, 1.8], ['work-card-3', 1.4, 1.87], ['work-card-2', 1.4, 1.87]].slice(0, small ? 4 : 6).forEach(([name, w, h], k) => {
      const map = loader.load(`${base}${name}.webp`, () => this.wake()); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
      const face = new THREE.MeshPhysicalMaterial({ map, roughness: 0.4, clearcoat: 0.6, clearcoatRoughness: 0.2, envMapIntensity: 0.5, emissive: '#ffffff', emissiveMap: map, emissiveIntensity: 0.22 }); calm(face);
      const m = new THREE.Mesh(slab(w, h, 0.12, 0.12), [face, red]); this.scene.add(m); this.works.push(m);
      const q = body({ mesh: m, s: 1.16, work: true }); q.a = (small ? [5.76, 4.1, 4.6, 5.35] : [5.76, 1.4, 4.6, 1.5, 0.3, 4.66])[k]; q.z = [0.6, -4, -12, -17, -21, -31][k]; q.r = [5.5, 5.4, 5.2, 5.4, 6, 5.4][k]; q.v = 0.9; // углы подобраны так, чтобы карточки пролетали между подписями рамки и мимо текста слева, а на телефоне — под знаком, не за заголовком
    });
    // мелочь: белые штрихи разметки и красные крошки
    [[dash(), steel(), small ? 22 : 46, 0.34], [slab(1, 1, 0.24, 0.2), red, small ? 20 : 44, 0.16]].forEach(([g, mat, n, size]) => {
      const m = new THREE.InstancedMesh(g, mat, n); m.frustumCulled = false; this.scene.add(m);
      for (let i = 0; i < n; i++) { const q = body({ mesh: m, i, s: size * (0.6 + rnd() * 0.9) }); q.r = 2.4 + rnd() * 8; q.v = 1.1 + rnd() * 0.8; q.spin *= 2.6; }
    });
    this.o = new THREE.Object3D();
    this.bodies.forEach((b) => { if (!b.work) b.a = aside(b.a); b.z0 = b.z; b.a0 = b.a; }); // первый кадр — для картинки-заставки
  }
  dust() {
    const n = 700, rnd = seeded(7), a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { a[i * 3] = (rnd() - 0.5) * 30; a[i * 3 + 1] = (rnd() - 0.5) * 20; a[i * 3 + 2] = mix(FAR, 5, rnd()); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3));
    const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'), q = x.createRadialGradient(16, 16, 0, 16, 16, 16); q.addColorStop(0, '#fff'); q.addColorStop(1, '#fff0'); x.fillStyle = q; x.fillRect(0, 0, 32, 32);
    this.dustPoints = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.075, map: new THREE.CanvasTexture(c), color: '#d9c9cb', transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.dustPoints.frustumCulled = false; this.top.add(this.dustPoints);
  }
  logo() {
    this.mark = new THREE.Group(); this.top.add(this.mark); this.glint = { value: -0.6 };
    const loader = new THREE.TextureLoader(), base = this.host.dataset.img || 'img/'; let left = 3;
    this.layers = Object.keys(PLACE).map((name) => {
      const c = CONTOURS[name], map = loader.load(`${base}build-${name}-2x.webp`, () => { if (!--left) this.ready(); });
      map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
      const mesh = new THREE.Mesh(layerGeometry(c), layerMaterial(map, this.glint)); mesh.matrixAutoUpdate = false; mesh.frustumCulled = false; this.mark.add(mesh);
      return { name, c, mesh, m: PLACE[name], depth: DEPTH[name], s: 1, x: 0, y: 0 };
    });
    this.toWorld = new THREE.Matrix4();
  }
  /* где точка слоя (пиксели фото) окажется при разносе s: 1 — слои врозь, 0 — знак собран */
  affine(l, s = l.s, x = l.x, y = l.y) { const m = l.m, k = 1 - s; return [mix(1, m[0], k), m[1] * k, m[2] * k, mix(1, m[3], k), m[4] * k + x, m[5] * k + y]; }
  setLayers(p) {
    this.layers.forEach((l, i) => {
      l.s = this.spread0 * (1 - settle(...JOIN[l.name], p));
      const free = clamp(l.s / this.spread0), t = this.time; // пока слои врозь, каждый чуть плавает сам по себе
      l.x = Math.sin(t * (0.42 + i * 0.11)) * 5 * l.depth * free; l.y = Math.sin(t * (0.33 + i * 0.07)) * 7 * (l.depth || 0.5) * free;
      const [a, b, c, d, e, f] = this.affine(l), z = l.depth * (0.16 + l.s * 1.5), near = (CAM_Z - z) / CAM_Z; // ближний слой чуть уменьшаем, чтобы вид совпадал с фото
      l.z = z;
      const M = new THREE.Matrix4().set(a, c, 0, a * l.c.x + c * l.c.y + e - CX, b, d, 0, b * l.c.x + d * l.c.y + f - CY, 0, 0, 1, 0, 0, 0, 0, 1);
      l.mesh.matrix.makeScale(this.unit * near, -this.unit * near, 1).multiply(M); l.mesh.matrix.elements[14] = z; l.mesh.matrixWorldNeedsUpdate = true;
    });
    this.apart = clamp(this.layers.reduce((n, l) => n + l.s * Math.abs(l.depth), 0) / 2 / this.spread0); // 1 — врозь, 0 — собран
  }
  /* границы знака в мировых единицах, [слева, снизу, справа, сверху]; s — разнос, без него — как сейчас */
  bounds(s) {
    const b = [1e9, 1e9, -1e9, -1e9];
    this.layers.forEach((l) => {
      const [m0, m1, m2, m3, m4, m5] = this.affine(l, s, 0, 0), { x, y, w, h } = l.c;
      [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].forEach(([u, v]) => {
        const X = (m0 * u + m2 * v + m4 - CX) * this.unit, Y = -(m1 * u + m3 * v + m5 - CY) * this.unit;
        b[0] = Math.min(b[0], X); b[1] = Math.min(b[1], Y); b[2] = Math.max(b[2], X); b[3] = Math.max(b[3], Y);
      });
    });
    return b;
  }
  guides() { // направляющие в пикселях экрана: рамка выделения, линейки, опорные точки с координатами
    this.hud = new THREE.Scene(); this.hudCam = new THREE.OrthographicCamera(0, 1, 1, 0, -10, 10);
    const line = (max, color, opacity) => { const g = new THREE.BufferGeometry(), a = new Float32Array(max * 6); g.setAttribute('position', new THREE.BufferAttribute(a, 3).setUsage(THREE.DynamicDrawUsage)); const o = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthTest: false, depthWrite: false, toneMapped: false })); o.frustumCulled = false; o.userData = { a, n: 0 }; this.hud.add(o); return o; };
    this.lnFrame = line(420, '#ffffff', 0.5); this.lnTicks = line(420, '#ffffff', 0.62); this.lnPts = line(120, '#ffffff', 0.95); this.lnHandles = line(40, '#ff6a62', 0.95);
    // опорные точки: слой, координата в исходном фото, сдвиг подписи в пикселях, есть ли усики
    const pts = [['frame', 735, 91, -12, 15, 1], ['frame', 1002, 262, 11, 0], ['frame', 1081, 660, 12, 14], ['frame', 1033, 891, 14, -13, 1], ['front', 168, 233, 0, 0], ['front', 672, 752, 27, -13, 1]];
    this.labels = new Labels(3 + pts.length);
    const T = (row, right) => { const m = this.labels.mesh(row, right); this.hud.add(m); return m; };
    this.tl = T(0, false); this.bl = T(1, false); this.br = T(2, true);
    this.anchors = pts.map(([n, x, y, sx, sy, arms], i) => ({ l: this.layers.find((q) => q.name === n), x, y, sx, sy, arms, label: T(3 + i, sx < 0) }));
    this.tips = this.labels.mat.clone(); this.anchors.forEach((a) => { a.label.material = this.tips; }); // подписи точек гаснут, когда слои сходятся: рамка сужается, и им негде стоять
    this.labels.set(0, 'ЛОГОТИП / 3 СЛОЯ'); this.labels.set(1, '681 × 806 PX'); this.v = new THREE.Vector3();
  }
  seg(o, x1, y1, x2, y2) { const u = o.userData, k = u.n++ * 6; if (k + 6 > u.a.length) return; u.a[k] = x1; u.a[k + 1] = y1; u.a[k + 3] = x2; u.a[k + 4] = y2; }
  drawGuides() {
    const all = [this.lnFrame, this.lnTicks, this.lnPts, this.lnHandles]; all.forEach((o) => { o.userData.n = 0; });
    const { w, h, f, dpr } = this, snap = (v) => (Math.floor(v * dpr) + 0.5) / dpr; // линии ложатся ровно на пиксели
    const k = this.ppu * CAM_Z / (CAM_Z + this.back), X = (x) => this.cx + x * k, Y = (y) => h - this.cy + y * k;
    const [b0, b1, b2, b3] = this.bounds(), L = snap(X(b0 - PAD)), R = snap(X(b2 + PAD)), B = snap(Y(b1 - PAD)), T = snap(Y(b3 + PAD)), M = snap((L + R) / 2), C = snap((B + T) / 2);
    // пунктир медленно бежит по часовой стрелке — как выделение в графическом редакторе
    const ants = (x1, y1, x2, y2) => {
      const len = Math.hypot(x2 - x1, y2 - y1), step = len / (Math.max(1, Math.round(len / 14)) + 0.5), run = (this.time * 5) % step, at = (d) => [mix(x1, x2, d / len), mix(y1, y2, d / len)];
      for (let d = run - step; d < len; d += step) { const a = Math.max(0, d), b = Math.min(len, d + step / 2); if (b - a > 0.4) this.seg(this.lnFrame, ...at(a), ...at(b)); }
    };
    ants(L, T, R, T); ants(R, T, R, B); ants(R, B, L, B); ants(L, B, L, T);
    const n = Math.round((R - L) / (7 * f) / 10) * 10;
    for (let i = 0; i <= n; i++) { const x = snap(mix(L, R, i / n)), t = (i % 10 === 0 ? 15 : i % 5 === 0 ? 10 : 5) * f; this.seg(this.lnTicks, x, T + 10 * f, x, T + 10 * f + t); this.seg(this.lnTicks, x, B - 10 * f, x, B - 10 * f - t); }
    if (this.cursor) { const x = snap(clamp(this.cursor.x, L, R)), t = 19 * f * this.cursor.a; this.seg(this.lnHandles, x, T + 8 * f, x, T + 8 * f + t); this.seg(this.lnHandles, x, B - 8 * f, x, B - 8 * f - t); } // красная метка на линейках идёт за курсором
    const pop = 1 + this.snap * 0.8; // когда слои встали на место, точки коротко «щёлкают»
    const box = (o, x, y, q) => { const a = snap(x - q), c = snap(x + q), d = snap(y - q), e = snap(y + q); this.seg(o, a, d, c, d); this.seg(o, c, d, c, e); this.seg(o, c, e, a, e); this.seg(o, a, e, a, d); };
    [[L, T], [M, T], [R, T], [L, C], [R, C], [L, B], [M, B], [R, B]].forEach(([x, y]) => box(this.lnPts, x, y, 4.5 * f * pop));
    const tips = smooth(0.72, 0.92, this.apart); this.tips.opacity = tips;
    this.anchors.forEach((a, i) => {
      const [m0, m1, m2, m3, m4, m5] = this.affine(a.l), px = m0 * a.x + m2 * a.y + m4, py = m1 * a.x + m3 * a.y + m5, near = (CAM_Z - a.l.z) / CAM_Z * this.unit;
      const p = this.v.set((px - CX) * near, -(py - CY) * near, a.l.z).applyMatrix4(this.mark.matrixWorld).project(this.camera), x = (p.x + 1) / 2 * w, y = (p.y + 1) / 2 * h;
      box(this.lnPts, x, y, 3.6 * f * pop);
      if (a.arms) { const t = 0.32 + Math.cos(this.time * 0.5 + i) * 0.2, dx = Math.cos(t) * 40 * f, dy = Math.sin(t) * 40 * f; this.seg(this.lnHandles, x - dx, y - dy, x + dx, y + dy); box(this.lnHandles, x - dx, y - dy, 2.2 * f); box(this.lnHandles, x + dx, y + dy, 2.2 * f); }
      this.labels.set(3 + i, `X ${Math.round(px - a.l.x)}  Y ${Math.round(py - a.l.y)}`);
      a.label.position.set(this.fix(x + a.sx * f), this.fix(y + a.sy * f), 0); a.label.visible = Boolean(a.sx) && this.ppu > 76 && tips > 0; // на маленьком знаке подписям тесно
    });
    this.tl.position.set(this.fix(L), this.fix(T + 36 * f), 0); this.bl.position.set(this.fix(L), this.fix(B - 38 * f), 0); this.br.position.set(this.fix(R), this.fix(B - 38 * f), 0); this.bl.visible = R - L > 218 * f; // на узкой рамке две подписи в одну строку не помещаются
    const done = Math.round((1 - this.apart) * 100); this.labels.set(2, done >= 100 ? 'ЗНАК СОБРАН' : `СЛОИ СВЕДЕНЫ НА ${done} %`);
    all.forEach((o) => { o.geometry.setDrawRange(0, o.userData.n * 2); o.geometry.attributes.position.needsUpdate = true; });
  }
  fix(v) { return Math.round(v * this.dpr) / this.dpr; }
  post() {
    const small = SMALL.matches, half = { type: THREE.HalfFloatType };
    this.far = new THREE.WebGLRenderTarget(4, 4, { ...half, samples: small ? 2 : 4, depthTexture: new THREE.DepthTexture(4, 4) });
    this.soft = new THREE.WebGLRenderTarget(4, 4, { ...half, depthBuffer: false });
    const u = { tColor: { value: this.far.texture }, tDepth: { value: this.far.depthTexture }, uPx: { value: new THREE.Vector2() }, uFocus: { value: CAM_Z }, uScale: { value: 1 }, uMax: { value: 1 } }; this.lens = u;
    this.gather = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: u, vertexShader: FLAT, fragmentShader: GATHER, depthTest: false, depthWrite: false }));
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { ...u, tBlur: { value: this.soft.texture }, uOn: { value: 1 } }, vertexShader: FLAT, fragmentShader: COMPOSE, depthTest: false, depthWrite: false }));
    sheet.frustumCulled = false; sheet.renderOrder = -10; this.top.add(sheet); this.sheet = sheet;
    this.composer = new EffectComposer(this.renderer, new THREE.WebGLRenderTarget(4, 4, { ...half, samples: small ? 2 : 4 }));
    this.composer.addPass(new RenderPass(this.top, this.camera));
    this.composer.addPass(new OutputPass());
    this.composer.addPass(new ShaderPass({ // виньетка и лёгкое зерно
      uniforms: { tDiffuse: { value: null }, uT: { value: 0 } },
      vertexShader: 'varying vec2 v; void main() { v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform sampler2D tDiffuse; uniform float uT; varying vec2 v;
        float h(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 45758.5); }
        void main() { vec3 c = texture2D(tDiffuse, v).rgb; float d = distance(v, vec2(0.5));
          c *= 1.0 - smoothstep(0.32, 0.86, d) * 0.5; c += (h(gl_FragCoord.xy + uT) - 0.5) * 0.018; gl_FragColor = vec4(c, 1.0); }`,
    }));
  }
  /* свободное место между заголовком, карточкой и заметками — в пикселях сцены */
  area(w, h, small) {
    const lab = document.querySelector('.lab'), gap = small ? 14 : 26; if (!lab) return [w * 0.36, h * 0.06, w * 0.75, h * 0.86];
    const o = lab.getBoundingClientRect(), k = lab.offsetWidth / o.width || 1;
    const box = (sel, text) => { const e = lab.querySelector(sel); let r; if (text) { const q = document.createRange(); q.selectNodeContents(e); r = q.getBoundingClientRect(); } else r = e.getBoundingClientRect(); return [(r.left - o.left) * k, (r.top - o.top) * k, (r.right - o.left) * k, (r.bottom - o.top) * k]; };
    const title = box('h1', true), cta = box('.lab__cta', true);
    if (small) { const side = (w - Math.min(w, 520)) / 2 + 26; return [side, title[3] + gap, w - side, cta[1] - gap]; }
    const pill = box('.pill'), glass = box('.glass'), notes = box('.lab__notes'), qr = box('.lab__qr');
    return [Math.max(title[2], pill[2], cta[2]) + gap, Math.min(glass[1], 64), glass[0] - gap, Math.min(notes[1], qr[1]) - 12];
  }
  resize() {
    const w = this.host.clientWidth, h = this.host.clientHeight, small = SMALL.matches; if (!w || !h) return;
    // 0 — полное качество; 1 — без размытия, пиксель в пиксель; 2 — чуть мягче, но подписи ещё читаются
    const full = Math.min(devicePixelRatio || 1, small ? 1.4 : 1.5), dpr = this.level ? Math.min(full, small ? 1.2 : 1) * (this.level === 2 ? 0.85 : 1) : full;
    this.w = w; this.h = h; this.dpr = dpr; this.f = small ? 0.86 : clamp(w / 1440, 0.86, 1.3);
    this.renderer.setPixelRatio(dpr); this.renderer.setSize(w, h, false); this.composer.setPixelRatio(dpr); this.composer.setSize(w, h);
    const W = Math.floor(w * dpr), H = Math.floor(h * dpr), sw = Math.ceil(W / 2), sh = Math.ceil(H / 2), blur = !this.level && !small;
    this.far.setSize(W, H); this.soft.setSize(blur ? sw : 1, blur ? sh : 1); this.sheet.material.uniforms.uOn.value = blur ? 1 : 0; this.blur = blur;
    this.lens.uPx.value.set(1 / sw, 1 / sh); this.lens.uMax.value = 7.5 * sh / 645; this.lens.uScale.value = 112 * sh / 645;
    // знак с рамкой вписываем в свободное место: он не заходит ни под заголовок, ни под карточку
    this.unit = 4.75 / 803; this.spread0 = small ? 0.3 : 0.42;
    const [l, t, r, b] = this.area(w, h, small), [b0, b1, b2, b3] = this.bounds(this.spread0), rule = 47 * this.f, one = h / 2 / Math.tan(FOV * Math.PI / 360) / CAM_Z;
    this.ppu = Math.max(one * 0.42, Math.min((r - l) / (b2 - b0 + PAD * 2), (b - t - rule * 2) / (b3 - b1 + PAD * 2), one * 1.12));
    this.cx = (l + r) / 2 - (b0 + b2) / 2 * this.ppu; this.cy = (t + b) / 2 + (b1 + b3) / 2 * this.ppu;
    this.camera.aspect = w / h; this.camera.zoom = this.ppu / one;
    this.camera.setViewOffset(w, h, w / 2 - this.cx, h / 2 - this.cy, w, h); this.camera.updateProjectionMatrix();
    this.hudCam.right = w; this.hudCam.top = h; this.hudCam.updateProjectionMatrix(); this.labels.scale(dpr, 11 * this.f);
    this.host.classList.toggle('is-lite', this.level > 0); // стекло рядом тоже перестаёт размывать фон
    this.wake();
  }
  place(b, dt) {
    b.z += dt * b.v * 1.55; if (b.z > NEAR) { b.z = FAR; if (!b.work) b.a = aside(b.a + 2.4); }
    const t = this.time, clear = b.r < 4.4 ? smooth(-16, -4, b.z) * 3.9 : smooth(-16, -4, b.z) * 1.6; // у логотипа поток расступается
    const r = Math.hypot(b.r, clear), a = b.a + b.z * 0.012 + Math.sin(t * 0.13 + b.ph) * 0.1;
    const o = this.o; o.position.set(Math.cos(a) * r * 1.22 + Math.sin(t * 0.3 + b.ph) * 0.18, Math.sin(a) * r * 0.78 + Math.cos(t * 0.26 + b.ph) * 0.18, b.z);
    if (b.work) o.rotation.set(Math.sin(t * 0.21 + b.ph) * 0.34, Math.sin(t * 0.17 + b.ph * 2) * 0.5 - Math.cos(a) * 0.3, Math.sin(t * 0.13 + b.ph) * 0.24);
    else o.rotation.set(b.rx + t * b.spin, b.ry + t * b.spin * 0.8, b.rz + t * b.spin * 0.35);
    const grow = smooth(FAR, FAR + 16, b.z); o.scale.setScalar(Math.max(0.0001, b.s * grow));
    if (b.mesh.isInstancedMesh) { o.updateMatrix(); b.mesh.setMatrixAt(b.i, o.matrix); b.mesh.instanceMatrix.needsUpdate = true; } else { b.mesh.position.copy(o.position); b.mesh.rotation.copy(o.rotation); b.mesh.scale.copy(o.scale); }
  }
  move(dt) {
    const p = this.p, calmDown = 1 - smooth(0.08, 0.4, p), back = smooth(0.42, 0.78, p) * 2.7; this.back = back;
    // после заставки полёт набирает ход постепенно, а быстрая прокрутка его подгоняет
    const push = dt ? Math.min(Math.abs(p - this.p0) / dt, 1.5) : 0; this.p0 = p;
    this.run = damp(this.run, 1, 1.2, dt); this.rush = damp(this.rush, push, push > this.rush ? 8 : 2, dt);
    const go = dt * this.run * (1 + this.rush * 0.8), fly = dt * this.run * (1 + this.rush * 6);
    this.time += go; this.bodies.forEach((b) => this.place(b, fly));
    const d = this.dustPoints.geometry.attributes.position; for (let i = 2; i < d.array.length; i += 3) { d.array[i] += fly * 1.3; if (d.array[i] > 5) d.array[i] = FAR; } d.needsUpdate = true;
    this.setLayers(p);
    const joined = p > JOIN.front[1] - 0.01; if (joined && !this.joined && dt) { this.snap = 1; this.sweep = -0.35; } this.joined = joined;
    this.snap = damp(this.snap, 0, 4, dt);
    this.eye.lerp(this.pointer, 1 - Math.exp(-dt * 2.4));
    const lag = (this.pointer.x - this.eye.x) * 0.06; // знак чуть опережает камеру: у него есть вес
    this.camera.position.set(this.eye.x * 1.5 * calmDown, -this.eye.y * 0.9 * calmDown, CAM_Z + back); this.camera.lookAt(0, 0, 0);
    this.lens.uFocus.value = CAM_Z + back; this.camera.updateMatrixWorld();
    const sway = 1 - calmDown * 0.4; // собранный знак покачивается свободнее
    this.mark.rotation.set(Math.sin(this.time * 0.35) * 0.05 * sway + this.eye.y * 0.05, Math.sin(this.time * 0.27) * 0.12 * sway + (this.eye.x * 0.1 + lag) * calmDown + this.eye.x * 0.12 * (1 - calmDown), 0);
    this.mark.scale.setScalar(1 + this.snap * this.snap * 0.022); this.mark.updateMatrixWorld();
    this.sweep += dt * this.run * (0.22 + this.snap * 1.5); if (this.sweep > 2) this.sweep = -0.6; this.glint.value = this.sweep;
    if (this.cursor) { this.cursor.x = damp(this.cursor.x, this.cursor.to, 16, dt); this.cursor.a = damp(this.cursor.a, 1, 6, dt); }
    this.drawGuides();
  }
  render() {
    const r = this.renderer; r.setRenderTarget(this.far); r.render(this.scene, this.camera);
    if (this.blur) { r.setRenderTarget(this.soft); this.gather.render(r); }
    r.setRenderTarget(null);
    this.composer.passes[this.composer.passes.length - 1].uniforms.uT.value = (this.time * 60) % 97;
    this.composer.render();
    r.autoClear = false; r.render(this.hud, this.hudCam); r.autoClear = true; // направляющие — поверх кадра
  }
  ready() {
    this.move(0); this.render(); this.shown = true; this.host.classList.add('is-3d'); dispatchEvent(new Event('ww:3d'));
    this.play = player(this.host, (dt) => { this.move(dt); this.render(); }, () => this.slower()); this.play.go();
  }
  /* кадры тяжёлые: сначала убираем размытие, потом снижаем чёткость; не помогло — останавливаем полёт, кадр меняется только при прокрутке */
  slower() { const more = ++this.level <= 2; if (!more) this.level = 1; this.resize(); return more; }
  get still() { return REDUCED || !this.play || this.play.still; }
  point(x, y) { // курсор в координатах окна
    const r = this.canvas.getBoundingClientRect(), to = (x - r.left) / (r.width || 1) * this.w;
    this.pointer.set(x / innerWidth * 2 - 1, y / innerHeight * 2 - 1); if (this.cursor) this.cursor.to = to; else this.cursor = { x: to, to, a: 0 };
  }
  wake() { if (this.shown && !this.dead) { this.move(0); this.render(); } }
  stop() { this.dead = true; if (this.play) this.play.dead = true; this.host.classList.remove('is-3d', 'is-lite'); dispatchEvent(new Event('ww:3d')); this.canvas.remove(); this.renderer.dispose(); }
}

/* ====================================================== запуск */
const host = document.querySelector('[data-hero3d]');
if (host) {
  let hero = null;
  try {
    hero = new Hero(host);
    new ResizeObserver(() => hero.resize()).observe(host);
    addEventListener('ww:hero', (e) => { hero.p = e.detail; if (hero.still) hero.wake(); });
    if (matchMedia('(hover: hover) and (pointer: fine)').matches && !REDUCED) addEventListener('pointermove', (e) => hero.point(e.clientX, e.clientY), { passive: true });
    hero.canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); hero.stop(); });
    host.hero = hero; // нужен скрипту, который снимает картинку-заставку
  } catch (e) { console.warn('3D не запустилось, остаётся картинка', e); if (hero) hero.stop(); }
}
