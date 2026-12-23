// Draw on a fixed pixel grid. Only the moving parts are painted on each frame.
export type Brush = ReturnType<typeof brush>;
export const ink = "#122450",
  cream = "#fff8d8",
  blue = "#2254d9",
  coral = "#f45241",
  gold = "#ffc746",
  cyan = "#51f6f3";
export function brush(ctx: CanvasRenderingContext2D) {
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

const times = new WeakMap<HTMLCanvasElement, number>();
export function play(
  canvas: HTMLCanvasElement,
  paused: boolean,
  paint: (t: number) => void,
) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let elapsed = times.get(canvas) ?? 0,
    frame = 0,
    last = 0,
    visible = false;
  function loop(now: number) {
    if (now - last >= 55) {
      elapsed += Math.min(now - last, 100) / 1000;
      paint(elapsed);
      last = now;
    }
    frame = requestAnimationFrame(loop);
  }
  function update() {
    cancelAnimationFrame(frame);
    if (!paused && !reduced.matches && visible && !document.hidden)
      frame = requestAnimationFrame(loop);
  }
  paint(elapsed);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  observer.observe(canvas);
  document.addEventListener("visibilitychange", update);
  reduced.addEventListener("change", update);
  return () => {
    times.set(canvas, elapsed);
    cancelAnimationFrame(frame);
    observer.disconnect();
    document.removeEventListener("visibilitychange", update);
    reduced.removeEventListener("change", update);
  };
}
