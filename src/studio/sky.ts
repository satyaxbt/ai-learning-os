export function mountSky(
  c: HTMLCanvasElement,
  bot: HTMLButtonElement,
  portrait = false,
) {
  const ctx = c.getContext("2d")!;
  const bg = document.createElement("canvas"),
    front = document.createElement("canvas"),
    character = document.createElement("canvas");
  character.width = 140;
  character.height = 150;
  let g: CanvasRenderingContext2D,
    w: number,
    h: number,
    cx: number,
    cy: number,
    s: number,
    phone: boolean,
    seed = 20,
    stars: number[][] = [],
    mx = -3,
    my = 1,
    dx = -3,
    dy = 0,
    wave = 0,
    frame = 0,
    visible = true,
    last = 0;
  const less = matchMedia("(prefers-reduced-motion: reduce)");
  const rng = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  function rect(
    x: number,
    y: number,
    a: number,
    b: number,
    col: string | CanvasGradient,
  ) {
    g.fillStyle = col;
    g.fillRect(Math.round(x), Math.round(y), Math.round(a), Math.round(b));
  }
  function line(
    x: number,
    y: number,
    X: number,
    Y: number,
    color: string | CanvasGradient,
    n = 1,
  ) {
    const steps = Math.max(1, Math.abs(X - x), Math.abs(Y - y));
    for (let i = 0; i <= steps; i++)
      rect(x + ((X - x) * i) / steps, y + ((Y - y) * i) / steps, n, n, color);
  }
  function oval(
    x: number,
    y: number,
    rx: number,
    ry: number,
    color: string | CanvasGradient,
  ) {
    for (let j = -ry; j <= ry; j++) {
      const l = Math.round(rx * Math.sqrt(1 - (j * j) / ry / ry));
      rect(x - l, y + j, l * 2 + 1, 1, color);
    }
  }
  function box(
    x: number,
    y: number,
    a: number,
    b: number,
    k: number,
    col: string | CanvasGradient,
  ) {
    rect(x + k, y, a - 2 * k, b, col);
    for (let i = 1; i <= k; i++)
      rect(x + k - i, y + i, a - 2 * k + 2 * i, b - 2 * i, col);
  }
  function sparkle(
    x: number,
    y: number,
    k: number,
    col: string | CanvasGradient,
  ) {
    rect(x - k, y, k * 2 + 1, 1, col);
    rect(x, y - k, 1, k * 2 + 1, col);
    if (k >= 3) rect(x - 1, y - 1, 3, 3, col);
  }
  function cloud(
    x: number,
    y: number,
    scale: number,
    col: string | CanvasGradient,
    light: string,
  ) {
    for (const [a, b, d, e] of [
      [-30, 0, 90, 2],
      [-20, -2, 67, 3],
      [-12, -5, 54, 3],
      [-4, -8, 27, 4],
      [2, -12, 14, 4],
      [6, -14, 7, 2],
      [20, -6, 12, 2],
      [31, -8, 5, 4],
      [26, -1, 40, 2],
      [-47, 4, 29, 1],
      [22, 5, 13, 1],
    ])
      rect(
        x + a * scale,
        y + b * scale,
        d * scale,
        Math.max(1, e * scale),
        col,
      );
    rect(x + 2 * scale, y - 12 * scale, 13 * scale, 1, light);
    rect(x - 30 * scale, y, 19 * scale, 1, light);
  }
  function terrain(
    base: number,
    amp: number,
    col: string | CanvasGradient,
    depth: number,
  ) {
    let run = 0;
    for (let x = 0; x < w; x++) {
      const d = x / w;
      run += (rng() - 0.5) * 1.65;
      run *= 0.82;
      let y =
        base +
        amp *
          (Math.sin(12 * d + depth) * 0.42 +
            Math.sin(21 * d + depth * 10) * 0.24 +
            Math.sin(50 * d + depth * 4) * 0.12) +
        run;
      if (!phone) y += Math.max(0, 0.61 - d) * 44;
      rect(x, y, 1, h - y + 2, col);
      if (depth > 2 && rng() < 0.26) {
        const z = 1 + Math.round(rng() * depth * 1.35);
        for (let i = 0; i < z; i++)
          rect(
            x - Math.floor(i / 4),
            y - z + i,
            1 + Math.floor(i / 4) * 2,
            3,
            col,
          );
      }
    }
  }
  function tree(
    x: number,
    y: number,
    k: number,
    col: string | CanvasGradient,
    lit: string,
  ) {
    rect(x, y - k, 2, k + 3, col);
    for (let i = 2; i < k; i++) {
      const a = Math.round(i * 0.25 * (1 - (i % 7) * 0.06) + rng() * 0.9);
      rect(x - a, y - k + i, a * 2 + 1, 1, col);
      if (i % 3 === 0) rect(x - a, y - k + i, a * 0.45 + 1, 1, lit);
    }
  }
  function make() {
    const { clientWidth: width, clientHeight: height } = c;
    phone = portrait || width <= 710;
    h = portrait
      ? 338
      : phone
        ? Math.round((255 * 590) / Math.min(height, 675))
        : 196;
    w = Math.max(1, Math.round((width / height) * h));
    s = portrait ? Math.min(1, w / 160) : phone ? 0.73 : Math.min(1, w / 365);
    cx = Math.round(w * (portrait ? 0.5 : phone ? 0.65 : 0.754));
    cy = Math.round(h * (phone ? 0.934 : 0.805));
    if (!phone && w > 590) cx = Math.round(w / 2 + 148);
    for (const el of [bg, front, c]) {
      el.width = w;
      el.height = h;
    }
    g = bg.getContext("2d")!;
    seed = 23;
    stars = [];
    const gradient = g.createLinearGradient(0, 0, 0, h);
    (
      [
        [0, "#142e9f"],
        [0.35, "#2155d4"],
        [0.61, "#4087f4"],
        [0.79, "#89c7ff"],
        [1, "#d1f2ff"],
      ] as const
    ).forEach(([p, color]) => gradient.addColorStop(p, color));
    rect(0, 0, w, h, gradient);
    const glow = g.createRadialGradient(
      cx + 18,
      cy - 35,
      8,
      cx + 18,
      cy - 35,
      165,
    );
    glow.addColorStop(0, "#83d9ffbe");
    glow.addColorStop(0.55, "#3779fc63");
    glow.addColorStop(1, "#2642d900");
    rect(0, 0, w, h, glow);
    for (let i = 0; i < w * 0.32; i++) {
      const x = Math.floor(rng() * w),
        y = Math.floor(rng() * (phone ? h * 0.92 : h * 0.68));
      if ((x < w * 0.48 && !phone) || (phone && y < h * 0.57 && x < w * 0.83))
        continue;
      stars.push([x, y, rng() * 6, rng() < 0.09 ? 2 : 0]);
    }
    const skyY = cy - 99 * s;
    const sunX = Math.round(cx + 68 * s),
      sunY = Math.round(skyY + 9 * s);
    const haze = g.createRadialGradient(sunX, sunY, 8, sunX, sunY, 36 * s);
    haze.addColorStop(0, "#d2efff5a");
    haze.addColorStop(1, "#a1eaff00");
    rect(sunX - 42, sunY - 42, 84, 84, haze);
    oval(sunX, sunY, Math.round(14 * s), Math.round(14 * s), "#fffacc");
    oval(sunX - 5, sunY + 3, Math.floor(s * 2), Math.floor(s * 2), "#ffefa9");
    cloud(sunX - 19 * s, sunY + 11 * s, s * 0.89, "#a2cbfc", "#e6f6ff");
    cloud(cx - 86 * s, cy - 48 * s, s * 0.8, "#84b6f7", "#c7e5ff");
    cloud(cx + 85 * s, cy - 27 * s, s * 1.06, "#b8defd", "#d2edff");
    cloud(cx - 52 * s, cy - 20 * s, s * 0.64, "#bdddfb", "#d5edff");
    if (!phone)
      cloud(cx - 109 * s, cy - 85 * s, s * 0.48, "#558cec", "#76aafb");
    terrain(cy - 12, 21, "#6096ed", 1.2);
    terrain(cy + 3, 21, "#346cda", 2);
    terrain(cy + 13, 20, "#1f4db2", 3);
    terrain(cy + 28, 20, "#132e84", 4);
    if (!phone) {
      const fade = g.createLinearGradient(0, 0, cx - 47 * s, 0);
      fade.addColorStop(0, "#0a268ad9");
      fade.addColorStop(0.48, "#1134a3da");
      fade.addColorStop(0.79, "#1446bf81");
      fade.addColorStop(1, "#1646b600");
      rect(0, 0, w, h, fade);
    } else {
      const f = g.createLinearGradient(0, 0, 0, cy);
      f.addColorStop(0, "#122da3aa");
      f.addColorStop(0.55, "#103cbbd0");
      f.addColorStop(1, "#1d48b000");
      rect(0, 0, w, h, f);
    }
    g = front.getContext("2d")!;
    for (let i = 0; i < 13; i++) {
      const x = cx + (59 + rng() * 79) * s;
      tree(
        Math.round(x),
        cy + 11,
        Math.round((17 + rng() * 50) * s),
        "#122c77",
        "#2252ae",
      );
    }
    for (let i = 0; i < 6; i++)
      tree(
        Math.round(cx - (55 + i * 7) * s),
        cy + 28,
        Math.round(rng() * 26 * s + 6),
        "#102765",
        "#1b409d",
      );
    const ridge = [];
    for (let x = 0; x < w; x++) {
      const off = (x - cx) / s;
      let y =
        cy +
        2 * s +
        Math.floor(2 * Math.sin(off * 0.08)) +
        Math.round(Math.max(0, -off - 40) * 0.49 * s) -
        Math.floor(Math.max(0, off - 52) * 0.18 * s) +
        Math.floor(2 * rng());
      if (off < -62) y += Math.floor(8 * s);
      ridge[x] = y;
      rect(x, y, 1, h, "#081b55");
      rect(x, y - 1, 1, 2 + rng() * 3, "#1f5ab6");
      rect(x, y - 1, 1, 2, "#36a9de");
      if (rng() < 0.6) line(x, y, x - 1, y - 1 - rng() * 3, "#6dd6e8");
      for (let j = 0; j < 5; j++)
        if (rng() < 0.75)
          rect(
            x,
            y + 4 + Math.floor(rng() * 17),
            1 + rng() * 5,
            1 + rng() * 2,
            rng() < 0.4 ? "#133a85" : "#102967",
          );
    }
    for (let i = 0; i < 270; i++) {
      const x = Math.floor(cx + (rng() - 0.49) * 215 * s),
        y = ridge[x] + rng() * 20;
      if (x < 0 || x > w || (Math.abs(x - cx) < 33 * s && y < cy + 10))
        continue;
      const top = y - Math.floor(3 + rng() * 12 * s),
        col = rng() < 0.45 ? "#187cbd" : "#144fa4";
      line(x, y, x - 2, top, col);
      line(x - 2, top + 6, x + 2, top + 3, col);
      if (rng() < 0.24) {
        const cc = rng() < 0.57 ? "#ffe290" : "#9fdfff";
        rect(x - 3, top, 3, 2, cc);
        rect(x - 2, top - 1, 1, 1, "#fffcdf");
      }
    }
    g = ctx;
  }
  function drawBot(t: number) {
    g = character.getContext("2d")!;
    g.clearRect(0, 0, 140, 150);
    const ink = "#081641",
      mid = "#789fdf",
      shade = "#b7cdf4",
      snow = "#fffae7",
      white = "#ffffff",
      blue = "#1a57d8",
      navy = "#102c77",
      aqua = "#56ddff";
    const greet = t < wave,
      blink = !less.matches && t % 4.75 > 0.0 && t % 4.75 < 0.14;
    const idle = less.matches ? 0 : Math.round(Math.sin(t * 2.3) * 1.15);
    const offx = Math.round(dx * 0.49),
      offy = Math.round(dy * 0.5) + idle;
    // Weight on the ledge, seated boots and torso
    oval(70, 131, 43, 5, "#102257");
    function armor(x: number, y: number, a: number, b: number, k: number) {
      box(x, y, a, b, k, ink);
      box(x + 2, y + 2, a - 4, b - 4, k - 1, mid);
      box(x + 2, y + 2, a - 6, b - 7, k - 1, shade);
      box(x + 2, y + 2, a - 8, b - 10, k - 1, snow);
      rect(x + k + 1, y + 2, a - 2 * k - 4, 2, white);
    }
    armor(53, 84, 43, 43, 7);
    rect(62, 82, 22, 8, ink);
    rect(65, 84, 15, 4, blue);
    armor(82, 94, 22, 28, 7);
    armor(39, 98, 21, 20, 5);
    armor(36, 114, 23, 20, 6);
    armor(74, 115, 24, 20, 6);
    for (const x of [36, 74]) {
      box(x + 3, 120, 13, 11, 3, navy);
      rect(x + 5, 124, 8, 2, blue);
    }
    g.save();
    g.translate(offx, offy);
    // Antenna, case, headphone cushions and dial
    rect(72, 23, 5, 18, ink);
    rect(73, 23, 2, 16, "#9cc5ff");
    const y = 18 + idle;
    box(68, y, 13, 13, 4, ink);
    box(70, y + 2, 9, 9, 3, "#ff812e");
    rect(72, y + 3, 5, 4, "#ffcd56");
    rect(72, y + 3, 2, 2, white);
    box(27, 53, 16, 24, 4, ink);
    box(29, 55, 10, 20, 3, blue);
    rect(29, 58, 2, 12, aqua);
    armor(34, 35, 74, 54, 10);
    rect(49, 39, 31, 1, "#fff");
    rect(92, 44, 4, 2, "#bed2fa");
    rect(97, 46, 2, 2, mid);
    box(39, 45, 56, 36, 7, "#779cce");
    box(40, 46, 54, 33, 6, ink);
    box(42, 49, 49, 27, 5, "#0b2053");
    rect(45, 49, 39, 1, "#294583");
    rect(43, 51, 10, 2, "#233d74");
    box(98, 51, 17, 28, 5, ink);
    box(100, 53, 13, 24, 4, navy);
    box(100, 53, 11, 21, 3, blue);
    rect(102, 53, 7, 3, "#53b4ff");
    rect(101, 56, 2, 12, "#438bff");
    rect(106, 61, 3, 9, "#84d9ff");
    for (let i = 0; i < 3; i++) rect(67 + i * 4, 83, 2, 2, mid);
    for (const x of [55, 76]) {
      const ex = x + Math.round(dx),
        ey = 58 + Math.round(dy);
      if (greet) {
        line(ex - 2, ey + 5, ex + 2, ey + 1, aqua, 2);
        line(ex + 2, ey + 1, ex + 6, ey + 5, aqua, 2);
      } else if (blink) rect(ex, ey + 5, 6, 2, aqua);
      else {
        box(ex - 1, ey - 1, 8, 13, 2, "#0c527f");
        box(ex, ey, 6, 11, 1, aqua);
        rect(ex + 1, ey + 1, 4, 3, "#dcffff");
      }
      rect(ex - 3, 71, 4, 1, "#308cc8");
    }
    g.restore();
    // Laptop hinge and display back
    const lift = greet ? 1 : 0;
    g.save();
    g.translate(0, -lift);
    box(35, 119, 59, 6, 1, ink);
    rect(39, 120, 51, 2, "#9fc8fc");
    for (let y = 0; y < 28; y++) {
      const x = 25 + Math.floor(y * 0.28);
      rect(x, 94 + y, 47, 1, ink);
      if (y >= 2 && y < 26) {
        rect(x + 2, 94 + y, 43, 1, "#437afb");
        rect(x + 3, 94 + y, 41, 1, "#1a44b9");
        if (y < 5) rect(x + 3, 94 + y, 40, 1, "#659fff");
      }
    }
    for (let i = 0; i < 9; i++) {
      rect(47 + Math.round(i * 0.28), 104 + i, 2, 1, white);
      rect(54 + Math.round(i * 0.28), 104 + i, 2, 1, white);
      rect(47 + Math.round(i * 1.1), 104 + i, 2, 1, white);
    }
    rect(37, 117, 5, 1, aqua);
    g.restore();
    // Articulated waving arm
    if (greet) {
      const a = Math.sin((wave - t) * 12) * 0.44;
      const tx = Math.round(107 + Math.sin(a + 0.6) * 15),
        ty = Math.round(99 - Math.cos(a + 0.6) * 20);
      line(100, 107, tx, ty, ink, 10);
      line(102, 109, tx + 1, ty + 1, shade, 6);
      armor(tx - 3, ty - 5, 17, 17, 5);
      for (let i = 0; i < 3; i++) rect(tx + i * 4, ty - 6, 2, 4, ink);
    } else {
      armor(82, 106, 17, 15, 4);
      rect(85, 112, 2, 4, mid);
      rect(89, 112, 2, 4, mid);
    }
    g = ctx;
    g.imageSmoothingEnabled = false;
    const size = Math.round(140 * s);
    g.drawImage(
      character,
      Math.round(cx - 70 * s),
      Math.round(cy - 129 * s),
      size,
      Math.round(150 * s),
    );
  }
  function paint(ms = 0) {
    const t = ms / 1000;
    g = ctx;
    g.drawImage(bg, 0, 0);
    for (const [x, y, phase, k] of stars) {
      g.globalAlpha = 0.58 + 0.32 * Math.sin(phase + 1.6 * t);
      sparkle(x, y, k, "#e0f8ff");
    }
    g.globalAlpha = 1;
    for (const [a, b, j] of [
      [-57, -84, 3],
      [-67, -72, 1],
      [47, -52, 2],
      [-48, -38, 2],
      [36, -110, 1],
    ])
      sparkle(Math.round(cx + a * s), Math.round(cy + b * s), j, "#ffebb8");
    if (!less.matches && t % 11 < 1.65) {
      const r = (t % 11) / 1.65;
      for (let i = 0; i < 19; i++) {
        g.globalAlpha = Math.max(0, (1 - i / 18) * Math.sin(r * Math.PI));
        rect(
          cx + (35 - r * 105 + i) * s,
          cy - (128 - r * 38 + i * 0.36) * s,
          1,
          1,
          "#fff",
        );
      }
      g.globalAlpha = 1;
    }
    g.drawImage(front, 0, 0);
    dx += (mx - dx) * 0.28;
    dy += (my - dy) * 0.28;
    drawBot(t);
  }
  function loop(tm: number) {
    if (!visible || less.matches) return;
    if (tm - last > 42) {
      paint(tm);
      last = tm;
    }
    frame = requestAnimationFrame(loop);
  }
  function update() {
    cancelAnimationFrame(frame);
    // A route transition can hide the canvas before observers disconnect.
    if (!c.isConnected || c.clientWidth < 4 || c.clientHeight < 4) return;
    make();
    paint(1500);
    if (visible && !less.matches) frame = requestAnimationFrame(loop);
  }
  const ro = new ResizeObserver(update);
  ro.observe(c);
  const io = new IntersectionObserver((e) => {
    visible = e[0].isIntersecting;
    update();
  });
  io.observe(c);
  function move(e: PointerEvent) {
    if (less.matches || e.pointerType === "touch") return;
    const bounds = c.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    mx = Math.max(-5, Math.min(5, (e.clientX / bounds.width - cx / w) * 20));
    my = Math.max(
      -3,
      Math.min(
        3,
        ((e.clientY - bounds.top) / bounds.height - (cy - 65 * s) / h) * 7,
      ),
    );
  }
  document.addEventListener("pointermove", move);
  let timer: number | undefined;
  bot.onclick = () => {
    wave = performance.now() / 1000 + 1.65;
    if (less.matches) {
      paint(performance.now());
      timer = window.setTimeout(() => paint(performance.now()), 1750);
    }
  };
  less.addEventListener("change", update);
  update();
  return () => {
    cancelAnimationFrame(frame);
    ro.disconnect();
    io.disconnect();
    document.removeEventListener("pointermove", move);
    bot.onclick = null;
    clearTimeout(timer);
    less.removeEventListener("change", update);
  };
}
