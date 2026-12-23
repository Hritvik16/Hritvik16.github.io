// Draws a small voxel island: layered noise, cut to an island shape, stacked as isometric blocks.
{
  const button = document.getElementById("island");
  const canvas = button.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const N = 46, LEVELS = 15, SEA = 2;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let land = [], started = 0, frame = 0;

  function noise(seed) {
    const hash = (x, y) => {
      let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1274126177);
      h = Math.imul(h ^ (h >>> 13), 1103515245);
      return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
    };
    const mix = (a, b, t) => a + (b - a) * t * t * (3 - 2 * t);
    return (x, y) => {
      const i = Math.floor(x), j = Math.floor(y);
      return mix(mix(hash(i, j), hash(i + 1, j), x - i), mix(hash(i, j + 1), hash(i + 1, j + 1), x - i), y - j);
    };
  }

  function generate(seed) {
    const n = noise(seed);
    land = [];
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const h = n(x / 11, y / 11) * 0.55 + n(x / 5, y / 5) * 0.3 + n(x / 2.4, y / 2.4) * 0.15;
      const edge = Math.hypot(x / (N - 1) - 0.5, y / (N - 1) - 0.5) * 2;
      const mask = Math.max(0, 1 - (edge + (n(x / 8 + 50, y / 8) - 0.5) * 0.5) ** 2);
      land.push(Math.round((h * 1.35) ** 1.9 * mask * LEVELS));
    }
  }

  // Top, left and right face colours, from beach to snow.
  const bands = [
    [SEA + 1, "#f0d9a0", "#cfae72", "#b18f58"],
    [6, "#7fb95a", "#5b9144", "#457236"],
    [9, "#4f9152", "#3a713f", "#2c5933"],
    [11, "#a29a8b", "#7d766a", "#625c53"],
    [99, "#ffffff", "#c9d8dd", "#a9bdc4"],
  ];

  function draw(progress) {
    const scale = Math.min(devicePixelRatio || 1, 2);
    const w = canvas.clientWidth * scale, h = canvas.clientHeight * scale;
    if (canvas.width !== Math.round(w) || canvas.height !== Math.round(h)) {
      canvas.width = Math.round(w);
      canvas.height = Math.round(h);
    }
    ctx.clearRect(0, 0, w, h);
    const a = w / (N * 1.46), b = a * 0.52, up = a * 1.35;
    const top = h * 0.54 - N * b;
    const face = (color, ...p) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let i = 0; i < p.length; i += 2) ctx.lineTo(p[i], p[i + 1]);
      ctx.fill();
    };
    const at = (x, y) => (x < N && y < N ? land[y * N + x] : 0);
    for (let s = 0; s <= 2 * N - 2; s++) for (let x = Math.max(0, s - N + 1); x <= Math.min(s, N - 1); x++) {
      const y = s - x, full = land[y * N + x];
      const edge = Math.hypot(x - N / 2, y - N / 2) / (N / 2);
      const cx = w / 2 + (x - y) * a, base = top + s * b;
      if (full <= SEA) {
        if (edge > 0.98) continue;
        const near = full > 0;
        const cy = base - SEA * up;
        face(near ? "#3fb0b8" : "#1c7f90", cx, cy - 0.5, cx + a + 0.5, cy + b, cx, cy + 2 * b + 0.5, cx - a - 0.5, cy + b);
        continue;
      }
      const rise = Math.min(1, Math.max(0, progress * 1.7 - edge * 0.7));
      const z = SEA + (full - SEA) * (1 - (1 - rise) ** 3);
      const [, light, left, right] = bands.find(([limit]) => full <= limit);
      const cy = base - z * up;
      const drop = (next) => Math.max(0, z - Math.max(SEA, Math.min(next, z))) * up;
      const l = drop(at(x, y + 1)), r = drop(at(x + 1, y));
      if (l) face(left, cx - a, cy + b, cx, cy + 2 * b, cx, cy + 2 * b + l + 0.5, cx - a, cy + b + l + 0.5);
      if (r) face(right, cx + a, cy + b, cx, cy + 2 * b, cx, cy + 2 * b + r + 0.5, cx + a, cy + b + r + 0.5);
      face(light, cx, cy, cx + a, cy + b, cx, cy + 2 * b, cx - a, cy + b);
    }
  }

  function animate(now) {
    const progress = still ? 1 : Math.min(1, (now - started) / 1100);
    draw(progress);
    frame = progress < 1 ? requestAnimationFrame(animate) : 0;
  }

  function show(seed) {
    generate(seed);
    cancelAnimationFrame(frame);
    started = performance.now();
    frame = requestAnimationFrame(animate);
  }

  button.addEventListener("click", () => show(Math.floor(Math.random() * 1e6)));
  new ResizeObserver(() => { if (!frame) draw(1); }).observe(canvas);
  show(16);
}
