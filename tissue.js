// Tissue engine: every organ is a closed, lit surface. A "part" is { G: [mesh...] }, where a
// mesh is { pos, sh, idx, nor } (flat arrays; sh = shade per vertex, optional rgb for the mesh).
import * as THREE from "three";

const V3 = THREE.Vector3;
let seed = 86;
export const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
export const clamp01 = (v) => Math.min(1, Math.max(0, v));
export const lerp = (a, b, k) => a + (b - a) * k;
export const randDir = () => {
  const u = rnd() * 2 - 1, t = rnd() * Math.PI * 2, s = Math.sqrt(1 - u * u);
  return [s * Math.cos(t), u, s * Math.sin(t)];
};
export const inEllipsoid = (p, c, r, k = 1) =>
  ((p[0] - c[0]) / r[0]) ** 2 + ((p[1] - c[1]) / r[1]) ** 2 + ((p[2] - c[2]) / r[2]) ** 2 < k;

// Gyri and sulci: equal-wavelength waves in many directions add up to a winding labyrinth,
// and the narrow valleys where the sum crosses zero are the sulci
const WAVES = Array.from({ length: 9 }, () => [...randDir(), rnd() * Math.PI * 2]);
export const gyri = (d) => {
  let f = 0;
  for (const [x, y, z, ph] of WAVES) f += Math.cos(15 * (x * d[0] + y * d[1] + z * d[2] * 1.5) + ph);
  return Math.min(1, (Math.abs(f) / 2.4) ** 0.55);
};

/* ---------------- Mesh builders ---------------- */

function normals(m) {
  const { pos, idx } = m, nor = new Array(pos.length).fill(0);
  for (let i = 0; i < idx.length; i += 3) {
    const a = idx[i] * 3, b = idx[i + 1] * 3, c = idx[i + 2] * 3;
    const ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2];
    const vx = pos[c] - pos[a], vy = pos[c + 1] - pos[a + 1], vz = pos[c + 2] - pos[a + 2];
    const n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
    for (const v of [a, b, c]) for (let k = 0; k < 3; k++) nor[v + k] += n[k];
  }
  return nor;
}

// Make every triangle face the same way as its vertex normals
function orient(m) {
  const { pos, idx, nor } = m;
  for (let i = 0; i < idx.length; i += 3) {
    const [a, b, c] = [idx[i] * 3, idx[i + 1] * 3, idx[i + 2] * 3];
    const u = [0, 1, 2].map((k) => pos[b + k] - pos[a + k]), v = [0, 1, 2].map((k) => pos[c + k] - pos[a + k]);
    const d = (u[1] * v[2] - u[2] * v[1]) * nor[a] + (u[2] * v[0] - u[0] * v[2]) * nor[a + 1] + (u[0] * v[1] - u[1] * v[0]) * nor[a + 2];
    if (d < 0) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]];
  }
  return m;
}

// rows × cols grid that wraps around the columns; at(i / rows, j / cols) → [point, shade]
export function gridMesh(rows, cols, at, { wrap = true, poles = false, keep } = {}) {
  const pos = [], sh = [], idx = [], w = wrap ? cols : cols + 1;
  for (let i = 0; i <= rows; i++) for (let j = 0; j < w; j++) {
    const [p, s] = at(i / rows, j / cols);
    pos.push(p[0], p[1], p[2]);
    sh.push(s);
  }
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
    const a = i * w + j, b = i * w + ((j + 1) % w), c = a + w, d = b + w;
    idx.push(a, b, c, b, d, c);
  }
  const m = { pos, sh, idx };
  m.nor = normals(m);
  if (poles) for (const row of [0, rows]) {
    const n = [0, 0, 0];
    for (let j = 0; j < w; j++) for (let k = 0; k < 3; k++) n[k] += m.nor[(row * w + j) * 3 + k];
    for (let j = 0; j < w; j++) for (let k = 0; k < 3; k++) m.nor[(row * w + j) * 3 + k] = n[k];
  }
  return keep ? splitMesh(m, (p) => (keep(p) ? "in" : null)).in || { pos: [], sh: [], idx: [], nor: [] } : m;
}

