/* Hero motion — isometric "vector 3D" scenes rendered into inline SVG.
 *
 * Every scene sits on an isometric baseplate and is drawn by JS:
 *   screenX = OX + (x - y) * cos30,  screenY = OY + (x + y) * sin30 - z
 * Meshes are created once; each frame only their attributes (points/fill/
 * display/opacity) are updated, and only when the value actually changed.
 * One requestAnimationFrame loop drives the ACTIVE scene only and stops only
 * when the page is hidden. No CSS keyframes, no animation-play-state, no
 * transform-box, no prefers-reduced-motion / IntersectionObserver gates:
 * those are what left the scene static on the owner's iPhone. A watchdog
 * restarts the loop if the clock ever stalls while the page is visible.
 *
 * Scene switching is driven by the `data-motion` attribute on .hero-motion
 * (set by site.js#setHeroMotion), or window.HeroMotion.setScene(name).
 */
(function () {
  'use strict';

  var stage = document.querySelector('.hero-motion');
  if (!stage || !document.createElementNS) return;

  var NS = 'http://www.w3.org/2000/svg';
  var TAU = Math.PI * 2;
  var C30 = Math.cos(Math.PI / 6);
  var ERX = Math.SQRT2 * C30; // ground-plane circle -> ellipse radii
  var ERY = Math.SQRT2 * 0.5;
  var OX = 400, OY = 290;     // screen position of world origin (per scene)

  /* ---------- math helpers ---------- */
  function sx(x, y) { return OX + (x - y) * C30; }
  function sy(x, y, z) { return OY + (x + y) * 0.5 - z; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
  function seg(u, a, b) { return clamp01((u - a) / (b - a)); }
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }
  function easeInOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function wave(u, ph) { return 0.5 - 0.5 * Math.cos(TAU * u + (ph || 0)); }
  function frac(v) { return v - Math.floor(v); }
  function bump(t) { return Math.sin(Math.PI * clamp01(t)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function P(x, y, z) { return r1(sx(x, y)) + ' ' + r1(sy(x, y, z)); }

  /* ---------- DOM helpers ---------- */
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    if (attrs) { for (var k in attrs) { if (Object.prototype.hasOwnProperty.call(attrs, k)) e.setAttribute(k, attrs[k]); } }
    if (parent) parent.appendChild(e);
    return e;
  }
  // Attribute setter with a per-node cache: avoids redundant style invalidation.
  function setA(e, name, val) {
    var c = e._hm || (e._hm = {});
    val = String(val);
    if (c[name] !== val) { c[name] = val; e.setAttribute(name, val); }
  }
  function isoEllipse(e, x, y, z, r) {
    setA(e, 'cx', r1(sx(x, y)));
    setA(e, 'cy', r1(sy(x, y, z)));
    setA(e, 'rx', r1(Math.max(0.1, r * ERX)));
    setA(e, 'ry', r1(Math.max(0.1, r * ERY)));
  }
  function opac(e, v) { setA(e, 'opacity', v >= 0.995 ? 1 : Math.round(clamp01(v) * 100) / 100); }
  function show(e, on) { setA(e, 'display', on ? 'inline' : 'none'); }

  /* ---------- palette (read from CSS vars on .hero-motion) ---------- */
  var MATS = ['g', 'n', 'a', 'b', 'k', 'l', 'w'];
  var FALLBACK = {
    dark: { g: [43, 50, 41], n: [84, 95, 78], a: [196, 240, 77], b: [111, 156, 240], k: [28, 40, 51], l: [106, 143, 60], w: [36, 40, 44] },
    light: { g: [235, 229, 216], n: [255, 255, 255], a: [184, 224, 62], b: [127, 168, 245], k: [214, 226, 240], l: [134, 176, 78], w: [207, 199, 184] }
  };
  var pal = {};
  var shadeK = { l: 0.78, r: 0.6 };

  function parseColor(s) {
    s = (s || '').replace(/^\s+|\s+$/g, '');
    if (s.charAt(0) === '#') {
      var h = s.slice(1);
      if (h.length === 3 || h.length === 4) h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2);
      if (h.length >= 6) return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)];
    }
    var m = s.match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/);
    return m ? [+m[1], +m[2], +m[3]] : null;
  }
  function readPalette() {
    var cs = window.getComputedStyle(stage);
    var light = document.documentElement.getAttribute('data-theme') === 'light';
    var fb = light ? FALLBACK.light : FALLBACK.dark;
    for (var i = 0; i < MATS.length; i++) {
      var k = MATS[i];
      pal[k] = parseColor(cs.getPropertyValue('--hm-m-' + k)) || fb[k];
    }
    var l = parseFloat(cs.getPropertyValue('--hm-shade-l'));
    var r = parseFloat(cs.getPropertyValue('--hm-shade-r'));
    shadeK.l = isFinite(l) ? l : (light ? 0.88 : 0.78);
    shadeK.r = isFinite(r) ? r : (light ? 0.76 : 0.6);
  }
  // b < 1 darkens (multiply), b > 1 lightens toward white; mix blends toward mixMat.
  function shade(mat, b, mix, mixMat) {
    var c = pal[mat] || pal.n, r = c[0], g = c[1], bl = c[2];
    if (mix > 0) {
      var d = pal[mixMat || 'a'];
      r += (d[0] - r) * mix; g += (d[1] - g) * mix; bl += (d[2] - bl) * mix;
    }
    if (b <= 1) { r *= b; g *= b; bl *= b; } else { var w = Math.min(1, b - 1); r += (255 - r) * w; g += (255 - g) * w; bl += (255 - bl) * w; }
    return 'rgb(' + Math.round(r) + ',' + Math.round(g) + ',' + Math.round(bl) + ')';
  }

  /* ---------- geometry ---------- */
  // Axis-aligned box from explicit bounds. opt.aa: only the 3 faces an
  // unrotated box can ever show (top, +x, +y). opt.faces: per-face material.
  function boxB(b, mat, opt) {
    opt = opt || {};
    var x0 = b[0], x1 = b[1], y0 = b[2], y1 = b[3], z0 = b[4], z1 = b[5];
    var v = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]];
    var defs = [['top', [4, 5, 6, 7]], ['px', [1, 2, 6, 5]], ['py', [2, 3, 7, 6]]];
    if (!opt.aa) defs.push(['nx', [0, 3, 7, 4]], ['ny', [0, 1, 5, 4]], ['bot', [0, 1, 2, 3]]);
    var f = [];
    for (var i = 0; i < defs.length; i++) {
      var key = defs[i][0];
      f.push({ i: defs[i][1], k: key, top: key === 'top', m: (opt.faces && opt.faces[key]) || mat });
    }
    return { v: v, f: f };
  }
  function box(w, d, h, mat, opt) { return boxB([-w / 2, w / 2, -d / 2, d / 2, 0, h], mat, opt); }
  function cube(s, mat, opt) { return boxB([-s / 2, s / 2, -s / 2, s / 2, -s / 2, s / 2], mat, opt); }
  // Polygon in the local x/z plane extruded along local y (front cap at y1).
  function extrudeY(pts, y0, y1, mat, opt) {
    opt = opt || {};
    var n = pts.length, v = [], f = [], i;
    for (i = 0; i < n; i++) v.push([pts[i][0], y0, pts[i][1]]);
    for (i = 0; i < n; i++) v.push([pts[i][0], y1, pts[i][1]]);
    var front = [], back = [];
    for (i = 0; i < n; i++) { front.push(n + i); back.push(i); }
    f.push({ i: front, k: 'front', m: opt.front || mat });
    f.push({ i: back, k: 'back', m: opt.back || mat });
    for (i = 0; i < n; i++) {
      var j = (i + 1) % n;
      f.push({ i: [i, j, n + j, n + i], k: 's' + i, m: opt.side || mat });
    }
    return { v: v, f: f };
  }
  function octagon(w, h, c) {
    var a = w / 2, b = h / 2;
    return [[-a + c, -b], [a - c, -b], [a, -b + c], [a, b - c], [a - c, b], [-a + c, b], [-a, b - c], [-a, -b + c]];
  }

  /* ---------- Mesh: convex polyhedron, back-face culled, normal-shaded ---------- */
  function Mesh(parent, geo) {
    this.g = el('g', null, parent);
    this.node = this.g;
    this.lv = geo.v;
    this.faces = geo.f;
    this.wv = []; this.sv = [];
    var i, n = this.lv.length, cx = 0, cy = 0, cz = 0;
    for (i = 0; i < n; i++) {
      this.wv.push([0, 0, 0]); this.sv.push([0, 0]);
      cx += this.lv[i][0]; cy += this.lv[i][1]; cz += this.lv[i][2];
    }
    cx /= n; cy /= n; cz /= n;
    this.polys = [];
    for (i = 0; i < this.faces.length; i++) {
      var F = this.faces[i], idx = F.i, nx = 0, ny = 0, nz = 0, fx = 0, fy = 0, fz = 0;
      for (var k = 0; k < idx.length; k++) {
        var p = this.lv[idx[k]], q = this.lv[idx[(k + 1) % idx.length]];
        nx += (p[1] - q[1]) * (p[2] + q[2]);
        ny += (p[2] - q[2]) * (p[0] + q[0]);
        nz += (p[0] - q[0]) * (p[1] + q[1]);
        fx += p[0]; fy += p[1]; fz += p[2];
      }
      fx /= idx.length; fy /= idx.length; fz /= idx.length;
      if (nx * (fx - cx) + ny * (fy - cy) + nz * (fz - cz) < 0) { nx = -nx; ny = -ny; nz = -nz; }
      var len = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
      F.n = [nx / len, ny / len, nz / len];
      F.vis = false;
      this.polys.push(el('polygon', { 'class': 'hm-fc' }, this.g));
    }
    this.x = 0; this.y = 0; this.z = 0;
    this.yaw = 0; this.pitch = 0; this.roll = 0;
    this.kx = 1; this.ky = 1; this.kz = 1;
    this.mix = 0; this.mixMat = 'a'; this.mixTop = false;
    this.opacity = 1; this.hidden = false;
    this.M = [1, 0, 0, 0, 1, 0, 0, 0, 1];
    this.bbox = { x0: 0, x1: 0, y0: 0, y1: 0, z0: 0 };
  }
  Mesh.prototype.at = function (x, y, z) { this.x = x; this.y = y; this.z = z || 0; return this; };
  Mesh.prototype.update = function () {
    var g = this.g;
    if (this.hidden) { show(g, false); return; }
    show(g, true);
    opac(g, this.opacity);
    var cy = Math.cos(this.yaw), sy_ = Math.sin(this.yaw);
    var cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
    var cr = Math.cos(this.roll), sr = Math.sin(this.roll);
    var M = this.M; // Rz(yaw) * Rx(pitch) * Ry(roll)
    M[0] = cy * cr - sy_ * sp * sr; M[1] = -sy_ * cp; M[2] = cy * sr + sy_ * sp * cr;
    M[3] = sy_ * cr + cy * sp * sr; M[4] = cy * cp; M[5] = sy_ * sr - cy * sp * cr;
    M[6] = -cp * sr; M[7] = sp; M[8] = cp * cr;
    var lv = this.lv, wv = this.wv, sv = this.sv, n = lv.length, i;
    var bx0 = 1e9, bx1 = -1e9, by0 = 1e9, by1 = -1e9, bz0 = 1e9;
    for (i = 0; i < n; i++) {
      var lx = lv[i][0] * this.kx, ly = lv[i][1] * this.ky, lz = lv[i][2] * this.kz;
      var wx = M[0] * lx + M[1] * ly + M[2] * lz + this.x;
      var wy = M[3] * lx + M[4] * ly + M[5] * lz + this.y;
      var wz = M[6] * lx + M[7] * ly + M[8] * lz + this.z;
      wv[i][0] = wx; wv[i][1] = wy; wv[i][2] = wz;
      sv[i][0] = sx(wx, wy); sv[i][1] = sy(wx, wy, wz);
      if (wx < bx0) bx0 = wx; if (wx > bx1) bx1 = wx;
      if (wy < by0) by0 = wy; if (wy > by1) by1 = wy;
      if (wz < bz0) bz0 = wz;
    }
    var bb = this.bbox; bb.x0 = bx0; bb.x1 = bx1; bb.y0 = by0; bb.y1 = by1; bb.z0 = bz0;
    var kL = shadeK.l, kR = shadeK.r;
    for (var f = 0; f < this.faces.length; f++) {
      var F = this.faces[f], nl = F.n, poly = this.polys[f];
      var nx = M[0] * nl[0] + M[1] * nl[1] + M[2] * nl[2];
      var ny = M[3] * nl[0] + M[4] * nl[1] + M[5] * nl[2];
      var nz = M[6] * nl[0] + M[7] * nl[1] + M[8] * nl[2];
      F.vis = nx + ny + nz > 0.002; // view direction of this projection is (1,1,1)
      if (!F.vis) { show(poly, false); continue; }
      show(poly, true);
      var s = '', idx = F.i;
      for (var k = 0; k < idx.length; k++) s += r1(sv[idx[k]][0]) + ',' + r1(sv[idx[k]][1]) + ' ';
      setA(poly, 'points', s);
      var b = kR * nx * nx + kL * ny * ny + (nz >= 0 ? 1 : 0.5) * nz * nz;
      var mix = (this.mixTop && !F.top) ? 0 : this.mix;
      setA(poly, 'fill', shade(F.m, b * (F.b || 1), mix, this.mixMat));
    }
  };
  Mesh.prototype.toWorld = function (lx, ly, lz) {
    var M = this.M; lx *= this.kx; ly *= this.ky; lz *= this.kz;
    return [M[0] * lx + M[1] * ly + M[2] * lz + this.x, M[3] * lx + M[4] * ly + M[5] * lz + this.y, M[6] * lx + M[7] * ly + M[8] * lz + this.z];
  };
  Mesh.prototype.P = function (p) { var w = this.toWorld(p[0], p[1], p[2]); return P(w[0], w[1], w[2]); };
  // Polylines in local coords -> path data. Each entry: array of [x,y,z]; set .z = true to close.
  Mesh.prototype.path = function (lines) {
    var d = '';
    for (var i = 0; i < lines.length; i++) {
      var L = lines[i];
      for (var k = 0; k < L.length; k++) d += (k ? 'L' : 'M') + this.P(L[k]);
      if (L.z) d += 'Z';
    }
    return d;
  };
  Mesh.prototype.faceVisible = function (key) {
    for (var i = 0; i < this.faces.length; i++) if (this.faces[i].k === key) return this.faces[i].vis;
    return false;
  };
  function rectL(x0, x1, y0, y1, z) { var r = [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]; r.z = true; return r; }
  function rectF(x0, x1, z0, z1, y) { var r = [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]]; r.z = true; return r; }
  function circF(cx, cz, rad, y, nSeg) {
    var r = []; nSeg = nSeg || 10;
    for (var i = 0; i < nSeg; i++) { var a = TAU * i / nSeg; r.push([cx + rad * Math.cos(a), y, cz + rad * Math.sin(a)]); }
    r.z = true; return r;
  }

  /* ---------- painter's ordering ---------- */
  // > 0 means a must be drawn after b. Disjoint footprints decide first; stacks by z.
  function cmpItems(a, b) {
    var A = a.bbox, B = b.bbox, e = 0.01;
    if (A.x1 <= B.x0 + e) return -1;
    if (B.x1 <= A.x0 + e) return 1;
    if (A.y1 <= B.y0 + e) return -1;
    if (B.y1 <= A.y0 + e) return 1;
    var dz = A.z0 - B.z0;
    if (Math.abs(dz) > e) return dz;
    return (A.x0 + A.x1 + A.y0 + A.y1) - (B.x0 + B.x1 + B.y0 + B.y1);
  }
  function Sprite(parent) {
    this.g = el('g', null, parent);
    this.node = this.g;
    this.bbox = { x0: 0, x1: 0, y0: 0, y1: 0, z0: 0 };
  }
  Sprite.prototype.setBox = function (x, y, z, r) { var b = this.bbox; b.x0 = x - r; b.x1 = x + r; b.y0 = y - r; b.y1 = y + r; b.z0 = z - r; };

  /* ---------- Scene ---------- */
  function Scene(host, name) {
    this.name = name;
    this.svg = el('svg', { viewBox: '0 0 800 450', focusable: 'false', 'aria-hidden': 'true', preserveAspectRatio: 'xMidYMid meet' });
    this.L = {};
    var names = ['ground', 'decal', 'back', 'items', 'front'];
    for (var i = 0; i < names.length; i++) this.L[names[i]] = el('g', null, this.svg);
    this.meshes = []; this.paints = []; this.items = [];
    this._oy = 290; OY = 290; this.period = 8; this.richT = 2; this.lastT = 0;
    this.sorted = false;
    this.frame = function () {}; this.post = function () {};
    this.host = host;
  }
  Object.defineProperty(Scene.prototype, 'oy', {
    get: function () { return this._oy; },
    set: function (v) { this._oy = v; OY = v; }
  });
  Scene.prototype.mesh = function (layer, geo, parent) {
    var m = new Mesh(parent || this.L[layer], geo);
    this.meshes.push(m);
    if (layer === 'items' && !parent) this.items.push(m);
    return m;
  };
  Scene.prototype.sprite = function () { var s = new Sprite(this.L.items); this.items.push(s); return s; };
  Scene.prototype.paint = function (e, attr, mat, b) { this.paints.push([e, attr, mat, b]); return e; };
  Scene.prototype.draw = function (t) {
    OY = this._oy;
    this.lastT = t;
    var u = frac(t / this.period), i;
    this.frame(u, t);
    for (i = 0; i < this.meshes.length; i++) this.meshes[i].update();
    this.post(u, t);
    for (i = 0; i < this.paints.length; i++) { var p = this.paints[i]; setA(p[0], p[1], shade(p[2], p[3], 0)); }
    // insertion sort keeps the previous order unless the comparator demands a swap
    var a = this.items, changed = false;
    for (i = 1; i < a.length; i++) {
      var x = a[i], j = i - 1;
      while (j >= 0 && cmpItems(a[j], x) > 0) { a[j + 1] = a[j]; j--; changed = true; }
      a[j + 1] = x;
    }
    if (changed || !this.sorted) {
      for (i = 0; i < a.length; i++) this.L.items.appendChild(a[i].node);
      this.sorted = true;
    }
  };

  // LEGO-style baseplate: slab with thickness, faint grid, optional studs, lime rim.
  function platform(sc, o) {
    o = o || {};
    var H = o.H || 125, T = o.T || 14, c = o.cell || 25, d = '', v, i, j;
    sc.mesh('ground', boxB([-H, H, -H, H, -T, 0], 'g', { aa: true }));
    var lines = o.lines;
    if (!lines) { lines = []; for (v = -H + c; v < H - 0.1; v += c) lines.push(v); }
    for (i = 0; i < lines.length; i++) {
      v = lines[i];
      d += 'M' + P(v, -H, 0) + 'L' + P(v, H, 0) + 'M' + P(-H, v, 0) + 'L' + P(H, v, 0);
    }
    el('path', { 'class': 'hm-grid', d: d }, sc.L.ground);
    if (o.studs) {
      var r = 4.4, h = 3, rx = r1(r * ERX), ry = r1(r * ERY), side = '', top = '', n = Math.round(2 * H / c);
      for (i = 0; i < n; i++) {
        for (j = 0; j < n; j++) {
          var x = -H + c / 2 + i * c, y = -H + c / 2 + j * c;
          var px = r1(sx(x, y)), py = r1(sy(x, y, h)), pb = r1(py + h);
          side += 'M' + r1(px - rx) + ' ' + py + 'L' + r1(px - rx) + ' ' + pb + 'A' + rx + ' ' + ry + ' 0 0 0 ' + r1(px + rx) + ' ' + pb + 'L' + r1(px + rx) + ' ' + py + 'Z';
          top += 'M' + r1(px - rx) + ' ' + py + 'A' + rx + ' ' + ry + ' 0 1 0 ' + r1(px + rx) + ' ' + py + 'A' + rx + ' ' + ry + ' 0 1 0 ' + r1(px - rx) + ' ' + py + 'Z';
        }
      }
      sc.paint(el('path', { 'class': 'hm-stud', d: side }, sc.L.ground), 'fill', 'g', 0.74);
      sc.paint(el('path', { 'class': 'hm-stud', d: top }, sc.L.ground), 'fill', 'g', 1.1);
    }
    el('path', { 'class': 'hm-rim', d: 'M' + P(-H, H, 0) + 'L' + P(H, H, 0) + 'L' + P(H, -H, 0) }, sc.L.ground);
  }

  /* ======================= SCENES ======================= */
  var BUILD = {};

  /* default — floating stacked cubes, orbiting blocks, pillars */
  BUILD['default'] = function (sc) {
    sc.oy = 300; sc.period = 8; sc.richT = 2.4;
    platform(sc, { studs: true });
    var pillars = [[-100, -100, 74, 'n'], [-110, 22, 38, 'n'], [22, -110, 50, 'n'], [104, 64, 22, 'b']];
    for (var i = 0; i < pillars.length; i++) {
      var p = pillars[i];
      sc.mesh('items', boxB([p[0] - 9, p[0] + 9, p[1] - 9, p[1] + 9, 0, p[2]], p[3], { aa: true }));
    }
    var cap = sc.mesh('items', boxB([13, 31, -119, -101, 50, 56], 'a', { aa: true }));
    var c1 = sc.mesh('items', box(60, 60, 60, 'n', { aa: true }));
    var c2 = sc.mesh('items', box(44, 44, 44, 'b'));
    var c3 = sc.mesh('items', box(30, 30, 30, 'a'));
    var orb = [], sh = [], mats = ['a', 'n', 'b'];
    for (i = 0; i < 3; i++) {
      sh.push(el('ellipse', { 'class': 'hm-sh' }, sc.L.decal));
      orb.push(sc.mesh('items', cube(14, mats[i])));
    }
    var beam = el('path', { 'class': 'hm-la hm-dash' }, sc.L.front);
    sc.frame = function (u) {
      var l1 = wave(u), l2 = wave(u, -0.9);
      c2.z = 66 + 12 * l1; c2.yaw = TAU / 4 * u;
      c3.z = c2.z + 50 + 14 * l2; c3.yaw = -TAU / 4 * u + Math.PI / 4;
      cap.mix = 0.5 * wave(u, 1.2);
      c1.mixTop = true; c1.mix = 0.25 * l1;
      for (var k = 0; k < 3; k++) {
        var a = TAU * u + k * TAU / 3, ox = 82 * Math.cos(a), oy = 82 * Math.sin(a);
        var z = 30 + 10 * Math.sin(2 * TAU * u + k * 2);
        orb[k].at(ox, oy, z); orb[k].yaw = TAU / 2 * u; orb[k].pitch = TAU / 4 * u;
        isoEllipse(sh[k], ox, oy, 0, 9 - z * 0.04);
        opac(sh[k], 0.9 - z / 90);
      }
    };
    sc.post = function () {
      var top = c3.z + 30;
      setA(beam, 'd', 'M' + P(0, 0, top + 6) + 'L' + P(0, 0, top + 34));
    };
  };

  /* architecture — plot, road, growing blocks, rotating tower crane, trees, cars */
  BUILD.architecture = function (sc) {
    sc.oy = 304; sc.period = 10; sc.richT = 6.2;
    platform(sc, { studs: true });
    var H = 125, i;
    sc.mesh('decal', boxB([-H, H, 50, 100, 0, 3], 'w', { aa: true }));
    el('path', { 'class': 'hm-road', d: 'M' + P(-H + 6, 75, 3) + 'L' + P(H - 6, 75, 3) }, sc.L.decal);
    el('path', { 'class': 'hm-ln hm-dash', d: 'M' + P(-84, -50, 0.5) + 'L' + P(100, -50, 0.5) }, sc.L.decal);

    // buildings: [x0,x1,y0,y1,h,mat,startPhase]
    var B = [
      [-20, 25, -105, -60, 104, 'b', 0.04],
      [45, 95, -80, -30, 86, 'n', 0.12],
      [-75, -35, -45, -5, 78, 'n', 0.2],
      [-20, 20, -40, 0, 58, 'n', 0.28],
      [45, 95, -10, 40, 42, 'b', 0.36],
      [-80, -40, 10, 45, 30, 'n', 0.44]
    ];
    var bld = [];
    for (i = 0; i < B.length; i++) {
      var b = B[i];
      var m = sc.mesh('items', boxB([b[0], b[1], b[2], b[3], 0, b[4]], b[5], { aa: true }));
      m.mixTop = true;
      var win = el('path', { 'class': b[5] === 'b' ? 'hm-win hm-win-b' : 'hm-win' }, m.g);
      bld.push({ m: m, w: win, b: b, last: -1 });
    }
    // crane
    var px = -94, py = -94, mastH = 134;
    var mast = sc.mesh('items', boxB([px - 6, px + 6, py - 6, py + 6, 0, mastH], 'n', { aa: true }));
    var lat = '';
    for (var z = 0; z < mastH - 1; z += 12) {
      lat += 'M' + P(px + 6, py - 6, z) + 'L' + P(px + 6, py + 6, z + 12) + 'M' + P(px - 6, py + 6, z) + 'L' + P(px + 6, py + 6, z + 12);
    }
    el('path', { 'class': 'hm-lat', d: lat }, mast.g);
    var cable = el('path', { 'class': 'hm-ln' }, sc.L.front);
    var load = sc.mesh('front', box(16, 16, 9, 'b'));
    var cw = sc.mesh('front', boxB([-36, -20, -7, 7, 4, 12], 'n'));
    var cab = sc.mesh('front', boxB([-7, 7, -7, 7, 0, 12], 'n'));
    var jib = sc.mesh('front', boxB([-36, 124, -3, 3, 12, 18], 'a'));
    var crane = [cw, cab, jib];
    for (i = 0; i < 3; i++) crane[i].at(px, py, mastH);
    // voxel trees
    var T = [[-112, 30], [5, 28], [-100, 113], [60, 113]];
    for (i = 0; i < T.length; i++) {
      var tx = T[i][0], ty = T[i][1];
      sc.mesh('items', boxB([tx - 2, tx + 2, ty - 2, ty + 2, 0, 8], 'w', { aa: true }));
      sc.mesh('items', boxB([tx - 7, tx + 7, ty - 7, ty + 7, 8, 20], 'l', { aa: true }));
      sc.mesh('items', boxB([tx - 4.5, tx + 4.5, ty - 4.5, ty + 4.5, 20, 28], 'l', { aa: true }));
    }
    // cars
    var cars = [];
    var C = [[63, 1, 'b', 0], [87, -1, 'n', 0.5]];
    for (i = 0; i < C.length; i++) {
      var body = sc.mesh('items', boxB([-11, 11, -6, 6, 0, 7], C[i][2], { aa: true }));
      var roof = sc.mesh('items', boxB([-5, 6, -5, 5, 7, 12], 'k', { aa: true }));
      cars.push({ body: body, roof: roof, y: C[i][0], dir: C[i][1], ph: C[i][3] });
    }
    sc.frame = function (u) {
      var fade = 1 - seg(u, 0.84, 0.94);
      for (var k = 0; k < bld.length; k++) {
        var o = bld[k], s = o.b[6];
        var g = easeOut(seg(u, s, s + 0.16));
        o.m.kz = Math.max(g, 0.001);
        o.m.hidden = g < 0.02 || fade <= 0.01;
        o.m.opacity = fade;
        o.m.mix = 0.6 * bump(seg(u, s + 0.12, s + 0.3));
        var h = o.b[4] * g, d = '';
        var hb = Math.floor(h);
        if (hb !== o.last) {
          o.last = hb;
          var x0 = o.b[0], x1 = o.b[1], y0 = o.b[2], y1 = o.b[3];
          for (var wz = 12; wz < h - 6; wz += 13) {
            d += 'M' + P(x1, y0 + 4, wz) + 'L' + P(x1, y1 - 4, wz) + 'M' + P(x0 + 4, y1, wz) + 'L' + P(x1 - 4, y1, wz);
          }
          setA(o.w, 'd', d || 'M0 0');
        }
      }
      var ang = 0.82 + 0.42 * Math.sin(TAU * u);
      for (k = 0; k < 3; k++) crane[k].yaw = ang;
      for (k = 0; k < cars.length; k++) {
        var c = cars[k], f = frac(u + c.ph);
        var x = c.dir > 0 ? -112 + 224 * f : 112 - 224 * f;
        var op = Math.min(seg(f, 0, 0.08), 1 - seg(f, 0.92, 1));
        c.body.at(x, c.y, 3); c.roof.at(x, c.y, 3);
        c.body.opacity = c.roof.opacity = op;
        c.body.hidden = c.roof.hidden = op < 0.02;
      }
    };
    sc.post = function (u) {
      var d = 62 + 44 * wave(u, 0.6);
      var top = jib.toWorld(d, 0, 12);
      var len = 26 + 12 * wave(2 * u, 1);
      load.at(top[0], top[1], top[2] - len - 9);
      load.yaw = jib.yaw;
      load.update();
      setA(cable, 'd', 'M' + P(top[0], top[1], top[2]) + 'L' + P(top[0], top[1], top[2] - len));
    };
  };

  /* 3d — rotating shaded cube with wireframe, axis gizmo, orbiters */
  BUILD['3d'] = function (sc) {
    sc.oy = 306; sc.period = 8; sc.richT = 1.3;
    platform(sc, { studs: false });
    var shadow = el('polygon', { 'class': 'hm-sh' }, sc.L.decal);
    var R = 112, OZ = 66, back = '', front = '', N = 48, i;
    for (i = 0; i <= N; i++) {
      var a = TAU * i / N, x = R * Math.cos(a), y = R * Math.sin(a);
      if (x + y <= 0.5) back += (back ? 'L' : 'M') + P(x, y, OZ);
    }
    for (i = 0; i <= N; i++) {
      var a2 = -Math.PI / 4 + Math.PI * i / N;
      front += (i ? 'L' : 'M') + P(R * Math.cos(a2), R * Math.sin(a2), OZ);
    }
    el('path', { 'class': 'hm-ln hm-dash', d: back }, sc.L.back);
    var cubeM = sc.mesh('items', cube(96, 'n'));
    var sub = el('path', { 'class': 'hm-sub' }, cubeM.g);
    var hid = el('path', { 'class': 'hm-ln hm-dash hm-hid' }, cubeM.g);
    var wire = el('path', { 'class': 'hm-la' }, cubeM.g);
    var verts = el('path', { 'class': 'hm-dot-a' }, cubeM.g);
    // orbiters
    var sph = sc.sprite();
    var sphSh = el('ellipse', { 'class': 'hm-sh' }, sc.L.decal);
    var s0 = sc.paint(el('circle', { r: 11 }, sph.g), 'fill', 'b', 0.62);
    var s1 = sc.paint(el('circle', { r: 8.6 }, sph.g), 'fill', 'b', 0.95);
    var s2 = el('circle', { r: 2.6, 'class': 'hm-hl' }, sph.g);
    var mini = sc.mesh('items', cube(16, 'a'));
    var miniSh = el('ellipse', { 'class': 'hm-sh' }, sc.L.decal);
    el('path', { 'class': 'hm-ln hm-dash', d: front }, sc.L.front);
    // gizmo
    var G = [-92, 80, 0], gz = el('g', null, sc.L.front);
    function axis(cls, dx, dy, dz, label) {
      var a = [G[0], G[1], G[2]], b = [G[0] + dx, G[1] + dy, G[2] + dz];
      el('path', { 'class': cls, d: 'M' + P(a[0], a[1], a[2]) + 'L' + P(b[0], b[1], b[2]) }, gz);
      var bx = sx(b[0], b[1]), by = sy(b[0], b[1], b[2]);
      var ax = sx(a[0], a[1]), ay = sy(a[0], a[1], a[2]);
      var vx = bx - ax, vy = by - ay, l = Math.sqrt(vx * vx + vy * vy); vx /= l; vy /= l;
      el('polygon', { 'class': cls.replace('hm-l', 'hm-dot-'), points: r1(bx + vx * 7) + ',' + r1(by + vy * 7) + ' ' + r1(bx - vy * 3.6) + ',' + r1(by + vx * 3.6) + ' ' + r1(bx + vy * 3.6) + ',' + r1(by - vx * 3.6) }, gz);
      var t = el('text', { 'class': 'hm-txt', x: r1(bx + vx * 17), y: r1(by + vy * 17 + 4) }, gz);
      t.textContent = label;
    }
    axis('hm-la', 34, 0, 0, 'X');
    axis('hm-lb', 0, 34, 0, 'Y');
    axis('hm-li', 0, 0, 34, 'Z');
    el('circle', { 'class': 'hm-dot-i', cx: r1(sx(G[0], G[1])), cy: r1(sy(G[0], G[1], G[2])), r: 3 }, gz);

    // edge adjacency for the wireframe
    var edges = {}, F = cubeM.faces;
    for (i = 0; i < F.length; i++) {
      for (var k = 0; k < 4; k++) {
        var p = F[i].i[k], q = F[i].i[(k + 1) % 4], key = p < q ? p + '-' + q : q + '-' + p;
        (edges[key] || (edges[key] = { a: p, b: q, f: [] })).f.push(i);
      }
    }
    var edgeList = []; for (var ek in edges) if (Object.prototype.hasOwnProperty.call(edges, ek)) edgeList.push(edges[ek]);

    sc.frame = function (u) {
      cubeM.at(0, 0, 50 + 10 * wave(u, Math.PI));
      cubeM.yaw = TAU / 4 * u;
      var a1 = TAU * u + 0.6, a2 = a1 + Math.PI;
      var ox = R * Math.cos(a2), oy = R * Math.sin(a2);
      mini.at(ox, oy, OZ); mini.yaw = TAU * u; mini.pitch = TAU / 2 * u;
      isoEllipse(miniSh, ox, oy, 0, 8);
      var bx = R * Math.cos(a1), by = R * Math.sin(a1);
      sph.setBox(bx, by, OZ, 11);
      var cx = r1(sx(bx, by)), cy = r1(sy(bx, by, OZ));
      setA(s0, 'cx', cx); setA(s0, 'cy', cy);
      setA(s1, 'cx', r1(cx - 1.6)); setA(s1, 'cy', r1(cy - 1.8));
      setA(s2, 'cx', r1(cx - 4.2)); setA(s2, 'cy', r1(cy - 4.6));
      isoEllipse(sphSh, bx, by, 0, 9);
    };
    sc.post = function () {
      var sv = cubeM.sv, wv = cubeM.wv, i, k;
      // shadow = bottom ring projected to the ground
      var sp = '';
      for (i = 0; i < 4; i++) sp += r1(sx(wv[i][0], wv[i][1])) + ',' + r1(sy(wv[i][0], wv[i][1], 0)) + ' ';
      setA(shadow, 'points', sp);
      var dw = '', dh = '', dv = '', ds = '', seen = {};
      for (i = 0; i < edgeList.length; i++) {
        var E = edgeList[i], vis = F[E.f[0]].vis || F[E.f[1]].vis;
        var seg_ = 'M' + r1(sv[E.a][0]) + ' ' + r1(sv[E.a][1]) + 'L' + r1(sv[E.b][0]) + ' ' + r1(sv[E.b][1]);
        if (vis) { dw += seg_; seen[E.a] = seen[E.b] = 1; } else dh += seg_;
      }
      for (var vk in seen) {
        if (!Object.prototype.hasOwnProperty.call(seen, vk)) continue;
        var v = sv[vk];
        dv += 'M' + r1(v[0] - 2.6) + ' ' + r1(v[1] - 2.6) + 'h5.2v5.2h-5.2Z';
      }
      // 3x3 modelling subdivisions on visible faces
      for (i = 0; i < F.length; i++) {
        if (!F[i].vis) continue;
        var A = wv[F[i].i[0]], B = wv[F[i].i[1]], C = wv[F[i].i[2]], D = wv[F[i].i[3]];
        for (k = 1; k < 3; k++) {
          var t = k / 3;
          ds += 'M' + P(lerp(A[0], B[0], t), lerp(A[1], B[1], t), lerp(A[2], B[2], t)) + 'L' + P(lerp(D[0], C[0], t), lerp(D[1], C[1], t), lerp(D[2], C[2], t));
          ds += 'M' + P(lerp(A[0], D[0], t), lerp(A[1], D[1], t), lerp(A[2], D[2], t)) + 'L' + P(lerp(B[0], C[0], t), lerp(B[1], C[1], t), lerp(B[2], C[2], t));
        }
      }
      setA(wire, 'd', dw); setA(hid, 'd', dh || 'M0 0'); setA(verts, 'd', dv); setA(sub, 'd', ds);
    };
  };

  /* ai — node grid with pulsing heights, network lines, travelling pulses, glowing core */
  BUILD.ai = function (sc) {
    sc.oy = 292; sc.period = 6; sc.richT = 1.1;
    platform(sc, { studs: false, lines: [-110, -66, -22, 22, 66, 110] });
    var SP = 44, nodes = [], idx = {}, i, j;
    var glow = el('ellipse', { 'class': 'hm-glow' }, sc.L.decal);
    for (i = -2; i <= 2; i++) {
      for (j = -2; j <= 2; j++) {
        if (!i && !j) continue;
        var m = sc.mesh('items', box(16, 16, 1, 'n', { aa: true }));
        m.at(i * SP, j * SP, 0); m.mixTop = true;
        idx[i + ',' + j] = nodes.length;
        nodes.push({ m: m, i: i, j: j, r: Math.sqrt(i * i + j * j) * SP, h: 10 });
      }
    }
    var core = sc.mesh('items', box(40, 40, 1, 'k', { aa: true }));
    var chip = el('path', { 'class': 'hm-la' }, core.g);
    var net = el('path', { 'class': 'hm-net' }, sc.L.front);
    var halo = el('ellipse', { 'class': 'hm-la hm-halo' }, sc.L.front);
    var routes = [
      [[0, 0], [1, 0], [2, 0]], [[0, 0], [0, 1], [0, 2]], [[0, 0], [-1, 0], [-2, 0]], [[0, 0], [0, -1], [0, -2]],
      [[0, 0], [1, 0], [1, 1], [2, 1]], [[0, 0], [0, 1], [-1, 1], [-1, 2]], [[0, 0], [-1, 0], [-1, -1], [-2, -1]], [[0, 0], [0, -1], [1, -1], [1, -2]]
    ];
    var pulses = [];
    for (i = 0; i < routes.length; i++) {
      pulses.push({
        r: routes[i], s: ((i * 3) % 8) / 8,
        trail: el('path', { 'class': 'hm-la hm-trail' }, sc.L.front),
        dot: el('circle', { 'class': 'hm-dot-a', r: 3.4 }, sc.L.front)
      });
    }
    var coreH = 50;
    function topOf(gi, gj) {
      if (!gi && !gj) return [0, 0, coreH];
      var n = nodes[idx[gi + ',' + gj]];
      return [gi * SP, gj * SP, n.h];
    }
    sc.frame = function (u) {
      var p = Math.pow(wave(u), 3);
      coreH = 44 + 10 * p;
      core.kz = coreH; core.mix = 0.3 + 0.5 * p;
      for (var k = 0; k < nodes.length; k++) {
        var n = nodes[k], w = wave(u - n.r / 190);
        n.h = 8 + 26 * w * w;
        n.m.kz = n.h;
        n.m.mix = 0.85 * Math.pow(w, 5);
      }
      isoEllipse(glow, 0, 0, 0, 52 + 12 * p);
      opac(glow, 0.55 + 0.45 * p);
    };
    sc.post = function (u) {
      var d = '', k, a, b;
      for (var gi = -2; gi <= 2; gi++) {
        for (var gj = -2; gj <= 2; gj++) {
          a = topOf(gi, gj);
          if (gi < 2) { b = topOf(gi + 1, gj); d += 'M' + P(a[0], a[1], a[2]) + 'L' + P(b[0], b[1], b[2]); }
          if (gj < 2) { b = topOf(gi, gj + 1); d += 'M' + P(a[0], a[1], a[2]) + 'L' + P(b[0], b[1], b[2]); }
        }
      }
      setA(net, 'd', d);
      var ins = 9;
      setA(chip, 'd', 'M' + P(-20 + ins, -20 + ins, coreH) + 'L' + P(20 - ins, -20 + ins, coreH) + 'L' + P(20 - ins, 20 - ins, coreH) + 'L' + P(-20 + ins, 20 - ins, coreH) + 'Z' +
        'M' + P(0, -20 + ins, coreH) + 'L' + P(0, -20 + 2, coreH) + 'M' + P(-20 + ins, 0, coreH) + 'L' + P(-20 + 2, 0, coreH));
      isoEllipse(halo, 0, 0, coreH + 18, 30);
      setA(halo, 'stroke-dashoffset', r1(-u * 72));
      for (k = 0; k < pulses.length; k++) {
        var pu = pulses[k], pr = frac(u - pu.s) / 0.5;
        if (pr >= 1) { show(pu.dot, false); show(pu.trail, false); continue; }
        show(pu.dot, true); show(pu.trail, true);
        var pts = [];
        for (var q = 0; q < pu.r.length; q++) pts.push(topOf(pu.r[q][0], pu.r[q][1]));
        var at = function (t) {
          var fN = clamp01(t) * (pts.length - 1), s = Math.min(Math.floor(fN), pts.length - 2), l = fN - s;
          return [lerp(pts[s][0], pts[s + 1][0], l), lerp(pts[s][1], pts[s + 1][1], l), lerp(pts[s][2], pts[s + 1][2], l) + 2];
        };
        var head = at(pr), tail = at(pr - 0.16), mid = at(pr - 0.08);
        setA(pu.dot, 'cx', r1(sx(head[0], head[1]))); setA(pu.dot, 'cy', r1(sy(head[0], head[1], head[2])));
        setA(pu.trail, 'd', 'M' + P(tail[0], tail[1], tail[2]) + 'L' + P(mid[0], mid[1], mid[2]) + 'L' + P(head[0], head[1], head[2]));
        var op = Math.min(seg(pr, 0, 0.1), 1 - seg(pr, 0.85, 1));
        opac(pu.dot, op); opac(pu.trail, op * 0.8);
      }
    };
  };

  /* vr-ar — volumetric headset, floating UI panels, AR rings */
  BUILD['vr-ar'] = function (sc) {
    sc.oy = 300; sc.period = 8; sc.richT = 2.2;
    platform(sc, { studs: false });
    var i, rings = [];
    for (i = 0; i < 3; i++) rings.push(el('ellipse', { 'class': i === 1 ? 'hm-lb hm-ring' : 'hm-la hm-ring' }, sc.L.decal));
    var br = '', c = 112, L = 18, corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (i = 0; i < 4; i++) {
      var cx = corners[i][0] * c, cy = corners[i][1] * c;
      br += 'M' + P(cx - corners[i][0] * L, cy, 0) + 'L' + P(cx, cy, 0) + 'L' + P(cx, cy - corners[i][1] * L, 0);
    }
    el('path', { 'class': 'hm-ln', d: br }, sc.L.decal);
    var reticle = el('path', { 'class': 'hm-la', d: 'M' + P(-14, 0, 0) + 'L' + P(14, 0, 0) + 'M' + P(0, -14, 0) + 'L' + P(0, 14, 0) }, sc.L.decal);
    reticle.setAttribute('opacity', '.7');
    var hsSh = el('ellipse', { 'class': 'hm-sh' }, sc.L.decal);

    // headset (one sortable group: straps behind, body, visor, details)
    var hs = sc.sprite();
    var strapB = sc.paint(el('path', { 'class': 'hm-strap' }, hs.g), 'stroke', 'n', 0.55);
    var strapT = sc.paint(el('path', { 'class': 'hm-strap' }, hs.g), 'stroke', 'n', 0.7);
    var body = sc.mesh('items', extrudeY(octagon(96, 52, 13), -22, 22, 'n'), hs.g);
    var visor = sc.mesh('items', extrudeY(octagon(86, 42, 11), 22, 29, 'k'), hs.g);
    var vDet = el('path', { 'class': 'hm-sheen' }, hs.g);
    var vCam = el('path', { 'class': 'hm-dot-b' }, hs.g);
    var vLed = el('path', { 'class': 'hm-la' }, hs.g);
    var parts = [body, visor];

    // floating panels: [x, y, z, yawOffset, phase, kind]
    var PD = [[-122, 6, 118, 0.18, 0, 0], [16, -124, 150, -0.12, 1.6, 1], [116, -6, 66, -0.2, 3.1, 2], [-36, 112, 52, 0.1, 4.4, 3]];
    var panels = [];
    for (i = 0; i < PD.length; i++) {
      var sp = sc.sprite();
      var teth = el('path', { 'class': 'hm-ln hm-dash' }, sp.g);
      var dot = el('ellipse', { 'class': 'hm-dot-a' }, sc.L.decal);
      var sh = el('ellipse', { 'class': 'hm-sh' }, sc.L.decal);
      var pm = sc.mesh('items', boxB([-28, 28, -2, 2, -19, 19], 'n', { faces: { py: 'k' } }), sp.g);
      var ui = el('path', { 'class': 'hm-ui' }, sp.g);
      var ua = el('path', { 'class': 'hm-ui-a' }, sp.g);
      panels.push({ s: sp, m: pm, teth: teth, dot: dot, sh: sh, ui: ui, ua: ua, d: PD[i] });
    }
    function panelContent(kind, y) {
      var ln = [], ac = [];
      ln.push([[-22, y, 13], [22, y, 13]]);
      if (kind === 0) {
        ac.push(circF(-15, 2, 5, y, 8));
        ln.push([[-6, y, 4], [20, y, 4]], [[-6, y, -2], [12, y, -2]], [[-22, y, -11], [22, y, -11]]);
      } else if (kind === 1) {
        var hgt = [8, 14, 10, 20, 12];
        for (var b = 0; b < hgt.length; b++) (b === 3 ? ac : ln).push([[-16 + b * 8, y, -14], [-16 + b * 8, y, -14 + hgt[b]]]);
      } else if (kind === 2) {
        ac.push(circF(0, -1, 9, y, 12), [[-4, y, -1], [-1, y, -4], [5, y, 3]]);
      } else {
        ln.push([[-20, y, -2], [20, y, -2]]);
        ac.push([[-20, y, -2], [4, y, -2]], circF(4, -2, 3.5, y, 8));
      }
      return { ln: ln, ac: ac };
    }

    sc.frame = function (u) {
      var hz = 112 + 9 * Math.sin(TAU * u);
      for (var k = 0; k < parts.length; k++) {
        var m = parts[k];
        m.at(0, 0, hz);
        m.yaw = -0.36 + 0.24 * Math.sin(TAU * u + 0.5);
        m.pitch = 0.1 * Math.sin(TAU * u + 1.2);
        m.roll = 0.06 * Math.sin(TAU * u + 2.4);
      }
      isoEllipse(hsSh, 0, 0, 0, 46 - (hz - 112) * 0.6);
      for (k = 0; k < 3; k++) {
        var f = frac(u + k / 3);
        isoEllipse(rings[k], 0, 0, 0, 18 + 100 * easeOut(f));
        opac(rings[k], (1 - f) * 0.85);
      }
      for (k = 0; k < panels.length; k++) {
        var p = panels[k], d = p.d;
        p.m.at(d[0], d[1], d[2] + 7 * Math.sin(TAU * u + d[4]));
        p.m.yaw = -Math.PI / 4 + d[3] + 0.08 * Math.sin(TAU * u + d[4] + 1);
      }
    };
    sc.post = function () {
      var b = body.bbox;
      hs.bbox.x0 = b.x0; hs.bbox.x1 = b.x1; hs.bbox.y0 = b.y0; hs.bbox.y1 = b.y1; hs.bbox.z0 = b.z0;
      // straps (in body-local space, follow tilt)
      var sb = [], st = [], q;
      for (q = 0; q <= 16; q++) { var ph = Math.PI * q / 16; sb.push([46 * Math.cos(ph), -22 - 58 * Math.sin(ph), 2]); }
      for (q = 0; q <= 12; q++) { var s = q / 12; st.push([0, -18 - 62 * s, 26 * (1 - s) + 2 * s + 26 * Math.sin(Math.PI * s)]); }
      setA(strapB, 'd', body.path([sb]));
      setA(strapT, 'd', body.path([st]));
      var on = visor.faceVisible('front');
      show(vDet, on); show(vCam, on); show(vLed, on);
      if (on) {
        setA(vDet, 'd', visor.path([[[-34, 29.2, 12], [-18, 29.2, 16]], [[-30, 29.2, 4], [-24, 29.2, 6]]]));
        setA(vCam, 'd', visor.path([circF(-26, -11, 3, 29.2, 8), circF(26, -11, 3, 29.2, 8)]));
        setA(vLed, 'd', visor.path([[[-14, 29.2, -16], [14, 29.2, -16]]]));
      }
      for (var k = 0; k < panels.length; k++) {
        var p = panels[k], m = p.m, bb = m.bbox, pb = p.s.bbox;
        pb.x0 = bb.x0; pb.x1 = bb.x1; pb.y0 = bb.y0; pb.y1 = bb.y1; pb.z0 = bb.z0;
        var base = m.toWorld(0, 0, -19);
        setA(p.teth, 'd', 'M' + P(base[0], base[1], base[2]) + 'L' + P(base[0], base[1], 0));
        isoEllipse(p.dot, base[0], base[1], 0, 2.2);
        isoEllipse(p.sh, base[0], base[1], 0, 20);
        opac(p.sh, 0.75 - base[2] / 260);
        var vis = m.faceVisible('py');
        show(p.ui, vis); show(p.ua, vis);
        if (vis) {
          var c = panelContent(p.d[5], 2.2);
          setA(p.ui, 'd', m.path(c.ln));
          setA(p.ua, 'd', m.path(c.ac));
        }
      }
    };
  };

  /* ui-ux — layered screen slabs, standing phone, hopping cursor block, toggle */
  BUILD['ui-ux'] = function (sc) {
    sc.oy = 300; sc.period = 8; sc.richT = 3.7;
    platform(sc, { studs: true });
    var i, slabs = [];
    for (i = 0; i < 3; i++) {
      var m = sc.mesh('items', boxB([-60, 60, -42, 42, -2.5, 2.5], 'n', { faces: { top: 'k' } }));
      var ui = el('path', { 'class': 'hm-ui' }, m.g);
      var ua = el('path', { 'class': 'hm-ui-a' }, m.g);
      slabs.push({ m: m, ui: ui, ua: ua, i: i });
    }
    var Z = 2.6;
    var content = [
      { ln: [rectL(-54, 54, -36, -28, Z), rectL(-54, -22, -22, 2, Z), rectL(-16, 16, -22, 2, Z), rectL(22, 54, -22, 2, Z), rectL(-54, -22, 8, 34, Z), rectL(-16, 16, 8, 34, Z), rectL(22, 54, 8, 34, Z)], ac: [] },
      { ln: [rectL(-54, 54, -36, -28, Z), [[-50, -18, Z], [10, -18, Z]], [[-50, -6, Z], [30, -6, Z]], [[-50, 18, Z], [0, 18, Z]], [[-50, 30, Z], [20, 30, Z]]], ac: [[[-50, 6, Z], [44, 6, Z]]] },
      { ln: [rectL(-54, 54, -36, -28, Z), rectL(-54, -30, -22, 36, Z), [[-22, -16, Z], [40, -16, Z]], [[-22, -6, Z], [24, -6, Z]], [[-22, 4, Z], [34, 4, Z]]], ac: [rectL(16, 48, 16, 30, Z)] }
    ];
    var phone = sc.mesh('items', boxB([-18, 18, -3.5, 3.5, 0, 72], 'n', { faces: { py: 'k' } }));
    phone.at(92, 18, 0);
    var pUi = el('path', { 'class': 'hm-ui' }, phone.g);
    var pUa = el('path', { 'class': 'hm-ui-a' }, phone.g);
    var track = sc.mesh('items', boxB([-22, 22, -9, 9, 0, 7], 'n', { aa: true }));
    track.at(-62, 88, 0); track.mixTop = true;
    var knob = sc.mesh('items', box(16, 16, 11, 'n'));
    var cur = sc.mesh('items', boxB([-5, 5, -5, 5, 0, 11], 'a'));
    var curSh = el('ellipse', { 'class': 'hm-sh' }, sc.L.decal);
    var ring = el('ellipse', { 'class': 'hm-la hm-ring' }, sc.L.front);
    var REST = [34, 72, 0];
    var hops = [[0.04, 0.2], [0.26, 0.44], [0.52, 0.7], [0.78, 0.96]];
    function target(k) {
      if (k === 0) return phone.toWorld(0, 9, 16);
      if (k === 1) return slabs[2].m.toWorld(32, 23, 2.5);
      if (k === 2) return [-74, 88, 18];
      return REST;
    }
    sc.frame = function (u) {
      for (var k = 0; k < 3; k++) {
        var s = slabs[k], up = easeInOut(seg(u, 0.06 + 0.1 * k, 0.26 + 0.1 * k));
        var dn = easeInOut(seg(u, 0.78 + 0.05 * (2 - k), 0.88 + 0.05 * (2 - k)));
        var lift = up * (1 - dn), mv = bump(seg(u, 0.06 + 0.1 * k, 0.26 + 0.1 * k)) + bump(seg(u, 0.78 + 0.05 * (2 - k), 0.88 + 0.05 * (2 - k)));
        s.m.at(-16 + k * 7 * lift, -18 - k * 7 * lift, 2.5 + k * 5.2 + lift * (12 + k * 25));
        s.m.pitch = -0.2 * mv; s.m.roll = 0.1 * mv;
        s.m.mix = 0;
      }
      phone.yaw = -0.62 + 0.12 * Math.sin(TAU * u);
      var on = easeInOut(seg(u, 0.71, 0.79)) * (1 - easeInOut(seg(u, 0.93, 0.99)));
      var flip = easeInOut(seg(u, 0.71, 0.79)) + easeInOut(seg(u, 0.93, 0.99));
      knob.at(-62 - 12 + 24 * on, 88, 7 + 8 * (bump(seg(u, 0.71, 0.79)) + bump(seg(u, 0.93, 0.99))));
      knob.yaw = Math.PI / 2 * flip;
      track.mix = 0.9 * on;
    };
    sc.post = function (u) {
      var k, s;
      for (k = 0; k < 3; k++) {
        s = slabs[k];
        var c = content[k];
        setA(s.ui, 'd', s.m.path(c.ln));
        setA(s.ua, 'd', c.ac.length ? s.m.path(c.ac) : 'M0 0');
      }
      var fy = 3.6, pv = phone.faceVisible('py');
      show(pUi, pv); show(pUa, pv);
      if (pv) {
        setA(pUi, 'd', phone.path([[[-5, fy, 66], [5, fy, 66]], circF(0, 50, 7, fy, 10), [[-12, fy, 37], [12, fy, 37]], [[-9, fy, 30], [9, fy, 30]], [[-5, fy, 5], [5, fy, 5]]]));
        setA(pUa, 'd', phone.path([rectF(-12, 12, 12, 21, fy)]));
      }
      // cursor: attached to the current target, arcs between targets
      var pos = REST, hopT = 0, clickAt = -1, clickPos = null;
      for (k = 0; k < hops.length; k++) {
        var h = hops[k], from = target((k + 3) % 4), to = target(k);
        if (u < h[0]) { pos = from; break; }
        if (u <= h[1]) {
          var e = easeInOut(seg(u, h[0], h[1]));
          pos = [lerp(from[0], to[0], e), lerp(from[1], to[1], e), lerp(from[2], to[2], e) + 38 * Math.sin(Math.PI * e)];
          hopT = 1; break;
        }
        pos = to;
        if (k < 3 && u - h[1] < 0.06) { clickAt = (u - h[1]) / 0.06; clickPos = to; }
      }
      cur.at(pos[0], pos[1], pos[2]);
      cur.yaw = Math.PI / 4 + TAU / 4 * u * 4;
      cur.kz = clickAt >= 0 ? 1 - 0.35 * bump(clickAt * 2) : (hopT ? 1.08 : 1);
      cur.update();
      isoEllipse(curSh, pos[0], pos[1], 0, 7);
      opac(curSh, 0.8 - pos[2] / 120);
      show(ring, clickAt >= 0);
      if (clickAt >= 0) {
        isoEllipse(ring, clickPos[0], clickPos[1], clickPos[2], 6 + 22 * easeOut(clickAt));
        opac(ring, 1 - clickAt);
      }
    };
  };

  /* ======================= controller ======================= */
  var scenes = {}, active = null, activeName = '';
  var clock = 0, last = 0, raf = 0, pageVisible = !document.hidden;

  function build(name) {
    if (scenes[name]) return scenes[name];
    var host = stage.querySelector('.hm-scene[data-scene="' + name + '"]');
    if (!host || !BUILD[name]) return null;
    while (host.firstChild) host.removeChild(host.firstChild);
    var sc = new Scene(host, name);
    // builders assign sc.oy first (setter also moves OY), so static geometry
    // projected during the build uses the right origin
    BUILD[name](sc);
    host.appendChild(sc.svg);
    scenes[name] = sc;
    return sc;
  }
  function frameTime() { return clock; }
  function activate(name) {
    if (!BUILD[name]) name = 'default';
    if (name === activeName && active) return;
    activeName = name;
    active = build(name);
    if (active) active.draw(frameTime(active));
    sync();
  }
  function running() { return !!active && pageVisible; }
  function tick(now) {
    raf = 0;
    if (!running()) return;
    var dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
    last = now;
    clock += dt;
    active.draw(clock);
    raf = window.requestAnimationFrame(tick);
  }
  function sync() {
    if (running()) {
      if (!raf) { last = 0; raf = window.requestAnimationFrame(tick); }
    } else if (raf) {
      window.cancelAnimationFrame(raf); raf = 0;
    }
  }
  function redrawAll() {
    readPalette();
    for (var k in scenes) {
      if (!Object.prototype.hasOwnProperty.call(scenes, k)) continue;
      var sc = scenes[k];
      sc.draw(sc === active ? frameTime(sc) : sc.lastT);
    }
  }

  readPalette();
  activate(stage.getAttribute('data-motion') || 'default');

  if (window.MutationObserver) {
    new MutationObserver(function () {
      activate(stage.getAttribute('data-motion') || 'default');
    }).observe(stage, { attributes: true, attributeFilter: ['data-motion'] });
    new MutationObserver(redrawAll).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
  }
  document.addEventListener('visibilitychange', function () { pageVisible = !document.hidden; sync(); });

  /* Startup hardening (iOS Safari): re-sync on every lifecycle signal that
   * can follow a frozen or restored page, and on first interaction. */
  function kick() {
    pageVisible = !document.hidden;
    if (active) active.draw(clock);
    sync();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kick);
  window.addEventListener('pageshow', kick); // includes bfcache restores
  window.addEventListener('focus', kick);
  document.addEventListener('touchstart', kick, { once: true, passive: true });
  document.addEventListener('click', kick, { once: true });

  /* Watchdog: if the clock has not advanced for a full second while the page
   * is visible, the rAF loop is dead (dropped callback, bfcache, throttling)
   * — force-restart it. */
  var wdClock = -1;
  window.setInterval(function () {
    if (!active || document.hidden) { wdClock = clock; return; }
    pageVisible = true;
    if (clock === wdClock) {
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0; last = 0;
      sync();
    }
    wdClock = clock;
  }, 1000);

  window.HeroMotion = {
    setScene: function (name) {
      if (!BUILD[name]) name = 'default';
      if (stage.getAttribute('data-motion') !== name) stage.setAttribute('data-motion', name);
      activate(name);
    },
    refresh: redrawAll
  };
})();
