"use client";

import React from "react";

// Minimalist, premium SVG components for the partner tech stack
const FlutterIcon = () => (
  <svg className="w-6 h-6 text-gray-400 fill-current group-hover:text-sky-400 transition-colors" viewBox="0 0 24 24">
    <path d="M14.314 0L2.3 12 6 15.7 21.684 0h-7.37zM21.684 12.568h-7.37l-3.7 3.7 3.7 3.732h7.37L18 16.284l3.684-3.716z" />
  </svg>
);

const FirebaseIcon = () => (
  <svg className="w-6 h-6 text-gray-400 fill-current group-hover:text-amber-500 transition-colors" viewBox="0 0 24 24">
    <path d="M3.89 15.572L6.012 2.185a.735.735 0 0 1 1.34-.337l2.846 5.344 7.632-7.14a.732.732 0 0 1 1.22.428l2.97 18.066a.731.731 0 0 1-.958.805L3.366 16.516a.732.732 0 0 1 .524-.944z" />
  </svg>
);

const GoogleMapsIcon = () => (
  <svg className="w-6 h-6 text-gray-400 fill-current group-hover:text-emerald-500 transition-colors" viewBox="0 0 24 24">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
  </svg>
);

const RazorpayIcon = () => (
  <svg className="w-6 h-6 text-gray-400 fill-current group-hover:text-blue-500 transition-colors" viewBox="0 0 24 24">
    <path d="M22.434 2.1c-.26-.14-.58-.09-.78.11L11.517 12.38 8.016 8.52a.669.669 0 0 0-.96.02L.217 17.85c-.27.31-.22.78.1 1.05.15.13.34.19.53.19.19 0 .39-.07.53-.22L7.545 10.9l3.52 3.88c.13.14.32.22.52.22.18 0 .36-.07.49-.19l10.457-10.47c.28-.28.27-.75-.02-1.03-.02-.02-.05-.03-.075-.05z" />
  </svg>
);

const AndroidIcon = () => (
  <svg className="w-6 h-6 text-gray-400 fill-current group-hover:text-green-500 transition-colors" viewBox="0 0 24 24">
    <path d="M17.523 15.3414c-.551 0-1.002-.451-1.002-1.002s.451-1.002 1.002-1.002c.551 0 1.002.451 1.002 1.002s-.451 1.002-1.002 1.002zm-11.046 0c-.551 0-1.002-.451-1.002-1.002s.451-1.002 1.002-1.002c.551 0 1.002.451 1.002 1.002s-.451 1.002-1.002 1.002zm11.233-5.787l1.792-3.102c.11-.19.044-.436-.146-.546-.19-.11-.436-.044-.546.146l-1.82 3.153C15.422 8.441 13.782 8 12 8s-3.422.441-4.986 1.205l-1.82-3.153c-.11-.19-.356-.256-.546-.146-.19.11-.256.356-.146.546l1.792 3.102C3.125 11.265 1 13.882 1 16.942h22c0-3.06-2.125-5.677-5.29-7.388z" />
  </svg>
);

const AppleIcon = () => (
  <svg className="w-6 h-6 text-gray-400 fill-current group-hover:text-white transition-colors" viewBox="0 0 24 24">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.69-1.12 1.83-.98 2.94 1.07.08 2.15-.52 2.81-1.33z" />
  </svg>
);

const brands = [
  { name: "Flutter", icon: FlutterIcon },
  { name: "Firebase", icon: FirebaseIcon },
  { name: "Google Maps", icon: GoogleMapsIcon },
  { name: "Razorpay", icon: RazorpayIcon },
  { name: "Android", icon: AndroidIcon },
  { name: "iOS", icon: AppleIcon },
];

export function TechMarquee() {
  return (
    <div className="w-full overflow-hidden py-10 relative">
      {/* Edge gradient masks for premium fade-in/fade-out */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      {/* Infinite loop flex container */}
      <div className="flex select-none overflow-hidden">
        <div className="flex space-x-12 shrink-0 animate-marquee">
          {/* First loop of items */}
          {brands.concat(brands).map((Brand, idx) => {
            const Icon = Brand.icon;
            return (
              <div
                key={idx}
                className="group flex items-center justify-center space-x-3 px-8 py-4 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/10 transition-all duration-300 backdrop-blur-sm shrink-0 cursor-default"
              >
                <Icon />
                <span className="text-gray-400 group-hover:text-white font-medium text-sm transition-colors tracking-wide">
                  {Brand.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 35s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