// Cut one surface into named pieces that keep the original smooth normals
export function splitMesh(m, classify) {
  const out = {};
  for (let i = 0; i < m.idx.length; i += 3) {
    const t = [m.idx[i], m.idx[i + 1], m.idx[i + 2]];
    const key = classify([0, 1, 2].map((k) => (m.pos[t[0] * 3 + k] + m.pos[t[1] * 3 + k] + m.pos[t[2] * 3 + k]) / 3));
    if (!key) continue;
    const o = (out[key] ??= { pos: [], sh: [], idx: [], nor: [], map: new Map() });
    for (const v of t) {
      if (!o.map.has(v)) {
        o.map.set(v, o.sh.length);
        o.sh.push(m.sh[v]);
        for (let k = 0; k < 3; k++) { o.pos.push(m.pos[v * 3 + k]); o.nor.push(m.nor[v * 3 + k]); }
      }
      o.idx.push(o.map.get(v));
    }
  }
  return out;
}

const res = (n, lo, hi) => Math.round(Math.min(hi, Math.max(lo, Math.sqrt(n) * 1.5)));
const dirAt = (u, v) => { const a = u * Math.PI, b = v * Math.PI * 2; return [Math.sin(a) * Math.cos(b), Math.cos(a), -Math.sin(a) * Math.sin(b)]; };

export function ellipsoidSurface(n, c, r, { noise = 0, folia = 0, taper = 0, axis = "y", keep, warp } = {}) {
  const q = res(n, 14, noise > 0.03 ? 230 : 110);
  return { G: [gridMesh(q, Math.round(q * 1.4), (u, v) => {
    const e = dirAt(u, v), d = axis === "z" ? [e[0], e[2], e[1]] : e; // poles along z give clean cuts across z
    let k = 1, s = 1;
    if (noise) { const h = gyri(d); k = 1 + noise * 1.5 * (h - 0.75); s = noise > 0.03 ? 0.5 + 0.5 * h : 0.85 + 0.15 * h; }
    if (folia) { const h = Math.abs(Math.sin(folia * 0.5 * d[1] + 1.5 * Math.sin(4 * d[0]))) ** 0.5; k = 1 + 0.05 * (h - 0.7); s = 0.5 + 0.5 * h; }
    const tk = taper && d[1] < 0 ? 1 + taper * d[1] : 1;
    const p = [c[0] + r[0] * d[0] * k * tk, c[1] + r[1] * d[1] * k, c[2] + r[2] * d[2] * k * tk];
    return [warp ? warp(p, d) : p, s];
  }, { poles: true, keep: keep && ((p) => keep(p, new V3((p[0] - c[0]) / r[0], (p[1] - c[1]) / r[1], (p[2] - c[2]) / r[2]).normalize().toArray())) })] };
}

// Solid body. With keep(), each direction is shortened until it fits, so the shape stays closed.
export function ellipsoidVolume(n, c, r, keep) {
  const q = n < 100 ? 8 : res(n, 14, 60);
  return { G: [gridMesh(q, Math.round(q * 1.4), (u, v) => {
    const d = dirAt(u, v), at = (k) => [c[0] + r[0] * d[0] * k, c[1] + r[1] * d[1] * k, c[2] + r[2] * d[2] * k];
    let k = 1;
    if (keep && !keep(at(1))) { let lo = 0, hi = 1; for (let i = 0; i < 12; i++) { const mid = (lo + hi) / 2; if (keep(at(mid))) lo = mid; else hi = mid; } k = lo; }
    return [at(k), 1];
  }, { poles: true })] };
}

// Capped tube along curve(t) with a parallel-transported frame, so it never twists
export function tube(n, curve, radius) {
  const L = Math.round(Math.min(420, Math.max(10, n / 8))), R = n < 130 ? 7 : n < 400 ? 10 : 18;
  const C = [], N1 = [], N2 = [];
  let n1 = null;
  for (let i = 0; i <= L; i++) {
    const t = i / L, p = new V3(...curve(t));
    const tan = new V3(...curve(Math.min(1, t + 0.004))).sub(new V3(...curve(Math.max(0, t - 0.004)))).normalize();
    if (!n1) n1 = new V3().crossVectors(tan, Math.abs(tan.y) > 0.9 ? new V3(1, 0, 0) : new V3(0, 1, 0));
    n1.addScaledVector(tan, -n1.dot(tan)).normalize();
    C.push(p); N1.push(n1.clone()); N2.push(new V3().crossVectors(tan, n1));
  }
  return { G: [gridMesh(L + 2, R, (u, v) => {
    const row = Math.round(u * (L + 2)), i = Math.min(L, Math.max(0, row - 1));
    const rr = row === 0 || row === L + 2 ? 0 : radius(i / L), a = -v * Math.PI * 2;
    const p = C[i].clone().addScaledVector(N1[i], Math.cos(a) * rr).addScaledVector(N2[i], Math.sin(a) * rr);
    return [[p.x, p.y, p.z], 1];
  }, { poles: true })] };
}

