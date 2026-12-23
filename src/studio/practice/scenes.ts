import { brush, play, ink, cream, blue, coral, gold, cyan } from "../pixels";
import { sequence } from "./activities";

const white = "#fff",
  rose = "#fd8198",
  mint = "#55e19b",
  sea = "#147ba7",
  navy = "#243b79",
  lilac = "#a694ff",
  orange = "#fc894a",
  wood = "#b45b42",
  dark = "#151738";
const font: Record<string, string> = {
  "0": "75557",
  "1": "26227",
  "2": "71747",
  "3": "71717",
  "4": "55711",
  "5": "74717",
  "6": "74757",
  "7": "71111",
  "8": "75757",
  "9": "75717",
  "%": "50145",
  "?": "71202",
  "!": "22202",
  "+": "02720",
  "-": "00700",
  A: "25755",
  B: "65656",
  C: "74447",
  D: "65556",
  E: "74647",
  F: "74644",
  G: "74557",
  H: "55755",
  I: "72227",
  J: "11152",
  K: "56465",
  L: "44447",
  M: "57555",
  N: "57775",
  O: "75557",
  P: "75744",
  Q: "75573",
  R: "75655",
  S: "74717",
  T: "72222",
  U: "55557",
  V: "55552",
  W: "55575",
  X: "55255",
  Y: "55222",
  Z: "71247",
};
export function drawScene(
  canvas: HTMLCanvasElement,
  code: string,
  values: number[],
  solved: boolean,
  paused: boolean,
) {
  const { box, tile, oval, star } = brush(canvas.getContext("2d")!);
  const [a, b, c] = values;
  function label(text: string, x: number, y: number, color = ink, size = 2) {
    for (const ch of text) {
      const rows = font[ch] || "00000";
      for (let j = 0; j < 5; j++)
        for (let i = 0; i < 3; i++)
          if (Number(rows[j]) & (4 >> i))
            box(x + i * size, y + j * size, size, size, color);
      x += size * 4;
    }
  }
  function line(
    x: number,
    y: number,
    X: number,
    Y: number,
    col: string,
    w = 1,
  ) {
    const len = Math.max(
      1,
      Math.ceil(Math.max(Math.abs(X - x), Math.abs(Y - y))),
    );
    for (let i = 0; i <= len; i++)
      box(x + ((X - x) * i) / len, y + ((Y - y) * i) / len, w, w, col);
  }
  function disk(x: number, y: number, r: number, col: string, border = ink) {
    oval(x, y, r, r, border);
    oval(x, y, r - 2, r - 2, col);
  }
  function check(x: number, y: number, col = mint) {
    line(x - 6, y, x - 2, y + 4, col, 3);
    line(x - 2, y + 4, x + 6, y - 5, col, 3);
  }
  function page(x: number, y: number, w = 32, h = 38, col = cream) {
    box(x + 2, y + 3, w, h, navy);
    tile(x, y, w, h, col);
    box(x + 5, y + 6, w - 13, 4, blue);
    for (let i = 14; i < h - 4; i += 5)
      box(x + 5, y + i, w - 10 - (i % 3) * 3, 2, navy);
  }
  function glass(x: number, y: number) {
    line(x + 10, y + 10, x + 22, y + 22, ink, 7);
    line(x + 12, y + 12, x + 21, y + 21, orange, 4);
    disk(x, y, 16, cyan);
    oval(x - 2, y - 2, 10, 10, "#aeedff");
    star(x - 5, y - 4, white, 3);
  }
  function mail(x: number, y: number, col = cream) {
    tile(x, y, 32, 22, col);
    line(x + 2, y + 3, x + 15, y + 12, ink, 2);
    line(x + 15, y + 12, x + 28, y + 3, ink, 2);
  }
  function tree(x: number, y: number, r = 10) {
    box(x - 2, y, 5, 20, wood);
    oval(x, y, r, r + 3, ink);
    oval(x, y - 2, r - 1, r, "#097562");
    oval(x - 2, y - 5, r - 4, r - 4, mint);
    box(x - 4, y - 7, 3, 2, "#caff79");
  }
  function boat(x: number, y: number) {
    box(x, y - 17, 2, 20, ink);
    for (let j = 0; j < 7; j++) box(x - 2 - j, y - 16 + 2 * j, j + 2, 2, cream);
    for (let j = 0; j < 4; j++)
      box(x - 13 + j * 2, y + 2 * j, 28 - 4 * j, 2, j === 0 ? ink : coral);
  }
  function wheel(x: number, y: number, r: number, t: number) {
    disk(x, y, r, cream);
    disk(x, y, r - 3, navy);
    for (let i = 0; i < 6; i++)
      line(
        x,
        y,
        x + Math.cos((i * Math.PI) / 3 + t) * (r - 4),
        y + Math.sin((i * Math.PI) / 3 + t) * (r - 4),
        cream,
      );
    disk(x, y, 4, orange);
  }
  function robot(x: number, y: number, mood: boolean) {
    box(x - 1, y - 20, 3, 12, ink);
    disk(x, y - 19, 4, gold);
    tile(x - 19, y - 5, 39, 12, blue);
    tile(x - 16, y - 12, 33, 25, cream);
    box(x - 12, y - 7, 25, 15, dark);
    box(x - 12, y + 8, 25, 3, "#92d6ff");
    for (const i of [-7, 4]) {
      box(x + i, y - 3, 4, 6, cyan);
      if (mood) box(x + i + 1, y, 2, 3, dark);
    }
  }
  function plant(x: number, y: number) {
    for (let i = -2; i <= 2; i++)
      oval(x + i * 5, y - 7 + Math.abs(i) * 4, 4, 10, i % 2 ? mint : "#09836b");
    tile(x - 10, y + 3, 21, 17, coral);
    tile(x - 12, y, 25, 6, orange);
    box(x - 6, y + 7, 3, 9, gold);
  }
  function panel(x: number, y: number, w: number, h: number, col = navy) {
    tile(x + 2, y + 4, w, h, dark);
    tile(x, y, w, h, col);
    for (const u of [x + 4, x + w - 6])
      for (const v of [y + 4, y + h - 6]) box(u, v, 2, 2, "#91b4ed");
  }
  function paint(t: number) {
    const wave = Math.sin(t * 3),
      bounce = Math.round(wave * 2),
      cycle = (t % 3) / 3;
    function sky(night = false, dawn = false) {
      const colors = night
        ? ["#171a4d", "#303478", "#6144a2", "#f693a1"]
        : dawn
          ? ["#705cdf", "#ea83ac", "#ffab73", "#ffdf8c"]
          : ["#438bff", "#65b6ff", "#83d9ff", "#c2f1ff"];
      colors.forEach((cl, i) => box(0, 24 * i, 192, 24, cl));
      box(0, 96, 192, 40, "#46be89");
      if (code !== "M2.1") {
        oval(148, 27, 14, 14, night ? cream : gold);
        oval(148, 27, 11, 11, night ? white : "#ffeb96");
        if (night) oval(154, 21, 11, 12, colors[0]);
      }
      for (let i = 0; i < 5; i++) {
        const x = ((t * 3 + i * 49) % 240) - 35,
          y = 12 + ((i * 17) % 50);
        if (!night) {
          box(x, y, 34, 3, cream);
          box(x + 6, y - 4, 20, 5, white);
          box(x + 10, y - 7, 11, 4, white);
          box(x + 38, y, 5, 2, cream);
        } else
          for (let j = 0; j < 6; j++)
            star(
              (i * 43 + j * 19) % 192,
              (j * 13 + i * 19) % 72,
              white,
              (j + i + Math.floor(t * 2)) % 3 === 0 ? 1 : 0,
            );
      }
      for (let i = 0; i < 10; i++) {
        oval(i * 25, 91, 34, 14 + (i % 3) * 7, night ? navy : "#598dcf");
        oval(i * 25 + 9, 98, 34, 10 + (i % 4) * 5, night ? ink : "#2b9b8a");
      }
    }
    function seaView(night: boolean, dawn: boolean) {
      sky(night, dawn);
      box(0, 85, 192, 51, night ? navy : sea);
      for (let i = 0; i < 60; i++)
        box(
          ((i * 73 + t * 4) % 210) - 10,
          86 + ((i * 13) % 49),
          (i % 10) + 3,
          1,
          night ? lilac : i % 4 ? cyan : cream,
        );
      for (let i = 0; i < 12; i++)
        box(
          142 - i / 2 + wave * i * 0.7,
          85 + i * 4,
          13 + i,
          1,
          night ? cream : gold,
        );
    }
    function room(col = "#a2caff") {
      box(0, 0, 192, 136, col);
      for (let x = 0; x < 192; x += 16) box(x, 0, 2, 97, "#ffffff38");
      tile(9, 9, 57, 72, cream);
      box(13, 13, 49, 63, "#60bbff");
      box(17 + 7 * wave, 33, 23, 5, white);
      oval(51, 26, 7, 7, gold);
      box(13, 61, 49, 15, "#5993cc");
      for (let x = 16; x < 60; x += 8) box(x, 55 + (x % 5), 6, 16, blue);
      box(35, 11, 3, 65, cream);
      box(12, 43, 51, 3, cream);
      box(0, 94, 192, 42, wood);
      box(0, 96, 192, 27, "#f2ab64");
      box(0, 96, 192, 3, "#ffda89");
      box(0, 122, 192, 3, ink);
      for (let i = 0; i < 22; i++)
        box((i * 37) % 192, 101 + ((i * 11) % 19), (i % 9) + 4, 1, "#d08052");
      plant(15, 87);
    }
    function tech(bg = dark) {
      box(0, 0, 192, 136, bg);
      for (let x = 0; x < 192; x += 12)
        for (let y = 0; y < 136; y += 12) box(x, y, 1, 1, "#586baf");
      for (let i = 0; i < 6; i++) {
        const x = (i * 41) % 175,
          y = 9 + i * 23;
        line(x, y, x + 17, y, "#3f568c");
        box(x + 17, y - 1, 3, 3, blue);
        box(x + cycle * 16, y, 3, 1, cyan);
      }
    }
    function rail(y: number) {
      box(0, y, 192, 7, ink);
      for (let i = 0; i < 196; i += 9) box(i, y - 1, 4, 10, wood);
      box(0, y, 192, 2, "#dfe7ff");
      box(0, y + 5, 192, 2, navy);
    }
    function train(x: number, y: number, col: string, cars = 3) {
      for (let j = 0; j < cars; j++) {
        const k = x - j * 37;
        box(k - 4, y - 7, 38, 4, ink);
        tile(k, y - 27, 36, 22, col);
        box(k + 2, y - 11, 32, 3, cream);
        for (let i = 0; i < 3; i++) {
          box(k + 4 + i * 10, y - 23, 8, 9, ink);
          box(k + 5 + i * 10, y - 22, 6, 5, cyan);
        }
        for (const i of [7, 27]) disk(k + i, y - 4, 4, cream);
      }
      box(x + 34, y - 13, 3, 4, gold);
    }
    switch (code) {
      case "M1.2": {
        sky();
        box(0, 103, 192, 33, navy);
        box(0, 104, 192, 3, cream);
        for (let i = 0; i < 10; i++)
          box((i * 30 - ((t * 19) % 300) + 300) % 300, 124, 15, 2, cream);
        tree(11, 73, 14);
        tree(180, 80);
        const turn = a === 1 ? 0 : t * 2;
        for (const x of [52, 128]) wheel(x, 92, 22, turn);
        for (const [x, y, X, Y] of [
          [52, 92, 83, 97],
          [52, 92, 73, 62],
          [73, 62, 83, 97],
          [73, 62, 116, 62],
          [116, 62, 83, 97],
          [128, 92, 112, 51],
        ])
          line(x, y, X, Y, coral, 4);
        box(65, 59, 20, 4, ink);
        box(111, 50, 16, 4, ink);
        disk(85, 98, 7, gold);
        if (b === 0) {
          page(60, 8, 29, 37);
          page(92, 8, 29, 37);
          glass(89 + wave * 14, 24);
        }
        if (b === 1) {
          tile(34, 10, 124, 32, ink);
          for (let i = 0; i < 26; i++) {
            const h = 2 + Math.floor(9 * Math.abs(Math.sin(i * 0.7 + t * 6)));
            box(38 + i * 4.5, 26 - h, 3, h * 2, cyan);
          }
        }
        if (b === 2) {
          for (const x of [45, 92])
            for (const y of [76, 113]) {
              box(x, y, 10, 2, gold);
              box(x + (x > 60 ? 8 : 0), y + (y > 100 ? -8 : 0), 2, 10, gold);
            }
          box(46, 95 + wave * 16, 54, 1, cyan);
          label("CAM", 79, 20);
        }
        if (a === 1) line(54, 100, 85, 113, gold, 2);
        if (a === 2) label("?", 162, 55, ink, 3);
        break;
      }
      case "M1.3": {
        room("#c8bdff");
        panel(62, 19, 86, 90, "#6a89cc");
        tile(69, 26, 72, 76, navy);
        for (const i of [0, 1]) {
          const on = i ? b : a,
            x = on ? 79 : 24,
            y = 34 + 33 * i + (on ? 0 : bounce);
          tile(x, y, 42, 24, i ? rose : mint);
          label(i ? "ID" : "ABC", x + 4, y + 7);
          if (on) {
            line(x + 28, y + 12, x + 31, y + 15, ink, 2);
            line(x + 31, y + 15, x + 38, y + 8, ink, 2);
          }
        }
        box(136, 48, 8, 26, ink);
        box(135, 48, 4, 22, cream);
        robot(163, 88 + bounce, solved);
        if (c) {
          tile(147, 29, 41, 25, cream);
          label(a ? "123" : "?", 155, 36);
        }
        break;
      }
      case "M1.4": {
        tech("#332868");
        panel(57, 7, 78, 117, "#8356bc");
        tile(63, 15, 66, 96, ink);
        disk(96, 39, 17, a === 2 ? mint : rose);
        label(a === 2 ? "OK" : "?", a === 2 ? 89 : 93, 34);
        for (let i = 0; i < 17; i++) {
          const h = Math.round(3 + 8 * Math.abs(Math.sin(t * 6 + i)));
          box(71 + i * 3, 72 - h, 2, 2 * h, a === 2 ? mint : cyan);
        }
        for (const x of [79, 112]) disk(x, 97, 9, x === 79 ? coral : mint);
        label("!", 20, 38, gold, 4);
        mail(
          b === 1 ? 135 + cycle * 40 : 144,
          61 + bounce,
          b === 2 ? mint : cream,
        );
        if (b === 2) check(159, 98);
        if (a === 1) mail(13, 78 - bounce, rose);
        break;
      }
      case "M2.1": {
        sky(true);
        if (a === 0) {
          disk(79, 50, 28, cream);
          if (b) oval(91, 43, 25, 25, "#343676");
          else
            for (let j = 0; j < 4; j++)
              oval(63 + j * 8, 39 + ((j * 11) % 23), 3, 4, "#f3cc9c");
        }
        if (a === 1)
          for (let j = 0; j < 9; j++) {
            const h = b && j === 4 ? 79 : 16 + ((j * 13) % 33);
            box(j * 22, 103 - h, 20, h, ink);
            for (let k = 0; k < h - 5; k += 8)
              box(j * 22 + 5, 105 - h + k, 7, 4, gold);
          }
        if (a === 2) {
          const x = 32 + cycle * 96,
            y = 37 + cycle * (b ? 47 : 6);
          box(x, y, 49, 7, cream);
          line(x + 25, y, x + 9, y - 15, cream, 6);
          line(x + 24, y, x + 8, y + 16, cream, 6);
          box(x + 38, y + 1, 8, 3, blue);
        }
        box(0, 92, 192, 44, dark);
        for (let i = 0; i < 3; i++) {
          const word = [
            "LANGIT",
            ["BULAN", "LAMPU", "PESAWAT"][a],
            [
              ["PURNAMA", "SABIT"],
              ["KOTA", "MENARA"],
              ["MELINTAS", "MENDARAT"],
            ][a][b],
          ][i];
          const size = word.length > 6 ? 1 : 2;
          tile(
            9 + 61 * i,
            103 + (i === 2 ? bounce : 0),
            52,
            21,
            i === 2 ? gold : cream,
          );
          label(
            word,
            35 + 61 * i - Math.floor(((word.length * 4 - 1) * size) / 2),
            114 - Math.floor(size * 2.5) + (i === 2 ? bounce : 0),
            ink,
            size,
          );
        }
        if (c) {
          page(138, 36, 36, 45);
          glass(137, 58);
        }
        break;
      }
      case "M2.2": {
        room("#ffd2ab");
        oval(103, 111, 74, 6, wood);
        panel(37, 24, 132, 81, "#417cdf");
        tile(76, 9, 49, 18, cream);
        label("10", 94, 13);
        const n = a + 3 * b + 4 * c;
        for (let i = 0; i < 15; i++) {
          const x = 45 + (i % 5) * 24,
            y = i < 10 ? 34 + Math.floor(i / 5) * 31 : 99;
          if (i < 10 || i < n) {
            tile(
              x,
              y + (i >= 10 ? bounce : 0),
              20,
              26,
              i >= n
                ? navy
                : i >= 10
                  ? coral
                  : i < a
                    ? cream
                    : i < a + 3 * b
                      ? mint
                      : gold,
            );
            if (i < n) {
              const Y = y + (i >= 10 ? bounce : 0);
              if (i < a) {
                for (let j = 0; j < 4; j++)
                  box(x + 4, Y + 6 + j * 4, j === 3 ? 7 : 12, 2, ink);
              } else if (i < a + 3 * b) {
                box(x + 4, Y + 7, 12, 12, blue);
                box(x + 6, Y + 8, 3, 3, gold);
                for (let j = 0; j < 5; j++)
                  box(x + 11 - j, Y + 13 + j, 1 + 2 * j, 1, cream);
              } else
                for (let j = 0; j < 4; j++) {
                  const h = 2 + Math.round(Math.abs(Math.sin(t * 4 + j)) * 5);
                  box(x + 4 + 3 * j, Y + 13 - h, 2, h * 2, ink);
                }
            } else if (i === n) star(x + 9, y + 13, cyan, 3 + bounce);
          }
        }
        break;
      }
      case "M2.3": {
        sky(false, !!a);
        box(0, 72, 192, 64, "#318777");
        tree(8, 57);
        tree(165, 50, 15);
        for (let j = 0; j < 2; j++) {
          rail(75 + j * 43);
          tile(5, 44 + 43 * j, 50, 20, b === j ? gold : cream);
          label(j ? "CEPAT" : "NALAR", 11, 49 + 43 * j);
        }
        train(
          120 + Math.round(18 * Math.sin(t * (b ? 2.6 : 1.2))),
          75 + 43 * b,
          [coral, blue, lilac][a],
          2,
        );
        for (let j = 0; j < 2; j++) {
          box(183, 47 + j * 43, 3, 27, ink);
          disk(184, 47 + j * 43, 7, j === b ? mint : coral);
        }
        break;
      }
      case "M2.4": {
        room();
        page(36, 12, 88, 95);
        box(39, 35, 74, 50, cream);
        label("BUS", 59, 40);
        label(["80%", "60%", "20%"][b], 52, 56, coral, 4);
        tile(41, 86, 77, 17, c ? mint : gold);
        label(c ? "SAMPEL" : "KAMPUS", 56, 90);
        if (a) {
          tile(109, 27, 69, 64, navy);
          label("12", 133, 35, cream, 3);
          box(126, 54, 36, 2, gold);
          label("20", 133, 62, cream, 3);
        }
        glass(25 + wave * 6, 54 + bounce);
        break;
      }

      case "M3.1": {
        sky();
        rail(111);
        train(20 + cycle * 224, 111, blue);
        panel(21, 10, 150, 64, navy);
        label("LOKET 2", 35, 19, cream, 3);
        if (a) label("TUTUP", 38, 41, gold);
        else label("?", 48, 41, gold);
        if (b)
          for (let i = 0; i < 3; i++) {
            disk(120 + i * 15, 43, 6, cream);
            box(115 + i * 15, 50, 11, 12, cyan);
          }
        for (let j = 0; j < (c ? 1 : 3); j++)
          box(38, 58 + j * 4, 55 - j * 10, 2, mint);
        if (a) label("JUMAT", 134, 20, mint, 1);
        break;
      }
      case "M3.2": {
        sky();
        box(0, 112, 192, 24, "#167862");
        box(0, 112, 192, 4, "#a5e965");
        for (let i = 0; i < 9; i++)
          star(i * 21 + 7, 119 + ((i * 7) % 16), cream);
        box(87, 56, 13, 61, wood);
        box(89, 62, 5, 54, orange);
        for (let j = 0; j < 4; j++) {
          const x = 34 + j * 41,
            y = 61 - (j % 2) * 24 + bounce;
          if (j === 0 ? !b : j === 3 ? !c : a === 2) continue;
          line(93, 96, x, y, wood, 6);
          oval(x, y, 27, 24, ink);
          oval(x, y - 2, 25, 21, "#037968");
          oval(x - 3, y - 6, 21, 15, mint);
          for (let i = 0; i < (a === 0 ? 5 : 1); i++)
            disk(
              x - 2 + Math.sin(i * 2) * 17,
              y + Math.cos(i * 2) * 10,
              5,
              j === 0 ? rose : j === 3 ? cyan : gold,
            );
        }
        if (a === 2 && !b && !c) star(93, 47, gold, 5 + bounce);
        break;
      }
      case "M3.3": {
        room("#9edccc");
        panel(44, 9, 112, 106, "#4872ce");
        for (let i = 0; i < 3; i++) {
          const on = values[i],
            x = on ? 51 : 65,
            y = 16 + 32 * i + (on ? 0 : bounce);
          tile(x, y, 97, 27, on ? [gold, mint, rose][i] : "#9cb7f8");
          label(["KAMU", "CONTOH", "50%"][i], x + 6, y + 8);
          tile(x + 66, y + 10, 22, 8, cream);
          if (i === 2 && !on) line(x + 5, y + 4, x + 32, y + 21, coral, 2);
        }
        robot(169, 102 + bounce, solved);
        break;
      }
      case "M3.4": {
        box(0, 0, 192, 136, "#623956");
        for (let row = 0; row < 4; row++) {
          box(0, 27 + row * 32, 192, 6, ink);
          box(0, 28 + row * 32, 192, 3, orange);
          for (let i = 0; i < 20; i++) {
            const h = 16 + ((row * 19 + i * 7) % 10),
              x = i * 10,
              y = 27 + row * 32 - h;
            tile(
              x,
              y,
              10,
              h,
              [blue, rose, sea, mint, gold, lilac][(row + i) % 6],
            );
            box(x + 2, y + 4, 6, 2, cream);
          }
        }
        if (!a || b) {
          page(40, 24, 56, 80);
          page(96, 24, 56, 80);
          box(94, 25, 4, 77, wood);
        } else {
          for (let j = 0; j < 3; j++)
            page(24 + j * 50, 45 + (j % 2) * 10, 42, 55);
        }
        if (c) {
          tile(99, 76, 62, 21, mint);
          label("PASAL 4", 103, 82);
        }
        glass(71 + wave * (b ? 11 : 39), 55 + bounce);
        break;
      }
      case "M5.1": {
        sky(false, true);
        for (const x of [16, 87, 162])
          for (let j = 0; j < 86; j++)
            box(
              x - j,
              49 + j,
              2 * j + 1,
              2,
              j < 12 ? cream : x === 87 ? sea : navy,
            );
        const points = [
          [27, 98],
          [90, 64],
          [155, 30],
        ];
        for (let j = 0; j < 2; j++)
          line(
            points[j][0],
            points[j][1],
            points[j + 1][0],
            points[j + 1][1],
            j < a ? gold : cream,
            4,
          );
        points.forEach(([x, y], j) => {
          disk(x, y, 17, j === a ? gold : cream);
          label(String(j + 1), x - 4, y - 7, ink, 3);
        });
        const [x, y] = points[a];
        star(x, y - 23, cream, 3 + bounce);
        tile(106, 95, 73, 25, b === 1 ? mint : cream);
        label(["30%", "A 30%", "?"][b], 114, 100, ink, 3);
        break;
      }
      case "M5.2": {
        room("#ffc4ae");
        tile(39, 53, 117, 58, coral);
        tile(49, 46, 97, 21, dark);
        tile(61, 9, 73, 55, cream);
        box(69, 15, 55, 3, blue);
        label(a ? "RANI" : "INFO", 70, 24);
        label(b ? "KIRIM" : "MELAKUKAN", 70, 39, ink, 1);
        if (c) label("15", 109, 36, coral);
        tile(33, 69, 129, 46, "#2c5abb");
        for (let j = 0; j < 3; j++)
          for (let i = 0; i < 10; i++)
            tile(
              40 + 11 * i + j * 2,
              74 + 10 * j + (Math.floor(t * 6) % 10 === i ? 2 : 0),
              10,
              10,
              j === 0 ? gold : cream,
            );
        box(72, 105, 46, 6, cream);
        box(49 + cycle * 88, 49, 9, 8, gold);
        break;
      }
      case "M5.3": {
        room("#a2e6e4");
        tile(37, 11, 130, 91, ink);
        box(42, 16, 120, 80, cream);
        box(42, 16, 120, 17, sea);
        label(["-", "SARI", "BAYU"][a], 46, 20, cream);
        label(b ? "KAMIS" : "HARI INI", 93, 20, cream);
        for (let i = 0; i < 3; i++) {
          const y = 34 + 15 * i;
          box(43, y, 118, 14, i < c ? mint : "#c0daee");
          label(["40", "10", "50"][i], 107, y + 2);
          box(51, y + 4, 20 + i * 14, 5, i === 2 ? coral : blue);
        }
        box(42, 80, 120, 15, navy);
        label("SUM " + [0, 40, 50, 100][c], 73, 83, gold);
        if (c) box(44, 33 + 15 * c, 116, 2 + bounce / 2, blue);
        tile(23, 102, 158, 13, "#93b3dc");
        tile(76, 103, 43, 7, cream);
        break;
      }
      case "M5.4": {
        tech(navy);
        panel(56, 8, 82, 26, cream);
        label(b ? "8 - 10" : "100%", 72, 16);
        for (let i = 0; i < 3; i++) {
          const x = 7 + i * 61,
            y = 57 + ((i + a) % 3 === 0 ? bounce : 0),
            type = (a + i) % 3;
          line(96, 34, x + 27, y, i < c + 1 ? gold : ink, 2);
          if (i > c) continue;
          if (type === 0) page(x + 4, y, 44, 60);
          if (type === 1) {
            tile(x, y + 7, 54, 39, cream);
            box(x + 6, y + 13, 42, 6, coral);
            for (let k = 0; k < 10; k++)
              box(
                x + 7 + (k % 5) * 8,
                y + 22 + Math.floor(k / 5) * 8,
                6,
                6,
                k < 8 || !b ? blue : rose,
              );
          }
          if (type === 2) {
            tile(x + 7, y, 40, 65, ink);
            box(x + 11, y + 4, 32, 55, sea);
            for (let k = 0; k < 8; k++)
              box(x + 21 + k, y + 23 + k, 1, 16 - 2 * k, cream);
            box(x + 13, y + 53, Math.round(cycle * 28), 2, gold);
          }
        }
        break;
      }
      case "M6.1": {
        seaView(false, !!c);
        boat(a === 2 ? 20 + cycle * 130 : 122, 87 + (a === 2 ? bounce : 0));
        if (a === 1) {
          panel(18, 42, 156, 40);
          for (let i = 0; i < 36; i++) {
            const h = 2 + Math.round(Math.abs(Math.sin(i + t * 5)) * 12);
            box(25 + i * 4, 62 - h, 2, h * 2, cyan);
          }
        }
        if (a === 0) {
          for (const x of [21, 150])
            for (const y of [31, 103]) {
              box(x, y, 18, 2, white);
              box(x + (x > 100 ? 16 : 0), y + (y > 90 ? -14 : 0), 2, 16, white);
            }
        }
        if (a === 2) {
          disk(169, 20, 6, coral);
          box(14, 120, 164, 3, cream);
          box(14, 120, Math.floor(cycle * 164), 3, coral);
        }
        tile(9, 8, 63, 18, cream);
        label(["TEKS", "REKAMAN", "FOTO"][b], 14, 12);
        break;
      }
      case "M6.2": {
        seaView(!!c, false);
        oval(64, 106, 63, 17, ink);
        oval(64, 101, 55, 12, "#16a57e");
        const col = [coral, lilac, gold][(a + (c && !b ? 1 : 0)) % 3],
          h = c && !b ? 39 : 58;
        for (let j = 0; j < h; j++) {
          const w = 10 + Math.floor(j / 11);
          box(64 - w, 99 - h + j, 2 * w, 1, ink);
          box(
            66 - w,
            99 - h + j,
            2 * w - 4,
            1,
            Math.floor(j / 13) % 2 ? cream : col,
          );
        }
        for (let j = 0; j < 3; j++) box(61, 102 - h + j * 13, 5, 7, navy);
        tile(59, 87, 11, 12, ink);
        tile(50, 82 - h, 28, 19, gold);
        for (let j = 0; j < 8; j++)
          box(62 - j * 2, 74 - h + j, 4 + 4 * j, 1, ink);
        for (let j = 0; j < 101; j++) {
          const spread = Math.floor(j * 0.1);
          box(
            75 + j,
            91 - h + j * wave * 0.24 - spread,
            1,
            2 * spread + 1,
            "#fff8a588",
          );
        }
        boat(145, 91 + bounce);
        if (b) check(22, 21, cream);
        break;
      }
      case "M6.3": {
        room("#dcbeff");
        tile(33, 7, 93, 112, cream);
        box(39, 13, 81, 75, "#4276e7");
        oval(79, 84, 30, 25, navy);
        oval(80, 42, 22, 25, ink);
        oval(80, 49, 17, 18, "#ffb779");
        box(63, 29, 29, 10, ink);
        for (const x of [72, 85]) box(x, 46, 4, bounce === 2 ? 1 : 5, ink);
        box(77, 57, 8, 2, wood);
        box(37, 88, 85, 28, cream);
        label(c ? "POSTER" : "P0STER", 45, 95, ink, 3);
        if (!c) line(57, 96, 65, 109, coral, 2);
        for (let j = 0; j < 2; j++) {
          disk(155, 26 + 36 * j, 14, values[j] ? mint : gold);
          if (values[j]) check(154, 61 + 36 * (j - 1), ink);
          else label("?", 152, 21 + 36 * j);
        }
        glass(c ? 140 : 148 + wave * 10, 95);
        break;
      }

      case "M7.1": {
        room("#f3bc74");
        rail(113);
        for (let j = 0; j < 3; j++) {
          const x = 31 + 63 * j,
            y = 82 - (j === c ? 8 : 0);
          panel(x - 24, y - 34, 48, 59, j === c ? mint : cream);
          label(["A", "B", "C"][j], x - 3, y - 27);
          robot(x, y + 10 + (j === c ? bounce : 0), j === c && solved);
          if (j === c) check(x + 16, y - 23, ink);
        }
        for (let j = 0; j < a; j++) disk(83 + j * 15, 13, 7, gold);
        if (b) {
          tile(13, 15, 30, 18, navy);
          label("OFF", 17, 19, cream);
        }
        break;
      }
      case "M7.2": {
        tech();
        rail(103);
        box(0, 111, 192, 25, navy);
        for (let i = 0; i < 12; i++)
          wheel(16 * i + Math.round(cycle * 16), 117, 7, t * 2);
        const steps = sequence(a);
        for (let i = 0; i < 3; i++) {
          const x = 11 + 60 * i,
            j = steps[i];
          box(x + 17, 0, 15, 29, ink);
          box(x + 19, 0, 6, 29, lilac);
          panel(x, 22 + bounce, 49, 22, j === undefined ? navy : gold);
          label(
            j === undefined ? "?" : ["CEK", "TULIS", "DATA"][j],
            x + 6,
            28 + bounce,
            j === undefined ? white : ink,
          );
          if (j !== undefined) {
            page(x + 6, 59, 35, 42, b ? mint : cream);
            if (j === 0) check(x + 21, 82, blue);
            if (j === 1) line(x + 10, 92, x + 32, 70, coral, 4);
            if (j === 2) {
              box(x + 9, 76, 28, 17, mint);
              label(b ? "15" : "12", x + 13, 79);
            }
          }
        }
        break;
      }
      case "M7.3": {
        tech();
        const dest = !b || !a ? 0 : c ? 1 : 2;
        panel(9, 42, 46, 54);
        mail(16, 57 + bounce, a ? rose : cream);
        const colors = [cyan, gold, rose];
        for (let i = 0; i < 3; i++) {
          const y = 22 + i * 45;
          line(89, 68, 142, y, i === dest ? colors[i] : navy, 3);
          tile(141, y - 13, 43, 28, i === dest ? colors[i] : navy);
          label(["AI", "CEK", "STOP"][i], 147, y - 4, i === dest ? ink : cream);
        }
        line(55, 68, 88, 68, cyan, 3);
        disk(89, 68, 18, b ? mint : cream);
        if (b) check(88, 68, ink);
        else label("?", 86, 63);
        disk(90 + cycle * 50, 68 + (dest * 45 - 46) * cycle, 5, gold);
        break;
      }
      case "M7.4": {
        sky(true);
        box(0, 78, 192, 60, dark);
        box(0, 78, 192, 3, lilac);
        for (let i = 0; i < 6; i++) box(6 + i * 32, 85, 20, 3, blue);
        const x = 131,
          y = solved ? 23 - wave * 6 : 37 + bounce;
        for (let j = 0; j < 15; j++) box(x - j, y + j, 1 + 2 * j, 1, coral);
        tile(x - 15, y + 14, 31, 39, cream);
        disk(x, y + 28, 9, blue);
        star(x - 3, y + 26, cyan, 2);
        for (const side of [-1, 1])
          box(x + side * 16 - 3, y + 39, 7, 17, coral);
        if (solved) {
          box(x - 8, y + 53, 16, 8, orange);
          box(x - 4, y + 53, 8, 10 + bounce, gold);
        }
        panel(11, 17, 71, 54);
        label(["NET", "DATA", "ID"][a], 20, 25, cream, 2);
        label(["RETRY", "CEK", "LOG"][b], 20, 48, a === b ? mint : rose);
        panel(11, 95, 170, 31);
        disk(32, 110, 9, c ? mint : rose);
        label(c ? "MANUAL" : "AUTO", 50, 105, cream);
        if (solved) check(162, 109);
        else label("!", 161, 104, gold);
        break;
      }
    }
    if (solved)
      for (let i = 0; i < 5; i++)
        star(
          12 + ((i * 43) % 174),
          13 + ((i * 37) % 109) + bounce,
          cream,
          Math.sin(i + t * 4) > 0 ? 2 : 1,
        );
  }
  return play(canvas, paused, paint);
}
