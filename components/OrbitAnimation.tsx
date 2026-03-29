"use client";

export default function OrbitAnimation() {
  return (
    <div
      className="relative mx-auto animate-fade-in delay-800"
      style={{ width: "clamp(100px, 22vw, 140px)", height: "clamp(100px, 22vw, 140px)" }}
      aria-hidden="true"
    >
      {/* Radar pulse rings */}
      <div
        className="animate-radar-1 absolute inset-0 rounded-full border border-silver/35"
        style={{ animationDuration: "2.8s" }}
      />
      <div
        className="animate-radar-2 absolute inset-0 rounded-full border border-silver/25"
        style={{ animationDuration: "2.8s" }}
      />
      <div
        className="animate-radar-3 absolute inset-0 rounded-full border border-silver/15"
        style={{ animationDuration: "2.8s" }}
      />

      {/* Static orbit ring */}
      <div className="absolute inset-0 rounded-full border border-silver/15" />
      <div className="absolute rounded-full border border-dashed border-silver/08"
        style={{ inset: -8 }} />

      {/* Conic trailing glow – rotates with plane */}
      <div
        className="animate-orbit-trail absolute inset-0 rounded-full orbit-trail-conic"
        style={{ animationDuration: "6s" }}
      />

      {/* Plane container – orbits */}
      <div
        className="animate-orbit-plane absolute inset-0"
        style={{
          transformOrigin: "center center",
          animationDuration: "6s",
        }}
      >
        {/* The plane sits at the top of the orbit ring */}
        <div
          className="absolute left-1/2 -translate-x-1/2 -top-3"
          style={{ filter: "drop-shadow(0 0 10px rgba(200,212,232,0.9))" }}
        >
          {/* Inline SVG plane – crisp at any size */}
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ transform: "rotate(90deg)" }}
          >
            <defs>
              <linearGradient id="pg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#C8D4E8" />
              </linearGradient>
            </defs>
            {/* Simplified plane silhouette */}
            <path
              d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"
              fill="url(#pg)"
            />
          </svg>
        </div>
      </div>

      {/* Center dot */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full animate-pulse-glow"
        style={{
          width: 7,
          height: 7,
          background: "var(--silver, #C8D4E8)",
          boxShadow: "0 0 14px #C8D4E8",
        }}
      />

      {/* Inner subtle ring */}
      <div
        className="absolute rounded-full border border-silver/10"
        style={{ inset: 30 }}
      />
    </div>
  );
}