// Small spheres at given points (vesicles, spines, myosin heads)
export function beads(P, r, q = 5) {
  const pos = [], sh = [], idx = [], nor = [], w = q + 2;
  for (let i = 0; i < P.length; i += 3) {
    const base = sh.length;
    for (let a = 0; a <= q; a++) for (let b = 0; b < w; b++) {
      const d = dirAt(a / q, b / w), v = base + a * w + b, e = base + a * w + ((b + 1) % w);
      for (let k = 0; k < 3; k++) { pos.push(P[i + k] + d[k] * r); nor.push(d[k]); }
      sh.push(1);
      if (a < q) idx.push(v, e, v + w, e, e + w, v + w);
    }
  }
  return { G: [orient({ pos, sh, idx, nor })], per: (q + 1) * w };
}

export const crv = (pts) => {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => new V3(...p)));
  const f = (t) => c.getPoint(clamp01(t)).toArray();
  f.length3 = c.getLength();
  return f;
};
export const line = (a, b) => (t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
export const tubeLen = (curve, perUnit) => Math.max(40, Math.round((curve.length3 || 1) * perUnit));

// Heart valve: fibrous ring plus curved leaflets that nearly meet in the middle
export function valve(n, c, normal, R, leaflets) {
  const nn = new V3(...normal).normalize(), u = new V3().crossVectors(nn, Math.abs(nn.y) > 0.9 ? new V3(1, 0, 0) : new V3(0, 1, 0)).normalize();
  const w = new V3().crossVectors(nn, u), at = (a, r, h) => new V3(...c).addScaledVector(u, Math.cos(a) * r).addScaledVector(w, Math.sin(a) * r).addScaledVector(nn, h).toArray();
  const G = tube(700, (t) => at(t * Math.PI * 2, R, 0), () => 0.013).G;
  for (let k = 0; k < leaflets; k++) {
    const a0 = (k / leaflets) * Math.PI * 2, da = (Math.PI * 2) / leaflets;
    G.push(gridMesh(12, 16, (s, v) => {
      const edge = Math.abs(v - 0.5) * 2; // leaflets are longest in their middle
      return [at(a0 + da * (0.02 + 0.96 * v), R * (1 - s * (0.94 - 0.1 * edge)), -0.05 * Math.sin(s * Math.PI * 0.6) * (1 - edge ** 4)), 1 - 0.2 * s];
    }, { wrap: false }));
  }
  return { G };
}

export function tree(start, dir, len, radius, depth, maxDepth, kids, out, spineOut, inside) {
  // inside(p) → null when p fits, else a point to steer back toward
  let end = start.clone().addScaledVector(dir, len);
  for (let i = 0, c; inside && i < 8 && (c = inside(end)); i++) {
    dir = dir.clone().lerp(new V3(...c).sub(start).normalize(), 0.4).normalize();
    len *= 0.93;
    end = start.clone().addScaledVector(dir, len);
  }
  const mid = start.clone().lerp(end, 0.5).add(new V3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).multiplyScalar(len * 0.25));
  const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
  const taper = depth === maxDepth ? 0.7 : 0.36; // meet the children at their own radius
  out.push(tube(Math.max(70, 200 * len), (t) => curve.getPoint(t).toArray(), (t) => radius * (1 - taper * t)));
  if (spineOut && depth >= 1) {
    const P = [];
    for (let i = 0; i < 26 * len; i++) {
      const p = curve.getPoint(rnd()), o = new V3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize().multiplyScalar(radius + 0.012);
      P.push(p.x + o.x, p.y + o.y, p.z + o.z);
    }
    spineOut.push(beads(P, 0.02, 4));
  }
  if (depth < maxDepth) for (let i = 0; i < (depth === 0 ? kids + 1 : kids); i++) {
    const nd = dir.clone().add(new V3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).multiplyScalar(1.1)).normalize();
    tree(end, nd, len * 0.68, radius * 0.64, depth + 1, maxDepth, kids, out, spineOut, inside);
  }
}

