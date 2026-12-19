export function createWash(canvas, ctx) {
  let w, h, pixels, f, g, k, paper, cr, cg, cb;
  let seed = 12651;

  function next() {
    seed = Math.imul(1664525, seed) + 1013904223 >>> 0;
    return seed / 4294967296;
  }
  const tile = Float32Array.from({ length: 65536 }, () => next() * 2 - 1);

  function noise(x, y) {
    let ix = Math.floor(x), iy = Math.floor(y), u = x - ix, v = y - iy;
    u *= u * (3 - 2 * u);
    v *= v * (3 - 2 * v);
    let x0 = ix & 255, x1 = ix + 1 & 255, y0 = (iy & 255) << 8, y1 = (iy + 1 & 255) << 8;
    return (1 - v) * ((1 - u) * tile[x0 + y0] + u * tile[x1 + y0]) + v * ((1 - u) * tile[x0 + y1] + u * tile[x1 + y1]);
  }

  function field(x, y) {
    let s = 0, weight = 0.55;
    for (let i = 0; i < 7; i++) {
      s += weight * noise(x, y);
      const t = x * 1.69 + y * 1.19 + 18;
      y = y * 1.69 - x * 1.19 + 25;
      x = t;
      weight *= 0.66;
    }
    return s;
  }
  const clamp = (t) => Math.min(1, Math.max(0, t));

  // Cache grain and turbulence at a bounded resolution, even on high-DPI screens.
  function resize(innerWidth, innerHeight) {
    const scale = Math.min(1, Math.sqrt(265e3 / (innerWidth * innerHeight)));
    w = canvas.width = Math.round(innerWidth * scale);
    h = canvas.height = Math.round(innerHeight * scale);
    pixels = ctx.createImageData(w, h);
    [f, g, k, paper, cr, cg, cb] = Array.from({ length: 7 }, () => new Float32Array(w * h));
    const D = Math.min(w, h);
    for (let i = 0, j = 0; i < w * h; i++, j += 4) {
      pixels.data[j] = 252;
      pixels.data[j + 1] = 249;
      pixels.data[j + 2] = 243;
      pixels.data[j + 3] = 255;
      let x = i % w, y = i / w | 0, a = x / D, b = y / D;
      const dx = noise(4 * a, 4 * b), dy = noise(4 * a + 17, 4 * b + 28);
      f[i] = field(a * 4.9 + dx * 0.46 + 73, b * 5.25 + dy * 0.5 + 26);
      g[i] = field(a * 6.8 + dy * 0.49 + 31, b * 7.2 + dx * 0.48 + 5);
      k[i] = field(a * 15 + dx + 9, b * 16 + dy + 1);
      paper[i] = next() * 0.68 + noise(x * 0.26, y * 0.26) * 0.28;
    }
  }

  // A new sequence of overlapping strokes for each visit.
  const runSeed = Math.floor(Math.random() * 4294967296);

  function knot(id, n) {
    let x = (runSeed ^ Math.imul(id + 33, 2654435761) ^ Math.imul(n + 37, 1373977769)) >>> 0;
    x = Math.imul(x ^ x >>> 16, 2146121005);
    x = Math.imul(x ^ x >>> 15, 2221713035);
    return 2 * ((x ^ x >>> 16) >>> 0) / 4294967296 - 1;
  }

  function wander(id, t) {
    const i = Math.floor(t), f2 = t - i;
    const a = knot(id, i - 1), b = knot(id, i), c = knot(id, i + 1), d = knot(id, i + 2);
    return b + 0.5 * f2 * (c - a + f2 * (2 * a - 5 * b + 4 * c - d + f2 * (3 * (b - c) + d - a)));
  }

  function ease(x) {
    x = clamp(x);
    return x * x * (3 - 2 * x);
  }
  const colors = [[78, 44, 6], [39, 56, 11], [7, 41, 66], [55, 14, 32], [16, 47, 32], [47, 44, 5]];
  // Lay down and lift successive translucent strokes. A stroke has a curved
  // centerline and a trailing dry edge. The paper grain is shared between them.

  function draw(seconds) {
    const data = pixels.data, unit = Math.sqrt(w * h), phone = w < h * 0.88;
    cr.fill(0);
    cg.fill(0);
    cb.fill(0);
    for (let l = 0; l < 5; l++) {
      const period = [17, 13.5, 19, 14.8, 21][l];
      const time = seconds / period + [0.35, 0.74, 0.17, 0.55, 0.92][l];
      const n = Math.floor(time), t = time - n, idx = n * 19 + l * 247;
      const r = (k2) => knot(idx + k2, 13 + l);
      const alpha = ease(t * 4.8) * ease((1 - t) * 4.7);
      const length = (0.38 + 0.085 * r(0)) * (phone ? 0.84 : 1) * unit;
      const wide = (0.131 + 0.026 * r(1)) * (phone ? 0.8 : 1) * unit;
      const side = (n + l) % 2 === 0 ? 1 : -1;
      const dir = side * (2 * t - 1);
      const sway = wander(idx + 40, seconds * 0.16);
      const hx = [0.27, 0.68, 0.86, 0.2, 0.56][l], hy = [0.32, 0.17, 0.65, 0.78, 0.64][l];
      const dx = 0.23 * r(2), dy = 0.2 * r(3);
      const cx = w * (hx + dx + dir * (0.24 + 0.06 * r(4)) + 0.048 * sway);
      const cy = h * (hy + dy + dir * (0.27 * r(5)) + 0.115 * wander(idx + 61, seconds * 0.113));
      const angle = (l % 2 ? -0.44 : 0.3) + 0.61 * r(6) + 0.28 * dir * r(3) + (phone ? 0.68 : 0);
      const co = Math.cos(angle), si = Math.sin(angle);
      const bow = r(7) * 0.64, shape = 0.66 * r(8), rise = 0.28 * wander(idx + 20, seconds * 0.15);
      const ex = length * Math.abs(co) * 1.22 + wide * Math.abs(si) * 2.25;
      const ey = length * Math.abs(si) * 1.22 + wide * Math.abs(co) * 2.25;
      const x0 = Math.max(0, Math.floor(cx - ex)), x1 = Math.min(w, Math.ceil(cx + ex));
      const y0 = Math.max(0, Math.floor(cy - ey)), y1 = Math.min(h, Math.ceil(cy + ey));
      const tone = colors[(l * 2 + (l >= 3 ? 1 : 0) + n * 5) % colors.length];
      const tail = colors[(l * 2 + (l >= 3 ? 1 : 0) + n * 5 + 2) % colors.length];
      const wet = (0.97 + 0.13 * r(11)) * alpha;
      for (let y = y0; y < y1; y++) {
        let u = ((x0 - cx) * co + (y - cy) * si) / length, v = ((y - cy) * co - (x0 - cx) * si) / wide;
        for (let x = x0, i = y * w + x; x < x1; x++, i++, u += co / length, v -= si / wide) {
          if (Math.abs(u) > 1.2) continue;
          const m = f[i], p = g[i], q = k[i];
          const a = u + 0.105 * m + 0.063 * p + 0.037 * q;
          const b = v - bow * (2 * a * a - 0.7) - shape * a - rise + 0.34 * m + 0.24 * p + 0.102 * q;
          const taper = ease((1.14 - Math.abs(a)) * 2.05);
          const d = 1 - 0.57 * a * a - Math.abs(b) + 0.19 * p + 0.11 * q + 0.07 * (paper[i] - 0.35);
          if (d < -0.45 || taper === 0) continue;
          const rim = ease(1 - Math.abs(d - 0.08) * 5);
          const bleed = ease((d + 0.45) * 1.24);
          const dry = ease(d + 0.16);
          const wash = taper * wet * (0.6 * bleed + 0.19 * rim + 0.21 * dry) * (0.89 + 0.18 * q + 0.12 * m + 0.18 * p + 0.19 * paper[i]);
          const blend = 0.86 * ease(0.46 + 0.76 * a + 0.28 * b + 0.18 * m + 0.15 * sway);
          cr[i] += wash * (tone[0] + blend * (tail[0] - tone[0]));
          cg[i] += wash * (tone[1] + blend * (tail[1] - tone[1]));
          cb[i] += wash * (tone[2] + blend * (tail[2] - tone[2]));
        }
      }
    }
    for (let i = 0, j = 0; i < w * h; i++, j += 4) {
      const depth = Math.max(cr[i], cg[i], cb[i]);
      const a = depth < 54 ? 1 : (54 + (depth - 54) * 31 / (depth - 23)) / depth;
      data[j] = 252 - a * cr[i];
      data[j + 1] = 249 - a * cg[i];
      data[j + 2] = 243 - a * cb[i];
    }
    ctx.putImageData(pixels, 0, 0);
  }
  return { resize, draw };
}
