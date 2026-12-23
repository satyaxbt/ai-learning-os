// The sky and orchard are cached. Only the flexible canopy, fireflies,
// falling leaves and the small robot are drawn again during interaction.
export function mountGarden(
  canvas: HTMLCanvasElement,
  tree: HTMLButtonElement,
  bot: HTMLButtonElement,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const bg = document.createElement("canvas"),
    crown = document.createElement("canvas");
  crown.width = 100;
  crown.height = 84;
  let g: CanvasRenderingContext2D = ctx,
    w = 0,
    h = 0,
    x = 0,
    y = 0,
    pos = 0,
    ground = 0,
    scale = 1,
    seed = 984,
    frame = 0,
    last = 0,
    visible = false,
    angle = 0,
    speed = 0,
    heart = -10;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let touch:
    | {
        id: number;
        start: number;
        offset: number;
        target: HTMLButtonElement;
      }
    | undefined;
  const random = () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  const bugs: number[][] = [],
    leaves: number[][] = [];
  const round = Math.round,
    ink = "#061233",
    snow = "#fff9d9",
    mint = "#56eff2";
  function rect(
    left: number,
    top: number,
    width: number,
    height: number,
    c: string | CanvasGradient,
  ) {
    g.fillStyle = c;
    g.fillRect(round(left), round(top), round(width), round(height));
  }
  function dot(cx: number, cy: number, r: number, c: string, ry = r) {
    for (let j = -ry; j <= ry; j++) {
      const a = round(r * Math.sqrt(1 - (j * j) / (ry * ry)));
      rect(cx - a, cy + j, a * 2 + 1, 1, c);
    }
  }
  function branch(
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    size: number,
    col: string,
  ) {
    const n = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));
    for (let j = 0; j <= n; j++)
      rect(x1 + ((x2 - x1) * j) / n, y1 + ((y2 - y1) * j) / n, size, size, col);
  }
  function sprig(cx: number, cy: number, size: number, col: string) {
    rect(cx, cy - size, size * 0.11, size, col);
    for (let j = 2; j < size; j++) {
      const spread = round(j * 0.22 * (0.67 + random() * 0.38));
      rect(cx - spread, cy - size + j, spread * 2 + 1, 1, col);
    }
  }
  function star(cx: number, cy: number, k: number, col: string) {
    rect(cx - k, cy, 2 * k + 1, 1, col);
    rect(cx, cy - k, 1, 2 * k + 1, col);
  }
  function drawTree() {
    g = crown.getContext("2d")!;
    g.clearRect(0, 0, 100, 84);
    // Bark, roots and branching structure.
    for (const [ox, oy, ex, ey, n] of [
      [49, 79, 51, 47, 9],
      [51, 53, 45, 34, 6],
      [54, 56, 68, 43, 5],
      [49, 61, 31, 45, 4],
      [42, 81, 52, 76, 5],
      [58, 78, 66, 82, 4],
      [34, 49, 34, 35, 3],
      [64, 47, 79, 39, 3],
    ]) {
      branch(ox, oy, ex, ey, n, ink);
      branch(ox, oy, ex, ey, Math.max(1, n - 2), "#4a284e");
      branch(ox, oy, ex, ey, 1, "#ba6278");
    }
    rect(51, 65, 2, 10, "#824161");
    rect(53, 55, 1, 11, "#ad5162");
    const clusters = [
      [27, 42, 14],
      [70, 39, 16],
      [51, 40, 17],
      [36, 30, 17],
      [60, 27, 18],
      [80, 36, 10],
      [16, 37, 10],
      [27, 26, 11],
      [46, 21, 18],
      [64, 19, 10],
      [47, 10, 9],
    ];
    for (const [a, b, r] of clusters) {
      dot(a, b, r + 2, ink, round(r * 0.75) + 1);
      dot(a, b - 1, r + 1, "#103761", round(r * 0.76));
      for (let k = 0; k < 48; k++) {
        const theta = random() * Math.PI * 2,
          dist = Math.sqrt(random()) * r;
        const xx = round(a + Math.sin(theta) * dist),
          yy = round(b + Math.cos(theta) * dist * 0.66);
        const light = (b - yy) / r + ((a - xx) / r) * 0.35 + random() * 0.54;
        const shade =
          light > 0.94
            ? "#76e6af"
            : light > 0.62
              ? "#30b49d"
              : light > 0.22
                ? "#138293"
                : light > -0.04
                  ? "#165685"
                  : "#173968";
        dot(xx, yy, round(random() * 3) + 1, shade, round(random() * 2) + 1);
        if (light > 0.38) {
          rect(xx - 1, yy - 2, 2, 1, light > 0.84 ? "#ccef9d" : "#50d6b2");
        }
      }
    }
    for (const [a, b] of [
      [18, 43],
      [36, 29],
      [56, 36],
      [70, 21],
      [81, 40],
      [45, 15],
    ]) {
      rect(a, b - 1, 1, 2, "#543762");
      dot(a, b + 2, 2, "#d84950");
      rect(a - 1, b + 1, 3, 2, "#ff8b5d");
      rect(a - 1, b + 1, 1, 1, "#ffed90");
    }
  }
  function place(
    target: HTMLButtonElement,
    cx: number,
    bottom: number,
    ww: number,
    hh: number,
  ) {
    const s = target.style;
    s.width = (ww / w) * 100 + "%";
    s.height = (hh / h) * 100 + "%";
    s.left = (cx / w) * 100 + "%";
    s.bottom = ((h - bottom) / h) * 100 + "%";
  }
  function rebuild() {
    const width = canvas.clientWidth,
      height = canvas.clientHeight;
    if (width < 4 || height < 4) return;
    seed = 582;
    const small = width <= 740;
    h = small ? 190 : 121;
    w = Math.max(121, round((width / height) * h));
    scale = width / w;
    bg.width = canvas.width = w;
    bg.height = canvas.height = h;
    bugs.length = 0;
    leaves.length = 0;
    x = round(Math.min(w - 44, small ? w * 0.72 : w * 0.82));
    y = h - 13;
    ground = y + 1;
    const start = small ? x - 48 : x - 65;
    pos = Math.max(20, start);
    place(tree, x, y, 91, 84);
    place(bot, pos, ground + 3, 39, 44);
    g = bg.getContext("2d")!;
    const sky = g.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#08174b");
    sky.addColorStop(small ? 0.48 : 0.28, "#19367f");
    sky.addColorStop(0.77, "#637ce7");
    sky.addColorStop(1, "#e29bd6");
    rect(0, 0, w, h, sky);
    const moon = round(small ? w * 0.22 : w * 0.58),
      top = small ? h - 72 : 32;
    const glow = g.createRadialGradient(moon, top, 1, moon, top, 42);
    glow.addColorStop(0, "#9ee6ffbb");
    glow.addColorStop(0.5, "#749fff45");
    glow.addColorStop(1, "#7099ff00");
    rect(moon - 43, top - 43, 86, 86, glow);
    dot(moon, top, 9, "#acf1ff");
    dot(moon - 1, top - 1, 8, "#fff9d9");
    for (let i = 0; i < w * 0.43; i++) {
      const a = random() * w,
        b = random() * (h - 44);
      if ((a - moon) ** 2 + (b - top) ** 2 > 140)
        star(a, b, i % 17 ? 0 : 1, i % 4 === 0 ? "#ffebac" : "#b1d4ff");
    }
    for (let i = 0; i < w / 27; i++) {
      const a = random() * w,
        b = h - 33 - random() * (small ? 31 : 45);
      rect(a - 18, b, 34, 1, "#8fbeff6e");
      rect(a - 9, b - 2, 18, 2, "#8fbeff6e");
      rect(a - 5, b - 4, 10, 2, "#8fbeff6e");
    }
    for (let layer = 0; layer < 3; layer++) {
      const col = ["#455dc1", "#284691", "#102858"][layer];
      let noise = 0;
      for (let i = 0; i < w; i++) {
        noise = noise * 0.83 + (random() - 0.5) * 2;
        const ridge = round(
          y -
            32 +
            layer * 11 +
            6 * Math.sin(i / 29 + layer) +
            2 * Math.sin(i / 8) +
            noise,
        );
        rect(i, ridge, 1, h - ridge, col);
        if (layer && random() < 0.22)
          sprig(i, ridge + 2, round(random() * layer * 8) + 5, col);
      }
    }
    if (!small) {
      const dark = g.createLinearGradient(0, 0, w * 0.59, 0);
      dark.addColorStop(0, "#071441f2");
      dark.addColorStop(0.52, "#0a1951e3");
      dark.addColorStop(1, "#0c185000");
      rect(0, 0, w, h, dark);
    } else {
      const dark = g.createLinearGradient(0, 0, 0, 105);
      dark.addColorStop(0, "#061038bc");
      dark.addColorStop(0.7, "#08174b8a");
      dark.addColorStop(1, "#10236500");
      rect(0, 0, w, h, dark);
    }
    for (const side of [1, -1])
      for (let i = 0; i < 8; i++)
        sprig(
          side > 0 ? i * 4 : w - i * 3,
          y,
          round((28 - 2 * i + random() * 16) * (small ? 0.6 : 1)),
          ink,
        );
    rect(0, y, w, h - y, ink);
    for (let i = 0; i < w; i++) {
      const grass = round(random() * 3);
      rect(i, y - grass, 1, grass + 3, "#125473");
      rect(i, y - grass, 1, 2, "#259287");
      if (random() < 0.65) rect(i, y - grass, 1, 1, "#74dba2");
      if (random() < 0.11) {
        rect(i, y - 5, 1, 5, "#229980");
        rect(i - 1, y - 6, 3, 2, random() < 0.5 ? "#ff9bb1" : "#ffe493");
      }
      if (random() < 0.25) rect(i, y + 4 + random() * 4, 2, 1, "#14305b");
    }
    for (let i = 0; i < 24; i++)
      bugs.push([random() * w, y - random() * 31 - 5, random() * 6.28]);
    drawTree();
    g = ctx!;
    paint(0);
  }

  function robot(t: number) {
    const delta = t - heart,
      jump =
        delta >= 0 && delta < 0.58 && !reduced.matches
          ? round(11 * Math.sin(delta * 5.416))
          : 0;
    const happy = delta >= 0 && delta < 1.5;
    const idle = reduced.matches ? 0 : round(Math.sin(t * 2.4));
    const left = round(pos),
      base = ground - jump;
    dot(left, ground, 15, "#071132", 2);
    g.save();
    g.translate(left, base);
    // Boots, gloves and suit
    for (const i of [-9, 2]) {
      rect(i, -7, 8, 7, ink);
      rect(i + 1, -5, 6, 3, "#77a9ec");
      rect(i + 1, -4, 4, 2, snow);
    }
    rect(-8, -16, 17, 12, ink);
    rect(-6, -15, 13, 9, "#81a8e3");
    rect(-6, -14, 11, 7, snow);
    rect(-2, -11, 5, 4, "#2561e7");
    rect(-1, -10, 2, 1, mint);
    for (const side of [-1, 1]) {
      const sy = happy && side === 1 ? -20 : -12;
      const sx = side < 0 ? -13 : 9;
      rect(sx, sy, 6, 7, ink);
      rect(sx + 1, sy + 1, 4, 5, "#98b8ed");
      rect(sx + 1, sy + 1, 3, 3, snow);
    }
    g.translate(0, idle);
    rect(0, -34, 2, 7, ink);
    dot(0, -35, 3, ink);
    dot(0, -35, 2, "#fe8239");
    rect(-1, -36, 2, 2, "#fff27e");
    rect(-10, -31, 21, 19, ink);
    rect(-13, -28, 27, 13, ink);
    rect(-9, -30, 19, 17, "#8cb7ef");
    rect(-12, -27, 25, 12, "#a3c4fc");
    rect(-9, -30, 16, 14, snow);
    rect(-11, -28, 21, 12, snow);
    rect(-9, -26, 19, 10, ink);
    rect(-8, -27, 17, 12, ink);
    for (const i of [-6, 3]) {
      if (happy) {
        rect(i, -22, 4, 2, mint);
        rect(i - 1, -21, 2, 2, mint);
        rect(i + 3, -21, 2, 2, mint);
      } else if (!reduced.matches && t % 4.7 > 4.54) rect(i, -20, 4, 1, mint);
      else {
        rect(i, -24, 4, 6, mint);
        rect(i, -24, 3, 2, "white");
      }
      rect(i - 1, -18, 3, 1, "#f291ad");
    }
    for (const i of [-15, 12]) {
      rect(i, -25, 5, 10, ink);
      rect(i + 1, -24, 3, 8, "#2671f3");
      rect(i + 1, -23, 1, 5, mint);
    }
    if (happy) {
      g.translate(0, reduced.matches ? -46 : -43 - round(delta * 7));
      const red = "#ff6385";
      rect(-5, -3, 11, 4, red);
      rect(-4, -5, 3, 3, red);
      rect(2, -5, 3, 3, red);
      for (let j = 0; j < 5; j++) rect(-4 + j, j + 1, 9 - j * 2, 1, red);
      rect(-3, -4, 2, 2, snow);
    }
    g.restore();
  }
  function paint(t: number) {
    if (!w || !h) return;
    g.drawImage(bg, 0, 0);
    for (const [a, b, k] of bugs) {
      const drift = reduced.matches ? 0 : Math.sin(t + k);
      if (drift > -0.55) {
        rect(a + drift * 3, b + drift * 2, 1, 1, "#fff09b");
        if (drift > 0.79) star(a + drift * 3, b + drift * 2, 1, "#ffcf77");
      }
    }
    if (Math.abs(angle) < 0.5) g.drawImage(crown, x - 50, y - 84);
    else
      for (let j = 0; j < 84; j++)
        g.drawImage(
          crown,
          0,
          j,
          100,
          1,
          x - 50 + round(angle * (1 - j / 84) ** 1.4),
          y - 84 + j,
          100,
          1,
        );
    for (const [a, b, phase, start] of leaves) {
      const elapsed = t - start,
        cy = b + elapsed * 23;
      if (cy < y)
        rect(
          a + Math.sin(phase + elapsed * 5) * 4 - elapsed * 3,
          cy,
          elapsed % 0.3 < 0.13 ? 1 : 3,
          2,
          phase > 2 ? "#ffe162" : "#85ecb3",
        );
    }
    robot(t);
  }
  function loop(ms: number) {
    frame = 0;
    if (!visible) return;
    if (ms - last >= 40) {
      if (touch?.target !== tree) {
        speed = (speed - angle * 0.14) * 0.81;
        angle += speed;
        if (Math.abs(angle) + Math.abs(speed) < 0.06) angle = speed = 0;
      }
      paint(ms / 1000);
      last = ms;
    }
    if (!reduced.matches) frame = requestAnimationFrame(loop);
  }
  function start() {
    if (!frame && visible) frame = requestAnimationFrame(loop);
  }
  let timer: number | undefined;
  function reaction() {
    heart = performance.now() / 1000;
    if (reduced.matches) {
      paint(heart);
      clearTimeout(timer);
      timer = window.setTimeout(() => paint(heart + 2), 1600);
    }
  }
  function shake() {
    reaction();
    if (reduced.matches) return;
    if (Math.abs(angle) < 3) speed = 5;
    leaves.length = 0;
    for (let j = 0; j < 16; j++)
      leaves.push([
        x - 29 + random() * 62,
        y - 42 - random() * 29,
        random() * 6,
        heart,
      ]);
  }
  function down(e: PointerEvent) {
    if (!e.isPrimary || e.button !== 0 || touch) return;
    const target = e.currentTarget as HTMLButtonElement;
    target.setPointerCapture(e.pointerId);
    touch = {
      id: e.pointerId,
      start: e.clientX,
      offset: pos,
      target,
    };
  }
  function move(e: PointerEvent) {
    if (!touch || touch.id !== e.pointerId) return;
    const delta = (e.clientX - touch.start) / scale;

    if (touch.target === bot) {
      pos = Math.max(18, Math.min(w - 18, touch.offset + delta));
      place(bot, pos, ground + 3, 39, 44);
    } else {
      angle = Math.max(-13, Math.min(13, delta));
      speed = 0;
    }
    if (reduced.matches) paint(performance.now() / 1000);
  }
  function up(e: PointerEvent) {
    if (!touch || touch.id !== e.pointerId) return;
    touch = undefined;
    if (reduced.matches) {
      angle = 0;
      paint(performance.now() / 1000);
    }
  }
  function key(e: KeyboardEvent) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    pos = Math.max(
      18,
      Math.min(w - 18, pos + (e.key === "ArrowLeft" ? -9 : 9)),
    );
    place(bot, pos, ground + 3, 39, 44);
    paint(performance.now() / 1000);
  }
  const listeners = new AbortController(),
    opts = { signal: listeners.signal };
  for (const target of [tree, bot]) {
    target.addEventListener("pointerdown", down, opts);
    target.addEventListener("pointermove", move, opts);
    target.addEventListener("lostpointercapture", up, opts);
  }
  tree.addEventListener("click", shake, opts);
  bot.addEventListener("click", reaction, opts);
  bot.addEventListener("keydown", key, opts);
  const resize = new ResizeObserver(() => {
    if (visible) rebuild();
  });
  resize.observe(canvas);
  const watcher = new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting;
      if (visible) {
        if (!w || scale * w !== canvas.clientWidth) rebuild();
        start();
      }
    },
    { rootMargin: "120px" },
  );
  watcher.observe(canvas);
  reduced.addEventListener(
    "change",
    () => {
      angle = speed = 0;
      leaves.length = 0;
      start();
    },
    opts,
  );
  return () => {
    listeners.abort();
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    resize.disconnect();
    watcher.disconnect();
  };
}
