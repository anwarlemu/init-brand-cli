// registry/lib/pulse.ts
var TONES = 32;
var REACH = 150;
var NEAR = 13;
var RISES = 0.07;
var FALLS = 0.55;
var clamp = (v) => v < 0 ? 0 : v > 1 ? 1 : v;
var smooth = (v) => {
  const u = clamp(v);
  return u * u * (3 - 2 * u);
};
var mix = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);
function parseRgb(text) {
  const v = text.trim();
  if (v.startsWith("#")) {
    const h = v.length === 4 ? [...v.slice(1)].map((c) => c + c).join("") : v.slice(1);
    return [0, 2, 4].map((i) => Number.parseInt(h.slice(i, i + 2), 16));
  }
  const n = (v.match(/[\d.]+/g) ?? ["0", "0", "0"]).slice(0, 3).map(Number);
  return [n[0] ?? 0, n[1] ?? 0, n[2] ?? 0];
}
var pulseLine = (n, gap = 1, more = {}) => ({ x: new Float32Array(n), y: new Float32Array(n), light: new Float32Array(n), hue: new Float32Array(n), gap, lit: 0, spot: 0, moved: false, time: 0, ...more });
var pulseRamp = (lit) => Array.from({ length: TONES + 1 }, (_, i) => {
  const at = 2 * i / TONES, k = at < 1 ? 0 : 1;
  return mix(lit[k], lit[k + 1], at - k).map(Math.round).join(",");
});
function nearest(t, x, y) {
  const n = t.x.length;
  let best = Infinity, at = 0;
  for (let i = 0; i < n; i++) {
    const far2 = (t.x[i] - x) ** 2 + (t.y[i] - y) ** 2;
    if (far2 < best) {
      best = far2;
      at = i;
    }
  }
  let far = Infinity, spot = at, gap = t.gap;
  for (let i = at - 1; i <= at; i++) {
    let a = i, b = i + 1;
    if (t.shut) {
      a = (a + n) % n;
      b %= n;
    } else if (a < 0 || b > n - 1) continue;
    const ax = t.x[a], ay = t.y[a], ex = t.x[b] - ax, ey = t.y[b] - ay, long = ex * ex + ey * ey || 1e-6;
    const u = clamp(((x - ax) * ex + (y - ay) * ey) / long);
    const off = Math.hypot(x - ax - ex * u, y - ay - ey * u);
    if (off < far) {
      far = off;
      spot = a + u;
      gap = Math.max(Math.sqrt(long), 0.01);
    }
  }
  return { far, spot, gap };
}
function runPulse(lines, x, y, on, dt, scale = 1) {
  const h = dt / 1e3;
  let any = false;
  for (const t of lines) {
    if (!on && !t.moved) continue;
    let near = 0;
    if (on) {
      const spot = nearest(t, x, y), far = spot.far / scale;
      if (!t.moved && far > REACH) continue;
      near = smooth(1.15 - far / NEAR);
      if (near > 0) {
        t.spot = spot.spot;
        t.gap = spot.gap / scale;
      }
    }
    t.lit += (near - t.lit) * (1 - Math.exp(-h / (near > t.lit ? RISES : FALLS)));
    if (t.lit > 8e-3) {
      t.moved = any = true;
      t.time += h;
      const n = t.x.length;
      for (let i = 0; i < n; i++) {
        const d = Math.abs(i - t.spot), s = (t.shut ? Math.min(d, n - d) : d) * t.gap;
        let u = (s - 300 * t.time) / 118;
        u = (u - Math.round(u)) * 118;
        t.light[i] = t.lit * Math.exp(-s / 480) * (0.16 + 0.84 * Math.exp(-(u * u) / 620));
        t.hue[i] = Math.min(1, s / 420);
      }
    } else if (t.moved) {
      t.moved = false;
      t.lit = 0;
      t.light.fill(0);
    }
  }
  return any;
}
function paintPulse(ctx, lines, rampAt, width = 1.1) {
  const lit = lines.filter((t) => t.moved);
  for (const [wide, part] of [[width + 6, 0.2], [width + 1.1, 1]]) for (const t of lit) for (let a = 0; a < t.x.length - 1; a += 8) {
    const b = Math.min(t.x.length - 1, a + 8);
    let most = 0;
    for (let i = a; i <= b; i++) most = Math.max(most, t.light[i] * (t.fade?.[i] ?? 1));
    if (most < 0.015) continue;
    const x = t.x[a], y = t.y[a], ex = t.x[b] - x, ey = t.y[b] - y, long = ex * ex + ey * ey || 1;
    const wash = ctx.createLinearGradient(x, y, x + ex, y + ey);
    let reach = 0;
    ctx.beginPath();
    for (let i = a; i <= b; i++) {
      reach = Math.max(reach, clamp(((t.x[i] - x) * ex + (t.y[i] - y) * ey) / long));
      wash.addColorStop(reach, `rgba(${rampAt(i)[Math.round(clamp(t.hue[i]) * TONES)]},${(Math.min(1, t.light[i] * (t.fade?.[i] ?? 1)) * part).toFixed(3)})`);
      ctx[i > a ? "lineTo" : "moveTo"](t.x[i], t.y[i]);
    }
    ctx.strokeStyle = wash;
    ctx.lineWidth = wide;
    ctx.stroke();
  }
}
var parentAcross = (el) => el.parentElement ?? (el.getRootNode().host ?? null);
function watchTheme(el, changed) {
  const seen = new MutationObserver(changed);
  for (let up = el; up; up = parentAcross(up)) seen.observe(up, { attributes: true, attributeFilter: ["data-theme", "data-ground"] });
  return () => seen.disconnect();
}
function watchPointer() {
  const fine = matchMedia("(hover: hover) and (pointer: fine)"), reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const move = (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.on = e.pointerType === "mouse" && fine.matches && !reduce.matches;
  };
  const leave = () => {
    mouse.on = false;
  };
  const mouse = {
    x: 0,
    y: 0,
    on: false,
    stop() {
      removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      removeEventListener("blur", leave);
    }
  };
  addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("pointerleave", leave);
  addEventListener("blur", leave);
  return mouse;
}

