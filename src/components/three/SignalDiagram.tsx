export function SignalDiagram() {
  return (
    <figure
      className="signal-diagram"
      aria-labelledby="signal-title signal-description"
    >
      <figcaption className="sr-only">
        <span id="signal-title">From problem to useful system</span>
        <span id="signal-description">
          A four-stage path moves from a complicated problem through signals and
          decisions into a useful software outcome.
        </span>
      </figcaption>
      <svg
        viewBox="0 0 760 540"
        role="img"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <pattern
            id="minor-grid"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="currentColor"
              strokeOpacity=".14"
              strokeWidth="1"
            />
          </pattern>
          <marker
            id="arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
          </marker>
        </defs>
        <rect width="760" height="540" fill="url(#minor-grid)" />
        <path
          className="signal-path signal-path--ghost"
          d="M95 390 C190 390 170 152 286 152 S405 375 500 375 S575 172 670 172"
          fill="none"
        />
        <path
          className="signal-path"
          d="M95 390 C190 390 170 152 286 152 S405 375 500 375 S575 172 670 172"
          fill="none"
          markerEnd="url(#arrow)"
        />
        <g
          className="signal-node signal-node--problem"
          transform="translate(52 348)"
        >
          <rect width="92" height="84" rx="7" />
          <text x="14" y="28">
            01
          </text>
          <text x="14" y="58">
            PROBLEM
          </text>
        </g>
        <g className="signal-node" transform="translate(232 109)">
          <rect width="112" height="86" rx="7" />
          <text x="14" y="28">
            02
          </text>
          <text x="14" y="56">
            SIGNALS
          </text>
          <circle cx="88" cy="24" r="5" />
          <circle cx="94" cy="46" r="3" />
          <circle cx="75" cy="63" r="4" />
        </g>
        <g className="signal-node" transform="translate(444 332)">
          <rect width="112" height="86" rx="7" />
          <text x="14" y="28">
            03
          </text>
          <text x="14" y="56">
            DECISIONS
          </text>
          <path d="M75 21h22M75 36h14M75 51h22" />
        </g>
        <g
          className="signal-node signal-node--outcome"
          transform="translate(618 128)"
        >
          <rect width="102" height="88" rx="7" />
          <text x="14" y="28">
            04
          </text>
          <text x="14" y="56">
            USEFUL
          </text>
          <text x="14" y="72">
            SYSTEM
          </text>
        </g>
        <g className="signal-note" transform="translate(32 42)">
          <text>WORKING MODEL / 001</text>
          <path d="M0 14h150" />
          <text y="37">Inputs are not the outcome.</text>
          <text y="55">Decisions make the system.</text>
        </g>
        <g className="signal-note" transform="translate(530 476)">
          <text>POINTER / OPTIONAL</text>
          <path d="M0 14h160" />
          <text y="37">Meaning remains without motion.</text>
        </g>
      </svg>
    </figure>
  );
}
