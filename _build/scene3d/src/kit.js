/* WIWENTRACK — общее для обеих 3D-сцен: математика, формы, материалы, свет */
import * as THREE from 'three';

export const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const SMALL = matchMedia('(max-width: 900px)');
export const RED = '#a5080c';

export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const mix = (a, b, t) => a + (b - a) * t;
// плавное приближение к цели: одинаково быстро при 30, 60 и 144 кадрах в секунду
export const damp = (x, to, speed, dt) => mix(x, to, 1 - Math.exp(-speed * dt));
// мягкий разгон и мягкая остановка: 0 → 1 между a и b, без толчков в начале и в конце
export const settle = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * t * (t * (t * 6 - 15) + 10); };
// повторяемая случайность: первый кадр всегда совпадает с картинкой-заставкой
export function seeded(n) { let s = n >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

/* ---------- формы ---------- */
export function slab(w, h, d, r) { // карточка со скруглением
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
export function dash() { // штрих дорожной разметки — как в логотипе
  const s = new THREE.Shape(); s.moveTo(-0.5, -0.16); s.lineTo(0.32, -0.16); s.lineTo(0.5, 0.16); s.lineTo(-0.32, 0.16); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 }); g.center(); return g;
}

/* ---------- материалы: слишком яркие блики срезаем, чтобы не рябили ---------- */
export const calm = (m) => { m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', '#include <opaque_fragment>\n  gl_FragColor.rgb = min(gl_FragColor.rgb, vec3(1.25));'); }; return m; };
export const lacquer = () => calm(new THREE.MeshPhysicalMaterial({ color: RED, roughness: 0.36, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.5 }));
export const black = () => calm(new THREE.MeshPhysicalMaterial({ color: '#0d0d10', roughness: 0.32, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 1.2 }));
export const steel = () => calm(new THREE.MeshPhysicalMaterial({ color: '#c3c8cd', metalness: 0.7, roughness: 0.5, envMapIntensity: 0.6 }));

/* ---------- студия: отражения, фон и свет ---------- */
export function studio(renderer, scene) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#0c0b0d'); // мягкие панели: холодная справа сверху, красная слева снизу
  const g = new THREE.PlaneGeometry(1, 1);
  [['#eaf2f7', 5, [8, 8, 5], [10, 5]], ['#ff2b26', 2.2, [-8, -4, 4], [6, 9]], ['#cfe0ea', 3, [4, 5, -9], [12, 4]], ['#ffffff', 2.4, [-5, 9, 2], [3, 8]]].forEach(([c, k, pos, size]) => {
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(...pos); m.scale.set(size[0], size[1], 1); m.lookAt(0, 0, 0); s.add(m);
  });
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(s, 0.03).texture; pm.dispose();

  const c = document.createElement('canvas'); c.width = 1024; c.height = 600; const x = c.getContext('2d');
  x.fillStyle = '#0b0608'; x.fillRect(0, 0, 1024, 600);
  [[960, -40, 760, '96,112,124', 0.95], [1060, 150, 420, '150,168,178', 0.42], [40, 560, 620, '150,10,14', 0.62], [520, 300, 420, '120,8,12', 0.34]].forEach(([px, py, r, rgb, a]) => {
    const q = x.createRadialGradient(px, py, 0, px, py, r); q.addColorStop(0, `rgba(${rgb},${a})`); q.addColorStop(0.5, `rgba(${rgb},${a * 0.36})`); q.addColorStop(1, `rgba(${rgb},0)`); x.fillStyle = q; x.fillRect(0, 0, 1024, 600);
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; scene.background = t;

  const add = (color, k, lx, ly, lz) => { const l = new THREE.DirectionalLight(color, k); l.position.set(lx, ly, lz); scene.add(l); };
  add('#eef6fb', 2.6, 6, 8, 6); add('#ff2a22', 1.5, -7, -3, 4); add('#d6e6ef', 3.4, 5, 5, -8);
  scene.add(new THREE.HemisphereLight('#aebfca', '#3a0508', 0.35));
}

/* ---------- кадры: сцена идёт, только когда её видно, с частотой экрана ----------
   frame(сек) рисует кадр. quality(0…2) просят, когда кадры не успевают: 0 — полное качество, 2 — самое лёгкое.
   Телефон в режиме экономии сам держит 30 кадров: снижать качество там бесполезно, и мы возвращаем полное.
   Если и самое лёгкое качество не тянет (меньше 24 кадров), полёт останавливаем. */
export function player(host, frame, quality) {
  let last = 0, raf = 0, step = 1 / 60, skip = 14, level = 0, before = 0, capped = false, took = [], since = 0;
  const me = { on: true, dead: false, still: false, go() { if (!raf && !me.dead && !me.still && !REDUCED) { last = performance.now(); raf = requestAnimationFrame(tick); } } };
  function set(l) { level = l; skip = 14; quality(l); }
  function judge(ms) {
    if (skip > 0) { skip -= Math.max(1, Math.floor(ms / 60)); took = []; since = 0; return; } // первые кадры всегда тяжёлые
    took.push(ms); since += ms; if (took.length < 45 && (since < 1500 || took.length < 4)) return;
    const mid = took.sort((a, b) => a - b)[took.length >> 1]; took = []; since = 0; // середина: одиночная заминка не в счёт
    if (mid > 42) { if (level < 2) { before = 0; set(level + 1); } else { me.still = true; quality(1); } return; }
    if (capped || mid < 21) return;
    if (before && mid > before * 0.85) { capped = true; set(0); } else if (level < 2) { before = mid; set(level + 1); } else capped = true;
  }
  function tick(now) {
    raf = 0; if (me.dead || !me.on || document.hidden) return;
    const ms = now - last; last = now;
    if (ms > 0 && ms < 5000) judge(ms);
    if (me.still) return;
    step += (clamp(ms / 1000, 0, 0.05) - step) * 0.2; // шаг сглажен: неровные кадры не видны как рывки
    frame(step); raf = requestAnimationFrame(tick);
  }
  new IntersectionObserver((e) => { me.on = e[e.length - 1].isIntersecting; if (me.on) me.go(); }).observe(host);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) me.go(); });
  return me;
}
