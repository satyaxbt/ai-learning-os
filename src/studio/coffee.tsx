// Artwork drawn on a 160 x 84 pixel grid for the three Prompt Lab examples.
export function Coffee({ film = false }: { film?: boolean }) {
  const center = film ? "translate(-28 0)" : undefined;
  return (
    <svg
      aria-hidden="true"
      viewBox={film ? "23 13 133 70" : "0 0 160 84"}
      preserveAspectRatio="xMidYMid slice"
      shapeRendering="crispEdges"
      className={film ? "coffeeArt cupZoom" : "coffeeArt"}
    >
      <g fill="#fff5d6">
        <path d="M0 19h9v-2h4v-2h6v2h4v2h7v2H0zM64 12h6v-2h5V8h8v2h5v2h4v2H64zM137 21h6v-3h6v-2h7v2h4v5h-23z" />
        <path d="M52 57h6v-2h7v-2h4v2h4v2h6v1H52zM88 30h6v1h-6zM3 46h5v1H3z" />
      </g>
      <g fill="#fff9ce" transform={center}>
        <path d="M111 7h17v1h4v2h3v2h3v3h2v4h2v5h1v12h-1v5h-2v4h-2v3h-3v2h-4v2h-4v1h-16v-1h-5v-2h-3v-2h-3v-3h-2v-4h-2v-5h-1V24h1v-5h2v-4h2v-3h3v-2h3V8h5z" />
      </g>
      <path
        fill="#f1a055"
        d="M0 61h6v-2h6v2h8v3h12v3h39v-3h8v-3h4v-3h4v-2h4v-3h5v-3h8v3h5v3h17v-2h4v-4h5v-4h4v-4h3v-3h4v-2h4v3h4v3h3v2h3v39H0z"
      />
      <path
        fill="#c8794f"
        d="M0 68h20v3h50v-2h8v-2h9v-4h6v-3h7v2h12v-4h11v3h15v-4h5v-3h4v-3h6v-3h7v36H0z"
      />
      <path
        fill="#764758"
        d="M0 74h6v-2h8v1h10v2h17v2h21v-3h13v-2h9v-2h6v-3h8v-2h6v-2h17v4h13v-2h12v-4h5v-2h9v25H0z"
      />
      <path
        fill="#382f53"
        d="M0 78h11v1h10v3h34v-2h9v-1h7v-2h7v-2h10v-2h9v-2h40v2h10v-4h8v-3h5v18H0z"
      />
      <g transform={center}>
        <g transform="translate(91 24)">
          <path fill="#211f42" d="M0 46h7v-2h37v1h5v2h5v2h-5v1h-7v1H6v-1H0z" />
          <path
            fill="#211f42"
            fillRule="evenodd"
            d="M36 10h15v2h4v3h2v12h-2v4h-3v3h-4v2H36zm4 7v12h7v-2h2v-2h1v-8z"
          />
          <path
            fill="#6494ef"
            d="M40 12h10v2h3v2h2v10h-2v4h-3v2h-4v2h-7v-3h8v-2h3v-3h2V16h-2v-1H40z"
          />
          <path
            fill="#241e3b"
            d="M9 5h27v1h5v2h3v2h2v21h-2v5h-2v3h-3v3h-4v3h-4v1H14v-2h-4v-2H7v-3H4v-4H2v-5H1V10h2V8h2V6h4z"
          />
          <path
            fill="#2754ba"
            d="M3 12h41v18h-2v5h-2v3h-3v3h-4v2H15v-1h-4v-2H8v-3H6v-3H4v-5H3z"
          />
          <path
            fill="#558af3"
            d="M3 13h36v15h-2v4h-3v3h-4v3H12v-2H8v-3H6v-4H4v-3H3z"
          />
          <path
            fill="#ffeab1"
            d="M3 10h3V8h5V7h24v1h5v2h3v4h-4v2h-6v1H13v-1H7v-2H3z"
          />
          <path fill="#67372f" d="M6 12h4v-2h5V9h17v1h5v1h3v2h-5v1H12v-1H6z" />
          <path fill="#321d2d" d="M10 13h5v-1h17v1h3v1H10z" />
          <path fill="#bad8ff" d="M6 17h3v9H6zM9 26h2v4H9z" />
          <path
            fill="#132141"
            d="M14 23h3v5h-3zm15 0h3v5h-3zm-10 6h2v2h4v-2h2v3h-2v1h-4v-1h-2z"
          />
          <path fill="#ffab87" d="M12 29h5v2h-5zm18 0h5v2h-5z" />
          <g className="steam" fill="#fff">
            <path d="M14 5V2h-2v-5h2v-3h2v4h-2v3h2v4zm10-3v-4h-2v-5h2v-4h2v5h-2v3h2v5zm7 3V1h2v-5h2v6h-2v3z" />
          </g>
        </g>
      </g>
      <path
        fill="#fff9ec"
        transform={center}
        d="M87 31h1v2h2v1h-2v2h-1v-2h-2v-1h2zM150 30h1v3h2v1h-2v3h-1v-3h-2v-1h2zM79 47h2v2h-2zM141 12h2v2h-2z"
      />
    </svg>
  );
}
