"use client";
import { useEffect, useRef } from "react";
import { brush } from "../studio/pixels";
import s from "./workflows.module.css";

// Paint at a low native resolution so all edges stay on the site's pixel grid.
function paint(canvas: HTMLCanvasElement) {
  const w = (canvas.width = 400),
    h = (canvas.height = 164),
    ctx = canvas.getContext("2d")!;
  const { box: b, oval: o, star, tile } = brush(ctx);
  const ink = "#081b57",
    gold = "#ffc532",
    cream = "#fff8ca",
    blue = "#1c57e7",
    ice = "#a6dcff",
    white = "#ffffff";
  let seed = 27;
  const rand = () => (seed = Math.imul(48271, seed) >>> 0) / 4294967296;
  const sky = ctx.createRadialGradient(206, 153, 20, 206, 153, 190);
  sky.addColorStop(0, "#88dcff");
  sky.addColorStop(0.42, "#428bff");
  sky.addColorStop(1, "#123bc4");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 168; i++)
    b(rand() * w, rand() * 120, 1, 1, rand() > 0.5 ? ice : "#7299ff");
  for (const [x, y, n] of [
    [46, 54, 2],
    [105, 32, 3],
    [157, 16, 2],
    [279, 11, 2],
    [364, 37, 2],
    [239, 39, 2],
    [119, 97, 2],
    [299, 87, 3],
    [69, 78, 1],
    [193, 7, 2],
    [338, 18, 1],
  ])
    star(x, y, white, n);
  function burst(x: number, y: number, r: number, color: string) {
    for (let a = 0; a < 12; a++)
      for (let i = 3; i < r; i += i < 9 ? 2 : 4) {
        const angle = (a * Math.PI) / 6,
          k = i + Math.floor((a % 2) * 3);
        b(
          x + Math.cos(angle) * k,
          y + Math.sin(angle) * k,
          i < 10 ? 2 : 1,
          i < 10 ? 2 : 1,
          color,
        );
      }
    star(x, y, cream, 1);
  }
  burst(94, 67, 21, "#ffaf6b");
  burst(273, 42, 27, "#ffcf52");
  burst(328, 71, 14, "#8efff6");
  o(154, 77, 35, 35, "#fff5bf");
  o(145, 69, 4, 2, "#ffe9a2");
  o(141, 65, 2, 1, "#ffe9a2");
  for (const [x, y] of [
    [95, 91],
    [244, 77],
    [109, 82],
    [307, 99],
  ]) {
    b(x, y, 59, 2, ice);
    b(x + 14, y - 4, 27, 4, ice);
    b(x + 18, y - 7, 14, 3, white);
    b(x + 8, y - 2, 14, 2, white);
    b(x + 39, y - 3, 9, 2, white);
  }
  for (let i = 0; i < 4; i++) {
    for (let x = 0; x < w; x++) {
      const y = Math.round(
        109 +
          14 * i +
          Math.cos(x / 31 + i) * 10 +
          Math.sin(x / 8 + i) * 2 +
          rand() * 3,
      );
      const col = ["#4679e5", "#2b56c8", "#132e97", "#0b2069"][i];
      b(x, y, 1, h - y, col);
      if (i >= 2 && rand() > 0.52) {
        const ht = rand() * 18 + 3 + Math.max(0, Math.abs(x - 206) - 67) * 0.15;
        for (let r = 0; r < ht; r++) {
          const k = Math.floor(r * 0.19);
          b(x - k, y - ht + r, 2 * k + 1, 1, col);
        }
      }
    }
  }
  for (let j = 0; j < 80; j++) {
    const x = 100 + rand() * 210;
    b(
      x,
      142 + rand() * 21,
      2 + Math.round(rand() * 4),
      1,
      rand() > 0.5 ? "#477aec" : "#203da0",
    );
  }
  ctx.save();
  ctx.translate(201, 1);
  // Friendly antenna, head shell, face and gloves
  b(-2, 28, 5, 17, ink);
  b(0, 30, 1, 9, white);
  o(0, 25, 8, 8, ink);
  o(0, 25, 6, 6, "#ff8223");
  o(0, 24, 4, 4, gold);
  b(-2, 21, 4, 3, cream);
  tile(-36, 57, 72, 24, blue, ink);
  tile(-32, 41, 64, 48, ice, ink);
  tile(-30, 39, 60, 45, white, ink);
  b(-28, 76, 56, 5, "#c0dcff");
  b(-26, 42, 49, 3, cream);
  tile(-25, 48, 50, 30, "#102357", ink);
  b(-21, 50, 42, 2, "#243f77");
  for (const x of [-13, 9]) {
    b(x, 58, 6, 12, "#57ffff");
    b(x + 1, 57, 4, 3, white);
    b(x - 5, 70, 4, 2, blue);
  }
  b(-3, 69, 6, 2, ice);
  tile(-20, 85, 40, 23, white, ink);
  // Open parcel and folded ribbon
  b(-48, 94, 96, 53, ink);
  b(-45, 97, 90, 47, "#ea493e");
  b(-45, 97, 74, 47, "#ff6846");
  b(29, 97, 3, 47, "#bc393d");
  b(-43, 100, 2, 42, "#ff9775");
  b(-51, 91, 102, 16, ink);
  b(-49, 93, 98, 11, "#fc9b4e");
  b(-48, 93, 79, 9, "#ff7753");
  b(-47, 93, 78, 2, "#ffe39c");
  b(-18, 91, 19, 55, ink);
  b(-15, 93, 13, 51, gold);
  b(-15, 93, 4, 51, cream);
  b(-15, 103, 13, 4, "#fa9321");
  for (const x of [-39, 18]) {
    tile(x, 85, 18, 15, white, ink);
    b(x + 5, 94, 2, 4, "#75a2ed");
    b(x + 10, 94, 2, 4, "#75a2ed");
  }
  star(-31, 120, cream, 4);
  star(14, 132, cream, 2);
  ctx.restore();
  function present(x: number, y: number, k: number, color: string) {
    tile(x, y, k, k - 3, color, ink);
    tile(x - 2, y - 2, k + 4, 9, color, ink);
    b(x + Math.floor(k / 2) - 3, y, 6, k - 5, gold);
    b(x + Math.floor(k / 2) - 2, y, 2, k - 5, cream);
    for (const j of [-1, 1]) {
      o(x + Math.floor(k / 2) + j * 5, y - 5, 6, 5, ink);
      o(x + Math.floor(k / 2) + j * 5, y - 5, 4, 3, gold);
      b(x + Math.floor(k / 2) + j * 5 - 1, y - 6, 2, 2, ink);
    }
  }
  present(251, 116, 36, "#8452e9");
  present(122, 127, 28, "#38dbcc");
  for (const [x, y] of [
    [132, 44],
    [259, 94],
    [79, 109],
    [313, 130],
    [103, 139],
    [227, 29],
  ]) {
    star(x, y, ink, 5);
    star(x, y, gold, 4);
    star(x, y, cream, 2);
  }
}
export function NewYear() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (ref.current) paint(ref.current);
  }, []);
  return (
    <canvas className={s.art} width="400" height="164" ref={ref} aria-hidden />
  );
}
