import React from "react";

/**
 * 11 bespoke 1:1 SVG brand stickers for the Firevy opening loader,
 * styled after We Think Elastic's editorial sticker flipbook and tuned
 * for crisp high-contrast visibility on a #000000 black curtain.
 */
export const FIREVY_LOADER_STICKERS = [
  {
    id: "sticker-01-arrow-walk",
    label: "Firevy Walking Arrow",
    render: () => (
      <svg viewBox="0 0 260 260" fill="none" aria-hidden="true">
        {/* Sparkles */}
        <path
          d="M214 176l3 9 9 3-9 3-3 9-3-9-9-3 9-3 3-9zM228 196l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z"
          fill="#d0ff71"
        />
        {/* Cartoon rubber-hose legs & white/lime sneakers */}
        <path
          d="M104 152c-2 22-8 34-26 39"
          stroke="#f2e2c2"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M150 152c3 22 10 34 26 39"
          stroke="#f2e2c2"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <ellipse cx="69" cy="193" rx="18" ry="9" fill="#ffffff" stroke="#010202" strokeWidth="4" />
        <ellipse cx="183" cy="193" rx="18" ry="9" fill="#d0ff71" stroke="#010202" strokeWidth="4" />
        {/* Pink directional arrow sign */}
        <path
          d="M36 90c0-7 5-12 12-12h124c4 0 8 2 11 5l38 35c5 4 5 12 0 16l-38 35c-3 3-7 5-11 5H48c-7 0-12-5-12-12V90z"
          fill="#f5becf"
          stroke="#010202"
          strokeWidth="6"
        />
        <text
          x="122"
          y="141"
          textAnchor="middle"
          fill="#010202"
          fontFamily="Oldschool Grotesk, sans-serif"
          fontWeight="800"
          fontSize="50"
          letterSpacing="-3"
        >
          FV.
        </text>
      </svg>
    ),
  },
  {
    id: "sticker-02-lavender-script",
    label: "Firevy Script Sticker",
    render: () => (
      <svg viewBox="0 0 260 260" fill="none" aria-hidden="true">
        <g transform="rotate(-8 130 130)">
          <rect
            x="22"
            y="78"
            width="216"
            height="104"
            rx="44"
            fill="#b9a8d2"
            stroke="#f2e2c2"
            strokeWidth="6"
          />
          <text
            x="133"
            y="148"
            textAnchor="middle"
            fill="#010202"
            fontFamily="Oldschool Grotesk, sans-serif"
            fontWeight="800"
            fontStyle="italic"
            fontSize="54"
            letterSpacing="-2.5"
          >
            Firevy
          </text>
          <text
            x="128"
            y="143"
            textAnchor="middle"
            fill="#f2e2c2"
            fontFamily="Oldschool Grotesk, sans-serif"
            fontWeight="800"
            fontStyle="italic"
            fontSize="54"
            letterSpacing="-2.5"
          >
            Firevy
          </text>
          <path
            d="M204 84l3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8zM54 156l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z"
            fill="#ffffff"
          />
        </g>
      </svg>
    ),
  },
  {
    id: "sticker-03-stacked-varsity",
    label: "We Craft Firevy Stacked",
    render: () => (
      <svg viewBox="0 0 260 260" fill="none" aria-hidden="true">
        {/* Cream sticker die-cut base */}
        <rect x="14" y="64" width="232" height="132" rx="28" fill="#f2e2c2" />
        {/* 3D shadow layer */}
        <text
          x="134"
          y="119"
          textAnchor="middle"
          fill="#010202"
          fontFamily="Oldschool Grotesk, sans-serif"
          fontWeight="900"
          fontSize="31"
          letterSpacing="-1"
        >
          WE CRAFT
        </text>
        <text
          x="134"
          y="173"
          textAnchor="middle"
          fill="#010202"
          fontFamily="Oldschool Grotesk, sans-serif"
          fontWeight="900"
          fontSize="46"
          letterSpacing="-2"
        >
          FIREVY
        </text>
        {/* Front colorful layers */}
        <text
          x="130"
          y="115"
          textAnchor="middle"
          stroke="#010202"
          strokeWidth="2.4"
          paintOrder="stroke"
          fontFamily="Oldschool Grotesk, sans-serif"
          fontWeight="900"
          fontSize="31"
          letterSpacing="-1"
        >
          <tspan fill="#f96e99">WE </tspan>
          <tspan fill="#bdabe2">CRAFT</tspan>
        </text>
        <text
          x="130"
          y="169"
          textAnchor="middle"
          fill="#9bc2cc"
          stroke="#010202"
          strokeWidth="2.5"
          paintOrder="stroke"
          fontFamily="Oldschool Grotesk, sans-serif"
          fontWeight="900"
          fontSize="46"
          letterSpacing="-2"
        >
          FIREVY
        </text>
      </svg>
    ),
  },
  {
    id: "sticker-04-smiley-seal",
    label: "Firevy Digital Seal",
    render: () => (
      <svg viewBox="0 0 260 260" fill="none" aria-hidden="true">
        <defs>
          <path id="fvy-seal-top" d="M 52,130 a 78,78 0 1,1 156,0" />
          <path id="fvy-seal-bot" d="M 40,130 a 90,90 0 0,0 180,0" />
        </defs>
        <circle cx="130" cy="130" r="102" fill="#9bc2cc" stroke="#ffffff" strokeWidth="5" />
        <circle cx="130" cy="130" r="56" fill="#d0ff71" stroke="#010202" strokeWidth="5" />
        {/* Eyes + smile */}
        <ellipse cx="112" cy="118" rx="5" ry="10" fill="#010202" />
        <ellipse cx="148" cy="118" rx="5" ry="10" fill="#010202" />
        <path
          d="M104 140c7 15 45 15 52 0"
          stroke="#010202"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <text
          fill="#010202"
          fontFamily="Oldschool Grotesk, sans-serif"
          fontWeight="800"
          fontSize="18"
          letterSpacing="1.8"
        >
          <textPath href="#fvy-seal-top" startOffset="50%" textAnchor="middle">
            FIREVY STUDIO
          </textPath>
        </text>
        <text
          fill="#010202"
          fontFamily="Oldschool Grotesk, sans-serif"
          fontWeight="800"
          fontSize="18"
          letterSpacing="1.8"
        >
          <textPath href="#fvy-seal-bot" startOffset="50%" textAnchor="middle">
            EST • 2022
          </textPath>
        </text>
      </svg>
    ),
  },
  {
    id: "sticker-05-pink-oval",
    label: "Firevy.co Pink Oval",
    render: () => (
      <svg viewBox="0 0 260 260" fill="none" aria-hidden="true">
        <ellipse
          cx="130"
          cy="130"
          rx="110"
          ry="58"
          fill="#f5becf"
          stroke="#ffffff"
          strokeWidth="6"
        />
        <ellipse
          cx="130"
          cy="130"
          rx="103"
          ry="51"
          stroke="#010202"
          strokeWidth="4"
        />
        <text
          x="130"
          y="141"
          textAnchor="middle"
          fill="#010202"
          fontFamily="Oldschool Grotesk, sans-serif"
          fontWeight="800"
          fontStyle="italic"
          fontSize="37"
          letterSpacing="-1.5"
        >
          Firevy.co
        </text>
      </svg>
    ),
  },
  {
    id: "sticker-06-globe-badge",
    label: "Global Software Globe",
    render: () => (
      <svg viewBox="0 0 260 260" fill="none" aria-hidden="true">
        <defs>
          <path id="fvy-globe-top" d="M 46,120 a 84,48 0 0,1 168,0" />
          <path id="fvy-globe-bot" d="M 38,124 a 92,68 0 0,0 184,0" />
        </defs>
        <ellipse
          cx="130"
          cy="130"
          rx="112"
          ry="78"
          fill="#f4e07f"
          stroke="#010202"
          strokeWidth="5"
        />
        {/* Wireframe Globe */}
        <ellipse cx="130" cy="130" rx="50" ry="26" stroke="#010202" strokeWidth="3.8" />
        <ellipse cx="130" cy="130" rx="22" ry="26" stroke="#010202" strokeWidth="3.2" />
        <line x1="80" y1="130" x2="180" y2="130" stroke="#010202" strokeWidth="3.2" />
        <line x1="130" y1="104" x2="130" y2="156" stroke="#010202" strokeWidth="3.2" />
        {/* Side curved arcs */}
        <path d="M52 114c-4 10-4 22 0 32" stroke="#010202" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M208 114c4 10 4 22 0 32" stroke="#010202" strokeWidth="3.2" strokeLinecap="round" />
        <text
          fill="#010202"
          fontFamily="Oldschool Grotesk, sans-serif"
          fontWeight="800"
          fontSize="14"
          letterSpacing="1.6"
        >
          <textPath href="#fvy-globe-top" startOffset="50%" textAnchor="middle">
            WE SHAPE
          </textPath>
        </text>
        <text
          fill="#010202"
          fontFamily="Oldschool Grotesk, sans-serif"
          fontWeight="800"
          fontSize="14"
          letterSpacing="1.6"
        >
          <textPath href="#fvy-globe-bot" startOffset="50%" textAnchor="middle">
            FIREVY.CO
          </textPath>
        </text>
      </svg>
    ),
  },
  {
    id: "sticker-07-tilted-3d",
    label: "Tilted 3D Firevy",
    render: () => (
      <svg viewBox="0 0 260 260" fill="none" aria-hidden="true">
        <g transform="rotate(-12 130 130)">
          <rect
            x="16"
            y="84"
            width="228"
            height="92"
            rx="24"
            fill="#f2e2c2"
          />
          <text
            x="136"
            y="153"
            textAnchor="middle"
            fill="#010202"
            fontFamily="Oldschool Grotesk, sans-serif"
            fontWeight="900"
            fontSize="58"
            letterSpacing="-3"
          >
            FIREVY
          </text>
          <text
            x="128"
            y="146"
            textAnchor="middle"
            fill="#bcaae2"
            stroke="#010202"
            strokeWidth="3.5"
            fontFamily="Oldschool Grotesk, sans-serif"
            fontWeight="900"
            fontSize="58"
            letterSpacing="-3"
          >
            FIREVY
          </text>
        </g>
      </svg>
    ),
  },
  {
    id: "sticker-08-orange-capsule",
    label: "Orange Bold Firevy",
    render: () => (
      <svg viewBox="0 0 260 260" fill="none" aria-hidden="true">
        <g transform="rotate(6 130 130)">
          <rect
            x="18"
            y="88"
            width="224"
            height="84"
            rx="20"
            fill="#f76614"
            stroke="#ffffff"
            strokeWidth="4"
          />
          <text
            x="130"
            y="149"
            textAnchor="middle"
            fill="#ffffff"
            stroke="#010202"
            strokeWidth="3"
            paintOrder="stroke"
            fontFamily="Oldschool Grotesk, sans-serif"
            fontWeight="900"
            fontSize="54"
            letterSpacing="-2.5"
          >
            FIREVY
          </text>
        </g>
      </svg>
    ),
  },
  {
    id: "sticker-09-mascot-runner",
    label: "Mascot & Lime Firevy",
    render: () => (
      <svg viewBox="0 0 260 260" fill="none" aria-hidden="true">
        {/* Swoosh */}
        <path
          d="M92 168c40-14 86-16 138-4"
          stroke="#d0ff71"
          strokeWidth="9"
          strokeLinecap="round"
        />
        {/* Running legs */}
        <path
          d="M44 148c-5 16-14 24-24 26M60 148c4 16 12 26 20 28"
          stroke="#f2e2c2"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <ellipse cx="18" cy="175" rx="10" ry="5.5" fill="#d0ff71" />
        <ellipse cx="83" cy="177" rx="10" ry="5.5" fill="#ffffff" />
        {/* Mascot body + bucket hat */}
        <circle cx="52" cy="128" r="24" fill="#1e1f22" stroke="#ffffff" strokeWidth="4" />
        <path d="M30 109c5-16 39-16 44 0z" fill="#ffffff" />
        <ellipse cx="52" cy="110" rx="29" ry="7" fill="#f2e2c2" stroke="#010202" strokeWidth="3" />
        {/* Cute eyes & smile */}
        <circle cx="45" cy="126" r="3" fill="#d0ff71" />
        <circle cx="59" cy="126" r="3" fill="#d0ff71" />
        <path d="M44 135c4 5 12 5 16 0" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
        {/* Wavy lime text cleanly separated to the right */}
        <text
          x="168"
          y="142"
          textAnchor="middle"
          fill="#d0ff71"
          stroke="#010202"
          strokeWidth="3"
          paintOrder="stroke"
          fontFamily="Oldschool Grotesk, sans-serif"
          fontWeight="900"
          fontStyle="italic"
          fontSize="38"
          letterSpacing="-1.8"
        >
          FIREVY
        </text>
      </svg>
    ),
  },
  {
    id: "sticker-10-emblem-stamp",
    label: "Firevy Wave Stamp",
    render: () => (
      <svg viewBox="0 0 260 260" fill="none" aria-hidden="true">
        <defs>
          <path id="fvy-stamp-top" d="M 52,130 a 78,78 0 1,1 156,0" />
          <path id="fvy-stamp-bot" d="M 38,130 a 92,92 0 0,0 184,0" />
        </defs>
        <circle cx="130" cy="130" r="104" fill="#f2e2c2" stroke="#010202" strokeWidth="5" />
        <circle cx="130" cy="130" r="62" stroke="#010202" strokeWidth="3" />
        {/* Stylized Firevy wave-leaf mark inside center */}
        <path
          d="M100 144c4-24 24-44 48-48-4 24-24 44-48 48z"
          fill="#f76614"
          stroke="#010202"
          strokeWidth="3"
        />
        <path
          d="M90 132c4-24 22-42 46-46"
          stroke="#010202"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M80 120c4-24 22-42 46-46"
          stroke="#010202"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="164" cy="108" r="10" fill="#d0ff71" stroke="#010202" strokeWidth="3" />
        <text
          fill="#010202"
          fontFamily="Oldschool Grotesk, sans-serif"
          fontWeight="800"
          fontSize="17"
          letterSpacing="1.8"
        >
          <textPath href="#fvy-stamp-top" startOffset="50%" textAnchor="middle">
            • FIREVY.CO •
          </textPath>
        </text>
        <text
          fill="#010202"
          fontFamily="Oldschool Grotesk, sans-serif"
          fontWeight="800"
          fontSize="16"
          letterSpacing="1.6"
        >
          <textPath href="#fvy-stamp-bot" startOffset="50%" textAnchor="middle">
            DIGITAL CRAFT
          </textPath>
        </text>
      </svg>
    ),
  },
  {
    id: "sticker-11-pixel-capsule",
    label: "Pixel FV Capsule",
    render: () => (
      <svg viewBox="0 0 260 260" fill="none" aria-hidden="true">
        <rect
          x="20"
          y="78"
          width="220"
          height="104"
          rx="52"
          fill="#9bc2cc"
          stroke="#ffffff"
          strokeWidth="5"
        />
        {/* 3D Pixel shadow blocks for FV */}
        <g transform="translate(56 98)">
          {/* F shadow */}
          <path d="M8 8h42v14H22v12h22v14H22v22H8V8z" fill="#010202" />
          {/* V shadow */}
          <path d="M64 8h16v30h8v14h12V38h8V8h16v36h-12v14h-12v12H84V58H72V44H64V8z" fill="#010202" />
          {/* Dot shadow */}
          <rect x="136" y="54" width="16" height="16" fill="#010202" />
        </g>
        {/* Front Pixel blocks for FV. in Firevy Lime + Orange */}
        <g transform="translate(50 92)">
          <path d="M8 8h42v14H22v12h22v14H22v22H8V8z" fill="#d0ff71" />
          <path d="M64 8h16v30h8v14h12V38h8V8h16v36h-12v14h-12v12H84V58H72V44H64V8z" fill="#f76614" />
          <rect x="136" y="54" width="16" height="16" fill="#d0ff71" />
        </g>
      </svg>
    ),
  },
];
