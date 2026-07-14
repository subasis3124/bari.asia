"use client";

import React, { useState, useEffect, useRef } from "react";
import { Download, UserPlus, MapPin, Zap, CreditCard } from "lucide-react";

const steps = [
  {
    title: "Download",
    description: "Get the Bari app on Android or iOS. Setup takes less than a minute.",
    icon: Download,
  },
  {
    title: "Sign Up",
    description: "Create your profile with Firebase secure authentication and link your EV profile.",
    icon: UserPlus,
  },
  {
    title: "Find Station",
    description: "Use Google Maps API integration to locate the nearest and fastest compatible chargers in real-time.",
    icon: MapPin,
  },
  {
    title: "Charge",
    description: "Plug in and view real-time state-of-charge, energy delivery rate, and active duration right in your app.",
    icon: Zap,
  },
  {
    title: "Pay",
    description: "Complete payment instantly via Razorpay. Secure, fast, and automated receipt generation.",
    icon: CreditCard,
  },
];

export function ScrollTimeline() {
  const [activeStep, setActiveStep] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // Calculate active step based on viewport intersection
      let closestIdx = 0;
      let minDistance = Infinity;

      stepRefs.current.forEach((ref, idx) => {
        if (!ref) return;
        const stepRect = ref.getBoundingClientRect();
        const stepCenter = stepRect.top + stepRect.height / 2;
        const screenCenter = viewportHeight / 2;
        const distance = Math.abs(stepCenter - screenCenter);

        if (distance < minDistance) {
          minDistance = distance;
          closestIdx = idx;
        }
      });

      // Highlight only if the timeline section is in view
      if (rect.top < viewportHeight * 0.8 && rect.bottom > viewportHeight * 0.2) {
        setActiveStep(closestIdx);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Trigger initial state calculation

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div ref={containerRef} className="relative w-full max-w-4xl mx-auto px-4 py-8">
      {/* Central Progress Line */}
      <div className="absolute left-[34px] sm:left-1/2 top-4 bottom-4 w-[2px] bg-white/10 -translate-x-1/2 hidden sm:block" />
      
      {/* Animated Glowing Progress Fill */}
      <div 
        className="absolute left-[34px] sm:left-1/2 top-4 w-[2px] bg-gradient-to-b from-neon-green to-electric-blue -translate-x-1/2 transition-all duration-500 ease-out hidden sm:block"
        style={{
          height: `${(activeStep / (steps.length - 1)) * 100}%`,
          maxHeight: "calc(100% - 24px)"
        }}
      />

      <div className="space-y-12 relative">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isActive = idx <= activeStep;
          const isCurrent = idx === activeStep;

          return (
            <div
              key={idx}
              ref={(el) => { stepRefs.current[idx] = el; }}
              className={`flex flex-col sm:flex-row items-start sm:items-center relative transition-all duration-500 ${
                isCurrent ? "scale-100 opacity-100" : "scale-[0.98] opacity-50"
              }`}
            >
              {/* Step indicator node */}
              <div 
                onClick={() => setActiveStep(idx)}
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 z-10 transition-all duration-500 cursor-pointer shadow-lg sm:absolute sm:left-1/2 sm:-translate-x-1/2 ${
                  isCurrent
                    ? "bg-black border-neon-green text-neon-green scale-110 shadow-[0_0_15px_rgba(16,185,129,0.4)]"
                    : isActive
                    ? "bg-black border-emerald-500 text-emerald-500"
                    : "bg-black border-white/20 text-gray-500"
                }`}
              >
                <span className="text-xs font-bold font-mono">{idx + 1}</span>
              </div>

              {/* Side block card structure */}
              <div className={`w-full sm:w-[45%] mt-4 sm:mt-0 ${
                idx % 2 === 0 ? "sm:mr-auto sm:text-right sm:pr-8" : "sm:ml-auto sm:text-left sm:pl-8"
              }`}>
                <div 
                  className={`p-6 rounded-2xl glass-panel border transition-all duration-500 ${
                    isCurrent 
                      ? "border-neon-green/20 bg-neon-green/[0.02]" 
                      : "border-white/5"
                  }`}
                >
                  <div className={`flex items-center space-x-3 mb-2 ${idx % 2 === 0 ? "sm:flex-row-reverse sm:space-x-reverse" : ""}`}>
                    <div className={`p-2 rounded-lg bg-white/5 ${isCurrent ? "text-neon-green" : "text-gray-400"}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white tracking-tight">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
