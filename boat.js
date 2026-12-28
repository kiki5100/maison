// 3D model of the boat. Units: metres. x = forward from the stern platform, y = up from the waterline, z = starboard.
window.buildBoat = function (THREE, texURL) {
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const layers = {}, order = ['fly', 'sup', 'main', 'hull', 'low', 'eng', 'tank', 'under', 'ele'];
  const lift = { fly: 6.6, sup: 4.6, main: 2.5, hull: -2.6, low: 0, eng: 0, tank: 0, under: -2.6, ele: 0 };
  for (const k of order) { const g = new THREE.Group(); g.userData = { mats: new Set(), lift: lift[k], op: 1 }; layers[k] = g; }
  const FL = { low: -.35, eng: -.35, tank: -.35, main: 1.35, fly: 3.3 };
  const interp = (X, Y) => x => { // monotone-ish smooth interpolation
    if (x <= X[0]) return Y[0]; const n = X.length - 1; if (x >= X[n]) return Y[n];
    let i = 0; while (x > X[i + 1]) i++;
    const m = k => k <= 0 || k >= n ? 0 : (Y[k + 1] - Y[k - 1]) / (X[k + 1] - X[k - 1]);
    const h = X[i + 1] - X[i], t = (x - X[i]) / h, a = i === 0 ? (Y[1] - Y[0]) / h : m(i), b = i === n - 1 ? (Y[n] - Y[n - 1]) / h : m(i + 1);
    return (2 * t ** 3 - 3 * t * t + 1) * Y[i] + (t ** 3 - 2 * t * t + t) * h * a + (-2 * t ** 3 + 3 * t * t) * Y[i + 1] + (t ** 3 - t * t) * h * b;
  };
  const HX = [1.27, 3, 6, 10, 13, 14.5, 16, 17.5, 18.8, 19.8, 20.3];
  const hb = interp(HX, [2.36, 2.47, 2.52, 2.5, 2.44, 2.32, 2.12, 1.8, 1.45, 1.02, .1]);
  const hs = interp(HX, [.8, 1.7, 1.92, 1.96, 1.98, 2, 2.03, 2.07, 2.1, 2.13, 2.16]);
  const cb = interp(HX, [2.18, 2.27, 2.3, 2.22, 2.02, 1.78, 1.42, .95, .5, .2, .03]);
  const ch = interp(HX, [-.32, -.32, -.32, -.3, -.2, -.05, .22, .65, 1.15, 1.72, 2.12]);
  const hk = interp(HX, [-.98, -1.02, -1.06, -1.085, -1.06, -.96, -.62, -.02, .82, 1.62, 2.1]);
  const half = (x, y) => { // half-breadth of the hull at height y
    if (y <= hk(x)) return 0; const c = ch(x);
    if (y < c) return cb(x) * (y - hk(x)) / (c - hk(x));
    const t = Math.min(1, (y - c) / Math.max(.01, hs(x) - c)); return cb(x) + (hb(x) - cb(x)) * Math.pow(t, .75);
  };
  const mat = (layer, color, o = {}) => {
    const m = new THREE.MeshStandardMaterial(Object.assign({ color, roughness: .62, metalness: .05, side: THREE.DoubleSide }, o));
    m.userData.base = o.opacity || 1; layers[layer].userData.mats.add(m); return m;
  };
  const add = (layer, geo, m, pos, rot) => { const q = new THREE.Mesh(geo, m); if (pos) q.position.copy(pos); if (rot) q.rotation.set(...rot); layers[layer].add(q); return q; };
  const grid = (nu, nv, f, uvf) => {
    const p = [], uv = [], ix = [];
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const q = f(i / nu, j / nv); p.push(q.x, q.y, q.z); const w = uvf ? uvf(q) : [i / nu, j / nv]; uv.push(w[0], w[1]); }
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; ix.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
  };
  const planUV = q => [q.x / 20.4, 1 - (q.z + 2.8) / 5.6];
  const plan = {}; for (const [k, c] of [['fly', 0xc9ae86], ['main', 0xc9ae86], ['low', 0xd9d3c8], ['eng', 0xb9c0c2], ['tank', 0xb9c0c2]]) plan[k] = mat(k, c, { roughness: .85, metalness: 0 });
  // a block standing on a deck; its top shows the same piece of the manual's plan
  const block = (layer, x0, x1, z0, z1, h, side, o = {}) => {
    const y0 = (o.y != null ? o.y : FL[layer]), y1 = y0 + h, i = o.in || 0, k = o.taper || 1;
    const zc = (z0 + z1) / 2, tz = z => zc + (z - zc) * k;
    const top = grid(1, 1, (u, v) => { const x = x0 + (x1 - x0) * u, zz = z0 + (z1 - z0) * v; return V(x, y1, u > .5 ? tz(zz) : zz); }, planUV);
    add(layer, top, plan[layer]);
    const m = side.isMaterial ? side : mat(layer, side);
    const c = [[x0, z0], [x1, tz(z0)], [x1, tz(z1)], [x0, z1]];
    for (let q = 0; q < 4; q++) { const [ax, az] = c[q], [bx, bz] = c[(q + 1) % 4]; add(layer, grid(1, 1, (u, v) => V(ax + (bx - ax) * u, y0 + (y1 - y0) * v, az + (bz - az) * u)), m); }
  };
  const box = (layer, x0, x1, y0, y1, z0, z1, m) => add(layer, new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), m, V((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2));
  const tube = (layer, pts, r, m, closed) => add(layer, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, closed, 'catmullrom', .2), pts.length * 8, r, 8, closed), m);
  const cyl = (layer, a, b, r, m, r2) => { const d = b.clone().sub(a), g = new THREE.CylinderGeometry(r2 == null ? r : r2, r, d.length(), 20); const q = add(layer, g, m, a.clone().add(b).multiplyScalar(.5)); q.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); return q; };

  // ---- hull
  const paint = mat('hull', 0x57534c, { roughness: .32, metalness: .35 }), anti = mat('hull', 0x2a3238, { roughness: .8 }), white = mat('hull', 0xf2f4f3, { roughness: .4 }), glassH = mat('hull', 0x0d1626, { roughness: .15, metalness: .4 });
  for (const s of [-1, 1]) {
    const X = u => 1.27 + (20.3 - 1.27) * (1 - Math.pow(1 - u, 1.25));
    add('hull', grid(70, 10, (u, v) => { const x = X(u), y = ch(x) + (hs(x) - ch(x)) * v; return V(x, y, s * half(x, y)); }), paint);
    add('hull', grid(70, 5, (u, v) => { const x = X(u), y = hk(x) + (ch(x) - hk(x)) * v; return V(x, y, s * half(x, y - 1e-4)); }), anti);
    const rail = []; for (let i = 0; i <= 24; i++) { const x = 1.3 + 19 * i / 24; rail.push(V(x, hs(x), s * (hb(x) + .02))); } tube('hull', rail, .055, white);
    const patch = (x0, x1, lo, hi, m) => add('hull', grid(14, 4, (u, v) => { const x = x0 + (x1 - x0) * u, y = lo(x, u) + (hi(x, u) - lo(x, u)) * v; return V(x, y, s * (half(x, y) + .012)); }), m);
    patch(9.9, 11.45, () => .5, () => 1.17, glassH);
    patch(16.35, 18.5, (x, u) => 1.42 - .32 * Math.min(1, Math.min(u, 1 - u) * 4), (x, u) => 1.44 + .1 * Math.min(1, Math.min(u, 1 - u) * 5), glassH);
    for (const [x, y] of [[7.95, .98], [12.65, 1.05], [13.3, 1.05], [15.25, 1.27]]) { const d = add('hull', new THREE.CylinderGeometry(.16, .16, .04, 24), glassH, V(x, y, s * (half(x, y) + .005)), [Math.PI / 2, 0, 0]); }
    // side fender of the stern platform
    tube('hull', [V(.1, .42, s * 2.45), V(1.5, .42, s * 2.66), V(3.4, .4, s * 2.66), V(5.3, .34, s * (half(5.3, .34) + .02))], .11, white);
  }
  add('hull', grid(1, 14, (u, v) => { const y0 = -.98 + 1.78 * u, z = (v * 2 - 1); const y = y0; return V(1.27, y, z * half(1.27, y)); }), paint);
  // anchor
  const steel = mat('main', 0xc9d2d6, { metalness: .75, roughness: .28 });
  cyl('main', V(19.4, 2.2, 0), V(20.75, 2.1, 0), .05, steel); box('main', 20.55, 20.8, 1.82, 2.06, -.3, .3, steel);

  // ---- stern platform + main deck
  const mainY = interp([1.75, 2, 13.5, 14.15, 20.4], [1.05, 1.35, 1.35, 1.72, 1.9]);
  const mhalf = x => x < .15 ? 2.35 + x * 1.2 : x < 1.6 ? 2.55 : Math.max(.02, half(x, Math.min(hs(x), mainY(x))) - .02);
  add('main', grid(2, 12, (u, v) => V(1.72 * u, .45, (v * 2 - 1) * mhalf(1.72 * u) * .98), planUV), plan.main);
  box('main', 0, 1.6, .2, .43, -2.4, 2.4, mat('main', 0xe6eaea));
  add('main', grid(110, 24, (u, v) => { const x = 1.72 + 18.55 * u; return V(x, mainY(x), (v * 2 - 1) * mhalf(x)); }, planUV), plan.main);
  const mw = mat('main', 0xeef0ea), md = mat('main', 0x2b2e33), wood = mat('main', 0x3a3330), leather = mat('main', 0x6b5042);
  box('main', 1.6, 1.74, .43, 1.35, -1.9, 1.9, mw);
  block('main', 1.45, 2.22, -1.4, 1.4, .72, mw); block('main', 2.22, 3.85, -1.4, 1.4, .42, mw); block('main', 3.12, 3.86, -.78, .78, .7, mat('main', 0xcdb793));
  block('main', 4.7, 5.8, -1.62, -.98, .9, mw);
  block('main', 5.85, 8.8, -1.82, -1.03, .45, mw); block('main', 8.0, 8.8, -1.03, 0, .45, mw); block('main', 5.88, 8.05, .8, 1.62, .45, mw); block('main', 6, 6.62, .15, .78, .4, mw);
  block('main', 8.1, 8.62, .1, 1.72, .95, wood); block('main', 8.8, 9, -1.8, -.02, 1, wood);
  block('main', 9.0, 11.38, -1.86, -1.24, .92, mw); block('main', 10.82, 11.38, -1.24, -.6, .92, mw); block('main', 9.05, 10.25, -.38, .12, .92, mw);
  block('main', 8.65, 11.32, 1.22, 1.75, .45, mw); block('main', 9.15, 10.85, .58, 1.22, .74, md);
  block('main', 11.42, 12.1, .24, .85, .85, leather); block('main', 11.42, 12.1, .92, 1.52, .85, leather); block('main', 11.5, 12.35, 1.62, 1.8, .7, wood);
  const con = mat('main', 0x4a4641);
  add('main', grid(1, 1, (u, v) => V(12.42 + .75 * u, 1.35 + .95 + .42 * u, .25 + 1.6 * v), planUV), con);
  box('main', 12.42, 13.1, 1.35, 2.28, .25, 1.85, con); box('main', 13.1, 13.45, 1.35, 2.7, .25, 1.6, con);
  add('main', new THREE.TorusGeometry(.24, .025, 10, 32), md, V(12.36, 2.42, 1.2), [0, Math.PI / 2, 0]);
  box('main', 12.72, 12.78, 2.5, 2.74, .5, .95, mat('main', 0x10181d)); box('main', 12.72, 12.78, 2.5, 2.74, 1.02, 1.47, mat('main', 0x10181d));
  block('main', 14.25, 14.78, -1.6, 1.6, .38, mw, { y: 1.74 }); block('main', 14.78, 15.38, -1.6, -.82, .38, mw, { y: 1.76 }); block('main', 14.78, 15.38, .82, 1.6, .38, mw, { y: 1.76 });
  block('main', 15.82, 18.0, -1.52, 1.52, .3, mw, { y: 1.8, taper: .84 }); block('main', 18.0, 18.6, -1.25, 1.25, .34, mw, { y: 1.82, taper: .9 });
  cyl('main', V(19.05, 1.88, 0), V(19.05, 2.12, 0), .12, steel); cyl('main', V(19.05, 2.12, 0), V(19.05, 2.2, 0), .16, steel);
  for (const s of [-1, 1]) for (const x of [3.15, 11.05, 19.05]) { const y = mainY(x) + (x < 4 ? .55 : .42), z = s * (hb(x) - (x > 19 ? .32 : .2)); cyl('main', V(x - .14, y, z), V(x + .14, y, z), .03, steel); }
  for (const s of [-1, 1]) { // bulwark and bow rail
    const top = [], mid = []; for (let i = 0; i <= 18; i++) { const x = 9.4 + 11.1 * i / 18, z = s * Math.max(.55, hb(Math.min(x, 20.1)) - .06); top.push(V(x, hs(x) + (i === 0 ? .05 : .75), z)); if (i) mid.push(V(x, hs(x) + .38, z)); }
    tube('main', top, .022, steel); tube('main', mid, .014, steel);
    for (let i = 1; i <= 18; i += 2) { const x = 9.4 + 11.1 * i / 18, z = s * Math.max(.55, hb(Math.min(x, 20.1)) - .06); cyl('main', V(x, hs(x), z), V(x, hs(x) + .75, z), .016, steel); }
    add('main', grid(10, 1, (u, v) => { const x = 1.8 + 3.1 * u; return V(x, 1.35 + v * Math.sin(Math.PI * (.12 + .7 * u)) * .72, s * (mhalf(x) - .42 + .3 * u)); }), mw);
  }
  // gangway
  box('main', -.9, 1.7, .5, .57, -1.86, -1.4, mat('main', 0xb7a27c));
  // ---- cabin shell
  const sw = mat('sup', 0xf3f5f4, { roughness: .35 }), glass = mat('sup', 0x1f3566, { roughness: .12, metalness: .45, opacity: .93 });
  const lev = [[1.36, 1.98, 14.3], [2.0, 1.95, 14.2], [2.66, 1.9, 13.95], [3.22, 1.8, 12.75], [3.42, 1.7, 12.2]];
  const ring = (w, f, y, v) => { const t = v * 2 - 1, s = Math.sign(t), a = Math.abs(t), xs = f - 1.0; if (a > .42) return V(5.72 + (xs - 5.72) * (1 - (a - .42) / .58), y, s * w); const q = a / .42 * Math.PI / 2; return V(xs + (f - xs) * Math.pow(Math.cos(q), .8), y, s * w * Math.pow(Math.sin(q), .7)); };
  const band = (i, m) => add('sup', grid(4, 96, (u, v) => { const A = lev[i], B = lev[i + 1]; return ring(A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u, A[0] + (B[0] - A[0]) * u, v); }), m);
  band(0, sw); band(1, glass); band(2, glass); band(3, sw);
  add('sup', grid(24, 20, (u, v) => { const t = v * 2 - 1, x = 5.72 + (12.2 - 5.72) * u, s = lev[4], e = Math.max(0, (x - 11.2) / 1.0); return V(x, 3.42, t * s[1] * Math.sqrt(Math.max(0, 1 - e * e * .98))); }), sw);
  for (const s of [-1, 1]) for (const [x, dx] of [[6.0, 1.5], [9.9, -.5]]) add('sup', grid(1, 1, (u, v) => V(x + .32 * u + dx * v, 2 + 1.25 * v, s * (1.965 - .16 * v))), sw);
  for (const z of [-1.8, -.9, 0, .9, 1.8]) cyl('sup', V(5.72, 1.36, z), V(5.72, 3.3, z), .03, sw);
  const wiper = mat('sup', 0x15191c); for (const s of [-1, 1]) cyl('sup', V(13.72, 2.72, s * .85), V(12.95, 3.16, s * .35), .02, wiper);
  // ---- flybridge
  const fw = mat('fly', 0xf3f5f4, { roughness: .4 }), fd = mat('fly', 0x262b30), fs = mat('fly', 0xc9d2d6, { metalness: .75, roughness: .28 }), fg = mat('fly', 0x141b26, { roughness: .15, metalness: .4 }), fb = mat('fly', 0x24407c, { roughness: .2, metalness: .3 });
  const fh = x => x < 9.4 ? 2.02 : 2.02 * Math.sqrt(Math.max(0, 1 - Math.pow((x - 9.4) / 1.35, 2) * .62));
  add('fly', grid(40, 10, (u, v) => { const x = 2.15 + 8.2 * u; return V(x, 3.3, (v * 2 - 1) * Math.min(1.86, fh(x))); }, planUV), plan.fly);
  add('fly', grid(40, 10, (u, v) => { const x = 1.9 + 8.6 * u; return V(x, 3.12, (v * 2 - 1) * fh(x)); }), fw);
  for (const s of [-1, 1]) {
    add('fly', grid(40, 1, (u, v) => { const x = 1.9 + 8.6 * u; return V(x, 3.12 + v * (.2 + .5 * Math.min(1, Math.max(0, (x - 4.6) / 2.2))), s * fh(x)); }), fw);
    add('fly', grid(40, 1, (u, v) => { const x = 1.9 + 8.6 * u, y = 3.32 + .5 * Math.min(1, Math.max(0, (x - 4.6) / 2.2)); return V(x, y, s * (fh(x) - .16 * v)); }), fw);
    // hardtop supports
    add('fly', grid(1, 1, (u, v) => V(7.0 + 1.5 * u - 2.1 * v + .2 * u * v, 3.8 + 1.62 * v, s * (1.9 - .3 * v))), fw);
    add('fly', grid(1, 1, (u, v) => V(7.15 + 1.0 * u - 1.45 * v, 3.95 + 1.1 * v, s * (1.9 - .21 * v))), fb);
    cyl('fly', V(8.9, 4.3, s * 1.6), V(9.7, 5.4, s * 1.35), .035, fs);
    const r = []; for (let i = 0; i <= 5; i++) r.push(V(2.1 + 3.2 * i / 5, 4.25, s * 1.86)); r.unshift(V(2.1, 4.25, 0)); tube('fly', r, .022, fs);
    for (let i = 0; i <= 4; i++) cyl('fly', V(2.15 + .78 * i, 3.3, s * 1.86), V(2.15 + .78 * i, 4.25, s * 1.86), .016, fs);
    const r2 = [V(2.1, 3.8, 0), V(2.1, 3.8, s * 1.86), V(5.2, 3.8, s * 1.86)]; tube('fly', r2, .013, fs);
  }
  add('fly', grid(1, 24, (u, v) => { const t = v * 2 - 1, x0 = 9.4 + 1.35 * Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(t), 2.4))); return V(x0 - .1 + .0 - .55 * (u - .3), 3.7 + .52 * u, t * (1.86 - .1 * u)); }), fg);
  const hard = new THREE.Shape(); hard.moveTo(5.0, -1.5); hard.lineTo(9.2, -1.45); hard.quadraticCurveTo(10.15, -1.2, 10.15, 0); hard.quadraticCurveTo(10.15, 1.2, 9.2, 1.45); hard.lineTo(5.0, 1.5); hard.quadraticCurveTo(4.8, 0, 5.0, -1.5);
  const hg = new THREE.ExtrudeGeometry(hard, { depth: .1, bevelEnabled: true, bevelSize: .06, bevelThickness: .04, bevelSegments: 3, curveSegments: 16 }); hg.rotateX(Math.PI / 2); add('fly', hg, fw, V(0, 5.5, 0));
  cyl('fly', V(5.6, 5.5, 0), V(5.6, 5.9, 0), .03, fs); cyl('fly', V(6.6, 5.5, 0), V(6.6, 5.7, 0), .3, fw, .26);
  block('fly', 5.0, 7.86, 0, 1.55, .45, fw); block('fly', 5.62, 7.25, .1, .88, .7, mat('fly', 0xcdb793)); block('fly', 7.9, 9.5, -1.55, -.42, .42, fw); block('fly', 9.5, 10.15, -1.4, .05, .42, fw, { taper: .8 });
  block('fly', 8.1, 8.75, .14, .68, .8, fd); block('fly', 8.1, 8.75, .76, 1.34, .8, fd); block('fly', 9.1, 9.85, .12, 1.38, .95, fw);
  box('fly', 9.45, 9.6, 4.25, 4.55, .2, 1.05, fw); box('fly', 9.43, 9.46, 4.3, 4.5, .24, .55, fd); box('fly', 9.43, 9.46, 4.3, 4.5, .7, 1.01, fd);
  add('fly', new THREE.TorusGeometry(.22, .022, 10, 32), fs, V(9.02, 4.2, 1.0), [0, Math.PI / 2, 0]);
  block('fly', 2.98, 4.88, -.1, .52, .3, fd); block('fly', 2.98, 4.88, .92, 1.55, .3, fd); block('fly', 1.95 + .25, 2.42, -1.8, 1.8, .22, fw);
  // ---- lower deck
  const lowY = interp([1.3, 14.5, 16, 18, 20.2], [-.35, -.35, -.2, .2, 1.2]);
  add('low', grid(90, 20, (u, v) => { const x = 1.35 + 18.6 * u; return V(x, lowY(x), (v * 2 - 1) * Math.max(half(x, .9) * .985, half(x, lowY(x)))); }, planUV), plan.low);
  const lw = mat('low', 0xe9ece2), bw = mat('low', 0xd8d3c4), wall = mat('low', 0xf4f3ec, { opacity: .55 }), dark = mat('low', 0x2b2f33);
  block('low', 9.85, 11.45, -1.98, .02, .5, bw); block('low', 2.72, 3.6, -1.05, 1.08, .5, bw); block('low', 1.65, 3.72, 1.12, 1.95, .5, bw);
  block('low', 12.25, 14.18, -2.12, -1.35, .5, bw); block('low', 11.72, 13.68, .42, 1.18, .5, bw); block('low', 11.72, 13.68, 1.52, 2.15, .5, bw); block('low', 16.12, 18.2, -.82, .82, .55, bw, { y: -.1, taper: .85 });
  block('low', 9.75, 11.6, 1.75, 2.2, .75, lw); block('low', 8.2, 9.7, 1.72, 2.25, .9, lw); block('low', 8.18, 8.55, -.75, .2, .85, lw);
  block('low', 1.65, 2.15, -1.28, -.6, .85, lw); block('low', 14.95, 15.6, -2.05, -1.55, .85, lw); block('low', 14.4, 15.1, 1.6, 2.1, .85, lw);
  const W = (x0, z0, x1, z1, h = 1.25) => { const y = lowY((x0 + x1) / 2), dx = x1 - x0, dz = z1 - z0, n = Math.hypot(dx, dz), q = add('low', new THREE.BoxGeometry(n, h, .05), wall, V((x0 + x1) / 2, y + h / 2, (z0 + z1) / 2)); q.rotation.y = -Math.atan2(dz, dx); };
  W(3.9, -2.3, 3.9, 2.3, 1.45); W(8.14, -2.35, 8.14, 2.35, 1.45); W(9.4, -2.3, 9.4, -.2); W(9.4, .5, 9.0, 1.0); W(8.2, 1.02, 9.0, 1.05); W(12.15, -2.2, 12.15, -1.0); W(12.15, -.95, 12.15, .1); W(12.2, -1.0, 13.9, -1.0); W(11.65, .36, 14.2, .36); W(11.65, .36, 11.65, 2.2); W(14.25, -2.1, 14.25, -.65); W(14.25, .4, 14.25, 2.1); W(14.25, -.62, 14.95, -.62); W(14.95, -.28, 15.6, -.28); W(15.65, -2.0, 15.65, -.3); W(14.3, .36, 14.95, .36); W(15.65, .3, 15.65, 2.0); W(18.28, -1.0, 18.28, 1.0, .9);
  // ---- machinery
  const cat = mat('eng', 0xe0a51d, { roughness: .45, metalness: .2 }), blk = mat('eng', 0x23282c), gray = mat('eng', 0xaeb8bb, { metalness: .3 }), wht = mat('eng', 0xeef0f0), blue = mat('eng', 0x2b6f9e), metal = mat('eng', 0xb9c2c5, { metalness: .8, roughness: .3 }), brass = mat('eng', 0xb08d4a, { metalness: .6, roughness: .4 }), red = mat('eng', 0xa8322a);
  for (const s of [-1, 1]) {
    const z = s * .8, y = -.35; box('eng', 5.95, 7.55, y + .12, y + .62, z - .27, z + .27, cat); box('eng', 6.05, 7.45, y + .62, y + .98, z - .22, z + .22, cat); box('eng', 6.05, 7.4, y + .98, y + 1.1, z - .17, z + .17, blk);
    for (let i = 0; i < 6; i++) cyl('eng', V(6.2 + i * .22, y + .8, z + .3), V(6.2 + i * .22, y + .8, z + .2), .06, blk);
    box('eng', 7.55, 7.82, y + .3, y + 1.12, z - .34, z + .34, blk); cyl('eng', V(6.2, y + .82, z - .33), V(7.2, y + .82, z - .33), .1, blk); cyl('eng', V(5.95, y + .95, z), V(5.65, y + 1.0, z), .13, blk);
    cyl('eng', V(5.95, y + .35, z), V(5.75, y + .35, z), .3, gray); box('eng', 5.42, 5.76, y + .05, y + .55, z - .22, z + .22, gray); box('eng', 5.6, 7.7, y, y + .1, z - .38, z - .28, wht); box('eng', 5.6, 7.7, y, y + .1, z + .28, z + .38, wht);
    cyl('eng', V(5.42, y + .1, z), V(5.2, y + .06, z), .1, metal);
    box('eng', 7.1, 7.85, .35, .75, s * 1.98 - .14, s * 1.98 + .14, wht); box('eng', 5.0, 5.55, .35, .75, s * 1.95 - .16, s * 1.95 + .16, blk);
    for (const d of [0, .2]) { cyl('eng', V(5.3 + d, .1, s * 1.42), V(5.3 + d, .48, s * 1.42), .075, wht); cyl('eng', V(5.3 + d, .0, s * 1.42), V(5.3 + d, .1, s * 1.42), .06, metal); }
    cyl('eng', V(6.15, -.55, s * .2), V(6.15, -.2, s * .2), .09, brass);
  }
  block('eng', 4.0, 4.68, -.58, .56, .62, wht); block('eng', 4.0, 4.6, 1.3, 2.02, .78, blk); cyl('eng', V(4.15, .5, 1.5), V(4.15, .85, 1.5), .15, wht);
  block('eng', 4.05, 4.8, -1.28, -.72, .3, gray); box('eng', 3.95, 4.03, .62, .95, .1, .42, blue);
  cyl('eng', V(5.22, -.35, .43), V(5.22, .3, .43), .15, red); cyl('eng', V(5.22, .3, .43), V(5.22, .42, .43), .05, metal);
  cyl('eng', V(4.79, -.35, 1.2), V(4.79, .1, 1.2), .15, wht); cyl('eng', V(4.79, -.1, 1.42), V(4.79, .18, 1.42), .06, brass);
  cyl('eng', V(3.15, -.2, .8), V(3.45, -.2, .8), .11, blue); cyl('eng', V(2.4, -.1, 1.55), V(3.15, -.1, 1.55), .2, blk);
  cyl('eng', V(5.4, -.5, 0), V(5.72, -.5, 0), .09, blue); cyl('eng', V(4.88, -.7, 0), V(4.88, -.5, 0), .1, brass);
  for (const x of [1.98, 4.95, 9.07, 11.75]) { cyl('eng', V(x, -.78, 0), V(x, -.55, 0), .08, wht); cyl('eng', V(x, -.78, 0), V(x, -.72, 0), .1, red); }
  cyl('eng', V(15.5, -.55, 0), V(15.5, -.15, 0), .13, metal); cyl('eng', V(15.5, -.75, 0), V(15.5, -.55, 0), .06, blk); box('eng', 15.18, 15.42, -.5, -.2, .13, .42, gray); box('eng', 15.2, 15.38, -.42, -.2, -.32, -.12, blk);
  cyl('eng', V(15.68, -.4, -.12), V(15.82, -.4, -.12), .08, wht); cyl('eng', V(13.0, -.5, -.6), V(13.22, -.5, -.6), .09, wht); cyl('eng', V(12.5, -.75, .05), V(12.5, -.5, .05), .045, brass); cyl('eng', V(15.75, -.62, .12), V(15.75, -.45, .12), .045, brass);
  // ---- tanks
  const T = (c, o = .82) => mat('tank', c, { opacity: o, roughness: .4 }), fuel = T(0xc98a2b), fresh = T(0x3aa0d8), greyw = T(0x8b969b), blackw = T(0x4b4038);
  for (const s of [-1, 1]) { box('tank', 5.65, 7.05, -.2, .95, s * 1.95 - .33, s * 1.95 + .33, fuel); box('tank', 7.05, 7.95, -.2, .3, s * 1.95 - .33, s * 1.95 + .33, fuel); }
  box('tank', 14.15, 14.98, -.85, -.42, -.75, .75, fresh); box('tank', 13.7, 14.08, -.85, -.42, -.8, .85, greyw); box('tank', 2.32, 2.66, -.8, -.5, -.36, .05, greyw); box('tank', 8.7, 9.0, -.85, -.5, .3, .7, greyw); box('tank', 16.15, 17.4, -.25, .2, -.6, .6, blackw);
  // ---- underwater gear
  const us = mat('under', 0xc6cdd0, { metalness: .8, roughness: .28 }), ub = mat('under', 0xb8944a, { metalness: .65, roughness: .35 }), ug = mat('under', 0x8f9a9e, { metalness: .5 });
  for (const s of [-1, 1]) {
    const z = s * .8, a = V(5.3, -.42, z), b = V(2.5, -1.3, z); cyl('under', a, b, .04, us); cyl('under', V(2.95, -.85, z), V(2.85, -1.2, z), .045, ub); cyl('under', b, V(2.3, -1.36, z), .09, ub, .05);
    for (let i = 0; i < 5; i++) { const g = new THREE.SphereGeometry(.17, 12, 8); g.scale(.14, 1, .62); g.translate(0, .24, 0); const q = add('under', g, ub, V(2.48, -1.3, z)); q.rotation.set(i * Math.PI * 2 / 5, 0, 0); q.rotateY(.55); }
    const sh = new THREE.Shape(); sh.moveTo(-.22, 0); sh.lineTo(.24, 0); sh.lineTo(.14, -.62); sh.lineTo(-.16, -.62); const rg = new THREE.ExtrudeGeometry(sh, { depth: .05, bevelEnabled: false }); add('under', rg, ug, V(1.75, -.86, z - .025));
    box('under', 1.0, 1.27, -.36, -.33, s * 1.6 - .42, s * 1.6 + .42, us);
  }
  // ---- electrical boards, positions from sheets 7 and 8 of the wiring diagrams; the height above the floor is estimated
  const eb = mat('ele', 0x1fb0c8, { roughness: .5, emissive: 0x06343d }), sub = {}; for (const h of ['low', 'main']) { sub[h] = new THREE.Group(); sub[h].userData.lift = lift[h]; layers.ele.add(sub[h]); }
  const board = (h, x0, x1, z0, z1, y0, y1) => { const q = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), eb); q.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); sub[h].add(q); };
  board('low', 3.94, 4.70, -2.40, -1.62, -.33, .12);  // QBAH, QBAS
  board('low', 3.94, 4.24, -1.56, -.70, .2, 1.05);    // QDC1
  board('low', 3.94, 4.12, -.48, -.14, .35, .8);      // QGEN
  board('low', 3.94, 4.24, .48, 1.40, .2, 1.05);      // QDC2
  board('low', 3.57, 3.86, .27, 1.39, .3, 1.15);      // QAC1
  board('low', 7.78, 8.08, -.46, .44, .2, 1.05);      // QDC3
  board('low', 9.06, 9.62, 2.02, 2.2, .3, .85);       // QLIT
  board('low', 12.3, 13.26, .66, 1.68, 1.04, 1.16);   // QDC5, in the ceiling
  board('low', 13.87, 14.42, -.2, .16, .95, 1.07);    // QWC
  board('low', 15.0, 15.36, .13, .47, -.62, -.25);    // QBOW
  board('main', 3.02, 3.52, -2.22, -1.96, 1.5, 1.95); // QSHO
  board('main', 4.70, 4.84, -1.54, -1.14, 1.95, 2.3); // QCKPT
  board('main', 8.73, 9.12, .88, 1.14, 1.65, 2.2);    // QAC2 breakers
  board('main', 8.73, 9.12, 1.29, 1.56, 1.65, 2.2);   // QDC4 breakers
  board('main', 9.24, 9.62, 1.37, 1.63, 1.42, 1.75);  // QAC2 terminals
  board('main', 9.68, 10.77, 1.30, 1.69, 1.42, 1.75); // QDC4 terminals
  board('main', 12.79, 13.18, .59, 1.29, 1.5, 2.2);   // QHELM
  const root = new THREE.Group(); order.forEach(k => root.add(layers[k]));
  const api = { root, layers, order, half, hs, dirty() { if (window.dirty) window.dirty(); }, resolve(p) { if (Math.abs(p[2]) !== 99) return p; const s = Math.sign(p[2]), x = Math.max(1.27, p[0]), y = Math.max(hk(x) + .12, Math.min(p[1], hs(x) - .06)); return [x, y, s * (half(x, y) + .02)]; } };
  return api;
};