// registry/lib/ribbon.ts
var RIBBON_GAP = 22;
var RIBBON_PAD = 48;
var LEVELS = 8;
var EVERY = 3;
var GRAIN = 0.6;
var rgba = (c, part) => `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${part.toFixed(3)})`;
var ROUTES = {
  lead: {
    wide: [{ x: -0.14, y: -0.1, w: 0.8 }, { x: 0.2, y: 0.06, w: 0.86 }, { x: 0.52, y: 0.27, w: 0.9 }, { x: 0.8, y: 0.6, w: 0.9 }, { x: 0.92, y: 0.98, w: 0.8 }, { x: 0.9, y: 1.4, w: 0.7 }],
    narrow: [{ x: -0.3, y: -0.04, w: 0.8 }, { x: 0.2, y: 0.1, w: 0.9 }, { x: 0.72, y: 0.26, w: 0.85 }, { x: 1.24, y: 0.56, w: 0.7 }, { x: 1.6, y: 0.9, w: 0.6 }]
  },
  side: {
    wide: [{ x: 1.1, y: -0.3, w: 0.8 }, { x: 0.96, y: 0.2, w: 0.74 }, { x: 0.9, y: 0.55, w: 0.74 }, { x: 1.02, y: 0.95, w: 0.7 }, { x: 1.14, y: 1.35, w: 0.66 }],
    narrow: [{ x: 1.3, y: -0.2, w: 0.7 }, { x: 1.16, y: 0.4, w: 0.7 }, { x: 1.2, y: 0.8, w: 0.7 }, { x: 1.4, y: 1.3, w: 0.7 }]
  },
  cross: {
    wide: [{ x: 1.12, y: -0.4, w: 0.7 }, { x: 0.8, y: 0.1, w: 0.8 }, { x: 0.5, y: 0.5, w: 0.86 }, { x: 0.22, y: 0.9, w: 0.8 }, { x: -0.06, y: 1.4, w: 0.7 }],
    narrow: [{ x: 1.4, y: -0.3, w: 0.8 }, { x: 0.86, y: 0.2, w: 0.9 }, { x: 0.4, y: 0.62, w: 0.9 }, { x: -0.3, y: 1.2, w: 0.8 }]
  },
  rise: {
    wide: [{ x: 0.56, y: -0.3, w: 0.6 }, { x: 0.78, y: 0.12, w: 0.84 }, { x: 0.98, y: 0.5, w: 0.8 }, { x: 1.06, y: 0.9, w: 0.7 }, { x: 1.1, y: 1.4, w: 0.6 }],
    narrow: [{ x: 0.5, y: -0.24, w: 0.7 }, { x: 0.9, y: 0.12, w: 0.8 }, { x: 1.24, y: 0.5, w: 0.7 }, { x: 1.5, y: 1, w: 0.6 }]
  },
  close: {
    wide: [{ x: 0.5, y: -0.5, w: 0.8 }, { x: 0.68, y: 0.02, w: 0.62 }, { x: 0.82, y: 0.42, w: 0.3 }, { x: 0.96, y: 0.72, w: 0.6 }, { x: 1.2, y: 1.1, w: 0.9 }],
    narrow: [{ x: 0.3, y: -0.4, w: 0.9 }, { x: 0.7, y: 0.1, w: 0.6 }, { x: 0.9, y: 0.36, w: 0.34 }, { x: 1.2, y: 0.7, w: 0.8 }]
  }
};
function ribbonPlaces(route, width, height, scale = 1) {
  const wide = width >= 900;
  const band = (wide ? Math.min(760, 0.42 * width) : Math.min(420, width * 0.92)) * scale;
  const list = Array.isArray(route) ? route : ROUTES[route][wide ? "wide" : "narrow"];
  return list.map((p) => ({ x: p.x * width, y: p.y * height, w: p.w * band }));
}
function ribbonPath(places, gap = RIBBON_GAP) {
  const list = places.map((p) => [p.x, p.y, p.w]);
  const dense = [];
  for (let i = 0; i < list.length - 1; i++) {
    const p0 = list[Math.max(0, i - 1)], p1 = list[i], p2 = list[i + 1], p3 = list[Math.min(list.length - 1, i + 2)];
    const far = (a, b) => Math.sqrt(Math.hypot(b[0] - a[0], b[1] - a[1])) || 1;
    const d1 = far(p0, p1), d2 = far(p1, p2), d3 = far(p2, p3);
    for (let j = 0; j < 40; j++) {
      const u = j / 40, uu = u * u, u3 = uu * u;
      const out = [0, 0, p1[2] + (p2[2] - p1[2]) * smooth(u)];
      for (let k = 0; k < 2; k++) {
        const m1 = d2 * ((p1[k] - p0[k]) / d1 - (p2[k] - p0[k]) / (d1 + d2) + (p2[k] - p1[k]) / d2);
        const m2 = d2 * ((p2[k] - p1[k]) / d2 - (p3[k] - p1[k]) / (d2 + d3) + (p3[k] - p2[k]) / d3);
        out[k] = (2 * u3 - 3 * uu + 1) * p1[k] + (u3 - 2 * uu + u) * m1 + (3 * uu - 2 * u3) * p2[k] + (u3 - uu) * m2;
      }
      dense.push(out);
    }
  }
  dense.push(list[list.length - 1]);
  let even = [dense[0]];
  let gone = 0;
  for (let i = 1; i < dense.length; i++) {
    const a = dense[i - 1], b = dense[i], long = Math.hypot(b[0] - a[0], b[1] - a[1]);
    while (long > 0 && gap * even.length <= gone + long) even.push(mix(a, b, (gap * even.length - gone) / long));
    gone += long;
  }
  for (let pass = 0; pass < 3; pass++) {
    const was = even;
    even = was.map((_, i) => {
      const reach = Math.min(8, i, was.length - 1 - i), sum = [0, 0, 0];
      for (let j = i - reach; j <= i + reach; j++) for (let k = 0; k < 3; k++) sum[k] += was[j][k];
      return sum.map((v) => v / (2 * reach + 1));
    });
  }
  return even.map((p, i) => {
    const a = even[Math.max(0, i - 1)], b = even[Math.min(even.length - 1, i + 1)], long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [p[0], p[1], p[2], (b[1] - a[1]) / long, -(b[0] - a[0]) / long];
  });
}
var Ribbon = class {
  path;
  threads;
  #looks = [];
  #ramps = [];
  #day;
  #strength;
  clock = 6;
  lit = false;
  constructor(path, { night, day, dayAt = () => 0, threads = 46, taper = false }) {
    this.path = path;
    const n = path.length;
    for (let l = 0; l <= LEVELS; l++) {
      const u = l / LEVELS, v = smooth((u - 0.3) / 0.4);
      const look = { wash: night.wash.map((c, i) => mix(c, day.wash[i], u)), high: mix(night.high, day.high, u), line: mix(night.line, day.line, u), lit: night.lit.map((c, i) => mix(c, day.lit[i], v)) };
      this.#looks.push(look);
      this.#ramps.push(pulseRamp(look.lit));
    }
    this.#day = Float32Array.from(path, (p) => clamp(dayAt(p[1])));
    this.#strength = path.map((_, i) => taper ? smooth((n - 1 - i) / 14) : 1);
    this.threads = Array.from({ length: threads }, (_, i) => ({ ...pulseLine(n, RIBBON_GAP), v: i / (threads - 1) }));
    this.pose();
  }
  pose(from = 0, to = this.path.length - 1) {
    const wave = this.clock * 0.2;
    for (const t of this.threads) for (let i = from; i <= to; i++) {
      const p = this.path[i], s = i * RIBBON_GAP;
      const off = p[2] * (0.5 - t.v + 0.075 * Math.sin(s / 205 + 4.6 * t.v + wave) + 0.028 * Math.sin(s / 118 - 3 * t.v + this.clock * 0.31));
      t.x[i] = p[0] + p[3] * off;
      t.y[i] = p[1] + p[4] * off;
    }
  }
  /** The steps that reach into a window of the box, or null when none do. */
  range(top, height, width) {
    let from = -1, to = -1;
    this.path.forEach((p, i) => {
      const reach = p[2] * 0.62 + 40;
      if (p[1] + reach + RIBBON_PAD < top || p[1] - reach - RIBBON_PAD > top + height || p[0] - reach > width || p[0] + reach < 0) return;
      if (from < 0) from = i;
      to = i;
    });
    return from < 0 || to - from < 2 ? null : [Math.max(0, from - 2), Math.min(this.path.length - 1, to + 2)];
  }
  #trace(ctx, t, from, to, back) {
    const step = back ? -1 : 1, a = back ? to : from, b = back ? from : to;
    ctx[back ? "lineTo" : "moveTo"](t.x[a], t.y[a]);
    for (let i = a + step; i !== b; i += step) ctx.quadraticCurveTo(t.x[i], t.y[i], (t.x[i] + t.x[i + step]) / 2, (t.y[i] + t.y[i + step]) / 2);
    ctx.lineTo(t.x[b], t.y[b]);
  }
  #shade(look, v, s, part) {
    const u = Math.max(0, Math.min(3.999, 4 * (v + 0.12 * Math.sin(s / 260 + this.clock * 0.11)))), k = Math.floor(u);
    const c = mix(look.wash[k], look.wash[k + 1], u - k);
    return rgba(mix(c, look.high, 0.25 + 0.25 * Math.cos(s / 205 + 4.6 * v + this.clock * 0.2 + 0.7)), part);
  }
  /** Draws the band's color into `soft` and its threads into `lines`, for the steps `from` to `to`. */
  draw(soft, lines, from, to, { fade = 1, lineWidth = 1 } = {}) {
    if (lines) lines.lineJoin = "round";
    const { threads } = this;
    threads.forEach((t, i) => {
      const next = threads[i + 1], v = t.v;
      let low = Infinity, high = -Infinity;
      for (let j = from; j <= to; j++) {
        if (t.y[j] < low) low = t.y[j];
        if (t.y[j] > high) high = t.y[j];
      }
      high = Math.max(high, low + 1);
      const edge = smooth(v / 0.2) * smooth((1 - v) / 0.28);
      const stroke = lines?.createLinearGradient(0, low, 0, high);
      const fill = next && soft?.createLinearGradient(0, low, 0, high);
      let at = 0;
      for (let j = from; j <= to; j += EVERY) {
        at = Math.max(at, clamp((t.y[j] - low) / (high - low)));
        const day = this.#day[j], look = this.#looks[Math.round(day * LEVELS)], strong = this.#strength[j] * fade;
        fill?.addColorStop(at, this.#shade(look, v, j * RIBBON_GAP, edge * strong * (1 - 0.35 * day)));
        stroke?.addColorStop(at, rgba(look.line, (0.12 + 0.62 * edge) * smooth(v / 0.05) * smooth((1 - v) / 0.08) * strong * (1 - 0.25 * day)));
      }
      if (soft && fill && next && edge > 4e-3) {
        soft.beginPath();
        this.#trace(soft, t, from, to, false);
        this.#trace(soft, next, from, to, true);
        soft.closePath();
        soft.fillStyle = fill;
        soft.fill();
      }
      if (lines && stroke) {
        lines.beginPath();
        this.#trace(lines, t, from, to, false);
        lines.strokeStyle = stroke;
        lines.lineWidth = lineWidth;
        lines.stroke();
      }
    });
  }
  light(x, y, on, dt) {
    return this.lit = runPulse(this.threads, x, y, on, dt);
  }
  drawLight(ctx, width = 1.8) {
    paintPulse(ctx, this.threads, (i) => this.#ramps[Math.round(this.#day[i] * LEVELS)], width);
  }
};
var fract = (v) => v - Math.floor(v);
function hash(px, py) {
  let a = fract(px * 0.1031), b = fract(py * 0.1031), c = fract(px * 0.1031);
  const d = a * (b + 33.33) + b * (c + 33.33) + c * (a + 33.33);
  a += d;
  b += d;
  c += d;
  return fract((a + b) * c);
}
function grainStill(wash, width, height, ground, amount = GRAIN, size = 1) {
  const out = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const gx = Math.floor(x / size), gy = Math.floor(y / size);
    const a = hash(gx, gy), b = hash(gx + 71.3, gy + 71.3), n = hash(gx + 13.7, gy + 13.7);
    const sx = Math.max(0, Math.min(width - 1, Math.round(x + (a - 0.5) * 110 * size * amount)));
    const sy = Math.max(0, Math.min(height - 1, Math.round(y + (b - 0.5) * 92 * size * amount)));
    const i = (sy * width + sx) * 4, o = (y * width + x) * 4, g = ground(sy / height), alpha = wash[i + 3] / 255;
    const c = [0, 1, 2].map((k) => wash[i + k] * alpha + g[k] * (1 - alpha));
    const bright = (c[0] * 0.299 + c[1] * 0.587 + c[2] * 0.114) / 255;
    const noise = (n - 0.5) * (0.17 + (0.06 - 0.17) * smooth((bright - 0.55) / 0.4)) * amount * 255;
    out[o] = c[0] + noise;
    out[o + 1] = c[1] + noise;
    out[o + 2] = c[2] + noise;
    out[o + 3] = 255;
  }
  return out;
}
var VERTEX = "attribute vec2 at;void main(){gl_Position=vec4(at,0.,1.);}";
var FRAGMENT = [
  "precision highp float;",
  "uniform sampler2D wash,ground;uniform vec2 size;uniform float top,pad;",
  "float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}",
  "float row(float y){return (y+pad)/(size.y+2.*pad);}",
  "vec3 look(vec2 p){vec4 w=texture2D(wash,vec2(p.x/size.x,row(p.y)));return w.rgb+texture2D(ground,vec2(.5,row(p.y))).rgb*(1.-w.a);}",
  "float light(vec3 c){return dot(c,vec3(.299,.587,.114));}",
  "void main(){",
  "vec2 p=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y),g=floor(p+vec2(0.,top));",
  "float a=hash(g),b=hash(g+71.3),n=hash(g+13.7),much=texture2D(ground,vec2(.5,row(p.y))).a;",
  "vec3 c=look(p+(vec2(a,b)-.5)*vec2(110.,92.)*much);",
  "c+=(n-.5)*mix(.17,.06,smoothstep(.55,.95,light(c)))*much;",
  "gl_FragColor=vec4(clamp(c,0.,1.),1.);}"
].join("\n");
function grainLayer(lost) {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: true });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, text] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const made = gl.createShader(type);
    gl.shaderSource(made, text);
    gl.compileShader(made);
    if (!gl.getShaderParameter(made, gl.COMPILE_STATUS)) return null;
    gl.attachShader(program, made);
  }
  gl.linkProgram(program);
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(program, "at");
  gl.enableVertexAttribArray(at);
  gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  const spot = (name) => gl.getUniformLocation(program, name);
  for (const [unit, filter] of [[0, gl.LINEAR], [1, gl.NEAREST]]) {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
  }
  gl.uniform1i(spot("wash"), 0);
  gl.uniform1i(spot("ground"), 1);
  gl.uniform1f(spot("pad"), RIBBON_PAD);
  const size = spot("size"), top = spot("top");
  canvas.addEventListener("webglcontextlost", lost);
  return {
    el: canvas,
    size(w, h) {
      canvas.width = Math.ceil(w);
      canvas.height = h;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(size, w, h);
    },
    place(y, rows) {
      if (gl.isContextLost()) return;
      gl.uniform1f(top, y);
      gl.activeTexture(gl.TEXTURE1);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, rows.length / 4, 0, gl.RGBA, gl.UNSIGNED_BYTE, rows);
    },
    draw(wash) {
      if (gl.isContextLost()) return;
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.activeTexture(gl.TEXTURE0);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, wash);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    drop() {
      canvas.removeEventListener("webglcontextlost", lost);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
function readLooks(el) {
  const style = getComputedStyle(el);
  const one = (name) => style.getPropertyValue(name).trim();
  const list = (name) => one(name).split(/\s+(?=#)/).map(parseRgb);
  const lit = (from) => from.map((n) => parseRgb(one(n)));
  const lits = ["--ds-color-lit-1", "--ds-color-lit-2", "--ds-color-lit-3"];
  return {
    night: { wash: list("--ds-ribbon-wash"), high: parseRgb(one("--ds-ribbon-high")), line: parseRgb(one("--ds-ribbon-line")), lit: lit(lits) },
    day: { wash: list("--ds-ribbon-day-wash"), high: parseRgb(one("--ds-ribbon-day-high")), line: parseRgb(one("--ds-ribbon-day-line")), lit: [[60, 63, 224], [209, 79, 192], [255, 138, 71]] }
  };
}
function groundOf(el, box) {
  const style = getComputedStyle(el), r = el.getBoundingClientRect();
  const list = [];
  if (style.backgroundImage.startsWith("linear-gradient")) for (const m of style.backgroundImage.matchAll(/rgba?\(([^)]+)\)\s*([\d.]+%)?/g)) list.push([parseRgb(`rgb(${m[1]})`), m[2] ? Number.parseFloat(m[2]) / 100 : -1]);
  if (!list.length) {
    const flat = style.backgroundColor.match(/[\d.]+/g)?.map(Number);
    if (!flat || flat.length < 3 || flat[3] === 0) return null;
    const c = flat.slice(0, 3);
    list.push([c, 0], [c, 1]);
  }
  if (list[0][1] < 0) list[0][1] = 0;
  if (list[list.length - 1][1] < 0) list[list.length - 1][1] = 1;
  for (let i = 1; i < list.length - 1; i++) if (list[i][1] < 0) {
    let next = i;
    while (list[next][1] < 0) next++;
    list[i][1] = list[i - 1][1] + (list[next][1] - list[i - 1][1]) / (next - i + 1);
  }
  return { top: r.top - box.top, end: r.bottom - box.top, list };
}
function groundAt(grounds, y) {
  const part = grounds.find((g) => y < g.end) ?? grounds[grounds.length - 1];
  if (!part) return [255, 255, 255];
  const u = clamp((y - part.top) / (part.end - part.top || 1)), { list } = part;
  if (u <= list[0][1]) return list[0][0];
  for (let i = 1; i < list.length; i++) if (u <= list[i][1]) return mix(list[i - 1][0], list[i][0], (u - list[i - 1][1]) / (list[i][1] - list[i - 1][1] || 1));
  return list[list.length - 1][0];
}
function mountRibbon(host, options) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const { route, day = false, grain = true, interactive = true, still = false, scale = 1 } = options;
  const SLOTS = 3;
  const cells = [];
  let ribbon = null, grounds = [], W = 0, H = 0, slot = 0, dpr = 1, grainy = false, broken = false;
  let frame = 0, last = 0, turn = 0, seen = false, was = false, stopped = false;
  const mouse = watchPointer();
  const sections = () => {
    const around = host.parentElement ?? host.getRootNode().host?.parentElement;
    return route === "page" && around ? [...around.querySelectorAll("[data-ribbon]")] : [];
  };
  const cell = () => {
    const el = document.createElement("div"), wash = document.createElement("canvas"), lines = document.createElement("canvas");
    el.style.cssText = "position:absolute;top:0;left:0;width:100%;overflow:hidden";
    lines.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
    wash.style.cssText = "position:absolute;left:0;width:100%";
    el.append(wash, lines);
    host.append(el);
    return { el, wash, lines, soft: wash.getContext("2d"), ctx: lines.getContext("2d"), fx: null, at: -1, blank: false };
  };
  const lose = () => {
    broken = true;
    if (!stopped) fit();
  };
  function layout() {
    const box = host.getBoundingClientRect();
    W = host.clientWidth;
    H = host.clientHeight;
    if (!W || !H) return false;
    const view2 = Math.max(480, Math.ceil(innerHeight / 12) * 12);
    const many = H > view2 * 1.6 ? SLOTS : 1;
    slot = many === 1 ? H : view2;
    while (cells.length < many) cells.push(cell());
    while (cells.length > many) {
      const c = cells.pop();
      c.fx?.drop();
      c.el.remove();
    }
    dpr = Math.min(2, devicePixelRatio || 1);
    const parts = sections();
    const narrow = W < 900;
    let places, dayAt = () => day ? 1 : 0;
    if (route === "page") {
      places = [];
      const marks = [];
      const band = narrow ? Math.min(420, W * 0.92) : Math.min(760, 0.42 * W);
      for (const el of parts) {
        const r = el.getBoundingClientRect(), top = r.top - box.top;
        const text = narrow && el.dataset.ribbonPhone || el.dataset.ribbon || "";
        for (const p of text.split(",")) {
          const [x, y, w] = p.trim().split(/\s+/).map(Number);
          if (Number.isFinite(x) && Number.isFinite(y) && Number.isFinite(w)) places.push({ x: x * W, y: top + y * r.height, w: w * band * scale });
        }
        const turns = (el.dataset.ribbonDay ?? "0").split(/\s+/).map(Number);
        marks.push([top + r.height * 0.3, turns[0]], [top + r.height * 0.92, turns[turns.length - 1]]);
      }
      dayAt = (y) => {
        if (!marks.length || y <= marks[0][0]) return marks[0]?.[1] ?? 0;
        for (let i = 1; i < marks.length; i++) if (y < marks[i][0]) return marks[i - 1][1] + (marks[i][1] - marks[i - 1][1]) * smooth((y - marks[i - 1][0]) / (marks[i][0] - marks[i - 1][0]));
        return marks[marks.length - 1][1];
      };
    } else places = ribbonPlaces(route, W, H, scale);
    if (places.length < 2) return false;
    grounds = (parts.length ? parts : []).map((el) => groundOf(el, box)).filter((g) => !!g);
    if (!grounds.length) {
      let up = parentAcross(host), g = null;
      while (up && !(g = groundOf(up, box))) up = parentAcross(up);
      grounds = [g ?? { top: 0, end: H, list: [[[255, 255, 255], 0], [[255, 255, 255], 1]] }];
    }
    const looks = readLooks(host);
    const clock = ribbon?.clock ?? 6;
    ribbon = new Ribbon(ribbonPath(places), { ...looks, dayAt, threads: options.threads ?? (narrow ? 30 : 46), taper: route === "page" });
    ribbon.clock = clock;
    ribbon.pose();
    grainy = grain && !broken && cells.every((c) => {
      if (!c.fx && (c.fx = grainLayer(lose))) {
        c.fx.el.style.cssText = "position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated";
        c.el.insertBefore(c.fx.el, c.lines);
      }
      return !!c.fx;
    });
    for (const c of cells) {
      c.at = -1;
      c.blank = false;
      c.wash.width = Math.ceil(W / 2);
      c.wash.height = Math.ceil((slot + 2 * RIBBON_PAD) / 2);
      c.wash.style.top = `${-RIBBON_PAD}px`;
      c.wash.style.height = `${slot + 2 * RIBBON_PAD}px`;
      c.wash.style.display = grainy ? "none" : "";
      if (c.fx) {
        c.fx.el.style.display = grainy ? "" : "none";
        c.fx.size(W, slot);
      }
      c.lines.width = Math.round(W * dpr);
      c.lines.height = Math.round(slot * dpr);
      c.el.style.height = `${slot}px`;
      c.el.style.visibility = "hidden";
    }
    return true;
  }
  function place() {
    const top = host.getBoundingClientRect().top;
    const first = cells.length === 1 ? 0 : Math.floor(Math.max(0, -top) / slot), final = cells.length === 1 ? 0 : Math.floor((Math.max(0, -top) + innerHeight - 1) / slot), end = Math.ceil(H / slot) - 1;
    const fresh = [];
    for (let k = Math.max(0, first - 1); k <= Math.min(end, final + 1); k++) {
      const c = cells[k % cells.length];
      if (c.at === k || !(k >= first && k <= final || c.at < first || c.at > final)) continue;
      c.at = k;
      c.blank = false;
      c.el.style.visibility = "";
      c.el.style.transform = `translateY(${k * slot}px)`;
      if (grainy) {
        const many = Math.ceil(slot + 2 * RIBBON_PAD), rows = new Uint8Array(many * 4);
        for (let i = 0; i < many; i++) {
          rows.set(groundAt(grounds, k * slot - RIBBON_PAD + i + 0.5).map(Math.round), i * 4);
          rows[i * 4 + 3] = Math.round(255 * GRAIN);
        }
        c.fx.place(k * slot, rows);
      }
      fresh.push(c);
    }
    return { fresh, seen: cells.filter((c) => c.at >= first && c.at <= final) };
  }
  function draw(c) {
    if (!ribbon) return;
    const top = c.at * slot, span = ribbon.range(top, slot, W);
    if (!span && c.blank) return;
    c.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.ctx.clearRect(0, 0, W, slot);
    c.soft.setTransform(0.5, 0, 0, 0.5, 0, 0);
    c.soft.clearRect(0, 0, W + 2, slot + 2 * RIBBON_PAD + 2);
    c.blank = !span;
    if (span) {
      c.ctx.translate(0, -top);
      c.soft.translate(0, RIBBON_PAD - top);
      ribbon.draw(c.soft, c.ctx, span[0], span[1]);
      ribbon.drawLight(c.ctx);
    }
    if (grainy) c.fx.draw(c.wash);
  }
  const moving = () => !still && !reduce.matches && !document.hidden && seen && !stopped;
  function step(now) {
    frame = 0;
    if (!ribbon) return;
    const dt = Math.max(0, Math.min(50, now - last)), here = place();
    last = now;
    ribbon.clock += dt / 1e3;
    let low = Infinity, high = -1;
    for (const c of here.seen) {
      const span = ribbon.range(c.at * slot, slot, W);
      if (span) {
        low = Math.min(low, span[0]);
        high = Math.max(high, span[1]);
      }
    }
    if (high >= 0) {
      ribbon.pose(low, high);
      const box = host.getBoundingClientRect();
      ribbon.light(mouse.x - box.left, mouse.y - box.top, interactive && mouse.on, dt);
    }
    turn++;
    for (const c of cells) if (here.fresh.includes(c) || here.seen.includes(c) && (ribbon.lit || was || (turn + c.at) % 2 === 0)) draw(c);
    was = ribbon.lit;
    run();
  }
  function run() {
    if (moving() && !frame) {
      if (!last) last = performance.now();
      frame = requestAnimationFrame(step);
    }
    if (!moving()) {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    }
  }
  function fit() {
    if (stopped || !layout()) return;
    place().fresh.forEach(draw);
    run();
  }
  let queued = 0;
  const again = () => {
    cancelAnimationFrame(queued);
    queued = requestAnimationFrame(fit);
  };
  const scrolled = () => {
    if (cells.length > 1 && ribbon) place().fresh.forEach(draw);
  };
  const size = new ResizeObserver(again);
  size.observe(host);
  const view = new IntersectionObserver(([entry]) => {
    seen = !!entry?.isIntersecting;
    run();
  });
  view.observe(host);
  const unwatch = watchTheme(host, again);
  addEventListener("scroll", scrolled, { passive: true, capture: true });
  document.addEventListener("visibilitychange", run);
  reduce.addEventListener("change", fit);
  fit();
  return () => {
    stopped = true;
    cancelAnimationFrame(frame);
    cancelAnimationFrame(queued);
    size.disconnect();
    view.disconnect();
    unwatch();
    mouse.stop();
    removeEventListener("scroll", scrolled, { capture: true });
    document.removeEventListener("visibilitychange", run);
    reduce.removeEventListener("change", fit);
    for (const c of cells) {
      c.fx?.drop();
      c.el.remove();
    }
  };
}
export {
  RIBBON_GAP,
  RIBBON_PAD,
  Ribbon,
  grainStill,
  mountRibbon,
  readLooks,
  ribbonPath,
  ribbonPlaces
};
