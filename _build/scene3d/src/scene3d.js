/* WIWENTRACK — страница 404: цифры из трёх слоёв, как логотип, в том же потоке карточек.
   Слои расходятся у курсора и по очереди сами; по цифре можно щёлкнуть, и она провернётся.
   Сборка: npm run build → js/scene3d.js. До загрузки на этом месте обычная надпись «404». */
import * as THREE from 'three';
import DIGITS from './digits.json';
import { REDUCED, SMALL, clamp, smooth, mix, damp, seeded, slab, dash, calm, lacquer, black, steel, studio, player } from './kit.js';

const CAM_Z = 14, FOV = 30, FAR = -40, NEAR = 11, SIZE = 3.4, GAP = 0.05; // SIZE — кегль надписи в единицах сцены, GAP — разрядка, как в стилях

/* контур цифры → форма для выдавливания; начало координат в середине цифры */
function shapes({ adv, path }, mid) {
  const p = new THREE.ShapePath(), X = (x) => (x - adv / 2) * SIZE, Y = (y) => (y - mid) * SIZE;
  path.forEach(([c, x1, y1, x2, y2]) => {
    if (c === 'M') p.moveTo(X(x1), Y(y1)); else if (c === 'L') p.lineTo(X(x1), Y(y1)); else p.quadraticCurveTo(X(x1), Y(y1), X(x2), Y(y2));
  });
  return p.toShapes();
}
/* шлифованный металл, как у надписи в логотипе: светлый верх, тёмный горизонт, светлый низ */
function sheen() {
  const c = document.createElement('canvas'); c.width = 4; c.height = 256; const g = c.getContext('2d'), q = g.createLinearGradient(0, 0, 0, 256);
  [[0, '#ffffff'], [0.3, '#dfe3e6'], [0.53, '#8b9299'], [0.56, '#f4f6f7'], [0.8, '#c3c9ce'], [1, '#eef0f2']].forEach(([a, b]) => q.addColorStop(a, b)); g.fillStyle = q; g.fillRect(0, 0, 4, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function lay(g) { const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, 0.5, clamp(p.getY(i) / SIZE / 0.74 + 0.5, 0.01, 0.99)); }
/* пружина: догоняет цель, чуть перелетает и успокаивается. Шаг мелкий, поэтому ход одинаков при любой частоте кадров */
function spring(k, c) {
  return { x: 0, v: 0, to: 0, step(dt) { for (let n = Math.max(1, Math.ceil(dt / 0.008)), h = dt / n; n--;) { this.v += ((this.to - this.x) * k - this.v * c) * h; this.x += this.v * h; } return this.x; } };
}

class Lost {
  constructor(host) {
    this.host = host; this.frame = host.closest('.phero__frame'); this.text = host.querySelector('.poster-img');
    const canvas = this.canvas = document.createElement('canvas'); canvas.className = 'lost'; canvas.setAttribute('aria-hidden', 'true');
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.toneMapping = THREE.NeutralToneMapping; this.renderer.toneMappingExposure = 1.06;
    this.scene = new THREE.Scene(); this.scene.fog = new THREE.FogExp2('#170609', 0.026); studio(this.renderer, this.scene);
    this.camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 80);
    this.time = 0; this.run = 0; this.level = 0; this.mouse = null; this.pointer = new THREE.Vector2(); this.eye = new THREE.Vector2();
    this.digits(); this.flow(); this.frame.prepend(canvas); this.resize();
  }
  digits() {
    const map = sheen(), face = calm(new THREE.MeshPhysicalMaterial({ map, emissive: '#ffffff', emissiveMap: map, emissiveIntensity: 0.4, metalness: 0.15, roughness: 0.34, clearcoat: 1, clearcoatRoughness: 0.14, envMapIntensity: 0.42 }));
    const red = lacquer(), dark = black(); red.emissive.set('#5a0406'); [face, red, dark].forEach((m) => { m.fog = false; });
    const coat = [[face, 0.16, 0.012, 1], [red, 0.18, 0.05, 0], [dark, 0.18, 0.09, -1]]; // материал, толщина, насколько слой шире буквы, место
    const { asc, desc, glyphs } = DIGITS; this.mid = 0.35; // середина цифр — на половине их высоты
    this.adv = glyphs[4].adv * 2 + glyphs[0].adv + GAP * 2; this.base = asc / (asc + desc);
    let x = -this.adv / 2; const made = {};
    this.list = ['4', '0', '4'].map((ch, i) => {
      const g = new THREE.Group(), adv = glyphs[ch].adv, home = (x + adv / 2) * SIZE; x += adv + GAP;
      made[ch] = made[ch] || coat.map(([, depth, size]) => { const q = new THREE.ExtrudeGeometry(shapes(glyphs[ch], this.mid), { depth, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.03, bevelOffset: size - 0.03, bevelSegments: 4, curveSegments: 14 }); q.translate(0, 0, -depth / 2); lay(q); return q; });
      const layers = coat.map(([mat, , , place], k) => { const m = new THREE.Mesh(made[ch][k], mat); m.userData.place = place; g.add(m); return m; });
      g.position.x = home; this.scene.add(g);
      return { g, layers, home, open: spring(46, 7), turn: spring(26, 4.6), tilt: spring(30, 6), i };
    });
  }
  flow() {
    const rnd = seeded(19), small = SMALL.matches; this.bodies = []; this.o = new THREE.Object3D();
    [[slab(1.5, 1.5, 0.15, 0.24), lacquer(), small ? 7 : 13, 1], [slab(1.2, 1.6, 0.15, 0.24), black(), small ? 3 : 6, 1], [slab(2.1, 1.1, 0.15, 0.24), lacquer(), small ? 5 : 10, 1], [dash(), steel(), small ? 14 : 30, 0.36], [slab(1, 1, 0.24, 0.2), lacquer(), small ? 12 : 26, 0.17]].forEach(([geo, mat, n, size]) => {
      const mesh = new THREE.InstancedMesh(geo, mat, n); mesh.frustumCulled = false; this.scene.add(mesh);
      for (let i = 0; i < n; i++) this.bodies.push({ mesh, i, s: size * (0.7 + rnd() * 0.7), a: rnd() * 6.28, r: (size === 1 ? 4.6 : 3.2) + rnd() * 6, z: mix(FAR, NEAR, rnd()), v: 0.8 + rnd() * (size === 1 ? 0.5 : 1), ph: rnd() * 6.28, spin: (rnd() - 0.5) * (size === 1 ? 0.5 : 1.4), rx: rnd() * 6.28, ry: rnd() * 6.28, rz: rnd() * 6.28 });
    });
  }
  resize() {
    const w = this.frame.clientWidth, h = this.frame.clientHeight; if (!w || !h) return;
    const small = SMALL.matches, dpr = Math.min(devicePixelRatio || 1, small ? 1.4 : 1.75) * [1, 0.8, 0.62][this.level];
    this.renderer.setPixelRatio(dpr); this.renderer.setSize(w, h, false);
    // объёмные цифры встают ровно на место надписи: тот же шрифт, тот же кегль, та же строка
    const q = document.createRange(); q.selectNodeContents(this.text); const t = q.getBoundingClientRect(), f = this.frame.getBoundingClientRect();
    const size = parseFloat(getComputedStyle(this.text).fontSize), cx = t.left + (t.width - GAP * size) / 2 - f.left, // разрядка стоит и после последней цифры
      cy = t.top + t.height * this.base - this.mid * size - f.top;
    this.w = w; this.h = h; this.cx = cx; this.cy = cy; this.ppu = size / SIZE;
    const one = h / 2 / Math.tan(FOV * Math.PI / 360) / CAM_Z; this.camera.aspect = w / h; this.camera.zoom = this.ppu / one;
    this.camera.setViewOffset(w, h, w / 2 - cx, h / 2 - cy, w, h); this.camera.updateProjectionMatrix();
    this.move(0); this.render();
  }
  move(dt) {
    this.run = damp(this.run, 1, 1.4, dt); const go = dt * this.run, t = this.time += go;
    this.bodies.forEach((b) => {
      b.z += go * b.v * 1.5; if (b.z > NEAR) { b.z = FAR; b.a += 2.4; }
      const o = this.o, r = b.r + smooth(-14, -2, b.z) * 1.4, a = b.a + b.z * 0.014 + Math.sin(t * 0.13 + b.ph) * 0.1;
      o.position.set(Math.cos(a) * r * 1.3, Math.sin(a) * r * 0.74 - 0.8, b.z); o.rotation.set(b.rx + t * b.spin, b.ry + t * b.spin * 0.8, b.rz + t * b.spin * 0.35);
      o.scale.setScalar(Math.max(0.0001, b.s * smooth(FAR, FAR + 12, b.z))); o.updateMatrix(); b.mesh.setMatrixAt(b.i, o.matrix); b.mesh.instanceMatrix.needsUpdate = true;
    });
    this.eye.lerp(this.pointer, 1 - Math.exp(-dt * 2.6));
    this.camera.position.set(this.eye.x * 1.1, -this.eye.y * 0.7, CAM_Z); this.camera.lookAt(0, 0, 0);
    this.list.forEach((d) => {
      // слои раскрываются у курсора; без курсора волна сама проходит по цифрам
      const near = this.mouse ? Math.exp(-Math.pow(Math.hypot(this.mouse.x - d.home, this.mouse.y * 0.7) / 1.5, 2)) : 0, wave = Math.pow(Math.max(0, Math.sin(t * 0.75 - d.i * 0.9)), 6);
      d.open.to = Math.max(near, wave * 0.75); const s = d.open.step(dt);
      if (this.mouse) d.tilt.to = clamp((this.mouse.x - d.home) * 0.13, -0.4, 0.4) * smooth(4, 1, Math.abs(this.mouse.x - d.home)); else d.tilt.to = 0;
      const lean = d.tilt.step(dt), turn = d.turn.step(dt);
      d.g.rotation.set(Math.sin(t * 0.6 + d.i * 1.3) * 0.06 * this.run, -0.2 * s + lean + turn + Math.sin(t * 0.5 + d.i) * 0.1 * this.run, 0);
      d.g.position.y = Math.sin(t * 0.9 + d.i * 1.1) * 0.05 * this.run; d.g.position.z = s * 0.5;
      d.layers.forEach((m) => { const p = m.userData.place; m.position.set((p - 1) * s * -0.1, p * s * 0.14, p * (0.17 + s * 0.6)); });
    });
  }
  render() { this.renderer.render(this.scene, this.camera); }
  /* курсор: точка на плоскости цифр */
  point(x, y) {
    const f = this.frame.getBoundingClientRect(); this.pointer.set(clamp((x - f.left) / f.width * 2 - 1, -1, 1), clamp((y - f.top) / f.height * 2 - 1, -1, 1));
    this.mouse = { x: (x - f.left - this.cx) / this.ppu, y: -(y - f.top - this.cy) / this.ppu };
  }
  hit() { // щелчок по цифре: она делает оборот
    if (!this.mouse || Math.abs(this.mouse.y) > SIZE * 0.45) return;
    const d = this.list.find((q) => Math.abs(this.mouse.x - q.home) < SIZE * 0.26); if (d) d.turn.to += Math.PI * 2 * (this.mouse.x < d.home ? -1 : 1);
  }
  slower() { const more = ++this.level <= 2; if (!more) this.level = 2; this.resize(); return more; }
  start() {
    this.frame.classList.add('is-3d'); this.play = player(this.frame, (dt) => { this.move(dt); this.render(); }, () => this.slower()); this.play.go();
  }
  stop() { if (this.play) this.play.dead = true; this.frame.classList.remove('is-3d'); this.canvas.remove(); this.renderer.dispose(); }
}

/* ====================================================== запуск */
const host = document.querySelector('[data-scene="crash"]');
if (host) document.fonts.ready.then(() => {
  let lost = null;
  try {
    lost = new Lost(host); lost.start(); host.lost = lost; // для проверок
    new ResizeObserver(() => lost.resize()).observe(lost.frame);
    if (!REDUCED) {
      addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') lost.point(e.clientX, e.clientY); }, { passive: true });
      document.documentElement.addEventListener('pointerleave', () => { lost.mouse = null; });
      host.addEventListener('click', (e) => { const had = lost.mouse; lost.point(e.clientX, e.clientY); lost.hit(); if (!had) lost.mouse = null; });
    }
    lost.canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); lost.stop(); });
  } catch (e) { console.warn('3D не запустилось, остаётся надпись', e); if (lost) lost.stop(); }
});
