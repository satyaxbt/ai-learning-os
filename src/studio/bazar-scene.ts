// Draw on a fixed pixel grid. Only the moving parts are painted on each frame.
type Brush = ReturnType<typeof brush>;
const ink = "#122450",
  cream = "#fff8d8",
  blue = "#2254d9",
  coral = "#f45241",
  gold = "#ffc746",
  cyan = "#51f6f3";
function brush(ctx: CanvasRenderingContext2D) {
  function box(x: number, y: number, w: number, h: number, c: string) {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  }
  function tile(
    x: number,
    y: number,
    w: number,
    h: number,
    c: string,
    edge = ink,
  ) {
    box(x + 2, y, w - 4, h, edge);
    box(x, y + 2, w, h - 4, edge);
    box(x + 2, y + 2, w - 4, h - 4, c);
  }
  function oval(x: number, y: number, w: number, h: number, c: string) {
    for (let i = -h; i <= h; i++) {
      const a = Math.round(Math.sqrt(1 - (i * i) / (h * h)) * w);
      box(x - a, y + i, 2 * a + 1, 1, c);
    }
  }
  function star(x: number, y: number, c: string, n = 2) {
    box(x - n, y, 2 * n + 1, 1, c);
    box(x, y - n, 1, 2 * n + 1, c);
  }
  return { box, tile, oval, star };
}
const glyphs: Record<string, string> = {
  K: "101110100110101",
  O: "111101101101111",
  P: "111101111100100",
  I: "111010010010111",
  "1": "010110010010111",
  "2": "111001111100111",
  "3": "111001111001111",
};
function print(
  { box }: Brush,
  text: string,
  x: number,
  y: number,
  size: number,
  c: string,
) {
  for (const char of text) {
    glyphs[char].split("").forEach((v, i) => {
      if (v === "1")
        box(x + (i % 3) * size, y + Math.floor(i / 3) * size, size, size, c);
    });
    x += 4 * size;
  }
}
function campus(b: Brush) {
  const { box, oval, star, tile } = b;
  let seed = 48;
  function rand(n: number) {
    seed = (seed * 16807) % 2147483647;
    return Math.floor((seed / 2147483647) * n);
  }
  // Campus clock tower and the far side of the square
  for (let i = 0; i < 196; i += 12) oval(i, 79, 17, 15 + rand(13), "#65b0df");
  box(26, 46, 17, 44, "#e7eff9");
  box(21, 59, 35, 29, "#b4d5f5");
  box(39, 46, 4, 13, "#b4d5f5");
  box(34, 30, 1, 9, blue);
  box(35, 30, 6, 4, coral);
  for (let i = 0; i < 6; i++)
    box(33 - i * 2, 35 + i * 2, 3 + i * 4, 2, "#4873c1");
  oval(34, 52, 4, 4, "#4873c1");
  oval(34, 52, 3, 3, cream);
  box(34, 50, 1, 3, ink);
  box(34, 52, 2, 1, ink);
  for (let i = 0; i < 5; i++) box(25 + 6 * i, 62, 3, 9, "#76a8da");
  box(0, 92, 192, 44, "#ffdc9a");
  for (let y = 96; y < 136; y += 7) {
    box(0, y, 192, 1, "#efb681");
    for (let x = (y % 2) * 14; x < 192; x += 28) {
      box(x, y, 1, 7, "#efb681");
      box(x + 1, y + 1, 27, 1, "#ffefb7");
      box(x + rand(22), y + 4, 4, 1, "#ffcd8b");
    }
  }
  function leaves(x: number, y: number, r: number) {
    oval(x, y, r, r, "#184562");
    oval(x, y - 2, r - 1, r - 1, "#167567");
    oval(x - 1, y - 5, r - 2, r - 3, "#22ae76");
    for (let i = 0; i < r; i++)
      box(
        x - r / 2 + rand(r),
        y - r + rand(Math.floor(r / 2)),
        3,
        2,
        "#7bd762",
      );
  }
  for (const [x, y] of [
    [4, 48],
    [185, 43],
  ]) {
    box(x - 4, y, 9, 52, "#743e46");
    box(x - 3, y, 3, 52, "#cb7050");
    for (let i = 0; i < 12; i++)
      leaves(x + rand(23) - 11, y + rand(29) - 15, 12 + rand(7));
  }
  for (let i = 0; i < 208; i += 10) leaves(i, 87, 9 + rand(6));
  for (let i = 0; i < 124; i++) box(rand(192), 96 + rand(8), 3, 1, "#fab976");
  for (let i = 0; i < 192; i++) {
    const y = Math.round(4 + 16 * Math.sin((i / 192) * Math.PI));
    box(i, y, 1, 1, ink);
    if (i % 13 === 5)
      for (let j = 0; j < 5; j++)
        box(
          i + j - 4,
          y + j + 1,
          9 - j * 2,
          1,
          [cream, coral, gold, blue][((i - 5) / 13) % 4],
        );
  }
  oval(106, 119, 76, 6, "#cc8665");
  // Coffee cart, back wall, shelves
  tile(62, 45, 94, 70, "#713546");
  for (let i = 65; i < 154; i += 7) box(i, 53, 5, 42, "#944139");
  box(68, 59, 82, 31, "#462743");
  for (const x of [63, 149]) {
    box(x, 53, 6, 42, "#ed8544");
    box(x, 60, 2, 35, gold);
  }
  for (const x of [72, 129]) {
    box(x, 77, 17, 2, "#d87243");
    for (let i = 0; i < 3; i++) {
      box(x + i * 6, 70, 4, 7, ["#ee8554", "#ffe09a", "#52beca"][i]);
      box(x + i * 6, 69, 4, 2, cream);
    }
  }
  tile(55, 88, 108, 32, blue);
  for (let i = 59; i < 160; i += 8) box(i, 94, 6, 21, "#377cfa");
  box(57, 115, 104, 3, "#153586");
  tile(51, 87, 116, 9, "#ed8744");
  box(53, 89, 112, 2, "#ffcf71");
  for (const x of [64, 143]) {
    oval(x, 118, 6, 6, ink);
    oval(x, 118, 3, 3, "#829bc1");
  }
  for (let x = 63; x < 160; x += 15) {
    box(x, 100, 1, 10, "#77baff");
    star(x + 4, 103, cream, 1);
  }
  tile(91, 96, 36, 18, ink);
  print(b, "KOPI", 94, 100, 2, cream);
  // Striped canopy
  for (let y = 0; y < 16; y++) {
    const start = 64 - Math.floor(y * 0.8);
    const w = 218 - 2 * start;
    box(start - 2, 37 + y, w + 4, 1, ink);
    for (let i = 0; i < 9; i++)
      box(
        start + (i * w) / 9,
        37 + y,
        Math.ceil(w / 9),
        1,
        i % 2 ? cream : coral,
      );
  }
  for (let i = 0; i < 9; i++) {
    const x = 52 + i * 12 + (i > 4 ? 6 : 0);
    tile(x - 2, 52, 16, 10, i % 2 ? "#ebbd87" : "#ae3447");
    box(x, 51, 12, 6, i % 2 ? cream : coral);
  }
  box(99, 51, 19, 6, coral);
  box(100, 57, 17, 2, "#ae3447");
  // Front planters
  for (const x of [2, 15, 174, 188]) {
    leaves(x, 132, 10 + rand(4));
    for (let i = 0; i < 6; i++) {
      const X = x + rand(15) - 7,
        Y = 120 + rand(14);
      star(X, Y, i % 2 ? cream : gold, 1);
      box(X, Y, 1, 1, coral);
    }
  }
  for (const x of [31, 59]) {
    box(x, 100, 4, 20, ink);
    box(x + 1, 107, 2, 11, "#d6783e");
  }
  tile(25, 73, 44, 38, "#ffad54");
  tile(28, 76, 38, 32, "#163762");
}
function barista({ box, tile, star }: Brush, t: number, solved: boolean) {
  const y = 62 + Math.round(Math.sin(t * 3) * (solved ? 2 : 1));
  box(106, y - 6, 2, 7, ink);
  tile(103, y - 10, 8, 7, gold);
  tile(95, 80, 25, 7, "#b3ddff");
  tile(90, y + 5, 35, 10, blue);
  tile(92, y, 31, 21, cream);
  box(95, y + 2, 24, 2, "#fff");
  box(95, y + 17, 25, 2, "#9ccafd");
  tile(96, y + 4, 23, 12, ink);
  for (const x of [100, 111]) {
    const blink = t % 3.6 > 3.4;
    box(x, y + 8 + (blink ? 2 : 0), 4, blink ? 1 : 5, cyan);
    if (solved) {
      box(x, y + 7, 4, 2, cyan);
      box(x + 1, y + 10, 2, 3, ink);
    }
  }
  box(105, 83, 5, 3, coral);
  const wave = Math.round(Math.sin(t * 7) * 2);
  tile(88, 81, 9, 7, cream);
  tile(118, 81, 9, 7, cream);
  if (solved) {
    tile(122, 74 + wave, 8, 8, cream);
    star(129, 71 + wave, gold);
  }
  // Espresso cup and steam
  box(75, 81, 12, 4, cream);
  box(74, 79, 10, 8, cream);
  box(74, 79, 10, 2, "#fa9e54");
  for (let i = 0; i < 3; i++)
    box(
      77 + Math.sin(t * 4 + i) * 2,
      77 - ((i * 3 + t * 5) % 10),
      2,
      2,
      "#fffada",
    );
  for (let i = 0; i < 5; i++) {
    box(138 + i, 85 - i * 2, 11, 2, i % 2 ? cream : gold);
  }
}
function taskIcon(
  b: Brush,
  step: number,
  done: boolean,
  choice: number,
  t: number,
) {
  const { box, star, oval } = b;
  const y = 91 + Math.round(Math.sin(t * 3)),
    color = done ? cyan : cream;
  switch (step) {
    case 0:
      box(35, y - 7, 24, 16, color);
      for (let i = 0; i < 12; i++) {
        box(35 + i, y - 7 + Math.floor(i * 0.7), 1, 2, blue);
        box(58 - i, y - 7 + Math.floor(i * 0.7), 1, 2, blue);
      }
      if (done) {
        const f = (t * 0.48) % 1,
          x = 47 + 100 * f,
          Y = 79 - 52 * Math.sin(f * 2.6);
        for (let i = 0; i < 12; i++)
          box(x + i, Y - 4 - i * 0.35, 1, 12 - i, choice ? gold : cream);
        box(x - 6, Y + 2, 4, 1, cream);
      }
      break;
    case 1:
      for (let i = 0; i < 2; i++) {
        box(34 + i * 14, y - 10, 12, 20, done && i === choice ? gold : cream);
        for (let j = 0; j < 4; j++) box(36 + i * 14, y - 7 + 4 * j, 7, 2, blue);
      }
      {
        const x = done ? 40 + choice * 14 : 47 + Math.sin(t * 3) * 8;
        for (let k = 0; k < 7; k++) box(x + k + 4, y + k + 5, 3, 3, ink);
        oval(x, y, 7, 7, ink);
        oval(x, y, 5, 5, cyan);
        star(x - 2, y - 2, cream, 1);
      }
      break;
    case 2:
      for (let i = -4; i <= 4; i++) {
        const h = Math.round(
          1 + Math.abs(Math.sin(t * 5 + i)) * (10 - 2 * Math.abs(i)),
        );
        box(46 + i * 3, y - h, 2, h * 2 + 1, done && choice ? gold : cyan);
      }
      break;
    case 3:
      box(34, 79, 26, 26, choice ? "#f9795b" : "#75d9fc");
      oval(47, 92, 10, 10, choice ? gold : cream);
      box(41, 88, 12, 10, ink);
      box(43, 90, 8, 6, coral);
      box(40, 87, 14, 2, ink);
      star(54, y - 7, cream);
      break;
    case 4:
      if (done) {
        print(b, String(choice + 1), 43, 84, 3, cyan);
        star(57, y, gold);
        for (let i = 0; i <= choice; i++) {
          const x = 96 + i * 10;
          box(x, 78, 8, 10, ink);
          box(x + 1, 79, 6, 8, cream);
          box(x + 1, 81, 6, 4, coral);
          box(x - 1, 77, 10, 2, ink);
        }
      } else
        for (let i = -6; i <= 6; i++) {
          box(34 + Math.abs(i), y + i, 3, 1, cyan);
          box(57 - Math.abs(i), y + i, 3, 1, cyan);
          box(46 - i * 0.3, y + i, 2, 1, cream);
        }
      break;
    case 5:
      oval(47, 92, 12, 12, done && choice ? coral : gold);
      oval(47, 92, 10, 10, cream);
      // Freeze the clock at 07.00 when the scheduled check runs.
      for (let i = 0; i < 8; i++) {
        if (i < 6) box(46 - i * 0.5, 91 + i * 0.86, 2, 2, ink);
        const angle = done ? 0 : t * 2;
        box(46 + i * Math.sin(angle), 91 - i * Math.cos(angle), 2, 2, ink);
      }
      if (done) {
        box(134, 65, 15, 22, "#462743");
        for (let i = 0; i < (choice ? 2 : 6); i++) {
          box(136, 84 - i * 3, 10, 3, cream);
          box(135, 83 - i * 3, 12, 1, choice ? coral : cyan);
        }
        if (choice) {
          box(140, y - 26, 3, 7, gold);
          box(140, y - 17, 3, 3, gold);
        }
      }
  }
}
export function animate(
  canvas: HTMLCanvasElement,
  step: number,
  done: boolean,
  choice: number,
  paused: boolean,
) {
  const ctx = canvas.getContext("2d")!,
    layer = document.createElement("canvas");
  layer.width = 192;
  layer.height = 136;
  campus(brush(layer.getContext("2d")!));
  const b = brush(ctx),
    { box, oval, star } = b;
  function paint(t: number) {
    const sunrise = step === 5 && done && choice;
    (sunrise
      ? ["#6668dc", "#bc8cfc", "#ffa581", "#ffce83"]
      : ["#509bff", "#65b9ff", "#88d8ff", "#b1edff"]
    ).forEach((c, i) => box(0, 24 * i, 192, 24, c));
    oval(153, sunrise ? 36 : 30, 12, 12, gold);
    oval(153, sunrise ? 36 : 30, 10, 10, "#fff6b6");
    for (let i = 0; i < 4; i++) {
      const x = ((i * 61 + 4 * t + 42) % 246) - 32,
        y = [21, 31, 18, 47][i];
      box(x, y, 32, 4, "#dbf5ff");
      box(x + 8, y - 4, 19, 6, "#fff");
      box(x + 12, y - 7, 8, 3, "#fff");
      box(x + 36, y, 5, 2, cream);
    }
    ctx.drawImage(layer, 0, 0);
    barista(b, t, done);
    taskIcon(b, step, done, choice, t);
    for (let i = 0; i < (done ? 10 : 4); i++)
      star(
        [46, 79, 119, 164, 33, 152, 78, 135, 69, 98][i],
        Math.round(26 + ((i * 17) % 56) + Math.sin(t * 3 + i) * 3),
        i % 2 ? cream : gold,
        Math.sin(i + t * 3) > 0 ? 2 : 1,
      );
  }
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0,
    last = 0,
    visible = false;
  function loop(now: number) {
    if (now - last >= 55) {
      paint(now / 1000);
      last = now;
    }
    frame = requestAnimationFrame(loop);
  }
  function update() {
    cancelAnimationFrame(frame);
    if (!paused && !reduced.matches && visible && !document.hidden)
      frame = requestAnimationFrame(loop);
  }
  paint(0);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  observer.observe(canvas);
  document.addEventListener("visibilitychange", update);
  reduced.addEventListener("change", update);
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    document.removeEventListener("visibilitychange", update);
    reduced.removeEventListener("change", update);
  };
}
