/* Hero motion — isometric "vector 3D" scenes rendered into inline SVG.
 *
 * Every scene sits on an isometric baseplate and is drawn by JS:
 *   screenX = OX + (x - y) * cos30 * KS,  screenY = OY + ((x + y) * sin30 - z) * KS
 * KS is a per-scene base zoom (1.36–1.46) so each scene fills the 800x450 frame.
 * Meshes are created once; each frame only their attributes (points/fill/
 * display/opacity) are updated, and only when the value actually changed.
 *
 * Camera: every layer group gets a transform (breathing zoom 1.00 → 1.08 and
 * a lissajous pan drift) with parallax — sky < ground/decal/back < items <
 * front < fx. All camera and choreography terms use integer frequencies of
 * the scene phase u, so every loop is seamless.
 *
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
  var KS = 1;                 // world -> screen scale (per scene)
  var HAS = Object.prototype.hasOwnProperty;

  /* ---------- math helpers ---------- */
  function sx(x, y) { return OX + (x - y) * C30 * KS; }
  function sy(x, y, z) { return OY + ((x + y) * 0.5 - z) * KS; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function seg(u, a, b) { return clamp01((u - a) / (b - a)); }
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }
  function easeInOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function wave(u, ph) { return 0.5 - 0.5 * Math.cos(TAU * u + (ph || 0)); }
  function frac(v) { return v - Math.floor(v); }
  function bump(t) { return Math.sin(Math.PI * clamp01(t)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function P(x, y, z) { return r1(sx(x, y)) + ' ' + r1(sy(x, y, z)); }
  function slash(X, Y, s) { return 'M' + r1(X - s) + ' ' + r1(Y + s) + 'L' + r1(X + s) + ' ' + r1(Y - s); }

  /* ---------- DOM helpers ---------- */
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    if (attrs) { for (var k in attrs) { if (HAS.call(attrs, k)) e.setAttribute(k, attrs[k]); } }
    if (parent) parent.appendChild(e);
    return e;
  }
  // Attribute setter with a per-node cache: avoids redundant style invalidation.
  function setA(e, name, val) {
    var c = e._hm || (e._hm = {});
    val = String(val);
    if (c[name] !== val) { c[name] = val; e.setAttribute(name, val); }
  }
  function setText(e, s) { if (e._ht !== s) { e._ht = s; e.textContent = s; } }
  function isoEllipse(e, x, y, z, r) {
    setA(e, 'cx', r1(sx(x, y)));
    setA(e, 'cy', r1(sy(x, y, z)));
    setA(e, 'rx', r1(Math.max(0.1, r * ERX * KS)));
    setA(e, 'ry', r1(Math.max(0.1, r * ERY * KS)));
  }
  function opac(e, v) { setA(e, 'opacity', v >= 0.995 ? 1 : Math.round(clamp01(v) * 100) / 100); }
  function show(e, on) { setA(e, 'display', on ? 'inline' : 'none'); }

  /* ---------- palette (read from CSS vars on .hero-motion) ---------- */
  var MATS = ['g', 'n', 'a', 'b', 'k', 'l', 'w'];
  var FALLBACK = {
    // earth tones: clay/brown plates, sand blocks, terracotta accent, amber secondary, olive foliage
    dark: { g: [58, 47, 38], n: [110, 90, 72], a: [217, 119, 74], b: [227, 162, 74], k: [40, 34, 30], l: [125, 127, 69], w: [47, 40, 35] },
    light: { g: [232, 220, 203], n: [251, 246, 238], a: [200, 105, 62], b: [224, 162, 78], k: [234, 223, 207], l: [154, 156, 90], w: [211, 197, 177] }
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
      F.vis = false; F.wz = 0;
      this.polys.push(el('polygon', { 'class': 'hm-fc' }, this.g));
    }
    this.x = 0; this.y = 0; this.z = 0;
    this.yaw = 0; this.pitch = 0; this.roll = 0;
    this.kx = 1; this.ky = 1; this.kz = 1;
    this.mix = 0; this.mixMat = 'a'; this.mixTop = false;
    this.opacity = 1; this.hidden = false;
    this.M = [1, 0, 0, 0, 1, 0, 0, 0, 1];
    this.bbox = { x0: 0, x1: 0, y0: 0, y1: 0, z0: 0 };
    this.hl = null;
  }
  Mesh.prototype.at = function (x, y, z) { this.x = x; this.y = y; this.z = z || 0; return this; };
  // Edge highlight: sheen line on creases between two visible faces where one is top-facing.
  Mesh.prototype.edgeHL = function () {
    if (this.hl) return this;
    var edges = {}, F = this.faces, list = [], i, k;
    for (i = 0; i < F.length; i++) {
      var idx = F[i].i;
      for (k = 0; k < idx.length; k++) {
        var p = idx[k], q = idx[(k + 1) % idx.length], key = p < q ? p + '-' + q : q + '-' + p;
        (edges[key] || (edges[key] = { a: p, b: q, f: [] })).f.push(i);
      }
    }
    for (var ek in edges) if (HAS.call(edges, ek) && edges[ek].f.length === 2) list.push(edges[ek]);
    this.hlEdges = list;
    this.hl = el('path', { 'class': 'hm-ehl' }, this.g);
    return this;
  };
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
      F.wz = nz;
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
    if (this.hl) {
      var d = '', E = this.hlEdges;
      for (i = 0; i < E.length; i++) {
        var e = E[i], fa = this.faces[e.f[0]], fb = this.faces[e.f[1]];
        if (fa.vis && fb.vis && (fa.wz > 0.5 || fb.wz > 0.5)) {
          d += 'M' + r1(sv[e.a][0]) + ' ' + r1(sv[e.a][1]) + 'L' + r1(sv[e.b][0]) + ' ' + r1(sv[e.b][1]);
        }
      }
      setA(this.hl, 'd', d || 'M0 0');
    }
  };
  Mesh.prototype.toWorld = function (lx, ly, lz) {
    var M = this.M; lx *= this.kx; ly *= this.ky; lz *= this.kz;
    return [M[0] * lx + M[1] * ly + M[2] * lz + this.x, M[3] * lx + M[4] * ly + M[5] * lz + this.y, M[6] * lx + M[7] * ly + M[8] * lz + this.z];
  };
  // world -> local (inverse of toWorld; M is orthonormal)
  Mesh.prototype.toLocal = function (wx, wy, wz) {
    var M = this.M, dx = wx - this.x, dy = wy - this.y, dz = wz - this.z;
    return [(M[0] * dx + M[3] * dy + M[6] * dz) / this.kx, (M[1] * dx + M[4] * dy + M[7] * dz) / this.ky, (M[2] * dx + M[5] * dy + M[8] * dz) / this.kz];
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
  function rectX(y0, y1, z0, z1, x) { var r = [[x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1]]; r.z = true; return r; }
  function circF(cx, cz, rad, y, nSeg) {
    var r = []; nSeg = nSeg || 10;
    for (var i = 0; i < nSeg; i++) { var a = TAU * i / nSeg; r.push([cx + rad * Math.cos(a), y, cz + rad * Math.sin(a)]); }
    r.z = true; return r;
  }
  function circL(cx, cy, rad, z, nSeg) {
    var r = []; nSeg = nSeg || 10;
    for (var i = 0; i < nSeg; i++) { var a = TAU * i / nSeg; r.push([cx + rad * Math.cos(a), cy + rad * Math.sin(a), z]); }
    r.z = true; return r;
  }
  // ground-plane path helpers (world coords)
  function rectD(x0, x1, y0, y1, z) { return 'M' + P(x0, y0, z) + 'L' + P(x1, y0, z) + 'L' + P(x1, y1, z) + 'L' + P(x0, y1, z) + 'Z'; }
  // footprint + its copy shifted by (dx,dy) >= 0: cast shadow hull (light from -x)
  function castD(x0, x1, y0, y1, dx, dy, z) {
    z = z || 0;
    return 'M' + P(x0, y0, z) + 'L' + P(x1, y0, z) + 'L' + P(x1 + dx, y0 + dy, z) + 'L' + P(x1 + dx, y1 + dy, z) + 'L' + P(x0 + dx, y1 + dy, z) + 'L' + P(x0, y1, z) + 'Z';
  }
  // screen-space ellipse (closed, two arcs)
  function blobD(cx, cy, rx, ry) {
    return 'M' + r1(cx - rx) + ' ' + r1(cy) + 'a' + r1(rx) + ' ' + r1(ry) + ' 0 1 0 ' + r1(2 * rx) + ' 0a' + r1(rx) + ' ' + r1(ry) + ' 0 1 0 ' + r1(-2 * rx) + ' 0Z';
  }
  // ground-plane circle of radius r at height z (static path data)
  function ellD(x, y, z, r) { return blobD(sx(x, y), sy(x, y, z), r * ERX * KS, r * ERY * KS); }
  // visible side of an upright cylinder, bounded above by the front arc of its
  // top cap so the cap ellipse can be drawn in any order
  function cylD(x, y, z0, z1, r) {
    var X = sx(x, y), Yt = r1(sy(x, y, z1)), Yb = r1(sy(x, y, z0)), rx = r1(r * ERX * KS), ry = r1(r * ERY * KS);
    return 'M' + r1(X - rx) + ' ' + Yt + 'A' + rx + ' ' + ry + ' 0 0 0 ' + r1(X + rx) + ' ' + Yt + 'L' + r1(X + rx) + ' ' + Yb +
      'A' + rx + ' ' + ry + ' 0 0 1 ' + r1(X - rx) + ' ' + Yb + 'Z';
  }
  function cloudD(w) {
    return blobD(0, 0, w, w * 0.26) + blobD(-0.38 * w, -0.12 * w, 0.34 * w, 0.34 * w) + blobD(0.08 * w, -0.22 * w, 0.42 * w, 0.42 * w) + blobD(0.5 * w, -0.06 * w, 0.26 * w, 0.26 * w);
  }
  // Small static solids batched into two painted paths (tops, sides): far
  // cheaper than a Mesh per prop. Only the faces an unrotated prop shows.
  function Solid() { this.t = ''; this.s = ''; }
  Solid.prototype.box = function (x0, x1, y0, y1, z0, z1) {
    this.t += rectD(x0, x1, y0, y1, z1);
    this.s += 'M' + P(x1, y0, z0) + 'L' + P(x1, y1, z0) + 'L' + P(x1, y1, z1) + 'L' + P(x1, y0, z1) + 'Z' +
      'M' + P(x0, y1, z0) + 'L' + P(x1, y1, z0) + 'L' + P(x1, y1, z1) + 'L' + P(x0, y1, z1) + 'Z';
    return this;
  };
  Solid.prototype.cyl = function (x, y, z0, z1, r) { this.s += cylD(x, y, z0, z1, r); this.t += ellD(x, y, z1, r); return this; };
  Solid.prototype.emit = function (sc, parent, mat) {
    var out = [];
    if (this.t) out.push(sc.paint(el('path', { 'class': 'hm-fc', d: this.t }, parent), 'fill', mat, 1.08));
    if (this.s) out.push(sc.paint(el('path', { 'class': 'hm-fc', d: this.s }, parent), 'fill', mat, 0.7));
    return out;
  };
  // Text lying in a vertical plane: 'xz' (faces +y, reads along +x) or 'yz'
  // (faces +x, reads along -y). m = screen scale of the glyphs.
  function isoText(parent, cls, str, x, y, z, m, plane, style) {
    var b = plane === 'yz' ? -0.5 : 0.5;
    var t = el('text', { 'class': cls, transform: 'matrix(' + (C30 * m).toFixed(3) + ' ' + (b * m).toFixed(3) + ' 0 ' + m.toFixed(3) + ' ' + r1(sx(x, y)) + ' ' + r1(sy(x, y, z)) + ')' }, parent);
    if (style) t.setAttribute('style', style);
    t.textContent = str;
    return t;
  }
  // brick courses + staggered head joints on the two visible faces of a block
  function brickD(x0, x1, y0, y1, h, ch, bl) {
    var d = '', r, z, a, X = x1 + 0.05, Y = y1 + 0.05;
    for (z = ch; z < h - 0.5; z += ch) d += 'M' + P(x0, Y, z) + 'L' + P(X, Y, z) + 'L' + P(X, y0, z);
    for (r = 0; r * ch < h - 0.5; r++) {
      var zb = r * ch, zt = Math.min(h, zb + ch), off = (r % 2) * bl / 2;
      for (a = x0 + (off || bl); a < x1 - 0.5; a += bl) d += 'M' + P(a, Y, zb) + 'L' + P(a, Y, zt);
      for (a = y1 - (off || bl); a > y0 + 0.5; a -= bl) d += 'M' + P(X, a, zb) + 'L' + P(X, a, zt);
    }
    return d;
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
  // Layer order (back to front) and camera parallax factor per layer.
  var LAYERS = ['sky', 'ground', 'decal', 'back', 'items', 'front', 'fx'];
  var PARALLAX = { sky: 0.6, ground: 0.95, decal: 0.95, back: 0.97, items: 1, front: 1.03, fx: 1.2 };

  function Scene(host, name) {
    this.name = name;
    this.svg = el('svg', { viewBox: '0 0 800 450', focusable: 'false', 'aria-hidden': 'true', preserveAspectRatio: 'xMidYMid meet' });
    this.L = {};
    for (var i = 0; i < LAYERS.length; i++) this.L[LAYERS[i]] = el('g', { 'data-l': LAYERS[i] }, this.svg);
    this.meshes = []; this.paints = []; this.items = [];
    this._oy = 290; OY = 290; this._ks = 1; KS = 1;
    this.period = 8; this.richT = 2; this.lastT = 0;
    // camera: pivot (px,py) in viewBox px, breathing zoom amount, pan amplitudes (px), phase
    this.cam = { px: 400, py: 228, zoom: 0.08, panX: 10, panY: 4, ph: 0 };
    this.sorted = false;
    this.frame = function () {}; this.post = function () {}; this.ambient = null;
    this.host = host;
  }
  Object.defineProperty(Scene.prototype, 'oy', {
    get: function () { return this._oy; },
    set: function (v) { this._oy = v; OY = v; }
  });
  Object.defineProperty(Scene.prototype, 'ks', {
    get: function () { return this._ks; },
    set: function (v) { this._ks = v; KS = v; }
  });
  Scene.prototype.mesh = function (layer, geo, parent) {
    var m = new Mesh(parent || this.L[layer], geo);
    this.meshes.push(m);
    if (layer === 'items' && !parent) this.items.push(m);
    return m;
  };
  Scene.prototype.sprite = function () { var s = new Sprite(this.L.items); this.items.push(s); return s; };
  Scene.prototype.paint = function (e, attr, mat, b) { this.paints.push([e, attr, mat, b]); return e; };
  // Breathing zoom s = 1 + zoom * wave(u) (1.00 -> 1.08 -> 1.00), lissajous pan
  // (x at 1x, y at 2x the scene frequency). Layer f scales both by its parallax.
  Scene.prototype.camera = function (u) {
    var c = this.cam, br = wave(u, c.ph);
    var s = 1 + c.zoom * br;
    var dx = c.panX * Math.sin(TAU * u + c.ph + 0.8);
    var dy = c.panY * Math.sin(2 * TAU * u + c.ph);
    for (var i = 0; i < LAYERS.length; i++) {
      var f = PARALLAX[LAYERS[i]], sf = 1 + (s - 1) * f;
      var tx = c.px * (1 - sf) + dx * f, ty = c.py * (1 - sf) + dy * f;
      setA(this.L[LAYERS[i]], 'transform', 'matrix(' + sf.toFixed(4) + ' 0 0 ' + sf.toFixed(4) + ' ' + tx.toFixed(2) + ' ' + ty.toFixed(2) + ')');
    }
  };
  Scene.prototype.draw = function (t) {
    OY = this._oy; KS = this._ks;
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
    this.camera(u);
    if (this.ambient) this.ambient(u);
  };

  // Depth cues shared by all scenes: faint horizon rings beyond the plate
  // (sky layer, low parallax) + rising dust motes, and a few foreground
  // sparks (fx layer, high parallax). All periodic in u.
  function ambient(sc) {
    var i, motes = [], sparks = [];
    isoEllipse(el('ellipse', { 'class': 'hm-horizon' }, sc.L.sky), 0, 0, 0, 196);
    isoEllipse(el('ellipse', { 'class': 'hm-horizon hm-horizon-2' }, sc.L.sky), 0, 0, 0, 222);
    for (i = 0; i < 10; i++) {
      motes.push({
        e: el('circle', { 'class': 'hm-mote', r: 1 + (i % 3) * 0.45 }, sc.L.sky),
        x: 60 + ((i * 263) % 680), y: 110 + ((i * 151) % 280), ph: ((i * 7) % 10) / 10,
        a: 5 + (i % 4) * 3, rise: 40 + (i % 3) * 18, o: 0.45 + (i % 2) * 0.3
      });
    }
    var SX = [64, 742, 96, 712, 610, 180], SY = [150, 118, 360, 372, 52, 44];
    for (i = 0; i < SX.length; i++) {
      sparks.push({ e: el('circle', { 'class': 'hm-spark', r: 1.6 + (i % 3) * 0.5 }, sc.L.fx), x: SX[i], y: SY[i], ph: i * 1.7 });
    }
    sc.ambient = function (u) {
      for (var k = 0; k < motes.length; k++) {
        var m = motes[k], f = frac(u + m.ph);
        setA(m.e, 'cx', r1(m.x + m.a * Math.sin(TAU * u + m.ph * TAU)));
        setA(m.e, 'cy', r1(m.y - m.rise * f));
        opac(m.e, bump(f) * m.o);
      }
      for (k = 0; k < sparks.length; k++) {
        var s = sparks[k];
        setA(s.e, 'cx', r1(s.x + 9 * Math.sin(TAU * u + s.ph)));
        setA(s.e, 'cy', r1(s.y + 6 * Math.sin(2 * TAU * u + s.ph)));
        opac(s.e, 0.15 + 0.55 * wave(2 * u, s.ph));
      }
    };
  }

  // LEGO-style baseplate: slab with thickness, faint grid, optional studs
  // (with sheen highlights), accent rim + edge highlights.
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
      var r = 4.4, h = 3, rx = r1(r * ERX * KS), ry = r1(r * ERY * KS), side = '', top = '', hl = '', mk = '', n = Math.round(2 * H / c);
      for (i = 0; i < n; i++) {
        for (j = 0; j < n; j++) {
          var x = -H + c / 2 + i * c, y = -H + c / 2 + j * c;
          var px = r1(sx(x, y)), py = r1(sy(x, y, h)), pb = r1(sy(x, y, 0));
          side += 'M' + r1(px - rx) + ' ' + py + 'L' + r1(px - rx) + ' ' + pb + 'A' + rx + ' ' + ry + ' 0 0 0 ' + r1(px + rx) + ' ' + pb + 'L' + r1(px + rx) + ' ' + py + 'Z';
          top += 'M' + r1(px - rx) + ' ' + py + 'A' + rx + ' ' + ry + ' 0 1 0 ' + r1(px + rx) + ' ' + py + 'A' + rx + ' ' + ry + ' 0 1 0 ' + r1(px - rx) + ' ' + py + 'Z';
          hl += 'M' + r1(px - rx * 0.9) + ' ' + r1(py - ry * 0.44) + 'A' + rx + ' ' + ry + ' 0 0 1 ' + r1(px + rx * 0.2) + ' ' + r1(py - ry * 0.98);
          // embossed logo hint: a short dash across the stud top
          if (o.studMark) mk += 'M' + P(x - 1.5, y + 1.5, h) + 'L' + P(x + 1.5, y - 1.5, h);
        }
      }
      sc.paint(el('path', { 'class': 'hm-stud', d: side }, sc.L.ground), 'fill', 'g', o.studSide || 0.74);
      sc.paint(el('path', { 'class': 'hm-stud', d: top }, sc.L.ground), 'fill', 'g', o.studTop || 1.1);
      el('path', { 'class': 'hm-stud-hl', d: hl }, sc.L.ground);
      if (mk) el('path', { 'class': 'hm-sub', d: mk }, sc.L.ground);
    }
    el('path', { 'class': 'hm-rim-hl', d: 'M' + P(-H, H, 0) + 'L' + P(-H, -H, 0) + 'L' + P(H, -H, 0) }, sc.L.ground);
    el('path', { 'class': 'hm-edge-v', d: 'M' + P(H, H, 0) + 'L' + P(H, H, -T) }, sc.L.ground);
    el('path', { 'class': 'hm-rim', d: 'M' + P(-H, H, 0) + 'L' + P(H, H, 0) + 'L' + P(H, -H, 0) }, sc.L.ground);
  }

  /* ======================= SCENES ======================= */
  var BUILD = {};

  /* default — floating stacked cubes with contact shadows, orbiting blocks,
     pillars with soft cast shadows, a pressable key, sheen edge highlights */
  BUILD['default'] = function (sc) {
    sc.ks = 1.38; sc.oy = 256; sc.period = 8; sc.richT = 2.4;
    sc.cam = { px: 400, py: 232, zoom: 0.08, panX: 12, panY: 4, ph: 0 };
    ambient(sc);
    platform(sc, { studs: true, studTop: 1.16, studSide: 0.66, studMark: true });
    var i, soft = '', ao = '';
    var pillars = [[-100, -100, 56, 'n'], [-112, 24, 40, 'n'], [24, -112, 50, 'n'], [106, 62, 24, 'b']];
    for (i = 0; i < pillars.length; i++) {
      var p = pillars[i];
      soft += castD(p[0] - 10, p[0] + 10, p[1] - 10, p[1] + 10, p[2] * 0.32, p[2] * 0.08);
      ao += rectD(p[0] - 11.5, p[0] + 11.5, p[1] - 11.5, p[1] + 11.5, 0);
    }
    soft += castD(-28, 28, -28, 28, 18, 4.5); ao += rectD(-30, 30, -30, 30, 0);
    soft += castD(55, 73, 95, 113, 4, 1); ao += rectD(54.5, 73.5, 94.5, 113.5, 0);
    el('path', { 'class': 'hm-sh hm-soft', d: soft }, sc.L.decal);
    el('path', { 'class': 'hm-sh hm-ao', d: ao }, sc.L.decal);
    var R = 90;
    var orbit = el('ellipse', { 'class': 'hm-ln hm-dash' }, sc.L.decal);
    isoEllipse(orbit, 0, 0, 0, R);
    var ripple = el('ellipse', { 'class': 'hm-la hm-ring' }, sc.L.decal);
    // top stud (side + cap) on a block, painted with the block's material
    function topStud(g, x, y, z, mat) {
      sc.paint(el('path', { 'class': 'hm-stud', d: cylD(x, y, z, z + 3, 4.4) }, g), 'fill', mat, 0.74);
      sc.paint(el('path', { 'class': 'hm-stud', d: ellD(x, y, z + 3, 4.4) }, g), 'fill', mat, 1.12);
    }
    for (i = 0; i < pillars.length; i++) {
      p = pillars[i];
      var pm = sc.mesh('items', boxB([p[0] - 9, p[0] + 9, p[1] - 9, p[1] + 9, 0, p[2]], p[3], { aa: true })).edgeHL();
      // brick courses (running bond) + a stud on top (pillar 2 carries the cap instead)
      el('path', { 'class': 'hm-sub', d: brickD(p[0] - 9, p[0] + 9, p[1] - 9, p[1] + 9, p[2], 7, 9) }, pm.g);
      if (i !== 2) topStud(pm.g, p[0], p[1], p[2], p[3]);
    }
    var cap = sc.mesh('items', boxB([15, 33, -121, -103, 50, 56], 'a', { aa: true })).edgeHL();
    topStud(cap.g, 24, -112, 56, 'a');
    var key = sc.mesh('items', boxB([56, 72, 96, 112, 0, 10], 'a', { aa: true })).edgeHL();
    key.mixTop = true; key.mixMat = 'n';
    var c1 = sc.mesh('items', box(54, 54, 54, 'n', { aa: true })).edgeHL();
    var c2sh = el('polygon', { 'class': 'hm-sh' }, c1.g);
    el('path', { 'class': 'hm-sub', d: brickD(-27, 27, -27, 27, 54, 9, 13.5) }, c1.g);

    // construction lines: extension lines off the base block + a guide circle
    // around the sketch site
    el('path', {
      'class': 'hm-ln hm-dash', opacity: 0.45,
      d: 'M' + P(34, 27, 0) + 'L' + P(118, 27, 0) + 'M' + P(27, 34, 0) + 'L' + P(27, 110, 0) +
        slash(sx(118, 27), sy(118, 27, 0), 3) + slash(sx(27, 110), sy(27, 110, 0), 3) + ellD(50, -40, 0, 19)
    }, sc.L.decal);

    // minifigure: legs + tapered torso meshes, head/arms/hands as one sprite
    var MF = [-34, 108];
    el('path', { 'class': 'hm-sh hm-soft', d: castD(MF[0] - 5, MF[0] + 5, MF[1] - 3, MF[1] + 3, 7, 1.8) }, sc.L.decal);
    var mfLeg = sc.mesh('items', boxB([MF[0] - 4.6, MF[0] + 4.6, MF[1] - 2.6, MF[1] + 2.6, 0, 9], 'b', { aa: true }));
    el('path', { 'class': 'hm-sub', d: 'M' + P(MF[0], MF[1] + 2.65, 0) + 'L' + P(MF[0], MF[1] + 2.65, 6.4) + 'M' + P(MF[0] - 4.6, MF[1] + 2.65, 6.8) + 'L' + P(MF[0] + 4.6, MF[1] + 2.65, 6.8) }, mfLeg.g);
    sc.mesh('items', extrudeY([[-4.6, 9], [4.6, 9], [3.6, 17], [-3.6, 17]], -2.4, 2.4, 'a')).at(MF[0], MF[1], 0);
    var mfHead = sc.sprite();
    mfHead.setBox(MF[0], MF[1], 20.5, 3);
    var mfArms = sc.paint(el('path', { style: 'stroke-width:3' }, mfHead.g), 'stroke', 'a', 0.82);
    var mfHeadP = el('path', { 'class': 'hm-lit' }, mfHead.g);
    var mfEyes = el('path', { 'class': 'hm-dot-i' }, mfHead.g);
    var mfStatic = cylD(MF[0], MF[1], 17, 17.8, 1.7) + cylD(MF[0], MF[1], 17.8, 22.6, 3.3) + ellD(MF[0], MF[1], 22.6, 3.3) +
      cylD(MF[0], MF[1], 22.6, 23.8, 1.7) + ellD(MF[0], MF[1], 23.8, 1.7);

    // ruler lying on the plate
    var ruler = sc.mesh('items', boxB([-2, 50, 115, 121, 0, 1.6], 'n', { aa: true }));
    var rt = '';
    for (i = 0; i <= 12; i++) rt += 'M' + P(i * 4, 121, 1.65) + 'L' + P(i * 4, 121 - (i % 5 ? 1.5 : 3), 1.65);
    el('path', { 'class': 'hm-ln', style: 'stroke-width:.8', d: rt }, ruler.g);

    // sketch: a ghost block wireframe drawn edge by edge by a pencil
    var SB0 = [40, -50, 0], SB1 = [60, -50, 0], SB2 = [60, -30, 0], SB3 = [40, -30, 0];
    var ST0 = [40, -50, 20], ST1 = [60, -50, 20], ST2 = [60, -30, 20], ST3 = [40, -30, 20];
    var RP = [SB0, SB1, SB2, SB3, SB0, ST0, ST1, SB1, SB2, ST2, ST1, ST2, ST3, ST0, ST3, SB3], RL = [0];
    for (i = 1; i < RP.length; i++) {
      var ddx = RP[i][0] - RP[i - 1][0], ddy = RP[i][1] - RP[i - 1][1], ddz = RP[i][2] - RP[i - 1][2];
      RL.push(RL[i - 1] + Math.sqrt(ddx * ddx + ddy * ddy + ddz * ddz));
    }
    var RLT = RL[RL.length - 1];
    var sketch = sc.sprite();
    sketch.bbox = { x0: 40, x1: 60, y0: -50, y1: -30, z0: -1 };
    var sketchP = el('path', { 'class': 'hm-ln' }, sketch.g);
    var pencil = sc.mesh('items', boxB([6, 34, -1.6, 1.6, -1.6, 1.6], 'a'));
    pencil.roll = -0.8;
    var pTip = sc.paint(el('path', { 'class': 'hm-fc' }, pencil.g), 'fill', 'w', 1.3);
    var pLead = el('path', { 'class': 'hm-dot-i' }, pencil.g);
    var A0 = [0, 0, 0], TIP = [[A0, [6, -1.6, -1.6], [6, 1.6, -1.6]], [A0, [6, 1.6, -1.6], [6, 1.6, 1.6]], [A0, [6, 1.6, 1.6], [6, -1.6, 1.6]], [A0, [6, -1.6, 1.6], [6, -1.6, -1.6]]];
    var LEAD = [[A0, [2, -0.55, -0.55], [2, 0.55, -0.55], [2, 0.55, 0.55], [2, -0.55, 0.55]]];
    for (i = 0; i < 4; i++) TIP[i].z = true;
    LEAD[0].z = true;
    function routeAt(s) {
      for (var q = 1; q < RL.length; q++) {
        if (s <= RL[q] || q === RL.length - 1) {
          var t = clamp01((s - RL[q - 1]) / ((RL[q] - RL[q - 1]) || 1)), a = RP[q - 1], b = RP[q];
          return { q: q, p: [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)] };
        }
      }
      return { q: 1, p: RP[0] };
    }
    var c2 = sc.mesh('items', box(40, 40, 40, 'b')).edgeHL();
    var c3sh = el('polygon', { 'class': 'hm-sh' }, c2.g);
    var c3 = sc.mesh('items', box(28, 28, 28, 'a')).edgeHL();
    var orb = [], sh = [], mats = ['a', 'n', 'b'];
    for (i = 0; i < 3; i++) {
      sh.push(el('ellipse', { 'class': 'hm-sh' }, sc.L.decal));
      orb.push(sc.mesh('items', cube(14, mats[i])));
    }
    var beam = el('path', { 'class': 'hm-la hm-dash' }, sc.L.front);
    var SQ = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    sc.frame = function (u) {
      var l1 = wave(u), l2 = wave(u, -0.9);
      c2.z = 58 + 12 * l1; c2.yaw = TAU / 4 * u;
      c2.pitch = 0.07 * Math.sin(TAU * u + 0.4); c2.roll = 0.05 * Math.sin(2 * TAU * u);
      c3.z = c2.z + 46 + 10 * l2; c3.yaw = -TAU / 4 * u + Math.PI / 4;
      c3.pitch = 0.1 * Math.sin(TAU * u + 2); c3.roll = 0.1 * Math.sin(TAU * u + 0.6);
      cap.mix = 0.6 * wave(u, 1.2);
      c1.mixTop = true; c1.mix = 0.3 * l1;
      c2.mix = 0.25 * wave(2 * u, 0.5);
      for (var k = 0; k < 3; k++) {
        var a = TAU * u + k * TAU / 3, ox = R * Math.cos(a), oy = R * Math.sin(a);
        var z = 34 + 16 * Math.sin(2 * TAU * u + k * 2);
        orb[k].at(ox, oy, z); orb[k].yaw = TAU / 2 * u; orb[k].pitch = TAU / 4 * u;
        isoEllipse(sh[k], ox, oy, 0, 10 - z * 0.05);
        opac(sh[k], 0.95 - z / 80);
      }
      setA(orbit, 'stroke-dashoffset', r1(-40 * u));
      var kp = frac(2 * u);
      key.kz = Math.max(0.05, 1 - 0.45 * bump(seg(kp, 0.55, 0.72)));
      key.mix = 0.5 * bump(seg(kp, 0.55, 0.8));
      var e = seg(kp, 0.62, 0.98);
      show(ripple, e > 0 && e < 1);
      if (e > 0 && e < 1) { isoEllipse(ripple, 64, 104, 0, 10 + 20 * easeOut(e)); opac(ripple, 1 - e); }
      // pencil traces the sketch route, then lifts back to the start corner
      var lift = 0, tp;
      if (u < 0.73) tp = routeAt(seg(u, 0.04, 0.72) * RLT).p;
      else {
        var rb = easeInOut(seg(u, 0.74, 1));
        tp = [lerp(SB3[0], SB0[0], rb), lerp(SB3[1], SB0[1], rb), 0];
        lift = 18 * bump(seg(u, 0.74, 1));
      }
      pencil.at(tp[0], tp[1], tp[2] + lift + 0.3);
      pencil.yaw = 2.36 + 0.1 * Math.sin(4 * TAU * u);
      pencil.roll = -0.8 + 0.08 * Math.sin(6 * TAU * u);
    };
    sc.post = function (u) {
      // c2's soft shadow on c1's top (clamped to the top face), offset away from the light
      var g = c2.z - 54, ca = Math.cos(c2.yaw), sa = Math.sin(c2.yaw), pts = '', k, lx, ly;
      for (k = 0; k < 4; k++) {
        lx = SQ[k][0] * 17.6; ly = SQ[k][1] * 17.6;
        var wx = clamp(ca * lx - sa * ly + g * 0.25, -27, 27), wy = clamp(sa * lx + ca * ly, -27, 27);
        pts += r1(sx(wx, wy)) + ',' + r1(sy(wx, wy, 54.1)) + ' ';
      }
      setA(c2sh, 'points', pts); opac(c2sh, 0.75 - g / 36);
      // c3's shadow on c2's (tilting) top, in c2-local coordinates
      var g3 = c3.z - (c2.z + 40), rel = c3.yaw - c2.yaw, cr = Math.cos(rel), sr = Math.sin(rel);
      var ox = g3 * 0.22 * Math.cos(-c2.yaw), oy = g3 * 0.22 * Math.sin(-c2.yaw);
      pts = '';
      for (k = 0; k < 4; k++) {
        lx = SQ[k][0] * 12.3; ly = SQ[k][1] * 12.3;
        pts += c2.P([clamp(cr * lx - sr * ly + ox, -20, 20), clamp(sr * lx + cr * ly + oy, -20, 20), 40.1]) + ' ';
      }
      setA(c3sh, 'points', pts); opac(c3sh, 0.7 - g3 / 30);
      var top = c3.z + 28;
      setA(beam, 'd', 'M' + P(0, 0, top + 5) + 'L' + P(0, 0, top + 14));
      // sketch drawn so far (fades before the loop restarts) + pencil tip/lead
      var ds = seg(u, 0.04, 0.72) * RLT, sk = '';
      if (ds > 0.01) {
        var ra = routeAt(ds);
        sk = 'M' + P(RP[0][0], RP[0][1], RP[0][2]);
        for (k = 1; k < ra.q; k++) sk += 'L' + P(RP[k][0], RP[k][1], RP[k][2]);
        sk += 'L' + P(ra.p[0], ra.p[1], ra.p[2]);
      }
      setA(sketchP, 'd', sk || 'M0 0');
      opac(sketchP, 0.9 * (1 - seg(u, 0.84, 0.98)));
      setA(pTip, 'd', pencil.path(TIP));
      setA(pLead, 'd', pencil.path(LEAD));
      // minifigure: right arm waves, head turns to look around
      var mx = MF[0], my = MF[1], wv = bump(seg(u, 0.12, 0.5)), sw = 1.4 * Math.sin(8 * TAU * u) * wv;
      var hL = [mx - 6, my + 1.2, 11.5], hR = [mx + 5.8 + 1.8 * wv + sw, my + 1.2, 11.5 + 9.5 * wv];
      setA(mfArms, 'd', 'M' + P(mx - 4.2, my, 16) + 'L' + P(hL[0], hL[1], hL[2]) + 'M' + P(mx + 4.2, my, 16) + 'L' + P(hR[0], hR[1], hR[2]));
      setA(mfHeadP, 'd', mfStatic + blobD(sx(hL[0], hL[1]), sy(hL[0], hL[1], hL[2]), 1.6, 1.6) + blobD(sx(hR[0], hR[1]), sy(hR[0], hR[1], hR[2]), 1.6, 1.6));
      var ea = Math.PI / 2 - 0.3 + 0.5 * Math.sin(TAU * u), ey = '';
      for (k = -1; k <= 1; k += 2) {
        var exw = mx + 3.35 * Math.cos(ea + 0.4 * k), eyw = my + 3.35 * Math.sin(ea + 0.4 * k);
        ey += blobD(sx(exw, eyw), sy(exw, eyw, 20.8), 0.7, 0.95);
      }
      setA(mfEyes, 'd', ey);
    };
  };

  /* architecture — growing blocks with mullioned facades and lit windows,
     road with markings + crosswalk, tower crane with trolley/hook/slung load,
     voxel trees, cars with wheels, lights and road beams, cast shadows */
  function facadeQ(f, a, z, x1, y1) { return f ? P(a, y1, z) : P(x1, a, z); }
  function balQ(f, a, z, out, x1, y1) { return f ? P(a, y1 + out, z) : P(x1 + out, a, z); }
  // balcony on a facade: slab outline, top rail with returns, three balusters
  function balcony(f, q0, q1, zs, x1, y1) {
    var D = 3.2, zr = zs + 3.4, qm = (q0 + q1) / 2;
    return 'M' + balQ(f, q0, zs, 0, x1, y1) + 'L' + balQ(f, q0, zs, D, x1, y1) + 'L' + balQ(f, q1, zs, D, x1, y1) + 'L' + balQ(f, q1, zs, 0, x1, y1) +
      'M' + balQ(f, q0, zr, 0, x1, y1) + 'L' + balQ(f, q0, zr, D, x1, y1) + 'L' + balQ(f, q1, zr, D, x1, y1) + 'L' + balQ(f, q1, zr, 0, x1, y1) +
      'M' + balQ(f, q0, zs, D, x1, y1) + 'L' + balQ(f, q0, zr, D, x1, y1) + 'M' + balQ(f, qm, zs, D, x1, y1) + 'L' + balQ(f, qm, zr, D, x1, y1) +
      'M' + balQ(f, q1, zs, D, x1, y1) + 'L' + balQ(f, q1, zr, D, x1, y1);
  }
  function facade(o, nRows) {
    var b = o.b, x0 = b[0], x1 = b[1], y0 = b[2], y1 = b[3], FH = 12, WH = 8.4, d = '', l1 = '', l2 = '';
    if (!nRows) return ['M0 0', 'M0 0', 'M0 0'];
    var zt = 7 + (nRows - 1) * FH + WH;
    for (var f = 0; f < 2; f++) {
      var a0 = (f ? x0 : y0) + 4, a1 = (f ? x1 : y1) - 4, n = Math.max(2, Math.round((a1 - a0) / 9)), cw = (a1 - a0) / n, c, r;
      var e0 = (f ? x0 : y0) + 0.8, e1 = (f ? x1 : y1) - 0.8;
      // cladding: pilaster joints near both corners
      d += 'M' + facadeQ(f, a0 - 2, 0, x1, y1) + 'L' + facadeQ(f, a0 - 2, zt, x1, y1) + 'M' + facadeQ(f, a1 + 2, 0, x1, y1) + 'L' + facadeQ(f, a1 + 2, zt, x1, y1);
      for (r = 0; r < nRows; r++) {
        var z0 = 7 + r * FH, z1 = z0 + WH;
        d += 'M' + facadeQ(f, a0, z0, x1, y1) + 'L' + facadeQ(f, a1, z0, x1, y1) + 'M' + facadeQ(f, a0, z1, x1, y1) + 'L' + facadeQ(f, a1, z1, x1, y1);
        // floor-slab panel seam across the full face, between storeys
        if (r) d += 'M' + facadeQ(f, e0, z0 - 1.8, x1, y1) + 'L' + facadeQ(f, e1, z0 - 1.8, x1, y1);
        if (o.balc && r % 2 === 1) {
          for (c = 0; c < n; c++) if ((c * 3 + r + o.i) % 4 === 0) d += balcony(f, a0 + c * cw - 0.4, a0 + (c + 1) * cw + 0.4, z0 - 0.6, x1, y1);
        }
        for (c = 0; c < n; c++) {
          var hsh = (o.i * 7 + r * 13 + c * 5 + f * 11) % 10;
          if (hsh < 2 || hsh === 7) {
            var q0 = a0 + c * cw + 1.3, q1 = a0 + (c + 1) * cw - 1.3;
            var w = 'M' + facadeQ(f, q0, z0 + 1.3, x1, y1) + 'L' + facadeQ(f, q1, z0 + 1.3, x1, y1) + 'L' + facadeQ(f, q1, z1 - 1.3, x1, y1) + 'L' + facadeQ(f, q0, z1 - 1.3, x1, y1) + 'Z';
            if (hsh === 7) l2 += w; else l1 += w;
          }
        }
      }
      for (c = 0; c <= n; c++) { var ac = a0 + c * cw; d += 'M' + facadeQ(f, ac, 7, x1, y1) + 'L' + facadeQ(f, ac, zt, x1, y1); }
    }
    return [d, l1 || 'M0 0', l2 || 'M0 0'];
  }
  BUILD.architecture = function (sc) {
    sc.ks = 1.36; sc.oy = 263; sc.period = 10; sc.richT = 6.2;
    sc.cam = { px: 410, py: 222, zoom: 0.08, panX: 12, panY: 4, ph: 0.6 };
    ambient(sc);
    platform(sc, { studs: true });
    var H = 125, i, k, RZ = 3.05;
    // street: back curb, asphalt, front curb, markings
    sc.mesh('decal', boxB([-H, H, 44, 50, 0, 4.5], 'n', { aa: true }));
    sc.mesh('decal', boxB([-H, H, 50, 100, 0, 3], 'w', { aa: true }));
    sc.mesh('decal', boxB([-H, H, 100, 106, 0, 4.5], 'n', { aa: true }));
    el('path', {
      'class': 'hm-road-edge',
      d: 'M' + P(-H + 4, 53.5, RZ) + 'L' + P(H - 4, 53.5, RZ) + 'M' + P(-H + 4, 96.5, RZ) + 'L' + P(H - 4, 96.5, RZ) +
        'M' + P(-37, 54, RZ) + 'L' + P(-37, 75, RZ) + 'M' + P(-11, 75, RZ) + 'L' + P(-11, 96, RZ)
    }, sc.L.decal);
    el('path', { 'class': 'hm-road', d: 'M' + P(-H + 6, 75, RZ) + 'L' + P(-40, 75, RZ) + 'M' + P(-8, 75, RZ) + 'L' + P(H - 6, 75, RZ) }, sc.L.decal);
    var zb = '';
    for (k = 0; k < 6; k++) { var zy = 56 + k * 7; zb += rectD(-32, -16, zy, zy + 4, RZ); }
    el('path', { 'class': 'hm-zebra', d: zb }, sc.L.decal);
    var beams = [], carSh = [];
    for (k = 0; k < 2; k++) {
      beams.push(el('polygon', { 'class': 'hm-beam' }, sc.L.decal));
      carSh.push(el('path', { 'class': 'hm-sh hm-ao' }, sc.L.decal));
    }

    // buildings: [x0,x1,y0,y1,h,mat,startPhase]
    var B = [
      [-20, 25, -105, -60, 104, 'b', 0.04],
      [45, 95, -80, -30, 86, 'n', 0.12],
      [-75, -35, -45, -5, 78, 'n', 0.2],
      [-20, 20, -40, 0, 58, 'n', 0.28],
      [45, 95, -10, 40, 42, 'b', 0.36],
      [-80, -40, 10, 40, 30, 'n', 0.44]
    ];
    var bld = [];
    for (i = 0; i < B.length; i++) {
      var b = B[i];
      var shp = el('path', { 'class': 'hm-sh hm-soft' }, sc.L.decal);
      var m = sc.mesh('items', boxB([b[0], b[1], b[2], b[3], 0, b[4]], b[5], { aa: true })).edgeHL();
      m.mixTop = true;
      var grid = el('path', { 'class': b[5] === 'b' ? 'hm-mull hm-mull-b' : 'hm-mull' }, m.g);
      var lit = el('path', { 'class': 'hm-lit' }, m.g);
      var lit2 = el('path', { 'class': 'hm-lit' }, m.g);
      bld.push({ m: m, grid: grid, lit: lit, lit2: lit2, sh: shp, b: b, i: i, rows: -1, hs: -1, roof: null, balc: i >= 1 && i <= 3, rn: [], entry: null });
    }
    // rooftop plant on three blocks (grows in after its block)
    var RF = [[1, 70, -55], [2, -55, -25], [3, 0, -20]];
    for (i = 0; i < RF.length; i++) {
      var rm = sc.mesh('items', boxB([RF[i][1] - 7, RF[i][1] + 7, RF[i][2] - 5, RF[i][2] + 5, 0, 6], 'n', { aa: true }));
      bld[RF[i][0]].roof = rm;
    }
    // roof parapets on every block; AC units / a water tank on three of them
    // (all static, projected once; faded in with the roof plant). Street-side
    // entrances (glazed double door + awning) on the three front blocks.
    var EQ = { 0: [[0, -12, -96], [0, 14, -70]], 4: [[1, 80, 24], [0, 58, 2]], 5: [[0, -70, 18], [0, -52, 30]] };
    for (i = 0; i < bld.length; i++) {
      var ob = bld[i], bb = ob.b, bh = bb[4], rl = rectD(bb[0] + 2, bb[1] - 2, bb[2] + 2, bb[3] - 2, bh + 0.05);
      if (EQ[i]) {
        var so = new Solid();
        for (k = 0; k < EQ[i].length; k++) {
          var eq = EQ[i][k], ex = eq[1], ey = eq[2];
          if (eq[0]) {
            so.cyl(ex, ey, bh + 5, bh + 14, 6);
            for (var lg = 0; lg < 4; lg++) {
              var lx = ex + (lg & 1 ? 4 : -4), ly = ey + (lg & 2 ? 4 : -4);
              rl += 'M' + P(lx, ly, bh) + 'L' + P(lx, ly, bh + 5);
            }
            var tX = sx(ex, ey), tY = sy(ex, ey, bh + 9.5), trx = 6 * ERX * KS, tr_y = 6 * ERY * KS;
            rl += 'M' + r1(tX - trx) + ' ' + r1(tY) + 'A' + r1(trx) + ' ' + r1(tr_y) + ' 0 0 0 ' + r1(tX + trx) + ' ' + r1(tY);
          } else {
            so.box(ex - 4, ex + 4, ey - 3, ey + 3, bh, bh + 4.5);
            rl += ellD(ex, ey, bh + 4.55, 2.1) + 'M' + P(ex - 3, ey + 3.05, bh + 1.5) + 'L' + P(ex + 3, ey + 3.05, bh + 1.5) + 'M' + P(ex - 3, ey + 3.05, bh + 3) + 'L' + P(ex + 3, ey + 3.05, bh + 3);
          }
        }
        ob.rn = so.emit(sc, ob.m.g, 'n');
      }
      ob.rn.push(el('path', { 'class': 'hm-mull', d: rl }, ob.m.g));
      if (i >= 3) {
        var xm = (bb[0] + bb[1]) / 2, yf = bb[3] + 0.05;
        ob.entry = el('path', {
          'class': 'hm-ui-a',
          d: 'M' + P(xm - 4, yf, 0) + 'L' + P(xm + 4, yf, 0) + 'L' + P(xm + 4, yf, 6) + 'L' + P(xm - 4, yf, 6) + 'Z' +
            'M' + P(xm, yf, 0) + 'L' + P(xm, yf, 6) +
            'M' + P(xm - 6, yf, 7.4) + 'L' + P(xm + 6, yf, 7.4) + 'L' + P(xm + 6, yf + 4.5, 6.2) + 'L' + P(xm - 6, yf + 4.5, 6.2) + 'Z'
        }, ob.m.g);
      }
    }
    // antenna + beacon on the glass tower
    var ant = el('path', { 'class': 'hm-ln', d: 'M' + P(2.5, -82.5, 104) + 'L' + P(2.5, -82.5, 118) }, bld[0].m.g);
    var beacon = el('circle', { 'class': 'hm-taill', r: 2.2, cx: r1(sx(2.5, -82.5)), cy: r1(sy(2.5, -82.5, 118)) }, bld[0].m.g);

    // crane: footing, lattice mast, rotating head (front layer)
    var CX = -104, CY = 34, MH = 106;
    sc.mesh('items', boxB([CX - 10, CX + 10, CY - 10, CY + 10, 0, 4], 'w', { aa: true }));
    var mast = sc.mesh('items', boxB([CX - 6, CX + 6, CY - 6, CY + 6, 4, MH], 'n', { aa: true }));
    var lat = '', z;
    for (z = 4; z < MH - 1; z += 10) {
      lat += 'M' + P(CX + 6, CY - 6, z) + 'L' + P(CX + 6, CY + 6, z + 10) + 'M' + P(CX - 6, CY + 6, z) + 'L' + P(CX + 6, CY + 6, z + 10) +
        'M' + P(CX + 6, CY - 6, z) + 'L' + P(CX + 6, CY + 6, z) + 'L' + P(CX - 6, CY + 6, z);
    }
    el('path', { 'class': 'hm-lat', d: lat }, mast.g);
    var cable = el('path', { 'class': 'hm-ln' }, sc.L.front);
    var slings = el('path', { 'class': 'hm-ln' }, sc.L.front);
    var hookB = sc.mesh('front', box(7, 7, 6, 'k'));
    var hook = el('path', { 'class': 'hm-hook' }, sc.L.front);
    var load = sc.mesh('front', box(22, 10, 6, 'b'));
    var loadLn = el('path', { 'class': 'hm-mull hm-mull-b' }, load.g);
    var trolley = sc.mesh('front', boxB([-4, 4, -4, 4, -5, 0], 'k'));
    var cw = sc.mesh('front', boxB([-28, -16, -7, 7, 4, 12], 'n'));
    var cab = sc.mesh('front', boxB([-7, 7, -7, 7, 0, 12], 'n'));
    var cabWin = el('path', { 'class': 'hm-cabwin' }, cab.g);
    var jib = sc.mesh('front', boxB([-28, 118, -3, 3, 12, 17], 'a')).edgeHL();
    var apex = sc.mesh('front', boxB([-2, 2, -2, 2, 17, 30], 'n'));
    var truss = el('path', { 'class': 'hm-lat' }, sc.L.front);
    var pend = el('path', { 'class': 'hm-ln' }, sc.L.front);
    var crane = [cw, cab, jib, apex];
    for (i = 0; i < crane.length; i++) crane[i].at(CX, CY, MH);
    var trussPts = [];
    for (k = 0; k <= 17; k++) trussPts.push([-26 + k * 8, k % 2 ? 2.6 : -2.6, 17.1]);

    // voxel trees (trunk + two canopy tiers, top tier sways) + static ground shadows
    var T = [[-114, -30], [6, 28], [-100, 114], [-34, 114], [40, 114]];
    var tsh = '', trees = [];
    for (i = 0; i < T.length; i++) {
      var tx = T[i][0], ty = T[i][1];
      tsh += castD(tx - 8, tx + 8, ty - 8, ty + 8, 8, 2);
      sc.mesh('items', boxB([tx - 1.8, tx + 1.8, ty - 1.8, ty + 1.8, 0, 9], 'w', { aa: true }));
      sc.mesh('items', boxB([tx - 8, tx + 8, ty - 8, ty + 8, 9, 20], 'l', { aa: true })).mixTop = true;
      var top2 = sc.mesh('items', boxB([tx - 5.5, tx + 4.5, ty - 5.5, ty + 4.5, 20, 29], 'l', { aa: true }));
      trees.push({ m: top2, ph: i * 1.3 });
    }
    el('path', { 'class': 'hm-sh hm-soft', d: tsh }, sc.L.decal);

    // cars: [laneY, dir, mat, phase]
    var cars = [];
    var C = [[64, 1, 'b', 0], [86, -1, 'n', 0.5]];
    for (i = 0; i < C.length; i++) {
      var dir = C[i][1];
      var body = sc.mesh('items', boxB([-11, 11, -6, 6, 2.4, 8], C[i][2], { aa: true })).edgeHL();
      var roof = sc.mesh('items', boxB(dir > 0 ? [-7, 4, -5, 5, 8, 12.5] : [-4, 7, -5, 5, 8, 12.5], 'k', { aa: true }));
      var wheels = el('path', { 'class': 'hm-wheel' }, body.g);
      var hubs = el('path', { 'class': 'hm-hub' }, body.g);
      var lamps = el('path', { 'class': dir > 0 ? 'hm-headl' : 'hm-taill' }, body.g);
      cars.push({ body: body, roof: roof, wheels: wheels, hubs: hubs, lamps: lamps, beam: beams[i], sh: carSh[i], y: C[i][0], dir: dir, ph: C[i][3] });
    }

    // sidewalk paving joints, painted lane arrows, street-lamp light pools
    var SWZ = 4.55, pv = '';
    for (k = 0; k < 2; k++) {
      var cy0 = k ? 100 : 44;
      pv += 'M' + P(-H, cy0 + 3, SWZ) + 'L' + P(H, cy0 + 3, SWZ);
      for (var pj = -H + 10; pj < H - 1; pj += 10) pv += 'M' + P(pj, cy0, SWZ) + 'L' + P(pj, cy0 + 6, SWZ);
    }
    el('path', { 'class': 'hm-sub', d: pv }, sc.L.decal);
    function arrowD(x, y, dir) {
      var q = [[-8, -1.2], [3, -1.2], [3, -3.6], [10, 0], [3, 3.6], [3, 1.2], [-8, 1.2]], d = '';
      for (var a = 0; a < q.length; a++) d += (a ? 'L' : 'M') + P(x + dir * q[a][0], y + q[a][1], RZ);
      return d + 'Z';
    }
    el('path', { 'class': 'hm-zebra', style: 'opacity:.5', d: arrowD(22, 64.5, 1) + arrowD(86, 64.5, 1) + arrowD(-84, 85.5, -1) + arrowD(40, 85.5, -1) }, sc.L.decal);
    var BL = [-72, 18, 104], FL = [-84, 12, 92], pools = '';
    for (k = 0; k < 3; k++) pools += ellD(BL[k], 58, RZ + 0.02, 9) + ellD(FL[k], 92, RZ + 0.02, 9);
    el('path', { 'class': 'hm-beam', d: pools }, sc.L.decal);
    function lampHead(x, y, z) { return blobD(sx(x, y), sy(x, y, z), 3, 1.3); }

    // back sidewalk: street lamps + traffic light (one sortable strip between
    // the blocks and the cars)
    var sBack = sc.sprite();
    sBack.bbox = { x0: -H, x1: H, y0: 45, y1: 49, z0: 0 };
    var TLX = -42, TLY = 46.5, poleB = 'M' + P(TLX, TLY, 4.5) + 'L' + P(TLX, TLY, 24), headB = '';
    for (k = 0; k < 3; k++) {
      poleB += 'M' + P(BL[k], 46.5, 4.5) + 'L' + P(BL[k], 46.5, 32) + 'L' + P(BL[k], 53, 32);
      headB += lampHead(BL[k], 53, 31);
    }
    el('path', { 'class': 'hm-li', style: 'stroke-width:1.2', d: poleB }, sBack.g);
    var tlX = r1(sx(TLX, TLY)), tlY = r1(sy(TLX, TLY, 24));
    sc.paint(el('path', { 'class': 'hm-fc', d: 'M' + r1(tlX - 3.4) + ' ' + r1(tlY - 16) + 'h6.8v16h-6.8Z' }, sBack.g), 'fill', 'k', 0.55);
    // traffic light keeps red / yellow / green semantics (green is --hm-go, not the accent)
    var tlL = [], TLC = ['hm-taill', 'hm-lit', 'hm-tl-go'];
    for (k = 0; k < 3; k++) tlL.push(el('circle', { 'class': TLC[k], cx: tlX, cy: r1(tlY - 13 + k * 5), r: 1.9 }, sBack.g));
    el('path', { 'class': 'hm-lit', d: headB }, sBack.g);

    // front sidewalk: lamps (one flickers), bench, trash bin
    var sFront = sc.sprite();
    sFront.bbox = { x0: -H, x1: H, y0: 101, y1: 105.5, z0: 0 };
    var poleF = '', headF = '', fur = new Solid();
    for (k = 0; k < 3; k++) {
      poleF += 'M' + P(FL[k], 103.5, 4.5) + 'L' + P(FL[k], 103.5, 32) + 'L' + P(FL[k], 97, 32);
      if (k !== 1) headF += lampHead(FL[k], 97, 31);
    }
    var BX0 = -58, BX1 = -46;
    for (k = 0; k < 4; k++) {
      var lgx = k & 1 ? BX1 - 1 : BX0 + 1, lgy = k & 2 ? 103.6 : 101.8;
      poleF += 'M' + P(lgx, lgy, 4.5) + 'L' + P(lgx, lgy, 7);
    }
    fur.box(BX0, BX1, 101.2, 104.2, 7, 8).box(BX0, BX1, 104.4, 105.2, 8.4, 13).cyl(44, 103, 4.5, 11.5, 2.6);
    el('path', { 'class': 'hm-li', style: 'stroke-width:1.2', d: poleF }, sFront.g);
    fur.emit(sc, sFront.g, 'w');
    el('path', { 'class': 'hm-lit', d: headF }, sFront.g);
    var flickHead = el('path', { 'class': 'hm-lit', d: lampHead(FL[1], 97, 31) }, sFront.g);

    // sky: two drifting clouds + a few birds crossing with flapping wings
    var clouds = [], CLD = [[150, 74, 46, 0], [612, 52, 36, 2.1]];
    for (k = 0; k < CLD.length; k++) clouds.push({ e: el('path', { 'class': 'hm-mote', opacity: 0.2, d: cloudD(CLD[k][2]) }, sc.L.sky), x: CLD[k][0], y: CLD[k][1], ph: CLD[k][3] });
    var birds = el('path', { 'class': 'hm-ln', style: 'stroke-width:1.3' }, sc.L.sky);

    var ang = 0, L = 0;
    sc.frame = function (u) {
      var fade = 1 - seg(u, 0.84, 0.94);
      for (var k = 0; k < bld.length; k++) {
        var o = bld[k], s = o.b[6];
        var g = easeOut(seg(u, s, s + 0.16));
        o.m.kz = Math.max(g, 0.001);
        o.m.hidden = g < 0.02 || fade <= 0.01;
        o.m.opacity = fade;
        o.m.mix = 0.6 * bump(seg(u, s + 0.12, s + 0.3));
        var h = o.b[4] * g;
        var rows = Math.max(0, Math.floor((h - 7 - 8.4) / 12) + 1);
        if (h < 15.4) rows = 0;
        if (rows !== o.rows) {
          o.rows = rows;
          var fd = facade(o, rows);
          setA(o.grid, 'd', fd[0]); setA(o.lit, 'd', fd[1]); setA(o.lit2, 'd', fd[2]);
        }
        opac(o.lit2, 0.25 + 0.75 * wave(3 * u, k * 1.9));
        var hs = Math.floor(h / 2);
        if (hs !== o.hs) {
          o.hs = hs;
          setA(o.sh, 'd', h > 1 ? castD(o.b[0], o.b[1], o.b[2], o.b[3], h * 0.3, h * 0.08) : 'M0 0');
        }
        opac(o.sh, o.m.hidden ? 0 : fade);
        var rg = easeOut(seg(u, s + 0.15, s + 0.22));
        for (var j = 0; j < o.rn.length; j++) { show(o.rn[j], rg > 0.02); opac(o.rn[j], rg); }
        if (o.entry) show(o.entry, h > 8.5);
        if (o.roof) {
          o.roof.at(0, 0, o.b[4]);
          o.roof.kz = Math.max(rg, 0.001);
          o.roof.hidden = rg < 0.02 || fade <= 0.01;
          o.roof.opacity = fade;
        }
      }
      var topped = bld[0].m.kz > 0.97;
      show(ant, topped); show(beacon, topped);
      opac(beacon, 0.25 + 0.75 * bump(seg(frac(2 * u), 0, 0.16)));
      // traffic light: green -> yellow -> red once per loop
      var tlOn = u < 0.42 ? 2 : (u < 0.52 ? 1 : 0);
      for (k = 0; k < 3; k++) opac(tlL[k], k === tlOn ? 1 : 0.16);
      // one failing street lamp stutters twice per loop
      var fk = frac(2 * u);
      opac(flickHead, fk > 0.6 && fk < 0.68 ? 0.3 + 0.7 * wave(48 * u) : 1);
      for (k = 0; k < clouds.length; k++) {
        var cl = clouds[k];
        setA(cl.e, 'transform', 'translate(' + r1(cl.x + 24 * Math.sin(TAU * u + cl.ph)) + ' ' + r1(cl.y + 3 * Math.sin(2 * TAU * u + cl.ph)) + ')');
      }
      var bd = '';
      for (k = 0; k < 3; k++) {
        var bf = frac(u + k * 0.37), bs = 6 * Math.min(seg(bf, 0, 0.07), 1 - seg(bf, 0.93, 1));
        if (bs < 0.4) continue;
        var bx = 60 + 680 * bf, by = 64 + k * 15 + 4 * Math.sin(2 * TAU * u + k * 2), fl = 3 * Math.sin(12 * TAU * u + k * 2.2);
        bd += 'M' + r1(bx - bs) + ' ' + r1(by - fl) + 'Q' + r1(bx - bs * 0.45) + ' ' + r1(by - 1.6) + ' ' + r1(bx) + ' ' + r1(by + 0.8) +
          'Q' + r1(bx + bs * 0.45) + ' ' + r1(by - 1.6) + ' ' + r1(bx + bs) + ' ' + r1(by - fl);
      }
      setA(birds, 'd', bd || 'M0 0');
      ang = 0.25 + 0.4 * Math.sin(TAU * u);
      for (k = 0; k < crane.length; k++) crane[k].yaw = ang;
      L = wave(u, 0.2);
      for (k = 0; k < trees.length; k++) {
        var tr = trees[k];
        tr.m.at(1.3 * Math.sin(2 * TAU * u + tr.ph), 0.7 * Math.sin(2 * TAU * u + tr.ph + 1.1), 0);
      }
      for (k = 0; k < cars.length; k++) {
        var c = cars[k], f0 = frac(u + c.ph), f = f0 - 0.04 * Math.sin(TAU * f0);
        var x = c.dir > 0 ? -112 + 224 * f : 112 - 224 * f;
        var op = Math.min(seg(f0, 0, 0.08), 1 - seg(f0, 0.92, 1));
        c.x = x; c.op = op;
        c.body.at(x, c.y, RZ); c.roof.at(x, c.y, RZ);
        c.body.opacity = c.roof.opacity = op;
        c.body.hidden = c.roof.hidden = op < 0.02;
      }
    };
    sc.post = function (u) {
      // trolley travels in while the hook lowers; load sways (pendulum) and spins a little
      var d = 100 - 46 * L, len = 16 + 30 * L;
      var ca = Math.cos(ang), sa = Math.sin(ang);
      var tw = jib.toWorld(d, 0, 12);
      trolley.at(tw[0], tw[1], tw[2]); trolley.yaw = ang; trolley.update();
      var sw = 4.5 * Math.sin(2 * TAU * u + 0.6), al = 2 * Math.sin(2 * TAU * u + 2.2);
      var hx = tw[0] - sa * sw + ca * al, hy = tw[1] + ca * sw + sa * al, hz = tw[2] - 5 - len;
      hookB.at(hx, hy, hz - 6); hookB.yaw = ang; hookB.update();
      load.at(hx, hy, hz - 24); load.yaw = ang + 0.15 * Math.sin(TAU * u); load.update();
      var t0 = tw[2] - 5, px = -sa * 1.3, py = ca * 1.3;
      setA(cable, 'd', 'M' + P(tw[0] + px, tw[1] + py, t0) + 'L' + P(hx + px, hy + py, hz) + 'M' + P(tw[0] - px, tw[1] - py, t0) + 'L' + P(hx - px, hy - py, hz));
      var bx = sx(hx, hy), by = sy(hx, hy, hz - 6);
      setA(hook, 'd', 'M' + r1(bx) + ' ' + r1(by) + 'v4a3 3 0 1 1 -3 3');
      var hp = P(hx, hy, hz - 11), sl = '';
      var LC = [[-9, -4], [9, -4], [9, 4], [-9, 4]];
      for (var k = 0; k < 4; k++) sl += 'M' + hp + 'L' + load.P([LC[k][0], LC[k][1], 6]);
      setA(slings, 'd', sl);
      setA(loadLn, 'd', load.path([[[-11, -1.7, 6.05], [11, -1.7, 6.05]], [[-11, 1.7, 6.05], [11, 1.7, 6.05]]]));
      setA(cabWin, 'd', cab.faceVisible('px') ? cab.path([rectX(-5, 5, 5, 10, 7.05)]) : 'M0 0');
      setA(truss, 'd', jib.path([trussPts]));
      setA(pend, 'd', jib.path([[[100, 0, 17], [0, 0, 30], [-26, 0, 12]]]));
      // cars: wheels, hubs, lamps on the visible +x face, beam on the asphalt, contact shadow
      for (k = 0; k < cars.length; k++) {
        var c = cars[k], on = !c.body.hidden;
        show(c.beam, on); show(c.sh, on);
        if (!on) continue;
        setA(c.wheels, 'd', c.body.path([circF(-6.5, 2.6, 2.6, 6.05, 10), circF(6.5, 2.6, 2.6, 6.05, 10)]));
        setA(c.hubs, 'd', c.body.path([circF(-6.5, 2.6, 1, 6.1, 6), circF(6.5, 2.6, 1, 6.1, 6), rectX(-1.8, 1.8, 3.3, 4.9, 11.06)]));
        setA(c.lamps, 'd', c.body.path([rectX(-5, -2.5, 4.6, 6.4, 11.05), rectX(2.5, 5, 4.6, 6.4, 11.05)]));
        var x0 = c.x + c.dir * 11, x1 = c.x + c.dir * 42;
        setA(c.beam, 'points', P(x0, c.y - 4.5, RZ + 0.01) + ' ' + P(x1, c.y - 10, RZ + 0.01) + ' ' + P(x1, c.y + 10, RZ + 0.01) + ' ' + P(x0, c.y + 4.5, RZ + 0.01));
        opac(c.beam, c.op);
        setA(c.sh, 'd', rectD(c.x - 12, c.x + 13.5, c.y - 6.5, c.y + 7.5, RZ + 0.01));
        opac(c.sh, c.op);
      }
    };
  };

  /* 3d — rotating subdivided cube with wireframe, sweeping edge loop, plan +
     height dimension lines with end ticks and live labels, rotating tick
     ring, axis gizmo, orbiters */
  BUILD['3d'] = function (sc) {
    sc.ks = 1.42; sc.oy = 256; sc.period = 8; sc.richT = 1.3;
    sc.cam = { px: 400, py: 228, zoom: 0.08, panX: 10, panY: 5, ph: 1.2 };
    ambient(sc);
    platform(sc, { studs: false });
    var shadowSoft = el('polygon', { 'class': 'hm-sh hm-soft' }, sc.L.decal);
    var shadow = el('polygon', { 'class': 'hm-sh' }, sc.L.decal);
    var RT = 100;
    isoEllipse(el('ellipse', { 'class': 'hm-dim-ring' }, sc.L.decal), 0, 0, 0, RT);
    var ticks = el('path', { 'class': 'hm-tick' }, sc.L.decal);
    var dimG = el('g', null, sc.L.decal);
    var dimP = el('path', { 'class': 'hm-dim' }, dimG);
    var dimT = [el('text', { 'class': 'hm-dim-t' }, dimG), el('text', { 'class': 'hm-dim-t' }, dimG)];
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
    var ringB = el('path', { 'class': 'hm-la', opacity: 0.45 }, sc.L.back);
    var cubeM = sc.mesh('items', cube(96, 'n'));
    var checker = el('path', { 'class': 'hm-sh' }, cubeM.g);
    var sub = el('path', { 'class': 'hm-sub' }, cubeM.g);
    var vpts = el('path', { 'class': 'hm-dot-i', opacity: 0.5 }, cubeM.g);
    var loop = el('path', { 'class': 'hm-loop' }, cubeM.g);
    var hid = el('path', { 'class': 'hm-ln hm-dash hm-hid' }, cubeM.g);
    var wire = el('path', { 'class': 'hm-la' }, cubeM.g);
    var verts = el('path', { 'class': 'hm-dot-a' }, cubeM.g);
    var ringIn = el('path', { 'class': 'hm-ln hm-dash' }, cubeM.g);
    var sculpt = el('path', { 'class': 'hm-sheen' }, cubeM.g);
    var brush = el('path', { 'class': 'hm-li' }, cubeM.g);
    var normals = el('path', { 'class': 'hm-lb' }, cubeM.g);
    var nTips = el('path', { 'class': 'hm-dot-b' }, cubeM.g);
    // UV checker cells on local face +x (6x6, every other cell)
    var CK = [];
    for (i = 0; i < 6; i++) for (var ck = 0; ck < 6; ck++) if ((i + ck) % 2 === 0) CK.push(rectX(-48 + i * 16, -32 + i * 16, -48 + ck * 16, -32 + ck * 16, 48.2));

    // material preview spheres on the plate: glossy / matte / metal
    var MS = [[40, -112, 'b', 0], [66, -112, 'n', 1], [92, -112, 'k', 2]], msh = '', matS = [];
    for (i = 0; i < MS.length; i++) {
      var mx = MS[i][0], my = MS[i][1], spr = sc.sprite(), MR = 9 * KS, X0 = r1(sx(mx, my)), Y0 = r1(sy(mx, my, 9)), mt = MS[i][2], kind = MS[i][3];
      spr.setBox(mx, my, 9, 9);
      msh += ellD(mx + 3, my + 1, 0, 8);
      var mp = { X: X0, Y: Y0, R: MR, sp: null, band: null };
      sc.paint(el('circle', { cx: X0, cy: Y0, r: r1(MR) }, spr.g), 'fill', mt, kind === 2 ? 0.75 : 0.58);
      if (kind === 0) {
        sc.paint(el('circle', { cx: r1(X0 - 0.12 * MR), cy: r1(Y0 - 0.14 * MR), r: r1(MR * 0.8) }, spr.g), 'fill', mt, 0.98);
        mp.sp = el('circle', { 'class': 'hm-hl', r: r1(MR * 0.2) }, spr.g);
      } else if (kind === 1) {
        sc.paint(el('circle', { cx: r1(X0 - 0.1 * MR), cy: r1(Y0 - 0.12 * MR), r: r1(MR * 0.84) }, spr.g), 'fill', mt, 0.9);
      } else {
        mp.band = el('ellipse', { 'class': 'hm-hl', opacity: 0.5, rx: r1(MR * 0.8), ry: r1(MR * 0.2) }, spr.g);
        mp.sp = el('circle', { 'class': 'hm-hl', r: r1(MR * 0.13) }, spr.g);
      }
      matS.push(mp);
    }
    el('path', { 'class': 'hm-sh', d: msh }, sc.L.decal);
    // orbiters
    var sph = sc.sprite();
    var sphSh = el('ellipse', { 'class': 'hm-sh' }, sc.L.decal);
    var s0 = sc.paint(el('circle', { r: 11 * KS }, sph.g), 'fill', 'b', 0.62);
    var s1 = sc.paint(el('circle', { r: 8.6 * KS }, sph.g), 'fill', 'b', 0.95);
    var s2 = el('circle', { r: 2.6 * KS, 'class': 'hm-hl' }, sph.g);
    var mini = sc.mesh('items', cube(16, 'a'));
    var miniSh = el('ellipse', { 'class': 'hm-sh' }, sc.L.decal);
    el('path', { 'class': 'hm-ln hm-dash', d: front }, sc.L.front);
    var hdG = el('g', null, sc.L.front);
    var hdP = el('path', { 'class': 'hm-dim' }, hdG);
    var hdT = el('text', { 'class': 'hm-dim-t' }, hdG);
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
    // boolean cutter ring: front arcs + marks where it pierces the cube
    var ringF = el('path', { 'class': 'hm-la', style: 'stroke-width:2.2' }, sc.L.front);
    var ringDots = el('path', { 'class': 'hm-dot-a' }, sc.L.front);
    // layers panel (screen space, top-left)
    var lp = el('g', { transform: 'translate(34 34)' }, sc.L.front);
    el('rect', { 'class': 'hm-tag', x: 0, y: 0, width: 112, height: 92, rx: 6 }, lp);
    var lpHi = el('rect', { 'class': 'hm-ui-a', x: 4, y: 20, width: 104, height: 15, rx: 3 }, lp);
    var lpT = el('text', { 'class': 'hm-tag-t', x: 8, y: 13, style: 'text-anchor:start;fill:var(--hm-accent)' }, lp);
    lpT.textContent = 'LAYERS';
    var LN = ['Sculpt', 'UV_Checker', 'Boolean', 'Materials'], eyes = '', sws = '';
    for (i = 0; i < LN.length; i++) {
      var ly0 = 20 + i * 17;
      eyes += blobD(12, ly0 + 7.5, 2.6, 1.6);
      sws += 'M20 ' + (ly0 + 3.5) + 'h8v8h-8Z';
      var lt = el('text', { 'class': 'hm-tag-t', x: 33, y: ly0 + 10.5, style: 'text-anchor:start' }, lp);
      lt.textContent = LN[i];
    }
    el('path', { 'class': 'hm-dot-i', d: eyes }, lp);
    el('path', { 'class': 'hm-ui-b', d: sws }, lp);

    // edge adjacency for the wireframe
    var edges = {}, F = cubeM.faces;
    for (i = 0; i < F.length; i++) {
      for (var k = 0; k < 4; k++) {
        var p = F[i].i[k], q = F[i].i[(k + 1) % 4], key = p < q ? p + '-' + q : q + '-' + p;
        (edges[key] || (edges[key] = { a: p, b: q, f: [] })).f.push(i);
      }
    }
    var edgeList = []; for (var ek in edges) if (HAS.call(edges, ek)) edgeList.push(edges[ek]);
    var kS = 1;

    // plan dimension along bottom edge A-B, projected to the ground, offset outward
    function planDim(A, B, off) {
      var mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, l = Math.sqrt(mx * mx + my * my) || 1, nx = mx / l, ny = my / l;
      var d = 'M' + P(A[0] + nx * 5, A[1] + ny * 5, 0) + 'L' + P(A[0] + nx * (off + 5), A[1] + ny * (off + 5), 0) +
        'M' + P(B[0] + nx * 5, B[1] + ny * 5, 0) + 'L' + P(B[0] + nx * (off + 5), B[1] + ny * (off + 5), 0) +
        'M' + P(A[0] + nx * off, A[1] + ny * off, 0) + 'L' + P(B[0] + nx * off, B[1] + ny * off, 0);
      var ax = A[0] + nx * off, ay = A[1] + ny * off, bx = B[0] + nx * off, by = B[1] + ny * off;
      d += slash(sx(ax, ay), sy(ax, ay, 0), 3.6) + slash(sx(bx, by), sy(bx, by, 0), 3.6);
      return { d: d, lx: mx + nx * (off + 13), ly: my + ny * (off + 13) };
    }

    sc.frame = function (u) {
      kS = 1 + 0.04 * Math.sin(2 * TAU * u);
      cubeM.kx = cubeM.ky = cubeM.kz = kS;
      cubeM.at(0, 0, 52 + 12 * wave(u, Math.PI));
      cubeM.yaw = TAU / 4 * u;
      var a1 = TAU * u + 0.6, a2 = a1 + Math.PI;
      var ox = R * Math.cos(a2), oy = R * Math.sin(a2);
      mini.at(ox, oy, OZ); mini.yaw = TAU * u; mini.pitch = TAU / 2 * u;
      mini.kx = mini.ky = mini.kz = 1 + 0.15 * wave(2 * u);
      isoEllipse(miniSh, ox, oy, 0, 8);
      var bx = R * Math.cos(a1), by = R * Math.sin(a1);
      sph.setBox(bx, by, OZ, 11);
      var cx = r1(sx(bx, by)), cy = r1(sy(bx, by, OZ));
      setA(s0, 'cx', cx); setA(s0, 'cy', cy);
      setA(s1, 'cx', r1(cx - 1.6 * KS)); setA(s1, 'cy', r1(cy - 1.8 * KS));
      setA(s2, 'cx', r1(cx - 4.2 * KS)); setA(s2, 'cy', r1(cy - 4.6 * KS));
      isoEllipse(sphSh, bx, by, 0, 9);
      // rotating tick ring (major every 30deg); 10deg spacing repeats every 1/9 turn
      var d = '';
      for (var j = 0; j < 36; j++) {
        var th = cubeM.yaw + j * TAU / 36, ro = j % 3 ? RT + 3.5 : RT + 8, c = Math.cos(th), s = Math.sin(th);
        d += 'M' + P(RT * c, RT * s, 0) + 'L' + P(ro * c, ro * s, 0);
      }
      setA(ticks, 'd', d);
      // material spheres: specular/reflection drift as the key light orbits
      var lx_ = Math.sin(TAU * u), ly_ = Math.cos(TAU * u);
      for (j = 0; j < matS.length; j++) {
        var mp = matS[j];
        if (mp.sp) { setA(mp.sp, 'cx', r1(mp.X - mp.R * (0.36 + 0.12 * lx_))); setA(mp.sp, 'cy', r1(mp.Y - mp.R * (0.42 + 0.05 * ly_))); }
        if (mp.band) { setA(mp.band, 'cx', r1(mp.X + mp.R * 0.08 * lx_)); setA(mp.band, 'cy', r1(mp.Y + mp.R * 0.22)); }
      }
      // layers panel: selection steps down the list (eased hand-over)
      var su = 4 * u, li = Math.floor(su), le = easeInOut(seg(su - li, 0, 0.18));
      setA(lpHi, 'y', r1(lerp(20 + ((li + 3) % 4) * 17, 20 + (li % 4) * 17, le)));
    };
    sc.post = function (u) {
      var sv = cubeM.sv, wv = cubeM.wv, i, k;
      // shadow = bottom ring projected to the ground (+ soft offset copy)
      var sp = '', ss = '';
      for (i = 0; i < 4; i++) {
        sp += r1(sx(wv[i][0], wv[i][1])) + ',' + r1(sy(wv[i][0], wv[i][1], 0)) + ' ';
        var e = 1.12, gx = wv[i][0] * e + 10, gy = wv[i][1] * e + 3;
        ss += r1(sx(gx, gy)) + ',' + r1(sy(gx, gy, 0)) + ' ';
      }
      setA(shadow, 'points', sp); setA(shadowSoft, 'points', ss);
      var dw = '', dh = '', dv = '', ds = '', dl = '', seen = {};
      for (i = 0; i < edgeList.length; i++) {
        var E = edgeList[i], vis = F[E.f[0]].vis || F[E.f[1]].vis;
        var seg_ = 'M' + r1(sv[E.a][0]) + ' ' + r1(sv[E.a][1]) + 'L' + r1(sv[E.b][0]) + ' ' + r1(sv[E.b][1]);
        if (vis) { dw += seg_; seen[E.a] = seen[E.b] = 1; } else dh += seg_;
      }
      for (var vk in seen) {
        if (!HAS.call(seen, vk)) continue;
        var v = sv[vk];
        dv += 'M' + r1(v[0] - 2.6) + ' ' + r1(v[1] - 2.6) + 'h5.2v5.2h-5.2Z';
      }
      // 4x4 modelling subdivisions + a sweeping edge-loop selection on visible faces
      var lt = frac(2 * u), dp = '', dn = '', dt = '', M = cubeM.M;
      for (i = 0; i < F.length; i++) {
        if (!F[i].vis) continue;
        var A = wv[F[i].i[0]], B = wv[F[i].i[1]], C = wv[F[i].i[2]], D = wv[F[i].i[3]];
        for (k = 1; k < 4; k++) {
          var t = k / 4;
          ds += 'M' + P(lerp(A[0], B[0], t), lerp(A[1], B[1], t), lerp(A[2], B[2], t)) + 'L' + P(lerp(D[0], C[0], t), lerp(D[1], C[1], t), lerp(D[2], C[2], t));
          ds += 'M' + P(lerp(A[0], D[0], t), lerp(A[1], D[1], t), lerp(A[2], D[2], t)) + 'L' + P(lerp(B[0], C[0], t), lerp(B[1], C[1], t), lerp(B[2], C[2], t));
          // subdivision vertices (interior grid points)
          for (var k2 = 1; k2 < 4; k2++) {
            var t2 = k2 / 4, q0 = lerp(A[0], B[0], t), q1 = lerp(A[1], B[1], t), q2 = lerp(A[2], B[2], t);
            var gx_ = lerp(q0, lerp(D[0], C[0], t), t2), gy_ = lerp(q1, lerp(D[1], C[1], t), t2), gz_ = lerp(q2, lerp(D[2], C[2], t), t2);
            dp += 'M' + r1(sx(gx_, gy_) - 1.2) + ' ' + r1(sy(gx_, gy_, gz_) - 1.2) + 'h2.4v2.4h-2.4Z';
          }
        }
        dl += 'M' + P(lerp(A[0], B[0], lt), lerp(A[1], B[1], lt), lerp(A[2], B[2], lt)) + 'L' + P(lerp(D[0], C[0], lt), lerp(D[1], C[1], lt), lerp(D[2], C[2], lt));
        // face normal from the face centre; length breathes with a phase taken
        // from its world direction so the 90deg hand-over at the loop is seamless
        var nl = F[i].n, wnx = M[0] * nl[0] + M[1] * nl[1] + M[2] * nl[2], wny = M[3] * nl[0] + M[4] * nl[1] + M[5] * nl[2], wnz = M[6] * nl[0] + M[7] * nl[1] + M[8] * nl[2];
        var fcx = (A[0] + B[0] + C[0] + D[0]) / 4, fcy = (A[1] + B[1] + C[1] + D[1]) / 4, fcz = (A[2] + B[2] + C[2] + D[2]) / 4;
        var NL = 15 + 5 * wave(2 * u, wnz > 0.5 ? 2 : Math.atan2(wny, wnx));
        var tx_ = fcx + wnx * NL, ty_ = fcy + wny * NL, tz_ = fcz + wnz * NL, TX = sx(tx_, ty_), TY = sy(tx_, ty_, tz_);
        dn += 'M' + P(fcx, fcy, fcz) + 'L' + r1(TX) + ' ' + r1(TY);
        dt += 'M' + r1(TX) + ' ' + r1(TY - 2.6) + 'l2.6 2.6l-2.6 2.6l-2.6 -2.6Z';
      }
      setA(wire, 'd', dw); setA(hid, 'd', dh || 'M0 0'); setA(verts, 'd', dv); setA(sub, 'd', ds);
      setA(loop, 'd', dl || 'M0 0'); opac(loop, bump(lt));
      setA(vpts, 'd', dp || 'M0 0'); setA(normals, 'd', dn || 'M0 0'); setA(nTips, 'd', dt || 'M0 0');
      // UV checker on local +x: faded out around the loop seam (where the
      // cube's faces hand over by 90deg)
      var ckO = seg(u, 0.02, 0.12) * (1 - seg(u, 0.88, 0.98)), ckOn = ckO > 0.01 && cubeM.faceVisible('px');
      show(checker, ckOn);
      if (ckOn) { setA(checker, 'd', cubeM.path(CK)); opac(checker, 0.75 * ckO); }
      // sculpt brush stroke on local +y during the first part of the loop
      var sO = seg(u, 0.04, 0.08) * (1 - seg(u, 0.36, 0.42)), sOn = sO > 0.01 && cubeM.faceVisible('py');
      show(sculpt, sOn); show(brush, sOn);
      if (sOn) {
        var sp_ = seg(u, 0.06, 0.34), tr = [];
        for (k = 0; k <= 14; k++) { var sxl = -34 + 68 * sp_ * k / 14; tr.push([sxl, 48.3, -8 + 14 * Math.sin(sxl / 68 * TAU * 0.8)]); }
        setA(sculpt, 'd', cubeM.path([tr]));
        setA(brush, 'd', cubeM.path([circF(tr[14][0], tr[14][2], 9, 48.3, 16), circF(tr[14][0], tr[14][2], 4, 48.3, 10)]));
        opac(sculpt, sO); opac(brush, sO);
      }
      // boolean cutter: tilted ring whose normal precesses once per loop;
      // segments inside the cube are dashed, outside ones go to the back or
      // front layer depending on the face they exit through
      var RR = 64, NR = 56, st_ = Math.sin(0.32), ct_ = Math.cos(0.32), rph = TAU * u, cph = Math.cos(rph), sph_ = Math.sin(rph);
      var e1x = -sph_, e1y = cph, e2x = -ct_ * cph, e2y = -ct_ * sph_, e2z = st_;
      var rs = ['', '', ''], rdots = '', lastSeg = -1, prevCat = -1, prevP = '';
      for (k = 0; k <= NR; k++) {
        var ra = TAU * k / NR, rc = Math.cos(ra) * RR, rsn = Math.sin(ra) * RR;
        var rwx = cubeM.x + rc * e1x + rsn * e2x, rwy = cubeM.y + rc * e1y + rsn * e2y, rwz = cubeM.z + rsn * e2z;
        var l = cubeM.toLocal(rwx, rwy, rwz), ax = Math.abs(l[0]), ay = Math.abs(l[1]), az = Math.abs(l[2]), cat;
        if (ax < 48 && ay < 48 && az < 48) cat = 0;
        else {
          var fk = ax >= ay && ax >= az ? (l[0] > 0 ? 'px' : 'nx') : (ay >= az ? (l[1] > 0 ? 'py' : 'ny') : (l[2] > 0 ? 'top' : 'bot'));
          cat = cubeM.faceVisible(fk) ? 1 : 2;
        }
        var rp = P(rwx, rwy, rwz);
        if (k) {
          if (cat !== lastSeg) rs[cat] += 'M' + prevP;
          rs[cat] += 'L' + rp;
          lastSeg = cat;
          if (cat !== prevCat && (cat === 0 || prevCat === 0) && (cat === 1 || prevCat === 1)) rdots += blobD(sx(rwx, rwy), sy(rwx, rwy, rwz), 2.6, 2.6);
        }
        prevCat = cat; prevP = rp;
      }
      setA(ringIn, 'd', rs[0] || 'M0 0'); setA(ringF, 'd', rs[1] || 'M0 0'); setA(ringB, 'd', rs[2] || 'M0 0'); setA(ringDots, 'd', rdots || 'M0 0');
      // dimensions on the front corner; fade through the corner hand-over at u = 0.5
      var fi = 0, best = -1e9;
      for (i = 0; i < 4; i++) { var sc_ = wv[i][0] + wv[i][1]; if (sc_ > best) { best = sc_; fi = i; } }
      var dOp = 1 - bump(seg(u, 0.4, 0.6));
      opac(dimG, dOp); opac(hdG, dOp);
      var label = String(Math.round(96 * kS));
      var d1 = planDim(wv[fi], wv[(fi + 3) % 4], 18), d2 = planDim(wv[fi], wv[(fi + 1) % 4], 18);
      setA(dimP, 'd', d1.d + d2.d);
      var L = [d1, d2];
      for (k = 0; k < 2; k++) {
        setA(dimT[k], 'x', r1(sx(L[k].lx, L[k].ly))); setA(dimT[k], 'y', r1(sy(L[k].lx, L[k].ly, 0) + 3.5));
        setText(dimT[k], label);
      }
      // height dimension beside the front vertical edge
      var Fb = wv[fi], Ft = wv[fi + 4], fl = Math.sqrt(Fb[0] * Fb[0] + Fb[1] * Fb[1]) || 1, onx = Fb[0] / fl * 18, ony = Fb[1] / fl * 18;
      var hx = Fb[0] + onx, hy = Fb[1] + ony;
      var hd = 'M' + P(Fb[0] + onx * 0.3, Fb[1] + ony * 0.3, Fb[2]) + 'L' + P(Fb[0] + onx * 1.25, Fb[1] + ony * 1.25, Fb[2]) +
        'M' + P(Ft[0] + onx * 0.3, Ft[1] + ony * 0.3, Ft[2]) + 'L' + P(Ft[0] + onx * 1.25, Ft[1] + ony * 1.25, Ft[2]) +
        'M' + P(hx, hy, Fb[2]) + 'L' + P(hx, hy, Ft[2]) +
        slash(sx(hx, hy), sy(hx, hy, Fb[2]), 3.6) + slash(sx(hx, hy), sy(hx, hy, Ft[2]), 3.6);
      setA(hdP, 'd', hd);
      var mz = (Fb[2] + Ft[2]) / 2;
      setA(hdT, 'x', r1(sx(hx, hy) + 16)); setA(hdT, 'y', r1(sy(hx, hy, mz) + 3.5));
      setText(hdT, label);
    };
  };

  /* ai — node grid with pulsing heights, outward data-flow on the network,
     a floating upper layer fed by streams from the chip core (pins + die
     marks), travelling pulses, tag plates, glow pulse + ripple */
  BUILD.ai = function (sc) {
    sc.ks = 1.46; sc.oy = 246; sc.period = 6; sc.richT = 1.1;
    sc.cam = { px: 400, py: 226, zoom: 0.08, panX: 10, panY: 4, ph: 2 };
    ambient(sc);
    platform(sc, { studs: false, lines: [-120, -72, -24, 24, 72, 120] });
    var SP = 48, nodes = [], idx = {}, i, j, k;
    var glow = el('ellipse', { 'class': 'hm-glow' }, sc.L.decal);
    var ripple = el('ellipse', { 'class': 'hm-la hm-ring' }, sc.L.decal);
    // chip feet on the board, all four sides
    var feet = '';
    for (k = -18; k <= 18; k += 6) {
      feet += 'M' + P(22, k, 0) + 'L' + P(29, k, 0) + 'M' + P(-22, k, 0) + 'L' + P(-29, k, 0) +
        'M' + P(k, 22, 0) + 'L' + P(k, 29, 0) + 'M' + P(k, -22, 0) + 'L' + P(k, -29, 0);
    }
    el('path', { 'class': 'hm-pin', d: feet }, sc.L.decal);
    for (i = -2; i <= 2; i++) {
      for (j = -2; j <= 2; j++) {
        if (!i && !j) continue;
        var m = sc.mesh('items', box(18, 18, 1, 'n', { aa: true }));
        m.at(i * SP, j * SP, 0); m.mixTop = true;
        idx[i + ',' + j] = nodes.length;
        nodes.push({ m: m, i: i, j: j, r: Math.sqrt(i * i + j * j) * SP, h: 10, w: 0 });
      }
    }
    var core = sc.mesh('items', box(44, 44, 1, 'k', { aa: true }));
    var legs = '';
    for (k = -18; k <= 18; k += 6) legs += 'M' + P(22.05, k, 4) + 'L' + P(22.05, k, 0) + 'M' + P(k, 22.05, 4) + 'L' + P(k, 22.05, 0);
    el('path', { 'class': 'hm-pin', d: legs }, core.g);
    var chip = el('path', { 'class': 'hm-la' }, core.g);
    var die = el('path', { 'class': 'hm-sub' }, core.g);
    // heatsink fins on the two visible sides of the core (edge + sheen line per fin)
    var fins = el('path', { 'class': 'hm-sub' }, core.g);
    var finsHL = el('path', { 'class': 'hm-ehl' }, core.g);

    // power/data cables on the board: one per quadrant, routed in the lanes
    // between node rows, with data dashes flowing outward
    function rot4(p, q) { return q === 0 ? p : q === 1 ? [-p[1], p[0]] : q === 2 ? [-p[0], -p[1]] : [p[1], -p[0]]; }
    var cab = '';
    for (k = 0; k < 4; k++) {
      var c0 = rot4([26, 27], k), c1 = rot4([30, 24], k), c2 = rot4([42, 24], k), c3 = rot4([122, 24], k);
      cab += 'M' + P(c0[0], c0[1], 0) + 'Q' + P(c1[0], c1[1], 0) + ' ' + P(c2[0], c2[1], 0) + 'L' + P(c3[0], c3[1], 0);
    }
    el('path', { 'class': 'hm-pin', style: 'stroke-width:3', d: cab }, sc.L.decal);
    var cabFlow = el('path', { 'class': 'hm-flow', d: cab }, sc.L.decal);

    // attention heatmap (causal, 6x6) on a panel in the y-z plane, back left
    var HX = -140;
    el('path', { 'class': 'hm-tag', d: 'M' + P(HX, 110, 20) + 'L' + P(HX, 38, 20) + 'L' + P(HX, 38, 96) + 'L' + P(HX, 110, 96) + 'Z' }, sc.L.back);
    var hmCells = [el('path', { 'class': 'hm-glow' }, sc.L.back), el('path', { 'class': 'hm-ui-a' }, sc.L.back), el('path', { 'class': 'hm-dot-a' }, sc.L.back)];
    isoText(sc.L.back, 'hm-tag-t', 'attention', HX, 104, 88.5, 1, 'yz', 'text-anchor:start');
    // training loss chart on a panel in the x-z plane, back right
    var LY = -140;
    el('path', { 'class': 'hm-tag', d: 'M' + P(38, LY, 20) + 'L' + P(110, LY, 20) + 'L' + P(110, LY, 96) + 'L' + P(38, LY, 96) + 'Z' }, sc.L.back);
    el('path', {
      'class': 'hm-ln', style: 'stroke-width:.9',
      d: 'M' + P(46, LY, 80) + 'L' + P(46, LY, 28) + 'L' + P(104, LY, 28) + 'M' + P(46, LY, 45) + 'L' + P(104, LY, 45) + 'M' + P(46, LY, 62) + 'L' + P(104, LY, 62)
    }, sc.L.back);
    var lossC = el('path', { 'class': 'hm-chart' }, sc.L.back);
    var lossD = el('circle', { 'class': 'hm-dot-a', r: 2.6 }, sc.L.back);
    isoText(sc.L.back, 'hm-tag-t', 'loss', 44, LY, 85, 1, 'xz', 'text-anchor:start');
    var lossV = isoText(sc.L.back, 'hm-tag-t', '', 104, LY, 85, 1, 'xz', 'text-anchor:end');
    function lossAt(t) { return 0.08 + 0.86 * Math.exp(-3.4 * t) + 0.035 * Math.sin(31 * t) * (1 - t); }

    var net = el('path', { 'class': 'hm-net' }, sc.L.front);
    // heavier weights between layers: two thicker strokes, their opacity
    // breathing as the weights update
    var netW = [el('path', { 'class': 'hm-ln', style: 'stroke-width:2' }, sc.L.front), el('path', { 'class': 'hm-ln', style: 'stroke-width:3.2' }, sc.L.front)];
    var flow = el('path', { 'class': 'hm-flow' }, sc.L.front);
    var halo = el('ellipse', { 'class': 'hm-la hm-halo' }, sc.L.front);
    var routes = [
      [[0, 0], [1, 0], [2, 0]], [[0, 0], [0, 1], [0, 2]], [[0, 0], [-1, 0], [-2, 0]], [[0, 0], [0, -1], [0, -2]],
      [[0, 0], [1, 0], [1, 1], [2, 1]], [[0, 0], [0, 1], [-1, 1], [-1, 2]], [[0, 0], [-1, 0], [-1, -1], [-2, -1]], [[0, 0], [0, -1], [1, -1], [1, -2]]
    ];
    var pulses = [];
    for (i = 0; i < routes.length; i++) {
      pulses.push({
        r: routes[i], s: ((i * 3) % 8) / 8, pts: [],
        trail: el('path', { 'class': 'hm-la hm-trail' }, sc.L.front),
        dot: el('circle', { 'class': 'hm-dot-a', r: 3.6 }, sc.L.front)
      });
    }
    // upper layer: 8 small cubes on a slowly rotating ring, fed by streams
    var streams = el('path', { 'class': 'hm-flow hm-flow-up' }, sc.L.front);
    var UR = 58, UZ = 90, upper = [];
    for (i = 0; i < 8; i++) {
      var um = sc.mesh('front', cube(10, 'b'));
      um.mixTop = false;
      upper.push(um);
    }
    // tag plates on four nodes
    var TG = [[2, 0, 'conv'], [0, 2, 'attn'], [-2, 1, '0.97'], [1, -2, 'emb']], tags = [];
    for (i = 0; i < TG.length; i++) {
      var tg = el('g', null, sc.L.front);
      el('path', { 'class': 'hm-ln', d: 'M0 0V-10' }, tg);
      el('rect', { 'class': 'hm-tag', x: -17, y: -24, width: 34, height: 14, rx: 4 }, tg);
      var tt = el('text', { 'class': 'hm-tag-t', x: 0, y: -14 }, tg);
      tt.textContent = TG[i][2];
      tags.push({ g: tg, t: tt, n: nodes[idx[TG[i][0] + ',' + TG[i][1]]], live: TG[i][2] === '0.97' });
    }
    // input tokens: small blocks gliding along a lane into the core top
    var tokLane = el('path', { 'class': 'hm-flow hm-flow-up' }, sc.L.front);
    var tokT = sc.paint(el('path', { 'class': 'hm-fc' }, sc.L.front), 'fill', 'a', 1.02);
    var tokS = sc.paint(el('path', { 'class': 'hm-fc' }, sc.L.front), 'fill', 'a', 0.62);
    var TS = [-40, 150, 14], TC = [-20, 70, 84];
    var coreH = 50;
    function topOf(gi, gj) {
      if (!gi && !gj) return [0, 0, coreH];
      var n = nodes[idx[gi + ',' + gj]];
      return [gi * SP, gj * SP, n.h];
    }
    function along(pts, t) {
      var fN = clamp01(t) * (pts.length - 1), s = Math.min(Math.floor(fN), pts.length - 2), l = fN - s;
      return [lerp(pts[s][0], pts[s + 1][0], l), lerp(pts[s][1], pts[s + 1][1], l), lerp(pts[s][2], pts[s + 1][2], l) + 2];
    }
    sc.frame = function (u) {
      var p = Math.pow(wave(u), 3);
      coreH = 46 + 14 * p;
      core.kz = coreH; core.mix = 0.3 + 0.55 * p;
      for (var k = 0; k < nodes.length; k++) {
        var n = nodes[k], w = wave(u - n.r / 200);
        n.w = w;
        n.h = 8 + 36 * w * w;
        n.m.kz = n.h;
        n.m.mix = 0.85 * Math.pow(w, 5);
      }
      // ring rotates 1/8 turn per loop: identical cubes -> seamless; per-cube
      // state is a function of (angle, u) so it hands over continuously
      for (k = 0; k < 8; k++) {
        var th = k * TAU / 8 + u * TAU / 8;
        upper[k].at(UR * Math.cos(th), UR * Math.sin(th), UZ + 7 * Math.sin(3 * th - 2 * TAU * u));
        upper[k].yaw = 2 * th; upper[k].pitch = 0.3 * Math.sin(th + TAU * u);
        upper[k].mix = 0.8 * Math.pow(wave(3 * u + th / TAU * 3), 4);
      }
      isoEllipse(glow, 0, 0, 0, 52 + 18 * p);
      opac(glow, 0.5 + 0.5 * p);
      var rp = frac(u + 0.5);
      isoEllipse(ripple, 0, 0, 0, 30 + 100 * easeOut(rp));
      opac(ripple, 0.7 * (1 - rp));
    };
    sc.post = function (u) {
      var dw = ['', '', ''], df = '', k, a, b, wc;
      for (var gi = -2; gi <= 2; gi++) {
        for (var gj = -2; gj <= 2; gj++) {
          a = topOf(gi, gj);
          if (gi < 2) {
            b = topOf(gi + 1, gj);
            wc = ((gi + 2) * 3 + (gj + 2) * 5) % 6;
            dw[wc < 3 ? 0 : (wc < 5 ? 1 : 2)] += 'M' + P(a[0], a[1], a[2]) + 'L' + P(b[0], b[1], b[2]);
            df += Math.abs(gi + 1) > Math.abs(gi) ? 'M' + P(a[0], a[1], a[2]) + 'L' + P(b[0], b[1], b[2]) : 'M' + P(b[0], b[1], b[2]) + 'L' + P(a[0], a[1], a[2]);
          }
          if (gj < 2) {
            b = topOf(gi, gj + 1);
            wc = ((gi + 2) * 3 + (gj + 2) * 5 + 2) % 6;
            dw[wc < 3 ? 0 : (wc < 5 ? 1 : 2)] += 'M' + P(a[0], a[1], a[2]) + 'L' + P(b[0], b[1], b[2]);
            df += Math.abs(gj + 1) > Math.abs(gj) ? 'M' + P(a[0], a[1], a[2]) + 'L' + P(b[0], b[1], b[2]) : 'M' + P(b[0], b[1], b[2]) + 'L' + P(a[0], a[1], a[2]);
          }
        }
      }
      setA(net, 'd', dw[0] || 'M0 0');
      setA(netW[0], 'd', dw[1] || 'M0 0'); opac(netW[0], 0.5 + 0.5 * wave(2 * u, 0.7));
      setA(netW[1], 'd', dw[2] || 'M0 0'); opac(netW[1], 0.4 + 0.6 * wave(2 * u, 2.6));
      setA(flow, 'd', df);
      setA(flow, 'stroke-dashoffset', r1(-96 * u));
      setA(cabFlow, 'stroke-dashoffset', r1(-48 * u));
      var ins = 9, H = coreH;
      var fd = '', fh = '';
      for (k = -16; k <= 16; k += 4) {
        fd += 'M' + P(22.05, k, 7) + 'L' + P(22.05, k, H - 3) + 'M' + P(k, 22.05, 7) + 'L' + P(k, 22.05, H - 3);
        fh += 'M' + P(22.05, k + 1.2, 7.5) + 'L' + P(22.05, k + 1.2, H - 3.5) + 'M' + P(k + 1.2, 22.05, 7.5) + 'L' + P(k + 1.2, 22.05, H - 3.5);
      }
      setA(fins, 'd', fd); setA(finsHL, 'd', fh);
      // tokens: six evenly spaced along the lane (identical blocks -> seamless)
      var TE = [0, 0, H + 2], so = new Solid();
      setA(tokLane, 'd', 'M' + P(TS[0], TS[1], TS[2]) + 'Q' + P(TC[0], TC[1], TC[2]) + ' ' + P(TE[0], TE[1], TE[2]));
      setA(tokLane, 'stroke-dashoffset', r1(-72 * u));
      for (k = 0; k < 6; k++) {
        var tf = frac(u + k / 6), sz = 3.6 * Math.min(seg(tf, 0, 0.12), 1 - seg(tf, 0.85, 1));
        if (sz < 0.3) continue;
        var w0 = (1 - tf) * (1 - tf), w1 = 2 * (1 - tf) * tf, w2 = tf * tf;
        var tx = w0 * TS[0] + w1 * TC[0] + w2 * TE[0], ty = w0 * TS[1] + w1 * TC[1] + w2 * TE[1], tz = w0 * TS[2] + w1 * TC[2] + w2 * TE[2];
        so.box(tx - sz, tx + sz, ty - sz, ty + sz, tz, tz + sz * 0.9);
      }
      setA(tokT, 'd', so.t || 'M0 0'); setA(tokS, 'd', so.s || 'M0 0');
      // attention heatmap: causal lower triangle, focus sweeps twice per loop
      var hc = ['', '', ''];
      for (var qi = 0; qi < 6; qi++) {
        for (var kj = 0; kj <= qi; kj++) {
          var v = 0.5 + 0.5 * Math.cos(2 * TAU * u + qi * 1.3 - kj * 2.1);
          if (qi === kj) v = Math.max(v, 0.8);
          var hy1 = 104 - kj * 10 - 0.9, hy0 = 94 - kj * 10 + 0.9, hz1 = 86 - qi * 10 - 0.9, hz0 = 76 - qi * 10 + 0.9;
          hc[v > 0.78 ? 2 : (v > 0.45 ? 1 : 0)] += 'M' + P(HX, hy1, hz0) + 'L' + P(HX, hy0, hz0) + 'L' + P(HX, hy0, hz1) + 'L' + P(HX, hy1, hz1) + 'Z';
        }
      }
      for (k = 0; k < 3; k++) setA(hmCells[k], 'd', hc[k] || 'M0 0');
      // loss curve: drawn as training progresses, restarts after a fade
      var lp = seg(u, 0.03, 0.85), lc = '', lo = 1 - seg(u, 0.9, 0.99), lz = 0, lxx = 46;
      for (k = 0; k <= 24; k++) {
        var lt = lp * k / 24;
        lxx = 46 + 58 * lt; lz = 28 + 50 * lossAt(lt) / 0.95;
        lc += (k ? 'L' : 'M') + P(lxx, LY, lz);
      }
      setA(lossC, 'd', lc); opac(lossC, lo);
      setA(lossD, 'cx', r1(sx(lxx, LY))); setA(lossD, 'cy', r1(sy(lxx, LY, lz))); opac(lossD, lo);
      setText(lossV, lossAt(lp).toFixed(3)); opac(lossV, lo);
      setA(chip, 'd', 'M' + P(-22 + ins, -22 + ins, H) + 'L' + P(22 - ins, -22 + ins, H) + 'L' + P(22 - ins, 22 - ins, H) + 'L' + P(-22 + ins, 22 - ins, H) + 'Z' +
        'M' + P(0, -22 + ins, H) + 'L' + P(0, -22 + 2, H) + 'M' + P(-22 + ins, 0, H) + 'L' + P(-22 + 2, 0, H) +
        'M' + P(22 - ins, 0, H) + 'L' + P(22 - 2, 0, H) + 'M' + P(0, 22 - ins, H) + 'L' + P(0, 22 - 2, H));
      setA(die, 'd', 'M' + P(-13, -4.3, H) + 'L' + P(13, -4.3, H) + 'M' + P(-13, 4.3, H) + 'L' + P(13, 4.3, H) +
        'M' + P(-4.3, -13, H) + 'L' + P(-4.3, 13, H) + 'M' + P(4.3, -13, H) + 'L' + P(4.3, 13, H) +
        'M' + P(-18, -18, H) + 'L' + P(-16, -16, H));
      isoEllipse(halo, 0, 0, coreH + 18, 30);
      setA(halo, 'stroke-dashoffset', r1(-u * 72));
      // streams: core top -> each upper cube
      var st = '';
      for (k = 0; k < 8; k++) st += 'M' + P(0, 0, coreH + 2) + 'L' + P(upper[k].x, upper[k].y, upper[k].z - 5);
      setA(streams, 'd', st);
      setA(streams, 'stroke-dashoffset', r1(-96 * u));
      for (k = 0; k < pulses.length; k++) {
        var pu = pulses[k], pr = frac(u - pu.s) / 0.5;
        if (pr >= 1) { show(pu.dot, false); show(pu.trail, false); continue; }
        show(pu.dot, true); show(pu.trail, true);
        var pts = pu.pts;
        for (var q = 0; q < pu.r.length; q++) pts[q] = topOf(pu.r[q][0], pu.r[q][1]);
        var head = along(pts, pr), tail = along(pts, pr - 0.16), mid = along(pts, pr - 0.08);
        setA(pu.dot, 'cx', r1(sx(head[0], head[1]))); setA(pu.dot, 'cy', r1(sy(head[0], head[1], head[2])));
        setA(pu.trail, 'd', 'M' + P(tail[0], tail[1], tail[2]) + 'L' + P(mid[0], mid[1], mid[2]) + 'L' + P(head[0], head[1], head[2]));
        var op = Math.min(seg(pr, 0, 0.1), 1 - seg(pr, 0.85, 1));
        opac(pu.dot, op); opac(pu.trail, op * 0.8);
      }
      for (k = 0; k < tags.length; k++) {
        var tg = tags[k], n = tg.n;
        var X = sx(n.i * SP, n.j * SP), Y = sy(n.i * SP, n.j * SP, n.h) - 4;
        setA(tg.g, 'transform', 'translate(' + r1(X) + ' ' + r1(Y) + ')');
        opac(tg.g, 0.6 + 0.4 * n.w);
        if (tg.live) setText(tg.t, (0.9 + 0.09 * n.w).toFixed(2));
      }
    };
  };

  /* vr-ar — volumetric headset (glare sweeps, stitched straps, floor
     reflection), floating UI panels with live contents, AR rings */
  BUILD['vr-ar'] = function (sc) {
    sc.ks = 1.4; sc.oy = 250; sc.period = 8; sc.richT = 2.2;
    sc.cam = { px: 400, py: 216, zoom: 0.08, panX: 12, panY: 5, ph: 0.9 };
    ambient(sc);
    platform(sc, { studs: false });
    var i, rings = [];
    for (i = 0; i < 3; i++) rings.push(el('ellipse', { 'class': i === 1 ? 'hm-lb hm-ring' : 'hm-la hm-ring' }, sc.L.decal));
    var br = '', c = 112, L = 18, corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (i = 0; i < 4; i++) {
      var cx = corners[i][0] * c, cy = corners[i][1] * c;
      br += 'M' + P(cx - corners[i][0] * L, cy, 0) + 'L' + P(cx, cy, 0) + 'L' + P(cx, cy - corners[i][1] * L, 0);
    }
    el('path', { 'class': 'hm-ln', d: br }, sc.L.decal);
    var retRing = el('ellipse', { 'class': 'hm-ln hm-dash' }, sc.L.decal);
    isoEllipse(retRing, 0, 0, 0, 24);
    var reticle = el('path', { 'class': 'hm-la' }, sc.L.decal);
    reticle.setAttribute('opacity', '.7');
    var hsSh = el('ellipse', { 'class': 'hm-sh' }, sc.L.decal);
    var refl = el('path', { 'class': 'hm-refl' }, sc.L.decal);

    // guardian boundary: rounded floor outline + wall grid on the two back
    // sides with a scan line sweeping up them
    var GR = 100, GQ = 22, GW = 78, gd, wd = '', gv;
    gd = 'M' + P(-GR + GQ, -GR, 0) + 'L' + P(GR - GQ, -GR, 0) + 'Q' + P(GR, -GR, 0) + ' ' + P(GR, -GR + GQ, 0) + 'L' + P(GR, GR - GQ, 0) +
      'Q' + P(GR, GR, 0) + ' ' + P(GR - GQ, GR, 0) + 'L' + P(-GR + GQ, GR, 0) + 'Q' + P(-GR, GR, 0) + ' ' + P(-GR, GR - GQ, 0) +
      'L' + P(-GR, -GR + GQ, 0) + 'Q' + P(-GR, -GR, 0) + ' ' + P(-GR + GQ, -GR, 0) + 'Z';
    el('path', { 'class': 'hm-lb', opacity: 0.5, style: 'stroke-width:1.2', d: gd }, sc.L.decal);
    for (gv = -GW; gv <= GW + 0.1; gv += 13) wd += 'M' + P(-GR, gv, 0) + 'L' + P(-GR, gv, 36) + 'M' + P(gv, -GR, 0) + 'L' + P(gv, -GR, 36);
    for (gv = 12; gv <= 36; gv += 12) wd += 'M' + P(-GR, -GW, gv) + 'L' + P(-GR, GW, gv) + 'M' + P(-GW, -GR, gv) + 'L' + P(GW, -GR, gv);
    var gWall = el('path', { 'class': 'hm-lb', style: 'stroke-width:.7', d: wd }, sc.L.back);
    var gScan = el('path', { 'class': 'hm-lb', style: 'stroke-width:1.4' }, sc.L.back);

    // headset (one sortable group: straps behind, body, visor, details)
    var hs = sc.sprite();
    var strapB = sc.paint(el('path', { 'class': 'hm-strap' }, hs.g), 'stroke', 'n', 0.55);
    var strapT = sc.paint(el('path', { 'class': 'hm-strap' }, hs.g), 'stroke', 'n', 0.7);
    var stitch = el('path', { 'class': 'hm-stitch' }, hs.g);
    // strap adjuster buckle on the right side strap (body-local, static shape)
    var buckle = el('path', { 'class': 'hm-li' }, hs.g);
    var bph = 0.42, bcx = 46 * Math.cos(bph), bcy = -22 - 58 * Math.sin(bph), btx = -46 * Math.sin(bph), bty = -58 * Math.cos(bph), btl = Math.sqrt(btx * btx + bty * bty);
    btx /= btl; bty /= btl;
    var BK = [[bcx - btx * 4, bcy - bty * 4, -3], [bcx + btx * 4, bcy + bty * 4, -3], [bcx + btx * 4, bcy + bty * 4, 7], [bcx - btx * 4, bcy - bty * 4, 7]];
    BK.z = true;
    var BKL = [BK, [[bcx, bcy, -3], [bcx, bcy, 7]]];
    var body = sc.mesh('items', extrudeY(octagon(96, 52, 13), -22, 22, 'n'), hs.g);
    var visor = sc.mesh('items', extrudeY(octagon(86, 42, 11), 22, 29, 'k'), hs.g);
    var vDet = el('path', { 'class': 'hm-sheen' }, hs.g);
    var vNose = el('path', { 'class': 'hm-ui-b' }, hs.g);
    var vLens = el('path', { 'class': 'hm-ln' }, hs.g);
    var vCam = el('path', { 'class': 'hm-dot-b' }, hs.g);
    var vIR = el('path', { 'class': 'hm-dot-a' }, hs.g);
    var NOSE = [];
    for (i = 0; i <= 8; i++) { var na_ = Math.PI * i / 8; NOSE.push([-8 * Math.cos(na_), 29.2, -21 + 4.2 * Math.sin(na_)]); }
    NOSE.z = true;
    var vLed = el('path', { 'class': 'hm-la' }, hs.g);
    var glare = el('path', { 'class': 'hm-glare' }, hs.g);
    var glare2 = el('path', { 'class': 'hm-glare2' }, hs.g);
    var parts = [body, visor];
    var OCT_B = octagon(96, 52, 13), OCT_V = octagon(86, 42, 11);

    // floating panels: [x, y, z, yawOffset, phase, kind]
    var PD = [[-120, 10, 70, 0.18, 0, 0], [40, -120, 52, -0.12, 1.6, 1], [120, 30, 40, -0.2, 3.1, 2], [-30, 120, 46, 0.1, 4.4, 3]];
    var panels = [];
    for (i = 0; i < PD.length; i++) {
      var sp = sc.sprite();
      var teth = el('path', { 'class': 'hm-ln hm-dash' }, sp.g);
      var dot = el('ellipse', { 'class': 'hm-dot-a' }, sc.L.decal);
      var sh = el('ellipse', { 'class': 'hm-sh' }, sc.L.decal);
      var pm = sc.mesh('items', boxB([-28, 28, -2, 2, -19, 19], 'n', { faces: { py: 'k' } }), sp.g);
      pm.edgeHL();
      var ui = el('path', { 'class': 'hm-ui' }, sp.g);
      var ub = el('path', { 'class': 'hm-ui-b' }, sp.g);
      var ua = el('path', { 'class': 'hm-ui-a' }, sp.g);
      var us = el('path', { 'class': 'hm-ui-s' }, sp.g);
      panels.push({ s: sp, m: pm, teth: teth, dot: dot, sh: sh, ui: ui, ub: ub, ua: ua, us: us, d: PD[i] });
    }
    // two hand controllers: grip + tracking ring + thumbstick/buttons
    var CTL = [[-52, 56, 40, 0.4, 0], [66, -42, 46, -0.5, 2.4]], ctl = [];
    for (i = 0; i < CTL.length; i++) {
      var csh = el('ellipse', { 'class': 'hm-sh' }, sc.L.decal);
      var cm = sc.mesh('items', boxB([-3.6, 3.6, -4.2, 4.2, -13, 5], 'n')).edgeHL();
      ctl.push({ m: cm, ring: el('path', { 'class': 'hm-la', style: 'stroke-width:2' }, cm.g), btn: el('path', { 'class': 'hm-dot-i' }, cm.g), sh: csh, d: CTL[i] });
    }
    var CRING = [circL(0, 2, 8.5, 8.5, 16), [[0, -4.2, 5], [0, -6.5, 8.5]], [[0, 4.2, 5], [0, 10.5, 8.5]]];
    var CBTN = [circL(-0.6, -1.6, 1.8, 5.1, 8), circL(1.8, 1.8, 0.9, 5.1, 6), circL(-1.4, 2.4, 0.9, 5.1, 6)];
    // tracked hand skeleton (front, lower centre): wrist, palm, 5 finger chains
    var HA = [72, 96, 30];
    isoEllipse(el('ellipse', { 'class': 'hm-sh', opacity: 0.6 }, sc.L.decal), HA[0], HA[1], 0, 9);
    var hBones = el('path', { 'class': 'hm-ln', style: 'stroke-width:1.4' }, sc.L.front);
    var hJoints = el('path', { 'class': 'hm-dot-a' }, sc.L.front);
    var hTips = el('path', { 'class': 'hm-dot-b' }, sc.L.front);
    var FING = [[-7, 5, 2.55, [5, 4, 3.4]], [-4.4, 13, 1.72, [5.6, 3.6, 3]], [-0.8, 14, 1.57, [6, 4, 3.2]], [2.8, 13, 1.43, [5.4, 3.6, 3]], [6, 10.5, 1.27, [4.4, 3, 2.6]]];
    // notification bubbles rising off the headset
    var bubbles = [];
    for (i = 0; i < 2; i++) {
      var bg = el('g', null, sc.L.front);
      el('rect', { 'class': 'hm-tag', x: 0, y: -16, width: 50, height: 16, rx: 8 }, bg);
      el('path', { 'class': 'hm-ui', d: 'M8 0l-2 5l7 -5M18 -10.5h22M18 -5.5h' + (i ? 10 : 15) }, bg);
      el('circle', { 'class': i ? 'hm-dot-a' : 'hm-badge', cx: 10, cy: -8, r: 3.4 }, bg);
      bubbles.push(bg);
    }
    // ln: soft strokes, ac: accent fills, fl: filled label bars, as: accent strokes (open polylines)
    function panelContent(kind, y, u, ph) {
      var ln = [], ac = [], fl = [], as = [], b, pr = wave(u, ph);
      ln.push([[-22, y, 12], [22, y, 12]]);
      fl.push(rectF(-22, -6, 14, 16.5, y), rectF(14, 22, 14, 16.5, y));
      if (kind === 0) { // profile card: avatar, name bars, people dots, progress
        ac.push(circF(-15, 3, 5, y, 10));
        fl.push(rectF(-6, 18, 4.5, 6.5, y), rectF(-6, 8, -0.5, 1.5, y));
        for (b = 0; b < 4; b++) (b === 1 ? ac : ln).push(circF(-18 + b * 6.5, -9, 2.6, y, 8));
        ln.push([[2, y, -9], [22, y, -9]]);
        as.push([[2, y, -9], [2 + 20 * pr, y, -9]]);
      } else if (kind === 1) { // mini chart: live bars + trend line
        var hgt = [8, 14, 10, 20, 12, 16], tr = [];
        for (b = 0; b < hgt.length; b++) {
          var bh = hgt[b] * (0.65 + 0.35 * wave(u, ph + b * 0.9)), bx = -18 + b * 7;
          (b === 3 ? as : ln).push([[bx, y, -14], [bx, y, -14 + bh]]);
          tr.push([bx, y, -12 + bh + 4]);
        }
        as.push(tr);
      } else if (kind === 2) { // progress ring + check
        ln.push(circF(0, -1, 10, y, 18));
        var arc = [], na = 18;
        for (b = 0; b <= na; b++) { var th = (0.1 + 0.85 * pr) * TAU * b / na; arc.push([10 * Math.sin(th), y, -1 + 10 * Math.cos(th)]); }
        as.push(arc, [[-4, y, -1], [-1, y, -4], [5, y, 3]]);
        ac.push(circF(0, -1, 3, y, 8));
      } else { // player: waveform, scrubber, play button
        for (b = 0; b < 9; b++) { var wh = 2 + 5 * wave(2 * u, ph + b * 1.3); ln.push([[-20 + b * 5, y, 3 - wh], [-20 + b * 5, y, 3 + wh]]); }
        ln.push([[-20, y, -9], [20, y, -9]]);
        as.push([[-20, y, -9], [-20 + 40 * pr, y, -9]]);
        ac.push(circF(-20 + 40 * pr, -9, 2.6, y, 8));
        var tri = [[-3, y, -18], [-3, y, -13], [3, y, -15.5]];
        tri.z = true;
        fl.push(tri);
      }
      return { ln: ln, ac: ac, fl: fl, as: as };
    }

    sc.frame = function (u) {
      var hz = 82 + 10 * Math.sin(TAU * u);
      for (var k = 0; k < parts.length; k++) {
        var m = parts[k];
        m.at(0, 0, hz);
        m.yaw = -0.36 + 0.3 * Math.sin(TAU * u + 0.5);
        m.pitch = 0.12 * Math.sin(TAU * u + 1.2);
        m.roll = 0.08 * Math.sin(2 * TAU * u + 2.4);
      }
      isoEllipse(hsSh, 0, 0, 0, 48 - (hz - 82) * 0.9);
      opac(hsSh, 0.75 - (hz - 82) / 40);
      for (k = 0; k < 3; k++) {
        var f = frac(u + k / 3);
        isoEllipse(rings[k], 0, 0, 0, 18 + 102 * easeOut(f));
        opac(rings[k], (1 - f) * 0.85);
      }
      var ra = TAU / 4 * u, rc = Math.cos(ra) * 15, rs = Math.sin(ra) * 15;
      setA(reticle, 'd', 'M' + P(-rc, -rs, 0) + 'L' + P(rc, rs, 0) + 'M' + P(rs, -rc, 0) + 'L' + P(-rs, rc, 0));
      for (k = 0; k < panels.length; k++) {
        var p = panels[k], d = p.d;
        p.m.at(d[0], d[1], d[2] + 10 * Math.sin(TAU * u + d[4]));
        p.m.yaw = -Math.PI / 4 + d[3] + 0.12 * Math.sin(TAU * u + d[4] + 1);
        p.m.roll = 0.05 * Math.sin(2 * TAU * u + d[4]);
      }
      for (k = 0; k < ctl.length; k++) {
        var cc = ctl[k], cd = cc.d;
        cc.m.at(cd[0], cd[1], cd[2] + 5 * Math.sin(TAU * u + cd[4]));
        cc.m.yaw = cd[3] + 0.35 * Math.sin(TAU * u + cd[4] + 0.6);
        cc.m.pitch = 0.45 + 0.15 * Math.sin(2 * TAU * u + cd[4]);
        cc.m.roll = 0.12 * Math.sin(TAU * u + cd[4] + 1.8);
        isoEllipse(cc.sh, cd[0], cd[1], 0, 9 - (cc.m.z - cd[2]) * 0.2);
      }
      // guardian: wall grid breathes, a scan line climbs it twice per loop
      var gs = frac(2 * u), gz = 36 * gs;
      setA(gScan, 'd', 'M' + P(-GR, GW, gz) + 'L' + P(-GR, -GW, gz) + 'M' + P(-GW, -GR, gz) + 'L' + P(GW, -GR, gz));
      opac(gScan, 0.7 * bump(gs));
      opac(gWall, 0.16 + 0.24 * wave(2 * u, 1.1));
    };
    sc.post = function (u) {
      var b = body.bbox;
      hs.bbox.x0 = b.x0; hs.bbox.x1 = b.x1; hs.bbox.y0 = b.y0; hs.bbox.y1 = b.y1; hs.bbox.z0 = b.z0;
      // straps (in body-local space, follow tilt) + stitching just inside their edges
      var sb = [], st = [], s1 = [], s2 = [], t1 = [], t2 = [], q;
      for (q = 0; q <= 16; q++) {
        var ph = Math.PI * q / 16, bx = 46 * Math.cos(ph), by = -22 - 58 * Math.sin(ph);
        sb.push([bx, by, 2]); s1.push([bx, by, 4]); s2.push([bx, by, 0]);
      }
      for (q = 0; q <= 12; q++) {
        var s = q / 12, ty = -18 - 62 * s, tz = 26 * (1 - s) + 2 * s + 26 * Math.sin(Math.PI * s);
        st.push([0, ty, tz]); t1.push([2, ty, tz]); t2.push([-2, ty, tz]);
      }
      setA(strapB, 'd', body.path([sb]));
      setA(strapT, 'd', body.path([st]));
      setA(stitch, 'd', body.path([s1, s2, t1, t2]));
      setA(buckle, 'd', body.path(BKL));
      var on = visor.faceVisible('front');
      show(vDet, on); show(vCam, on); show(vLed, on); show(glare, on); show(glare2, on);
      show(vNose, on); show(vLens, on); show(vIR, on);
      if (on) {
        setA(vDet, 'd', visor.path([[[-34, 29.2, 12], [-18, 29.2, 16]], [[-30, 29.2, 4], [-24, 29.2, 6]]]));
        // tracking cameras (2 low + 2 upper corners), lens rings, blinking IR emitters, nose pad
        setA(vCam, 'd', visor.path([circF(-26, -11, 3, 29.2, 8), circF(26, -11, 3, 29.2, 8), circF(-34, 8, 2.4, 29.2, 8), circF(34, 8, 2.4, 29.2, 8)]));
        setA(vLens, 'd', visor.path([circF(-26, -11, 5, 29.2, 12), circF(26, -11, 5, 29.2, 12), circF(-34, 8, 4, 29.2, 10), circF(34, 8, 4, 29.2, 10)]));
        setA(vIR, 'd', visor.path([circF(-19.5, -15, 1, 29.25, 6), circF(19.5, -15, 1, 29.25, 6), circF(-28, 13, 0.9, 29.25, 6), circF(28, 13, 0.9, 29.25, 6)]));
        opac(vIR, 0.2 + 0.8 * bump(seg(frac(4 * u), 0, 0.3)));
        setA(vNose, 'd', visor.path([NOSE]));
        setA(vLed, 'd', visor.path([[[-14, 29.2, -16], [14, 29.2, -16]]]));
        // glare streaks sweep across the lens once per loop
        var gs = seg(u, 0.12, 0.42), gx = lerp(-34, 18, easeInOut(gs));
        setA(glare, 'd', visor.path([[[gx, 29.3, -13], [gx + 12, 29.3, 13]]]));
        setA(glare2, 'd', visor.path([[[gx + 9, 29.3, -11], [gx + 17, 29.3, 7]]]));
        opac(glare, bump(gs)); opac(glare2, bump(gs));
      }
      // floor reflection: body + visor outlines mirrored through z = 0
      var rd = '', k, w;
      for (k = 0; k < OCT_B.length; k++) { w = body.toWorld(OCT_B[k][0], 22, OCT_B[k][1]); rd += (k ? 'L' : 'M') + P(w[0], w[1], -w[2]); }
      rd += 'Z';
      for (k = 0; k < OCT_V.length; k++) { w = visor.toWorld(OCT_V[k][0], 29, OCT_V[k][1]); rd += (k ? 'L' : 'M') + P(w[0], w[1], -w[2]); }
      rd += 'Z';
      setA(refl, 'd', rd);
      opac(refl, 0.9 - (body.z - 72) / 40);
      for (k = 0; k < panels.length; k++) {
        var p = panels[k], m = p.m, bb = m.bbox, pb = p.s.bbox;
        pb.x0 = bb.x0; pb.x1 = bb.x1; pb.y0 = bb.y0; pb.y1 = bb.y1; pb.z0 = bb.z0;
        var base = m.toWorld(0, 0, -19);
        setA(p.teth, 'd', 'M' + P(base[0], base[1], base[2]) + 'L' + P(base[0], base[1], 0));
        isoEllipse(p.dot, base[0], base[1], 0, 2.2);
        isoEllipse(p.sh, base[0], base[1], 0, 20);
        opac(p.sh, 0.75 - base[2] / 220);
        var vis = m.faceVisible('py');
        show(p.ui, vis); show(p.ua, vis); show(p.ub, vis); show(p.us, vis);
        if (vis) {
          var c = panelContent(p.d[5], 2.2, u, p.d[4]);
          setA(p.ui, 'd', m.path(c.ln));
          setA(p.ua, 'd', c.ac.length ? m.path(c.ac) : 'M0 0');
          setA(p.ub, 'd', c.fl.length ? m.path(c.fl) : 'M0 0');
          setA(p.us, 'd', c.as.length ? m.path(c.as) : 'M0 0');
        }
      }
      // controllers: tracking ring + struts, buttons when the top faces us
      for (k = 0; k < ctl.length; k++) {
        var cm = ctl[k].m;
        setA(ctl[k].ring, 'd', cm.path(CRING));
        setA(ctl[k].btn, 'd', cm.faceVisible('top') ? cm.path(CBTN) : 'M0 0');
      }
      // hand skeleton: pinch gesture twice per loop (thumb + index close in)
      var pin = bump(seg(frac(2 * u), 0.15, 0.75)), hz = HA[2] + 3 * Math.sin(TAU * u + 2), hr = 0.12 * Math.sin(TAU * u + 0.5);
      var hcs = Math.cos(hr), hsn = Math.sin(hr), hb = '', hj = '', ht = '';
      var hp = function (lx, lz) {
        var rx = lx * hcs - lz * hsn, rz = lx * hsn + lz * hcs, wx = HA[0] + rx * 0.85, wy = HA[1] - rx * 0.85;
        return [sx(wx, wy), sy(wx, wy, hz + rz * 1.2)];
      };
      var wr = hp(0, 0), knk = '';
      hj += blobD(wr[0], wr[1], 2, 2);
      for (k = 0; k < FING.length; k++) {
        var fg = FING[k], fx = fg[0], fz = fg[1], fa = fg[2], cu = k === 0 ? -0.3 * pin : (k === 1 ? 0.5 * pin : 0.15 * pin);
        var pb = hp(fx, fz);
        hb += 'M' + r1(wr[0]) + ' ' + r1(wr[1]) + 'L' + r1(pb[0]) + ' ' + r1(pb[1]);
        knk += (k ? 'L' : 'M') + r1(pb[0]) + ' ' + r1(pb[1]);
        hj += blobD(pb[0], pb[1], 1.5, 1.5);
        for (var fs = 0; fs < 3; fs++) {
          fa += cu; fx += fg[3][fs] * Math.cos(fa); fz += fg[3][fs] * Math.sin(fa);
          var pn = hp(fx, fz);
          hb += 'M' + r1(pb[0]) + ' ' + r1(pb[1]) + 'L' + r1(pn[0]) + ' ' + r1(pn[1]);
          if (fs < 2) hj += blobD(pn[0], pn[1], 1.4, 1.4); else ht += blobD(pn[0], pn[1], 2.3, 2.3);
          pb = pn;
        }
      }
      setA(hBones, 'd', hb + knk); setA(hJoints, 'd', hj); setA(hTips, 'd', ht);
      // notification bubbles: two per loop each, rising from the headset's upper right
      var an = body.toWorld(44, 0, 26), aX = sx(an[0], an[1]), aY = sy(an[0], an[1], an[2]);
      for (k = 0; k < bubbles.length; k++) {
        var bfr = frac(2 * u + k * 0.5);
        setA(bubbles[k], 'transform', 'translate(' + r1(aX + 6 + k * 12) + ' ' + r1(aY - 10 - 34 * easeOut(bfr)) + ')');
        opac(bubbles[k], seg(bfr, 0, 0.12) * (1 - seg(bfr, 0.6, 0.95)));
      }
    };
  };

  /* ui-ux — layered screen slabs (dashboard / form with slider + buttons /
     analytics with live chart + badge) casting shadows on each other,
     standing phone, hopping cursor block, toggle */
  BUILD['ui-ux'] = function (sc) {
    sc.ks = 1.42; sc.oy = 252; sc.period = 8; sc.richT = 3.7;
    sc.cam = { px: 400, py: 226, zoom: 0.08, panX: 11, panY: 4, ph: 0.3 };
    ambient(sc);
    platform(sc, { studs: true });
    var i, slabs = [];
    for (i = 0; i < 3; i++) {
      var gsh = el('polygon', { 'class': 'hm-sh hm-soft' }, sc.L.decal);
      var m = sc.mesh('items', boxB([-60, 60, -42, 42, -2.5, 2.5], 'n', { faces: { top: 'k' } })).edgeHL();
      var ui = el('path', { 'class': 'hm-ui' }, m.g);
      var ub = el('path', { 'class': 'hm-ui-b' }, m.g);
      var ua = el('path', { 'class': 'hm-ui-a' }, m.g);
      var chart = i === 2 ? el('path', { 'class': 'hm-chart' }, m.g) : null;
      var badge = i === 2 ? el('path', { 'class': 'hm-badge' }, m.g) : null;
      var csh = i < 2 ? el('polygon', { 'class': 'hm-sh' }, m.g) : null;
      // layout-grid columns overlay (top card only), toggled mid-loop
      var cols = i === 2 ? el('path', { 'class': 'hm-badge' }, m.g) : null;
      slabs.push({ m: m, ui: ui, ub: ub, ua: ua, chart: chart, badge: badge, gsh: gsh, csh: csh, cols: cols, i: i });
    }
    var Z = 2.6, COLS = [];
    for (i = 0; i < 6; i++) { var gx0 = -54 + i * (88 / 6 + 4); COLS.push(rectL(gx0, gx0 + 88 / 6, -40, 40, Z + 0.03)); }

    // design-system board standing at the back right: type scale, colour
    // tokens, button states (+ an animated focus ring), icon set; all static
    // and projected once onto its +y face
    var BX = 78, BY = -96, BF = BY + 3.06;
    el('path', { 'class': 'hm-sh hm-soft', d: castD(BX - 34, BX + 34, BY - 3, BY + 3, 18, 4.5) }, sc.L.decal);
    var board = sc.mesh('items', boxB([BX - 34, BX + 34, BY - 3, BY + 3, 0, 64], 'n', { aa: true, faces: { py: 'k' } })).edgeHL();
    function BP(x, z) { return P(BX + x, BF, z); }
    function bRect(x0, x1, z0, z1) { return 'M' + BP(x0, z0) + 'L' + BP(x1, z0) + 'L' + BP(x1, z1) + 'L' + BP(x0, z1) + 'Z'; }
    function bLine(pts, close) { var d = ''; for (var q = 0; q < pts.length; q++) d += (q ? 'L' : 'M') + BP(pts[q][0], pts[q][1]); return close ? d + 'Z' : d; }
    function bCirc(cx, cz, r, n) { var pts = []; for (var q = 0; q < n; q++) pts.push([cx + r * Math.cos(TAU * q / n), cz + r * Math.sin(TAU * q / n)]); return bLine(pts, true); }
    var bUi = bLine([[-30, 54], [30, 54]]) + bLine([[-30, 39], [30, 39]]) + bCirc(20, 58.5, 1.2, 6) + bCirc(24, 58.5, 1.2, 6) + bCirc(28, 58.5, 1.2, 6) +
      bLine([[15, 51], [30, 51]]) + bLine([[15, 47.5], [27, 47.5]]) + bLine([[15, 44], [29, 44]]) +
      bRect(12, 30, 18, 25) + bRect(17, 25, 20.8, 22.2);
    var bUb = bRect(-30, -12, 57, 60) + bRect(-25, -17, 20.8, 22.2) + bRect(-4, 4, 20.8, 22.2);
    // icon row: home, search, heart, user, gear
    var ic = [-25, -13, -1, 11, 23], iz = 7;
    bUi += bLine([[ic[0] - 3, iz], [ic[0] - 3, iz + 4], [ic[0], iz + 6.5], [ic[0] + 3, iz + 4], [ic[0] + 3, iz]], true) + bLine([[ic[0] - 1, iz], [ic[0] - 1, iz + 2.4], [ic[0] + 1, iz + 2.4], [ic[0] + 1, iz]]);
    bUi += bCirc(ic[1] - 0.8, iz + 3.8, 2.3, 10) + bLine([[ic[1] + 0.9, iz + 2.1], [ic[1] + 3, iz]]);
    bUi += bLine([[ic[2], iz + 0.6], [ic[2] - 3, iz + 3.6], [ic[2] - 2.6, iz + 5.6], [ic[2] - 1.2, iz + 6.3], [ic[2], iz + 5.2], [ic[2] + 1.2, iz + 6.3], [ic[2] + 2.6, iz + 5.6], [ic[2] + 3, iz + 3.6]], true);
    bUi += bCirc(ic[3], iz + 4.8, 1.6, 8) + bLine([[ic[3] - 3, iz], [ic[3] - 2.4, iz + 2.2], [ic[3], iz + 3], [ic[3] + 2.4, iz + 2.2], [ic[3] + 3, iz]]);
    bUi += bCirc(ic[4], iz + 3.2, 2.2, 10);
    for (i = 0; i < 6; i++) { var ga = TAU * i / 6; bUi += bLine([[ic[4] + 2.2 * Math.cos(ga), iz + 3.2 + 2.2 * Math.sin(ga)], [ic[4] + 3.4 * Math.cos(ga), iz + 3.2 + 3.4 * Math.sin(ga)]]); }
    el('path', { 'class': 'hm-ui', d: bUi }, board.g);
    // type scale specimens, lying in the board plane
    var TYS = [[-30, 1.5], [-11, 1.1], [3, 0.8]];
    for (i = 0; i < TYS.length; i++) isoText(board.g, 'hm-txt', 'Aa', BX + TYS[i][0], BF, 43, TYS[i][1], 'xz', 'text-anchor:start;fill:var(--hm-ink)');
    // colour tokens (accent chip also holds the solid "active" button)
    var CHC = ['hm-dot-a', 'hm-dot-b', 'hm-badge', 'hm-lit', 'hm-dot-i', 'hm-ui-b'];
    for (i = 0; i < CHC.length; i++) {
      var chx = -30 + i * 10.36;
      el('path', { 'class': CHC[i], d: bRect(chx, chx + 8.2, 30, 36) + (i ? '' : bRect(-9, 9, 18, 25)) }, board.g);
    }
    el('path', { 'class': 'hm-ui-a', d: bRect(-30, -12, 18, 25) }, board.g);
    el('path', { 'class': 'hm-ui-b', d: bUb }, board.g); // title bar + button labels, above the buttons
    var focus = el('path', { 'class': 'hm-la' }, board.g);
    var BTN = [[-30, -12], [-9, 9], [12, 30]];
    // accessibility contrast badge floating over the board's top right corner
    var a11y = el('g', null, sc.L.front);
    el('path', { 'class': 'hm-ln', d: 'M0 0V-9' }, a11y);
    el('rect', { 'class': 'hm-tag', x: -25, y: -24, width: 50, height: 15, rx: 5 }, a11y);
    el('text', { 'class': 'hm-tag-t', x: 0, y: -14 }, a11y).textContent = 'AA 7.2:1';
    var a11yX = r1(sx(BX + 26, BF)), a11yY = sy(BX + 26, BF, 64);
    var phoneSh = el('polygon', { 'class': 'hm-sh hm-soft' }, sc.L.decal);
    el('path', { 'class': 'hm-sh hm-ao', d: rectD(-86, -38, 77, 99, 0) }, sc.L.decal);
    var phone = sc.mesh('items', boxB([-18, 18, -3.5, 3.5, 0, 72], 'n', { faces: { py: 'k' } })).edgeHL();
    phone.at(96, 14, 0);
    var pUi = el('path', { 'class': 'hm-ui' }, phone.g);
    var pUa = el('path', { 'class': 'hm-ui-a' }, phone.g);
    var pBadge = el('path', { 'class': 'hm-badge' }, phone.g);
    var track = sc.mesh('items', boxB([-22, 22, -9, 9, 0, 7], 'n', { aa: true })).edgeHL();
    track.at(-62, 88, 0); track.mixTop = true;
    var knob = sc.mesh('items', box(16, 16, 11, 'n')).edgeHL();
    var cur = sc.mesh('items', boxB([-5, 5, -5, 5, 0, 11], 'a')).edgeHL();
    var curSh = el('ellipse', { 'class': 'hm-sh' }, sc.L.decal);
    var ring = el('ellipse', { 'class': 'hm-la hm-ring' }, sc.L.front);
    var REST = [34, 72, 0];
    var hops = [[0.04, 0.2], [0.26, 0.44], [0.52, 0.7], [0.78, 0.96]];
    function target(k) {
      if (k === 0) return phone.toWorld(0, 9, 16);
      if (k === 1) return slabs[2].m.toWorld(32, 26, 2.5);
      if (k === 2) return [-74, 88, 18];
      return REST;
    }
    function content(k, u) {
      var ln = [rectL(-54, 54, -36, -28, Z)], fl = [rectL(-50, -30, -33.5, -30.5, Z)], ac = [], b;
      if (k === 0) { // dashboard: card grid, one card holds a live mini bar chart
        ln.push(rectL(-54, -22, -22, 2, Z), rectL(-16, 16, -22, 2, Z), rectL(22, 54, -22, 2, Z), rectL(-54, -22, 8, 34, Z), rectL(-16, 16, 8, 34, Z), rectL(22, 54, 8, 34, Z));
        for (b = 0; b < 4; b++) { var bh = 6 + 12 * wave(u, b * 1.4); ac.push(rectL(-12 + b * 6.5, -8 + b * 6.5, 0 - bh, 0, Z)); }
        fl.push(rectL(-50, -32, -18, -15, Z), rectL(26, 44, -18, -15, Z), rectL(-50, -36, 12, 15, Z), rectL(26, 40, 12, 15, Z));
      } else if (k === 1) { // form: label bars, inputs, slider with handle, buttons with label bars
        fl.push(rectL(-50, -22, -24, -21, Z), rectL(-50, -30, -3, 0, Z));
        ln.push(rectL(-50, 50, -18, -8, Z), rectL(-50, 50, 3, 13, Z), [[-50, 21, Z], [44, 21, Z]], rectL(-50, -8, 28, 37, Z));
        var hx = -50 + 94 * wave(u, 0.8);
        ac.push([[-50, 21, Z], [hx, 21, Z]], circL(hx, 21, 3.4, Z, 10), rectL(6, 50, 28, 37, Z));
        fl.push(rectL(-38, -20, 31.2, 33.8, Z), rectL(18, 38, 31.2, 33.8, Z), rectL(-46, -24, -14.5, -11.5, Z));
      } else { // analytics: sidebar, chart frame (polyline drawn separately), CTA button
        ln.push(rectL(-54, -30, -22, 36, Z), rectL(-24, 52, -22, 14, Z));
        fl.push(rectL(-50, -36, -16, -13, Z), rectL(-50, -38, -8, -5, Z), rectL(-50, -34, 0, 3, Z));
        ac.push(rectL(16, 50, 20, 32, Z));
        fl.push(rectL(24, 42, 24.7, 27.3, Z));
      }
      return { ln: ln, ac: ac, fl: fl };
    }
    var CH = [2, -6, -2, -12, -8, -15, -10], SQ = [[-60, -42], [60, -42], [60, 42], [-60, 42]];
    sc.frame = function (u) {
      for (var k = 0; k < 3; k++) {
        var s = slabs[k], up = easeInOut(seg(u, 0.06 + 0.1 * k, 0.26 + 0.1 * k));
        var dn = easeInOut(seg(u, 0.78 + 0.05 * (2 - k), 0.88 + 0.05 * (2 - k)));
        var lift = up * (1 - dn), mv = bump(seg(u, 0.06 + 0.1 * k, 0.26 + 0.1 * k)) + bump(seg(u, 0.78 + 0.05 * (2 - k), 0.88 + 0.05 * (2 - k)));
        s.m.at(-16 + k * 9 * lift, -18 - k * 9 * lift, 2.5 + k * 5.2 + lift * (12 + k * 28 + 3 * Math.sin(2 * TAU * u + k)));
        s.m.pitch = -0.2 * mv; s.m.roll = 0.1 * mv;
        s.m.mix = 0;
      }
      phone.yaw = -0.62 + 0.12 * Math.sin(TAU * u);
      var on = easeInOut(seg(u, 0.71, 0.79)) * (1 - easeInOut(seg(u, 0.93, 0.99)));
      var flip = easeInOut(seg(u, 0.71, 0.79)) + easeInOut(seg(u, 0.93, 0.99));
      knob.at(-62 - 12 + 24 * on, 88, 7 + 9 * (bump(seg(u, 0.71, 0.79)) + bump(seg(u, 0.93, 0.99))));
      knob.yaw = Math.PI / 2 * flip;
      track.mix = 0.9 * on;
    };
    sc.post = function (u) {
      var k, s, j, w, pts;
      for (k = 0; k < 3; k++) {
        s = slabs[k];
        var c = content(k, u);
        setA(s.ui, 'd', s.m.path(c.ln));
        setA(s.ub, 'd', s.m.path(c.fl));
        setA(s.ua, 'd', c.ac.length ? s.m.path(c.ac) : 'M0 0');
        // soft ground shadow, pushed away from the light as the card rises
        var wv = s.m.wv, zc = s.m.z, off = zc * 0.25;
        pts = '';
        for (j = 0; j < 4; j++) pts += r1(sx(wv[j][0] + off, wv[j][1] + off * 0.3)) + ',' + r1(sy(wv[j][0] + off, wv[j][1] + off * 0.3, 0)) + ' ';
        setA(s.gsh, 'points', pts); opac(s.gsh, 0.85 - zc / 110);
      }
      // live chart + notification badge on the top card
      var top = slabs[2], cl = [];
      for (j = 0; j < CH.length; j++) cl.push([-20 + j * 11, 8 + CH[j] - 4 * Math.sin(TAU * u + j * 0.9), Z + 0.05]);
      setA(top.chart, 'd', top.m.path([cl]));
      setA(top.badge, 'd', top.m.path([circL(48, -32, 2.4 + 0.9 * wave(2 * u), Z + 0.1, 10)]));
      var gO = seg(u, 0.3, 0.36) * (1 - seg(u, 0.62, 0.68));
      show(top.cols, gO > 0.01);
      if (gO > 0.01) { setA(top.cols, 'd', top.m.path(COLS)); opac(top.cols, 0.2 * gO); }
      // keyboard focus ring tabs across the three button states
      var fb = BTN[Math.floor(3 * u) % 3];
      setA(focus, 'd', bRect(fb[0] - 1.6, fb[1] + 1.6, 16.4, 26.6));
      opac(focus, 0.55 + 0.45 * wave(6 * u));
      setA(a11y, 'transform', 'translate(' + a11yX + ' ' + r1(a11yY - 3 - 2 * Math.sin(TAU * u)) + ')');
      // card k+1 casts a shadow onto card k (local coords of k, clamped to its face)
      for (k = 0; k < 2; k++) {
        var lo = slabs[k].m, hi = slabs[k + 1].m, gap = hi.z - lo.z - 5, o2 = gap * 0.22;
        pts = '';
        for (j = 0; j < 4; j++) {
          w = hi.toWorld(SQ[j][0] * 0.94, SQ[j][1] * 0.94, -2.5);
          var l = lo.toLocal(w[0] + o2, w[1] + o2 * 0.3, w[2]);
          pts += lo.P([clamp(l[0], -60, 60), clamp(l[1], -42, 42), 2.55]) + ' ';
        }
        setA(slabs[k].csh, 'points', pts); opac(slabs[k].csh, 0.55 - gap / 90);
      }
      // phone: status bar, app grid with badge, text bars, slider, CTA, home bar
      var fy = 3.6, pv = phone.faceVisible('py');
      show(pUi, pv); show(pUa, pv); show(pBadge, pv);
      if (pv) {
        var sl = -12 + 24 * wave(u, 2.1);
        setA(pUi, 'd', phone.path([[[-5, fy, 67], [5, fy, 67]], rectF(-12, -6, 52, 58, fy), rectF(-3, 3, 52, 58, fy), rectF(6, 12, 52, 58, fy),
          rectF(-12, -6, 43, 49, fy), rectF(-3, 3, 43, 49, fy), rectF(6, 12, 43, 49, fy),
          [[-12, fy, 36], [12, fy, 36]], [[-12, fy, 31], [6, fy, 31]], [[-12, fy, 24], [12, fy, 24]], [[-5, fy, 5], [5, fy, 5]]]));
        setA(pUa, 'd', phone.path([rectF(-12, 12, 10, 17, fy), [[-12, fy, 24], [sl, fy, 24]], circF(sl, 24, 2.4, fy, 8)]));
        setA(pBadge, 'd', phone.path([circF(12, 58, 2.3 + 0.8 * wave(2 * u, 1), fy + 0.05, 10)]));
      }
      var pw = phone.wv;
      setA(phoneSh, 'points', r1(sx(pw[0][0], pw[0][1])) + ',' + r1(sy(pw[0][0], pw[0][1], 0)) + ' ' + r1(sx(pw[1][0], pw[1][1])) + ',' + r1(sy(pw[1][0], pw[1][1], 0)) + ' ' +
        r1(sx(pw[1][0] + 20, pw[1][1] + 4)) + ',' + r1(sy(pw[1][0] + 20, pw[1][1] + 4, 0)) + ' ' + r1(sx(pw[0][0] + 20, pw[0][1] + 4)) + ',' + r1(sy(pw[0][0] + 20, pw[0][1] + 4, 0)));
      // cursor: attached to the current target, arcs between targets
      var pos = REST, hopT = 0, clickAt = -1, clickPos = null;
      for (k = 0; k < hops.length; k++) {
        var h = hops[k], from = target((k + 3) % 4), to = target(k);
        if (u < h[0]) { pos = from; break; }
        if (u <= h[1]) {
          var e = easeInOut(seg(u, h[0], h[1]));
          pos = [lerp(from[0], to[0], e), lerp(from[1], to[1], e), lerp(from[2], to[2], e) + 46 * Math.sin(Math.PI * e)];
          hopT = 1; break;
        }
        pos = to;
        if (k < 3 && u - h[1] < 0.06) { clickAt = (u - h[1]) / 0.06; clickPos = to; }
      }
      cur.at(pos[0], pos[1], pos[2]);
      cur.yaw = Math.PI / 4 + TAU / 4 * u * 4;
      cur.kz = clickAt >= 0 ? 1 - 0.4 * bump(clickAt * 2) : (hopT ? 1.12 : 1);
      cur.update();
      isoEllipse(curSh, pos[0], pos[1], 0, 7);
      opac(curSh, 0.8 - pos[2] / 130);
      show(ring, clickAt >= 0);
      if (clickAt >= 0) {
        isoEllipse(ring, clickPos[0], clickPos[1], clickPos[2], 6 + 24 * easeOut(clickAt));
        opac(ring, 1 - clickAt);
      }
    };
  };

  /* ======================= controller ======================= */
  var scenes = {}, active = null, activeName = '';
  var clock = 0, last = 0, raf = 0, pageVisible = !document.hidden;
  // Only these scenes are reachable. The ui-ux / 3d builders stay in the file
  // but are never built (their categories were retired from the site).
  var REACHABLE = { 'default': 1, 'architecture': 1, 'ai': 1, 'vr-ar': 1 };
  function sceneName(name) { return (BUILD[name] && HAS.call(REACHABLE, name)) ? name : 'default'; }

  function build(name) {
    if (scenes[name]) return scenes[name];
    var host = stage.querySelector('.hm-scene[data-scene="' + name + '"]');
    if (!host || !BUILD[name]) return null;
    while (host.firstChild) host.removeChild(host.firstChild);
    var sc = new Scene(host, name);
    // builders assign sc.ks / sc.oy first (setters also move KS / OY), so
    // static geometry projected during the build uses the right camera
    BUILD[name](sc);
    host.appendChild(sc.svg);
    scenes[name] = sc;
    return sc;
  }
  function frameTime() { return clock; }
  function activate(name) {
    name = sceneName(name);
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
      if (!HAS.call(scenes, k)) continue;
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
      name = sceneName(name);
      if (stage.getAttribute('data-motion') !== name) stage.setAttribute('data-motion', name);
      activate(name);
    },
    refresh: redrawAll
  };
})();
