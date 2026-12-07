export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 256 256"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M32 40H64L128 104L192 40H224V216H184V104L128 160L72 104V216H32Z" />
    </svg>
  );
}

export function Icon({
  name,
  className = "",
}: {
  name:
    | "plus"
    | "close"
    | "code"
    | "globe"
    | "check"
    | "layers"
    | "spark"
    | "download"
    | "mail"
    | "menu";
  className?: string;
}) {
  const paths = {
    plus: <path d="M12 5v14M5 12h14" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    code: (
      <>
        <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <path d="M3 12h18" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    layers: (
      <>
        <path
          d="m12 3 10 6-10 6L2 9Zm-10 11 10 6 10-6M2 19l10 6 10-6"
          transform="translate(2 0) scale(.83)"
        />
      </>
    ),
    spark: (
      <path d="m12 2 2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6Z" />
    ),
    download: <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" />,
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 6 9 7 9-7" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  };
  return (
    <svg
      className={`icon ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export function FoldArtwork() {
  const d = "M56 68H104L200 164L296 68H344V332H284V164L200 248L116 164V332H56Z";
  return (
    <div
      className="fold-art"
      aria-label="Sculptural folded M, Muhammad’s personal identity"
      role="img"
    >
      <div className="art-cross cross-tl">+</div>
      <div className="art-cross cross-tr">+</div>
      <span className="art-caption caption-3">CURIOUS BY NATURE.</span>
      <svg
        className="fold-sculpture"
        viewBox="0 0 460 440"
        fill="none"
        aria-hidden="true"
      >
        {[...Array(24)].map((_, i) => (
          <path
            key={i}
            d={d}
            fill={i === 23 ? "#252820" : "#743b2b"}
            transform={`translate(${52 - i * 1.5} ${48 - i * 1.5})`}
          />
        ))}
        <path
          d="M56 68H104L200 164L296 68H344"
          stroke="#626456"
          strokeWidth="1"
          transform="translate(17.5 13.5)"
        />
      </svg>
      <div className="art-sticker">
        <Icon name="code" />
        <span className="caption-1">
          Thoughtful interfaces.
          <br />
          Solid foundations.
        </span>
      </div>
      <span className="art-edition caption-3">
        MUHAMMAD SAID / PERSONAL IDENTITY
      </span>
    </div>
  );
}
