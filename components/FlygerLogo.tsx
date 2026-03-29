"use client";

export default function FlygerLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 280 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Flyger Aviation Services Logo"
      role="img"
    >
      <defs>
        {/* Main silver metallic gradient */}
        <linearGradient id="sg_main" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="35%" stopColor="#E8F0FF" />
          <stop offset="60%" stopColor="#C8D4E8" />
          <stop offset="100%" stopColor="#7a99c4" />
        </linearGradient>

        {/* Highlight gradient for wing top surface */}
        <linearGradient id="sg_wing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="50%" stopColor="#D0DCF0" />
          <stop offset="100%" stopColor="#90a8cc" />
        </linearGradient>

        {/* Body gradient */}
        <linearGradient id="sg_body" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F0F4FF" />
          <stop offset="60%" stopColor="#C8D4E8" />
          <stop offset="100%" stopColor="#8099C0" />
        </linearGradient>

        {/* Glow filter */}
        <filter id="logo_glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Shadow filter */}
        <filter id="logo_shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="rgba(0,0,0,0.4)" />
        </filter>
      </defs>

      {/* ── WINGS GROUP ── */}
      <g filter="url(#logo_glow)">
        {/* Upper left wing – large sweeping shape */}
        <path
          d="M 140 44
             C 120 38, 90 40, 65 36
             C 42 32, 22 28, 8 18
             C 30 34, 60 44, 90 50
             C 110 54, 128 55, 140 56 Z"
          fill="url(#sg_wing)"
          opacity="0.95"
        />

        {/* Lower left wing – inner curve with slight transparency for depth */}
        <path
          d="M 140 56
             C 128 55, 110 54, 90 50
             C 60 44, 30 34, 8 18
             C 20 36, 48 52, 80 60
             C 100 65, 122 67, 140 68 Z"
          fill="url(#sg_main)"
          opacity="0.75"
        />

        {/* Wing fold / crease line highlight */}
        <path
          d="M 8 18 C 30 34, 70 48, 140 52"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="0.8"
          fill="none"
        />
      </g>

      {/* ── AIRCRAFT BODY GROUP ── */}
      <g filter="url(#logo_shadow)">
        {/* Fuselage – main tube */}
        <path
          d="M 148 54
             L 232 36
             L 244 42
             L 250 52
             L 170 76 Z"
          fill="url(#sg_body)"
        />

        {/* Fuselage upper highlight */}
        <path
          d="M 148 54 L 232 36 L 244 42 L 160 58 Z"
          fill="rgba(255,255,255,0.22)"
        />

        {/* Nose cone */}
        <path
          d="M 232 36 L 252 46 L 250 52 L 244 42 Z"
          fill="#F0F4FF"
        />

        {/* Nose highlight */}
        <path
          d="M 232 36 L 252 46 L 248 43 Z"
          fill="rgba(255,255,255,0.6)"
        />

        {/* Tail fin – vertical */}
        <path
          d="M 148 54 L 136 38 L 144 36 L 156 52 Z"
          fill="url(#sg_main)"
        />

        {/* Horizontal stabilizer */}
        <path
          d="M 152 66 L 134 58 L 138 53 L 158 62 Z"
          fill="url(#sg_main)"
          opacity="0.85"
        />

        {/* Windows row */}
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse
            key={i}
            cx={192 + i * 11}
            cy={52 - i * 2}
            rx="3.5"
            ry="2.2"
            transform={`rotate(-18 ${192 + i * 11} ${52 - i * 2})`}
            fill="rgba(0,28,84,0.55)"
          />
        ))}

        {/* Engine pod */}
        <ellipse
          cx="170"
          cy="75"
          rx="14"
          ry="6.5"
          transform="rotate(-18 170 75)"
          fill="url(#sg_main)"
          opacity="0.88"
        />

        {/* Engine intake highlight */}
        <ellipse
          cx="158"
          cy="77"
          rx="5"
          ry="4"
          transform="rotate(-18 158 77)"
          fill="rgba(255,255,255,0.35)"
        />
      </g>

      {/* ── SPEED / CONTRAIL LINES ── */}
      <g opacity="0.55">
        <path
          d="M 142 72 L 108 78"
          stroke="url(#sg_main)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M 144 78 L 106 85"
          stroke="url(#sg_main)"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.65"
        />
        <path
          d="M 140 66 L 112 70"
          stroke="url(#sg_main)"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.45"
        />
      </g>

      {/* ── BRAND NAME: Flyger ── */}
      <text
        x="140"
        y="124"
        textAnchor="middle"
        fontFamily="Montserrat, sans-serif"
        fontWeight="800"
        fontSize="38"
        letterSpacing="3"
        fill="url(#sg_main)"
      >
        Flyger
      </text>

      {/* ── SUBTITLE: Aviation Services ── */}
      <text
        x="140"
        y="148"
        textAnchor="middle"
        fontFamily="Montserrat, sans-serif"
        fontWeight="400"
        fontSize="13"
        letterSpacing="8"
        fill="#C8D4E8"
        opacity="0.80"
      >
        Aviation Services
      </text>
    </svg>
  );
}
