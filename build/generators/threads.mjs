// registry/lib/pulse.ts
var clamp = (v) => v < 0 ? 0 : v > 1 ? 1 : v;
var smooth = (v) => {
  const u = clamp(v);
  return u * u * (3 - 2 * u);
};

// registry/lib/threads.ts
var THREAD_KINDS = ["lock", "key", "laptop", "licenses", "servers"];
var PI = Math.PI;
var FAR = 900;
var PITCH = 0.3;
var SPACING = 8;
function lean(angle, y, z) {
  const c = Math.cos(angle), s = Math.sin(angle);
  return (p) => [p[0], p[1] * c - p[2] * s + y, p[1] * s + p[2] * c + z];
}
var none = (p) => p;
function builder() {
  const made = { parts: [], threads: [], half: 120 };
  let part;
  const thread = (points, normals, put = none, turn = none, others = null) => {
    const n = points.length;
    const t = { p: new Float32Array(n * 3), f: new Float32Array(n * 3), g: others ? new Float32Array(n * 3) : null, n, x: new Float32Array(n), y: new Float32Array(n), s: new Float32Array(n) };
    points.forEach((q, i) => {
      t.p.set(put(q), i * 3);
      t.f.set(turn(normals[i]), i * 3);
      if (others) t.g.set(turn(others[i]), i * 3);
    });
    made.threads.push(t);
    part.threads.push(t);
    return t;
  };
  const open = (row = 0, c = [0, 0, 0]) => {
    part = { threads: [], solids: [], ticks: [], box: null, row, c, deep: 0 };
    made.parts.push(part);
    return part;
  };
  const outline = (w, h, c) => [[-w / 2, -h / 2], [w / 2 - c, -h / 2], [w / 2, -h / 2 + c], [w / 2, h / 2], [-w / 2, h / 2]];
  const line = (points, normal, other) => thread(points, points.map(() => normal), none, none, other ? points.map(() => other) : null);
  const loop = (corners, x, y, z, face, put, turn) => {
    const points = [], normals = [], others = [], at = [];
    corners.forEach((a, i) => {
      const b = corners[(i + 1) % corners.length], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), k = Math.max(1, Math.round(l / SPACING));
      const side = [dy / l, -dx / l, 0], ahead = face ? [0, 0, face > 0 ? 1 : -1] : side;
      at.push(points.length);
      for (let j = 0; j < k; j++) {
        points.push([x + a[0] + dx * j / k, y + a[1] + dy * j / k, z]);
        normals.push(ahead);
        others.push(side);
      }
    });
    at.push(points.length);
    points.push(points[0]);
    normals.push(normals[0]);
    others.push(others[0]);
    const t = thread(points, normals, put, turn, face * face === 4 ? others : null);
    t.at = at;
    return t;
  };
  const flat = (points, x, y, z) => points.map((p) => [p[0] + x, p[1] + y, z]);
  const slab = (o, put = none, turn = none) => {
    const { x = 0, y = 0, z = 0, w, h, d, face = 3, back, gap = 8, slices = 3 } = o;
    const cut = Math.max(0.01, Math.min(o.cut ?? 10, w / 2, h / 2));
    const p = open(o.row ?? 0, put([x, y, z])), corners = outline(w, h, cut), ends = [];
    for (const way of [1, -1]) for (let i = 0; i < (way < 0 && back ? back : face); i++) {
      const less = 2 * i * gap;
      if (i && (w - less < 6 || h - less < 6)) break;
      const t = loop(outline(w - less, h - less, i ? Math.max(2, cut - i * gap * 0.586) : cut), x, y, z + way * d / 2, i ? way : way * 2, put, turn);
      if (!i) ends.push(t);
    }
    for (let j = 1; j <= slices; j++) loop(corners, x, y, z - d / 2 + d * j / (slices + 1), 0, put, turn);
    const sides = corners.map((a, i) => {
      const b = corners[(i + 1) % 5], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      return turn([(b[1] - a[1]) / l, -(b[0] - a[0]) / l, 0]);
    });
    corners.forEach((a, i) => {
      const many = Math.max(1, Math.round(d / 12)), list = [];
      for (let k = 0; k <= many; k++) list.push(put([x + a[0], y + a[1], z + d / 2 - d * k / many]));
      line(list, sides[i], sides[(i + 4) % 5]);
    });
    p.box = { front: ends[0], back: ends[1], faces: [turn([0, 0, 1]), turn([0, 0, -1])], sides };
    const mark = o.mark ?? "none", at = z + d / 2;
    if (mark === "square") p.solids.push({ points: flat(outline(13, 13, 3), x - w / 2 + 30, y, at).map(put), normal: turn([0, 0, 1]) });
    if (mark === "keyhole") p.solids.push({ points: flat([...arc(0, -10, 13, 0.68 * PI, 2.32 * PI, 16).map((q) => [q[0], q[1]]), [11, 24], [-11, 24]], x, y, at).map(put), normal: turn([0, 0, 1]) });
    if (mark === "line") line([0, 0.25, 0.5, 0.75, 1].map((u) => put([x + w * 0.36 * u, y, at])), turn([0, 0, 1]));
    if (o.ticked) for (const way of [1, -1]) p.ticks.push({ points: [[x - 10 * way, y + 1, z + way * d / 2], [x - 3 * way, y + 8, z + way * d / 2], [x + 10 * way, y - 7, z + way * d / 2]].map(put), normal: turn([0, 0, way]) });
    return p;
  };
  const tube = (path, radius, many = 8) => {
    for (let k = 0; k < many; k++) {
      const a = 2 * PI * (k + 0.5) / many, ca = Math.cos(a), sa = Math.sin(a);
      thread(path.map((q) => [q[0] + q[2] * radius * ca, q[1] + q[3] * radius * ca, radius * sa]), path.map((q) => [q[2] * ca, q[3] * ca, sa]));
    }
  };
  return { made, open, slab, tube, line, outline };
}
function arc(x, y, r, from, to, n) {
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = from + (to - from) * i / n;
    return [x + r * Math.cos(a), y + r * Math.sin(a), Math.cos(a), Math.sin(a)];
  });
}
function threadObject(parts) {
  const b = builder();
  for (const q of parts) {
    if ("slab" in q) {
      const t = q.slab.tilt;
      if (t) {
        const at = lean(t * PI / 180, q.slab.y ?? 0, q.slab.z ?? 0), turn = lean(t * PI / 180, 0, 0);
        b.slab({ ...q.slab, y: 0, z: 0 }, at, turn);
      } else b.slab(q.slab);
    } else if ("ring" in q) {
      const { x = 0, y = 0, r, tube, from = 0, to = 360, legs = 0, lines = 8 } = q.ring;
      const path = arc(x, y, r, from * PI / 180, to * PI / 180, Math.max(12, Math.round((to - from) / 7.5)));
      b.open();
      b.tube(legs ? [[x - r, y + legs, -1, 0], [x - r, y + legs / 2, -1, 0], ...path, [x + r, y + legs / 2, 1, 0], [x + r, y + legs, 1, 0]] : path, tube, lines);
    } else if ("bar" in q) {
      const { x: cx = 0, z: cz = 0, from, to, r, lines = 8 } = q.bar;
      b.open();
      for (let k = 0; k < lines; k++) {
        const a = 2 * PI * (k + 0.5) / lines, list = [], many = Math.max(2, Math.round(Math.abs(to - from) / 8));
        for (let i = 0; i <= many; i++) list.push([cx + r * Math.cos(a), from + (to - from) * i / many, cz + r * Math.sin(a)]);
        b.line(list, [Math.cos(a), 0, Math.sin(a)]);
      }
      for (const s of [r, r / 2]) b.line(arc(0, 0, s, 0, 2 * PI, 16).map((p) => [cx + p[0], Math.max(from, to), cz + p[1]]), [0, 1, 0]);
    } else {
      b.open();
      b.line(q.line.points, [0, 0, 1]);
    }
  }
  let half = 1;
  for (const t of b.made.threads) for (let i = 0; i < t.n; i++) half = Math.max(half, Math.abs(t.p[i * 3 + 1]), Math.hypot(t.p[i * 3], t.p[i * 3 + 2]) * 0.82);
  b.made.half = half;
  return b.made;
}
var THREAD_PARTS = {
  lock: [{ slab: { row: 1, y: 40, w: 172, h: 128, d: 68, cut: 24, face: 5, gap: 9, slices: 4, mark: "keyhole" } }, { ring: { y: -42, r: 46, tube: 16, from: 180, to: 360, legs: 18 } }],
  key: [{ ring: { y: -44, r: 42, tube: 16, from: -90, to: 270 } }, { bar: { from: 10, to: 106, r: 12 } }, { slab: { x: 34, y: 92, w: 44, h: 22, d: 18, cut: 6, face: 2, gap: 6, slices: 1 } }, { slab: { x: 27, y: 58, w: 30, h: 18, d: 18, cut: 5, face: 2, gap: 5, slices: 1 } }],
  laptop: [{ slab: { y: 62, z: 14, tilt: 90, w: 190, h: 120, d: 9, cut: 6, face: 5, back: 2, gap: 9, slices: 0 } }, { slab: { y: -4, z: -58, tilt: 11.5, w: 190, h: 124, d: 8, cut: 20, face: 5, back: 3, gap: 8, slices: 0 } }],
  licenses: Array.from({ length: 9 }, (_, i) => ({ slab: { row: Math.floor(i / 3), x: (i % 3 - 1) * 68, y: (Math.floor(i / 3) - 1) * 68, w: 56, h: 56, d: 40, cut: 10, face: 2, gap: 9, slices: 1, ticked: [0, 1, 3, 7].includes(i) } })),
  servers: [0, 1, 2].flatMap((i) => [{ slab: { row: i, y: (i - 1) * 68, w: 184, h: 54, d: 108, cut: 12, face: 3, gap: 7, slices: 5, mark: "square" } }])
};
var models = /* @__PURE__ */ new Map();
function threadModel(kind) {
  if (typeof kind !== "string") return threadObject(kind);
  if (!models.has(kind)) models.set(kind, threadObject(THREAD_PARTS[kind]));
  return models.get(kind);
}
function threadOps(model, view) {
  const cy = Math.cos(view.turn), sy = Math.sin(view.turn), cp = Math.cos(view.pitch ?? PITCH), sp = Math.sin(view.pitch ?? PITCH);
  const at = (x, y, z) => {
    const a = cy * x + sy * z, b = cy * z - sy * x, c = y * cp + b * sp, d = b * cp - y * sp, k = view.size * FAR / (FAR - d);
    return [view.x + a * k, view.y + c * k];
  };
  const facing = (n, i = 0) => (cy * n[i + 2] - sy * n[i]) * cp - n[i + 1] * sp;
  const eye = [-sy * cp * FAR, -sp * FAR, cy * cp * FAR];
  const shown = (n, p, i) => n[0] * (eye[0] - p[i]) + n[1] * (eye[1] - p[i + 1]) + n[2] * (eye[2] - p[i + 2]) > 0;
  const ops = [];
  for (const part of model.parts) {
    part.deep = cy * part.c[2] - sy * part.c[0];
    for (const t of part.threads) for (let i = 0, k = 0; i < t.n; i++, k += 3) {
      const [x, y] = at(t.p[k], t.p[k + 1], t.p[k + 2]);
      t.x[i] = x;
      t.y[i] = y;
      t.s[i] = 0.13 + 0.87 * smooth(((t.g ? Math.max(facing(t.f, k), facing(t.g, k)) : facing(t.f, k)) + 0.08) / 0.24);
    }
  }
  const run = (t, from, to) => {
    const list = [], way = to >= from ? 1 : -1;
    for (let i = from; i !== to + way; i += way) list.push([t.x[i], t.y[i]]);
    return list;
  };
  for (const part of [...model.parts].sort((a, b) => b.row - a.row || a.deep - b.deep)) {
    if (part.box) {
      const { front: f, back: b, faces, sides } = part.box;
      if (shown(faces[0], f.p, 0)) ops.push({ kind: "face", points: run(f, 0, f.n - 1) });
      if (shown(faces[1], b.p, 0)) ops.push({ kind: "face", points: run(b, b.n - 1, 0) });
      sides.forEach((n, i) => {
        if (shown(n, f.p, f.at[i] * 3)) ops.push({ kind: "face", points: [...run(f, f.at[i + 1], f.at[i]), ...run(b, b.at[i], b.at[i + 1])] });
      });
    }
    for (const t of part.threads) {
      let points = [[t.x[0], t.y[0]]], tone = Math.round(clamp(t.s[0]) * 6) / 6;
      for (let i = 1; i < t.n; i++) {
        const now = Math.round(clamp(t.s[i - 1]) * 6) / 6;
        if (now !== tone) {
          ops.push({ kind: "line", tone, points });
          points = [points[points.length - 1]];
          tone = now;
        }
        points.push([t.x[i], t.y[i]]);
      }
      ops.push({ kind: "line", tone, points });
    }
    const front = (s) => shown(s.normal, s.points[0], 0);
    for (const s of part.ticks) if (front(s)) ops.push({ kind: "tick", points: s.points.map((p) => at(...p)) });
    for (const s of part.solids) if (front(s)) ops.push({ kind: "solid", points: s.points.map((p) => at(...p)) });
  }
  return ops;
}
var toneAlpha = (tone) => 0.12 + 0.88 * tone;
var toneWidth = (tone) => 0.75 + 0.5 * tone;
function drawThreads(ctx, ops, paper, ink, size = 1) {
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const op of ops) {
    ctx.beginPath();
    op.points.forEach((p, i) => ctx[i ? "lineTo" : "moveTo"](p[0], p[1]));
    if (op.kind === "face") {
      ctx.closePath();
      ctx.globalAlpha = 1;
      ctx.fillStyle = paper;
      ctx.fill();
    } else if (op.kind === "solid") {
      ctx.closePath();
      ctx.globalAlpha = 1;
      ctx.fillStyle = ink;
      ctx.fill();
    } else {
      ctx.strokeStyle = ink;
      ctx.globalAlpha = op.kind === "tick" ? 1 : toneAlpha(op.tone);
      ctx.lineWidth = op.kind === "tick" ? 3.3 * size : toneWidth(op.tone);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
}
var r1 = (v) => `${Math.round(v * 10) / 10}`;
var dOf = (points) => points.map((p, i) => `${i ? "L" : "M"}${r1(p[0])} ${r1(p[1])}`).join("");
function threadsSvg(ops, paper, ink, width = 1, size = 1) {
  return ops.map((op) => {
    if (op.kind === "face") return `<path d="${dOf(op.points)}Z" fill="${paper}"/>`;
    if (op.kind === "solid") return `<path d="${dOf(op.points)}Z" fill="${ink}"/>`;
    if (op.kind === "tick") return `<path d="${dOf(op.points)}" fill="none" stroke="${ink}" stroke-width="${r1(3.3 * size)}"/>`;
    return `<path d="${dOf(op.points)}" fill="none" stroke="${ink}" stroke-width="${(toneWidth(op.tone) * width).toFixed(2)}" stroke-opacity="${toneAlpha(op.tone).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }).join("");
}
var WAVE_KINDS = ["voice", "field", "peak"];
var LOBES = [[-60, 0.2], [24, 0.6], [128, 1], [214, 0.42], [286, 0.84], [384, 0.24], [470, 0]];
function waveLines(kind, turn = 0, much = 0) {
  const across = (steps) => Array.from({ length: steps + 1 }, (_, n) => -60 + 516 * n / steps);
  if (kind === "voice") {
    const xs = across(64), g = 11 * 5.6 / 2, span = 530;
    const swell = (x, rise = 0) => {
      for (let k = 0; k < LOBES.length - 1; k++) {
        const [a, h] = LOBES[k], b = LOBES[k + 1][0];
        if (x >= a && x <= b) return 112 * h * (1 + rise * Math.sin(turn * 2.5 + 2.1 * k)) * Math.sin(PI * (x - a) / (b - a)) ** 1.5;
      }
      return 0;
    };
    const e = xs.map((x) => {
      const moved = ((x - turn / (2 * PI) * span + 60) % span + span) % span - 60;
      return swell(x) + much * (swell(moved, 0.18) - swell(x));
    });
    return Array.from({ length: 12 }, (_, i) => ({ x: xs, y: e.map((v) => 274 + (i / 11 * 2 - 1) * (g + v)) }));
  }
  if (kind === "field") {
    const xs = across(44);
    const cols = xs.map((x) => {
      const at = Array.from({ length: 26 }, (_, i) => {
        const along = 2 * PI * (x - 150) / 330 - PI * 1.1 * i / 25;
        return 276 + (i - 12.5) * 6.2 - 40 * (Math.cos(along) + much * 0.8 * (Math.cos(along - turn) - Math.cos(along)));
      });
      let room = 0;
      const made = at.map((y, i) => {
        if (i) {
          const d = y - at[i - 1];
          room += 4.4 + (d - 4.4 + Math.hypot(d - 4.4, 0.3)) / 2 - d;
        }
        return room;
      });
      return at.map((y, i) => y + made[i] - room / 2);
    });
    return Array.from({ length: 26 }, (_, i) => ({ x: xs, y: cols.map((c) => c[i]) }));
  }
  const lines = [];
  for (let i = 0; i < 12; i++) for (const way of [-1, 1]) {
    const w = (150 - i * 11.5) * (1 + much * 0.16 * Math.sin(turn - i * 0.34)), y = 372 + much * 6 * Math.sin(turn - i * 0.34 + 1), top = 168;
    const q = [198 + way * w, y, 198 + way * w * 0.536, y, 198 + way * w * 0.175, 266, 198, top];
    const x = [], ys = [];
    for (let k = 0; k <= 24; k++) {
      const u = k / 24, v = 1 - u, a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u, d = u * u * u;
      x.push(a * q[0] + b * q[2] + c * q[4] + d * q[6]);
      ys.push(a * q[1] + b * q[3] + c * q[5] + d * q[7]);
    }
    lines.push({ x, y: ys });
  }
  return lines;
}
function wavePath({ x, y }) {
  const last = x.length - 1;
  let d = `M${r1(x[0])} ${r1(y[0])}`;
  for (let i = 0; i < last; i++) {
    const a = Math.max(0, i - 1), c = i + 1, e = Math.min(last, i + 2);
    d += `C${r1(x[i] + (x[c] - x[a]) / 6)} ${r1(y[i] + (y[c] - y[a]) / 6)} ${r1(x[c] - (x[e] - x[i]) / 6)} ${r1(y[c] - (y[e] - y[i]) / 6)} ${r1(x[c])} ${r1(y[c])}`;
  }
  return d;
}
function curlLines(w, h, clock = 0, threads = 40, steps = 120) {
  const tall = h * (w < h ? 0.62 : w < h * 2.4 ? 0.74 : 1), wide = tall * 0.3, sway = 0.12 * Math.sin(clock * 2e-4);
  const ax = 0.6 * w, ay = -0.2 * tall, bx = 0.68 * w, by = 0.72 * tall, cx = 1.06 * w, cy = 0.62 * tall;
  return Array.from({ length: threads }, (_, k) => {
    const v = 2 * k / (threads - 1) - 1, c = { x: new Float32Array(steps + 1), y: new Float32Array(steps + 1), tone: new Float32Array(steps + 1) };
    for (let i = 0; i <= steps; i++) {
      const s = i / steps, m = 1 - s, tx = m * (bx - ax) + s * (cx - bx), ty = m * (by - ay) + s * (cy - by), far = Math.hypot(tx, ty);
      const turn = 0.35 + PI * 0.95 * s + sway, off = Math.cos(turn) * v * wide * (0.85 + 0.5 * s);
      c.x[i] = m * m * ax + 2 * m * s * bx + s * s * cx - ty / far * off;
      c.y[i] = m * m * ay + 2 * m * s * by + s * s * cy + tx / far * off;
      c.tone[i] = (0.7 + 0.3 * Math.sin(turn) * v) * (1 - smooth((s - 0.5) / 0.45));
    }
    return c;
  });
}
var SEAL_KINDS = ["swirl", "net", "rays"];
function sealPaths(kind) {
  if (kind === "swirl") return { d: "M514 0c22 35 49 67 67 106c19 39 34 83 44 130c10 46 15 97 14 148c-2 51 -8 105 -22 159c-13 53 -33 109 -59 162c-27 53 -67 105 -100 157c-32 15 -65 30 -97 45c26 -41 56 -80 79 -123c24 -43 45 -87 64 -135c18 -47 36 -97 47 -148c12 -52 22 -107 24 -161c2 -54 -1 -111 -11 -162c-11 -51 -34 -97 -51 -146z", turns: Array.from({ length: 24 }, (_, i) => i * 15), fill: true, width: 9.5 };
  if (kind === "net") {
    const list2 = [];
    for (let i = 0; i <= 180; i++) {
      const a = i / 180 * 2 * PI, r = 748 + 220 * Math.cos(8 * a);
      list2.push(`${i ? "L" : "M"}${Math.round(r * Math.cos(a))} ${Math.round(r * Math.sin(a))}`);
    }
    return { d: `${list2.join("")}Z`, turns: Array.from({ length: 9 }, (_, i) => i * 5), fill: false, width: 9.5 };
  }
  const list = [];
  for (let i = 0; i < 36; i++) {
    const a = i / 36 * 2 * PI, b = a + PI / 24;
    for (const q of [a, b]) list.push(`M${Math.round(518 * Math.cos(q))} ${Math.round(518 * Math.sin(q))}L${Math.round(968 * Math.cos(q + 0.05))} ${Math.round(968 * Math.sin(q + 0.05))}`);
  }
  return { d: list.join(""), turns: [0, 1.6, 3.2], fill: false, width: 9.5 };
}
function stampPath(w, h, pitch = 16, x = 0, y = 0) {
  const e = pitch * 0.2, f = (v) => `${Math.round(v * 100) / 100}`;
  const side = (long) => {
    const n = Math.max(1, Math.round((long - 2 * e) / pitch)), p = (long - 2 * e) / n;
    return { n, p, r: Math.min(p, pitch) * 0.3 };
  };
  const across = side(w), down = side(h);
  let d = `M${f(x)} ${f(y)}`;
  const edge = ({ n, p, r }, at) => {
    const c = Math.sqrt(r * r - e * e);
    for (let i = 0; i < n; i++) {
      const m = e + p * (i + 0.5);
      d += `L${at(m - c)}A${f(r)} ${f(r)} 0 1 0 ${at(m + c)}`;
    }
  };
  edge(across, (u) => `${f(x + u)} ${f(y)}`);
  d += `L${f(x + w)} ${f(y)}`;
  edge(down, (u) => `${f(x + w)} ${f(y + u)}`);
  d += `L${f(x + w)} ${f(y + h)}`;
  edge(across, (u) => `${f(x + w - u)} ${f(y + h)}`);
  d += `L${f(x)} ${f(y + h)}`;
  edge(down, (u) => `${f(x)} ${f(y + h - u)}`);
  return `${d}Z`;
}
export {
  SEAL_KINDS,
  THREAD_KINDS,
  THREAD_PARTS,
  WAVE_KINDS,
  curlLines,
  drawThreads,
  sealPaths,
  stampPath,
  threadModel,
  threadObject,
  threadOps,
  threadsSvg,
  waveLines,
  wavePath
};
