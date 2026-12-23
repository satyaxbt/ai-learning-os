import Link from "next/link";
import { Sprite } from "./banner";

const paths = [
  {
    title: "Belajar dari nol",
    href: "/belajar/pemula",
    desc: "Baru kenal AI? Mulai dari percakapan pertama, lalu pelajari cara mengecek jawabannya.",
    action: "Mulai belajar",
    art: Book,
  },
  {
    title: "Contoh prompt",
    href: "/contoh-prompt",
    desc: "Coba bikin slide kuliah, hitung omzet di Excel, atau ubah foto produk jadi video.",
    action: "Coba prompt",
    art: Prompt,
  },
  {
    title: "Jelajahi tools",
    href: "/pustaka/tools",
    desc: "Cari alat untuk mengedit video, membuat aplikasi, atau membantu pekerjaan harianmu.",
    action: "Cari tools",
    art: Toolbox,
  },
];

function Book() {
  return (
    <g className="openBook">
      <path
        fill="#112057"
        d="M26 35h5v-4h4v-3h15v2h9v2h5v3h4v-3h6v-2h7v-2h16v3h4v4h4v40h-4v3H78v2h-6v3H60v-3h-6v-2H30v-3h-4z"
      />
      <path fill="#4866ff" d="M29 38h73v35H76v2h-7v5h-7v-5h-7v-2H29z" />
      <path fill="#1e329b" d="M30 69h72v4H76v2h-7v3h-7v-3h-7v-2H30z" />
      <path fill="#122256" d="M31 33h68v39H79v2H69v2h-7v-2h-9v-2H31z" />
      <path fill="#b2d1fc" d="M34 34h63v35H78v2h-9v2h-7v-2H52v-2H34z" />
      <path
        fill="#fff4c6"
        d="M36 31h13v2h9v2h5v34h-6v-2h-8v-2H36zM69 35h6v-2h7v-2h13v34H82v2h-8v2h-5z"
      />
      <path
        fill="#fffef2"
        d="M37 31h12v2h8v3h3v27h-6v-2h-8v-1h-9zM72 36h5v-2h6v-3h12v28H82v2h-7v2h-3z"
      />
      <path fill="#392c63" d="M64 36h4v37h-4z" />
      <path
        fill="#a0acbf"
        d="M40 40h12v1h5v2h-6v-1H40zm0 7h12v1h5v2h-6v-1H40zm0 7h8v2h-8zM74 51h5v-1h12v2H80v1h-6zm0 6h6v-1h11v2H80v1h-6z"
      />
      <path fill="#a74529" d="M80 30h10v18h-2v-2h-2v-2h-2v2h-2v2h-2z" />
      <path fill="#ff9d23" d="M81 29h7v15h-2v-2h-3v2h-2z" />
      <path fill="#ffdc43" d="M82 29h3v12h-3z" />
      <g className="bookStar">
        <path
          fill="#894d22"
          d="M64 9h4v6h3v3h6v4h-6v3h-3v6h-4v-6h-3v-3h-6v-4h6v-3h3z"
        />
        <path
          fill="#ffd138"
          d="M65 9h2v6h3v3h6v2h-6v3h-3v6h-2v-6h-3v-3h-6v-2h6v-3h3z"
        />
        <path fill="#fffad2" d="M65 15h2v7h-2z" />
      </g>
    </g>
  );
}
function Prompt() {
  return (
    <g>
      <path
        fill="#221e52"
        d="M35 23h61v2h4v4h3v38h-2v4h-4v3H61v3h-5v4h-5v4H41V74h-7v-3h-4v-4h-2V29h3v-4h4z"
      />
      <path
        fill="#ab8ac9"
        d="M31 32h69v34h-3v4h-4v1H59v3h-5v4h-5v4h-5V69H34v-4h-3z"
      />
      <path
        fill="#fff0cb"
        d="M35 26h60v2h3v36h-3v3H57v3h-5v4h-5v3h-3V67h-9v-3h-4V30h4z"
      />
      <path fill="#fffef3" d="M35 26h60v2h3v5H31v-3h4z" />
      <path fill="#2b2251" d="M36 37h57v25H36z" />
      <path fill="#fa7656" d="M36 29h4v3h-4z" />
      <path fill="#f7be37" d="M42 29h4v3h-4z" />
      <path fill="#28c790" d="M48 29h4v3h-4z" />
      <path
        fill="#86fdda"
        d="M43 42h3v3h3v3h3v3h-3v3h-3v3h-3v-4h3v-2h2v-3h-2v-2h-3z"
      />
      <path className="typing" fill="#ffce60" d="M56 53h12v4H56z" />
      <g className="pointerArt" fill="#fff">
        <path
          stroke="#221e52"
          strokeWidth="4"
          paintOrder="stroke"
          d="M82 52h2v2h3v3h3v3h3v3h3v3h3v1h-8v4h2v4h2v4h-5v-4h-2v-4h-2v-2h-2v4h-2z"
        />
      </g>
    </g>
  );
}
const rows = [
  ["spark", "bot", "video", "chart", "terminal", "book", "plug"],
  ["clock", "chat", "folder", "search", "code", "heart", "network"],
];
function Toolbox() {
  return (
    <>
      {rows.map((row, i) => (
        <g
          key={i}
          transform={"translate(" + (i ? -53 : -17) + " " + (i ? 57 : 24) + ")"}
        >
          <g className={"toolRow r" + i}>
            {row.map((name, j) => (
              <g key={name} transform={"translate(" + 32 * j + " 0)"}>
                <path fill="#162453" opacity=".58" d="M0 3h27v26H0z" />
                <rect
                  width="27"
                  height="27"
                  rx="2"
                  fill={i ? "#e6efff" : "#fff9e5"}
                />
                <g transform="translate(4 3) scale(.77)">
                  <Sprite name={name} />
                </g>
              </g>
            ))}
          </g>
        </g>
      ))}
    </>
  );
}
function Landscape({ i }: { i: number }) {
  const palettes = [
    ["#1542c5", "#539df9", "#b0eeff", "#609bdf", "#3263c9", "#184298"],
    ["#994580", "#fb8668", "#ffdb8b", "#f29b60", "#cf655c", "#783872"],
    ["#312287", "#7f63e7", "#fec6f5", "#9975dc", "#6051c1", "#362e8d"],
  ];
  const [a, b, c, d, e, f] = palettes[i],
    id = "pathSky" + i;
  const Art = paths[i].art;
  return (
    <svg viewBox="0 0 132 110" aria-hidden="true" shapeRendering="crispEdges">
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor={a} />
          <stop offset=".52" stopColor={b} />
          <stop offset=".85" stopColor={c} />
        </linearGradient>
      </defs>
      <path fill={"url(#" + id + ")"} d="M0 0h132v110H0z" />
      <g
        fill="#fff7e6"
        opacity=".5"
        transform={i === 1 ? "translate(132 0) scale(-1 1)" : ""}
      >
        <path d="M0 38h6v-2h3v-3h5v-2h9v2h4v3h6v1h5v3H0zM0 44h18v1H0zM88 18h8v-2h5v-2h4v-2h10v2h4v2h5v2h8v2H88zM111 22h21v1h-21zM98 67h9v-2h6v-3h4v-3h8v-2h7v11H98z" />
      </g>
      <g fill="#fff">
        <path d="M8 8h1v1H8zM47 22h1v1h-1zM76 4h1v1h-1zM19 46h1v1h-1zM120 49h2v1h-2zM26 85h2v1h-2zM84 12h1v1h-1zM9 66h2v1H9zM98 89h1v1h-1z" />
        <path
          className="twinkles"
          d="M25 10h1v4h2v1h2v1h-2v1h-2v4h-1v-4h-2v-1h-2v-1h2v-1h2zM112 36h1v3h3v1h-3v3h-1v-3h-3v-1h3zM17 72h1v2h2v1h-2v2h-1v-2h-2v-1h2zM78 84h1v3h3v1h-3v3h-1v-3h-3v-1h3z"
        />
      </g>
      <path
        fill={d}
        d="M0 71h6v3h6v3h4v4h7v4h8v4h9v2h13v3h16v2h12v-4h6v-4h5v-3h6v-3h7v-4h6v-3h4v-3h6v-3h5v-3h6v44H0z"
      />
      <path
        fill={e}
        d="M0 86h10v2h7v3h5v3h7v2h6v3h17v3h15v-2h13v-3h8v-1h9v-2h7v-4h8v-2h5v-3h7v-3h8v28H0z"
      />
      <g fill={f}>
        <path d="M0 91h8v3h6v5h9v3h11v2h10v3h21v3H0zM79 110v-2h8v-2h12v-4h7v-3h11v-4h9v-6h6v21z" />
        {[3, 9, 16, 21, 29, 104, 113, 120, 127, 131].map((x, j) => (
          <path
            key={x}
            transform={
              "translate(" +
              x +
              " " +
              [81, 87, 90, 96, 98, 93, 89, 86, 77, 80][j] +
              ")"
            }
            d="M0 0h1v3h1v3h1v2H2v2h2v2H1v5H0v-5h-3v-2h2V8h-1V6h1V3h1z"
          />
        ))}
      </g>
      <Art />
    </svg>
  );
}
export function Paths() {
  return (
    <section
      className="wrap homePaths"
      id="contoh-prompt"
      aria-label="Jelajahi NuraiLabs"
    >
      {paths.map(({ title, desc, action, href }, i) => (
        <Link href={href} key={title}>
          <Landscape i={i} />
          <h2>{title}</h2>
          <p>{desc}</p>
          <span>{action}</span>
        </Link>
      ))}
    </section>
  );
}