export const merge = (...parts) => ({ G: parts.flatMap((p) => p.G) });
export const mirrorX = (part) => ({ G: part.G.map((m) => {
  const flip = (a) => a.map((v, i) => (i % 3 === 0 ? -v : v)), idx = m.idx.slice();
  for (let i = 0; i < idx.length; i += 3) [idx[i], idx[i + 1]] = [idx[i + 1], idx[i]];
  return { ...m, pos: flip(m.pos), nor: flip(m.nor), idx };
}) });
export const both = (part) => merge(part, mirrorX(part));
export const tint = (part, hex) => { const c = new THREE.Color(hex); return { G: part.G.map((m) => ({ ...m, rgb: [c.r, c.g, c.b] })) }; };

// One BufferGeometry from all meshes of a part
export function toGeometry(part) {
  let nv = 0, ni = 0;
  for (const m of part.G) { nv += m.sh.length; ni += m.idx.length; }
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), col = new Uint8Array(nv * 3), idx = new Uint32Array(ni);
  let v = 0, t = 0;
  for (const m of part.G) {
    pos.set(m.pos, v * 3);
    nor.set(m.nor, v * 3);
    for (let i = 0; i < m.sh.length; i++) for (let k = 0; k < 3; k++) col[(v + i) * 3 + k] = 255 * clamp01(m.sh[i] * (m.rgb ? m.rgb[k] : 1));
    for (let i = 0; i < m.idx.length; i++) idx[t++] = m.idx[i] + v;
    v += m.sh.length;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
  g.setAttribute("color", new THREE.BufferAttribute(col, 3, true));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.normalizeNormals();
  return g;
}

/* ---------------- Wet tissue material ---------------- */

