"use client";

import { useEffect, useRef } from "react";

export default function Background() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const draw = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Grid lines
      ctx.lineWidth = 0.5;
      ctx.strokeStyle = "rgba(200,212,232,0.13)";
      const spacing = 65;
      for (let x = 0; x <= canvas.width; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y <= canvas.height; y += spacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Diagonal flight path lines
      ctx.strokeStyle = "rgba(200,212,232,0.055)";
      ctx.lineWidth = 1;
      for (let i = -6; i < 14; i++) {
        ctx.beginPath();
        ctx.moveTo(i * 180, 0);
        ctx.lineTo(i * 180 + canvas.height * 0.72, canvas.height);
        ctx.stroke();
      }
    };

    draw();
    const handleResize = () => draw();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {/* Radial glow behind center */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 50% 40%, rgba(10,45,128,0.7) 0%, transparent 70%)",
        }}
      />

      {/* Grid canvas */}
      <canvas
        ref={canvasRef}
        id="bg-grid"
        className="fixed inset-0 w-full h-full pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* Stars */}
      <Stars />
    </>
  );
}

function Stars() {
  const stars = Array.from({ length: 90 }, (_, i) => ({
    id: i,
    size: Math.random() * 2 + 0.5,
    x: Math.random() * 100,
    y: Math.random() * 100,
    dur: 3 + Math.random() * 5,
    del: Math.random() * 7,
    op: 0.15 + Math.random() * 0.5,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
      {stars.map((s) => (
        <div
          key={s.id}
          className="star absolute rounded-full"
          style={
            {
              width: s.size,
              height: s.size,
              left: `${s.x}%`,
              top: `${s.y}%`,
              background: `rgba(200,212,232,${s.op})`,
              "--dur": `${s.dur}s`,
              "--del": `${s.del}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
