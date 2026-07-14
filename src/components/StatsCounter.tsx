"use client";

import React, { useEffect, useState, useRef } from "react";

interface CounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number; // ms
}

function Counter({ end, suffix = "", prefix = "", duration = 1500 }: CounterProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          
          let startTimestamp: number | null = null;
          const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) {
              window.requestAnimationFrame(step);
            }
          };
          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [end, duration]);

  return (
    <span ref={elementRef} className="font-mono tabular-nums">
      {prefix}
      {count.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

const stats = [
  { value: 50, suffix: "K+", label: "Active EV Owners", prefix: "" },
  { value: 1, suffix: "M+", label: "Charging Sessions Done", prefix: "" },
  { value: 25, suffix: "L+", label: "Earned by Payout Hosts", prefix: "₹" },
  { value: 2500, suffix: "+", label: "Smart Charging Bays", prefix: "" },
  { value: 45, suffix: "+", label: "Indian Cities Covered", prefix: "" },
];

export function StatsCounter() {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6 sm:gap-8">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="text-center p-6 rounded-2xl glass-panel border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-colors duration-300"
          >
            <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight flex items-center justify-center space-x-0.5">
              <Counter 
                end={stat.value} 
                suffix={stat.suffix} 
                prefix={stat.prefix} 
              />
            </div>
            <div className="text-xs text-gray-400 mt-2 font-medium tracking-wide">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