// Solid tissue writes depth; see-through tissue blends
export function setOpacity(mat, o) {
  const clear = o < 0.97;
  if (mat.transparent !== clear) { mat.transparent = clear; mat.needsUpdate = true; }
  mat.depthWrite = !clear;
  mat.opacity = o;
}
// Fine surface relief and colour mottling come from 3D noise, so no texture files are needed
export function tissueMaterial({ color = 0xc98a80, opacity = 1, scale = 26, relief = 0.28, wet = 0.5, planes = [], fibre = 0, veins = 0 } = {}) {
  const mat = new THREE.MeshPhysicalMaterial({
    color, vertexColors: true, roughness: 0.52, clearcoat: wet, clearcoatRoughness: 0.32, side: THREE.DoubleSide, clippingPlanes: planes,
  });
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uScale = { value: scale };
    sh.uniforms.uRelief = { value: relief };
    sh.uniforms.uFibre = { value: fibre ? 1 : 0 };
    sh.uniforms.uAxis = { value: fibre === "x" ? new V3(0.12, 3.2, 3.2) : new V3(3.2, 0.12, 3.2) };
    sh.uniforms.uVeins = { value: veins };
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vObj;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvObj = position;");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", `#include <common>
        varying vec3 vObj; uniform float uScale; uniform float uRelief; uniform float uFibre; uniform float uVeins; uniform vec3 uAxis;
        float h3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }`)
      .replace("#include <color_fragment>", `#include <color_fragment>
diffuseColor.rgb *= 0.8 + 0.28 * n3(vObj * uScale * 0.3) + 0.12 * n3(vObj * uScale * 1.7);
        if (uFibre > 0.5) { float s = n3(vObj * uScale * uAxis); diffuseColor.rgb *= 0.74 + 0.5 * s; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.78, 0.55, 0.48), 0.22 * smoothstep(0.72, 0.95, s)); }
        if (uVeins > 0.0) { vec3 w = vObj * uScale * 0.2, d = vec3(n3(w * 1.7), n3(w * 1.7 + 9.0), n3(w * 1.7 + 21.0));
          float a = 1.0 - abs(2.0 * n3(w + d) - 1.0), b = 1.0 - abs(2.0 * n3(w * 2.6 + d * 1.5) - 1.0);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.7, 0.28, 0.3), uVeins * max(smoothstep(0.93, 0.995, a), 0.6 * smoothstep(0.93, 0.995, b))); }`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
        { vec3 q = vObj * uScale * mix(vec3(1.0), uAxis, uFibre); float n0 = n3(q);
          normal = normalize(normal - uRelief * (vec3(n3(q + vec3(0.35,0,0)), n3(q + vec3(0,0.35,0)), n3(q + vec3(0,0,0.35))) - n0)); }`);
  };
  setOpacity(mat, opacity);
  return mat;
}

// Surface of a left-right symmetric distance field (field(|x|, y, z) < 0 is inside), as a smooth mesh
export function surfaceNet(field, h, o, size, shade) {
  const [nx, ny, nz] = size;
  const D = new Float32Array(nx * ny * nz), at = (i, j, k) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const d = (D[at(i, j, k)] = field(Math.abs(o[0] + i * h), o[1] + j * h, o[2] + k * h));
    if (i > 2) for (let n = Math.floor(Math.abs(d) / (1.5 * h)) - 1; n > 0 && i < nx - 1; n--) D[at(++i, j, k)] = d; // far from the skin: same sign, skip ahead
  }
  const pos = [], sh = [], idx = [], id = new Int32Array(D.length).fill(-1);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let n = 0; const s = [0, 0, 0], v = [];
    for (let c = 0; c < 8; c++) v.push(D[at(i + (c & 1), j + ((c >> 1) & 1), k + (c >> 2))]);
    for (let c = 0; c < 8; c++) for (const b of [1, 2, 4]) if (!(c & b) && v[c] < 0 !== v[c | b] < 0) {
      const t = v[c] / (v[c] - v[c | b]);
      s[0] += (c & 1) + (b === 1 ? t : 0); s[1] += ((c >> 1) & 1) + (b === 2 ? t : 0); s[2] += (c >> 2) + (b === 4 ? t : 0); n++;
    }
    if (!n) continue;
    id[at(i, j, k)] = sh.length; sh.push(1);
    pos.push(o[0] + (i + s[0] / n) * h, o[1] + (j + s[1] / n) * h, o[2] + (k + s[2] / n) * h);
  }
  const quad = (a, b, c, d, flip) => { if (Math.min(a, b, c, d) < 0) return; if (flip) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const a = D[at(i, j, k)] < 0;
    if (a !== D[at(i + 1, j, k)] < 0) quad(id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j - 1, k)], id[at(i, j, k)], !a);
    if (a !== D[at(i, j + 1, k)] < 0) quad(id[at(i - 1, j, k - 1)], id[at(i, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k)], a);
    if (a !== D[at(i, j, k + 1)] < 0) quad(id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i - 1, j, k)], id[at(i, j, k)], !a);
  }
  const nor = new Array(pos.length), F = (a, b, c) => field(Math.abs(a), b, c), e = h * 0.3;
  for (let i = 0; i < pos.length; i += 3) { // exact normals from the field gradient
    const [x, y, z] = [pos[i], pos[i + 1], pos[i + 2]];
    nor[i] = F(x + e, y, z) - F(x - e, y, z); nor[i + 1] = F(x, y + e, z) - F(x, y - e, z); nor[i + 2] = F(x, y, z + e) - F(x, y, z - e);
  }
  const half = splitMesh(orient({ pos, sh, idx, nor }), (p) => (p[0] > -h * 0.6 ? "h" : null)).h;
  for (let i = 0; i < half.pos.length; i += 3) if (half.pos[i] < h * 0.6) { half.pos[i] = 0; half.nor[i] = 0; }
  if (shade) for (let i = 0; i < half.sh.length; i++) half.sh[i] = shade(half.pos[i * 3], half.pos[i * 3 + 1], half.pos[i * 3 + 2]);
  return both({ G: [half] });
}

/* ---------------- Human body: smooth-blended volumes → one skin surface ---------------- */

let bodyCache = null;
export function humanBody() {
  if (bodyCache) return bodyCache;
  const prims = []; // left half only (x ≥ 0); mirrored afterwards
  const E = (c, r, k = 0.045) => prims.push((x, y, z) => { const l = Math.hypot((x - c[0]) / r[0], (y - c[1]) / r[1], (z - c[2]) / r[2]); return [(l - 1) * Math.min(...r) * (l > 1 ? 1.15 : 1), k]; });
  const K = (a, b, ra, rb, k = 0.04) => {
    const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = e[0] ** 2 + e[1] ** 2 + e[2] ** 2;
    prims.push((x, y, z) => { const t = clamp01(((x - a[0]) * e[0] + (y - a[1]) * e[1] + (z - a[2]) * e[2]) / L); return [Math.hypot(x - a[0] - e[0] * t, y - a[1] - e[1] * t, z - a[2] - e[2] * t) - lerp(ra, rb, t), k]; });
  };
  E([0, 1.32, -0.01], [0.13, 0.165, 0.16]); E([0, 1.2, 0.045], [0.088, 0.1, 0.095]); E([0, 1.125, 0.09], [0.035, 0.025, 0.03], 0.03);
  K([0, 1.3, 0.145], [0, 1.238, 0.172], 0.011, 0.019, 0.016); E([0.055, 1.325, 0.125], [0.04, 0.012, 0.02], 0.02); E([0.06, 1.24, 0.1], [0.035, 0.025, 0.03], 0.03);
  E([0, 1.19, 0.137], [0.032, 0.012, 0.012], 0.012); E([0.133, 1.28, -0.01], [0.014, 0.042, 0.026], 0.012);
  K([0, 1.15, -0.02], [0, 0.95, -0.03], 0.07, 0.085); K([0.04, 1.0, -0.05], [0.29, 0.9, -0.03], 0.05, 0.06);
  E([0, 0.7, -0.005], [0.265, 0.27, 0.145]); E([0.12, 0.745, 0.09], [0.12, 0.085, 0.06]); E([0.19, 0.55, -0.06], [0.1, 0.2, 0.09]);
  E([0, 0.34, 0.0], [0.205, 0.3, 0.128]); E([0, 0.0, -0.01], [0.225, 0.19, 0.138]); E([0.1, -0.1, -0.07], [0.11, 0.12, 0.095]);
  E([0.335, 0.87, -0.01], [0.085, 0.09, 0.085]); K([0.35, 0.82, -0.01], [0.395, 0.42, -0.015], 0.064, 0.048); E([0.375, 0.64, 0.02], [0.05, 0.13, 0.05], 0.03);
  K([0.398, 0.4, -0.01], [0.455, -0.07, 0.035], 0.05, 0.029); E([0.41, 0.28, 0.0], [0.052, 0.11, 0.05], 0.03);
  E([0.468, -0.15, 0.045], [0.021, 0.06, 0.042], 0.025);
  for (let f = 0; f < 4; f++) K([0.472, -0.19, 0.016 + f * 0.0215], [0.46, -0.275 - 0.012 * [0, 1, 1.4, 0.8][f] + (f === 0 ? 0.014 : 0), 0.02 + f * 0.0215], 0.0115, 0.0095, 0.006);
  K([0.458, -0.12, 0.08], [0.438, -0.2, 0.108], 0.015, 0.0115, 0.014);
  K([0.125, -0.12, 0], [0.13, -0.84, 0.005], 0.118, 0.063); E([0.14, -0.42, 0.04], [0.085, 0.26, 0.075]); E([0.13, -0.88, 0.02], [0.056, 0.07, 0.055], 0.03);
  K([0.13, -0.9, 0], [0.13, -1.4, -0.02], 0.056, 0.033); E([0.135, -1.07, -0.035], [0.057, 0.17, 0.053], 0.03);
  K([0.13, -1.452, -0.045], [0.148, -1.468, 0.12], 0.036, 0.026, 0.03); E([0.145, -1.47, 0.13], [0.05, 0.02, 0.05], 0.02);

  const field = (x, y, z) => { let d = 9; for (const f of prims) { const [e, k] = f(x, y, z); const h = Math.max(k - Math.abs(d - e), 0) / k; d = Math.min(d, e) - h * h * k * 0.25; } return d; };
  const h = 0.0135;
  return (bodyCache = surfaceNet(field, h, [-2 * h, -1.52, -0.25], [Math.ceil(0.57 / h) + 2, Math.ceil(3.05 / h), Math.ceil(0.5 / h)]));
}
