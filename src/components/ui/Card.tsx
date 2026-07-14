"use client";

import React, { useRef, useState } from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "green" | "blue" | "default";
  children: React.ReactNode;
}

export function Card({
  variant = "default",
  children,
  className = "",
  ...props
}: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const glowColor =
    variant === "green"
      ? "rgba(16, 185, 129, 0.15)"
      : variant === "blue"
      ? "rgba(14, 165, 233, 0.15)"
      : "rgba(255, 255, 255, 0.08)";

  const borderColor =
    variant === "green"
      ? "rgba(16, 185, 129, 0.3)"
      : variant === "blue"
      ? "rgba(14, 165, 233, 0.3)"
      : "rgba(255, 255, 255, 0.15)";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden rounded-2xl glass-card ${className}`}
      {...props}
    >
      {/* Spotlight Hover Glow Effect */}
      {isHovered && (
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(400px circle at ${coords.x}px ${coords.y}px, ${glowColor}, transparent 80%)`,
          }}
        />
      )}

      {/* Dynamic Border Spotlight Effect */}
      {isHovered && (
        <div
          className="pointer-events-none absolute -inset-[1px] rounded-2xl transition-opacity duration-300 z-10"
          style={{
            background: `radial-gradient(150px circle at ${coords.x}px ${coords.y}px, ${borderColor}, transparent 60%)`,
            maskImage: "linear-gradient(black, black) exclude, linear-gradient(black, black)",
            WebkitMaskImage: "linear-gradient(black, black) exclude, linear-gradient(black, black)",
            maskComposite: "exclude",
            WebkitMaskComposite: "source-out",
            border: "1px solid transparent",
          }}
        />
      )}

      <div className="relative z-20 p-6 sm:p-8 h-full flex flex-col">
        {children}
      </div>
    </div>
  );
}
