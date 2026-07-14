"use client";

import React, { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import { Button } from "./ui/Button";
import { Coins, Zap, ShieldCheck } from "lucide-react";

type HostTier = 
  | "residential" 
  | "apartment" 
  | "commercial" 
  | "mall" 
  | "hotel" 
  | "restaurant" 
  | "fuel" 
  | "parking" 
  | "industrial" 
  | "highway";

const TIERS: Record<HostTier, { label: string; desc: string; baseProfitPerKwh: number; avgPowerKw: number; icon: string; defChargers: number; defHours: number }> = {
  residential: {
    label: "Residential Home",
    desc: "Single 7.4kW AC Charger for domestic garages",
    baseProfitPerKwh: 5,
    avgPowerKw: 7.4,
    icon: "🏠",
    defChargers: 1,
    defHours: 3,
  },
  apartment: {
    label: "Apartment / Housing Society",
    desc: "Multi-point 11kW AC Chargers for residential complexes",
    baseProfitPerKwh: 6,
    avgPowerKw: 11,
    icon: "🏢",
    defChargers: 3,
    defHours: 5,
  },
  commercial: {
    label: "Commercial Building",
    desc: "Dual 22kW AC Chargers for offices and commercial spaces",
    baseProfitPerKwh: 8,
    avgPowerKw: 22,
    icon: "🏬",
    defChargers: 2,
    defHours: 6,
  },
  mall: {
    label: "Shopping Mall",
    desc: "High-traffic 60kW DC Fast Chargers for retail parking",
    baseProfitPerKwh: 10,
    avgPowerKw: 60,
    icon: "🛍",
    defChargers: 4,
    defHours: 8,
  },
  hotel: {
    label: "Hotel / Resort",
    desc: "Dual 22kW AC Chargers for guests and overnight visitors",
    baseProfitPerKwh: 8,
    avgPowerKw: 22,
    icon: "🏨",
    defChargers: 2,
    defHours: 6,
  },
  restaurant: {
    label: "Restaurant / Café",
    desc: "Medium speed 15kW AC Charger for dining patrons",
    baseProfitPerKwh: 7,
    avgPowerKw: 15,
    icon: "🍽",
    defChargers: 1,
    defHours: 4,
  },
  fuel: {
    label: "Fuel Station",
    desc: "120kW DC Ultra-Fast Chargers for high-turnover charging",
    baseProfitPerKwh: 12,
    avgPowerKw: 120,
    icon: "⛽",
    defChargers: 2,
    defHours: 10,
  },
  parking: {
    label: "Parking Operator",
    desc: "Dual 22kW AC & DC chargers for municipal parking grids",
    baseProfitPerKwh: 8,
    avgPowerKw: 22,
    icon: "🚗",
    defChargers: 4,
    defHours: 7,
  },
  industrial: {
    label: "Industrial Property",
    desc: "Dual 60kW DC Chargers for logistics hubs and fleet yards",
    baseProfitPerKwh: 10,
    avgPowerKw: 60,
    icon: "🏭",
    defChargers: 3,
    defHours: 8,
  },
  highway: {
    label: "Highway Property",
    desc: "Dual 120kW DC Ultra-Fast Chargers for long-distance transit corridor nodes",
    baseProfitPerKwh: 12,
    avgPowerKw: 120,
    icon: "🛣",
    defChargers: 2,
    defHours: 12,
  },
};

export function EarningsCalc() {
  const [tier, setTier] = useState<HostTier>("residential");
  const [numChargers, setNumChargers] = useState<number>(1);
  const [hoursUsed, setHoursUsed] = useState<number>(3);
  const [monthlyEarnings, setMonthlyEarnings] = useState<number>(0);
  const [calculated, setCalculated] = useState(false);

  // Set logical defaults when property category changes to make it user friendly
  const handleTierChange = (newTier: HostTier) => {
    setTier(newTier);
    setNumChargers(TIERS[newTier].defChargers);
    setHoursUsed(TIERS[newTier].defHours);
  };

  useEffect(() => {
    // Math to compute monthly earnings:
    // Profit = Power (kW) * Hours * Chargers * Profit/kWh * 30 days
    const config = TIERS[tier];
    const dailyKwh = config.avgPowerKw * hoursUsed * numChargers;
    const dailyProfit = dailyKwh * config.baseProfitPerKwh;
    const monthlyProfit = Math.round(dailyProfit * 30);
    setMonthlyEarnings(monthlyProfit);
  }, [tier, numChargers, hoursUsed]);

  const handleCelebrate = () => {
    setCalculated(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#10b981", "#0ea5e9", "#ffffff"],
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto rounded-3xl glass-panel p-8 relative overflow-hidden border border-white/5 shadow-2xl">
      <div className="absolute top-0 right-0 w-64 h-64 glow-green opacity-30 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 glow-blue opacity-30 pointer-events-none" />

      {/* Selectable Host Categories (Placed ABOVE the calculator parameters) */}
      <div className="mb-8 relative z-10 space-y-4">
        <label className="text-xs font-bold uppercase tracking-widest text-gray-400 block text-center lg:text-left">
          Select Your Partner Property Category
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {(Object.keys(TIERS) as HostTier[]).map((t) => (
            <button
              key={t}
              onClick={() => handleTierChange(t)}
              className={`p-4 rounded-2xl border text-center transition-all duration-300 flex flex-col items-center justify-center space-y-2 cursor-pointer relative overflow-hidden group ${
                tier === t
                  ? "bg-white text-black border-white shadow-[0_4px_20px_rgba(255,255,255,0.15)]"
                  : "bg-white/[0.02] border-white/5 text-gray-300 hover:bg-white/[0.05] hover:border-white/10 hover:text-white"
              }`}
            >
              <span className="text-2xl transform group-hover:scale-110 transition-transform duration-300">
                {TIERS[t].icon}
              </span>
              <span className="text-[10px] font-extrabold tracking-tight leading-tight block">
                {TIERS[t].label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
        {/* Control Inputs */}
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-white mb-2 flex items-center space-x-2">
              <Zap className="w-5 h-5 text-neon-green" />
              <span>Configure Your Host Setup</span>
            </h3>
            <p className="text-xs text-gray-400">
              Customize the number of active bays and predicted usage rates for your selected property type.
            </p>
          </div>

          {/* Active Category Display Info */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="text-[9px] uppercase tracking-wider text-neon-green font-bold block">Selected Charger Specs</span>
            <span className="text-sm font-bold text-white block">{TIERS[tier].desc}</span>
            <span className="text-xs text-gray-400 block">Average Power Draw: {TIERS[tier].avgPowerKw} kW · Profit Margin: ₹{TIERS[tier].baseProfitPerKwh}/kWh</span>
          </div>

          {/* Slider 1: Number of Chargers */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-gray-400">
              <span>Number of Chargers</span>
              <span className="text-neon-green font-mono text-sm font-bold">{numChargers}</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={numChargers}
              onChange={(e) => setNumChargers(Number(e.target.value))}
              className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-neon-green"
            />
          </div>

          {/* Slider 2: Daily Hours Used */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-gray-400">
              <span>Daily Charging Hours per Charger</span>
              <span className="text-electric-blue font-mono text-sm font-bold">{hoursUsed} hr/day</span>
            </div>
            <input
              type="range"
              min="1"
              max="18"
              value={hoursUsed}
              onChange={(e) => setHoursUsed(Number(e.target.value))}
              className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-electric-blue"
            />
          </div>
        </div>

        {/* Profit Displays */}
        <div className="flex flex-col justify-between p-6 rounded-2xl bg-white/[0.02] border border-white/5">
          <div className="text-center space-y-4">
            <span className="text-xs uppercase tracking-widest text-gray-400 font-semibold block">
              Estimated Monthly Earnings
            </span>
            <div className="text-4xl sm:text-5xl font-black text-white tracking-tight flex items-center justify-center space-x-1">
              <span className="text-neon-green">₹</span>
              <span>{monthlyEarnings.toLocaleString("en-IN")}</span>
            </div>
            <span className="text-xs text-gray-500 block">
              *Approx. ₹{(monthlyEarnings * 12).toLocaleString("en-IN")} per year in passive profit
            </span>

            {/* Circular dial preview */}
            <div className="py-4 flex justify-center">
              <div className="relative w-32 h-32 rounded-full flex items-center justify-center border-4 border-white/5 shadow-inner">
                <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    fill="transparent"
                    stroke="#10b981"
                    strokeWidth="4"
                    strokeDasharray={2 * Math.PI * 56}
                    strokeDashoffset={2 * Math.PI * 56 * (1 - Math.min(monthlyEarnings / 150000, 1))}
                    className="transition-all duration-500 ease-out"
                  />
                </svg>
                <div className="text-center">
                  <span className="text-[28px]">💸</span>
                  <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block mt-0.5">
                    High Yield ROI
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4 mt-6">
            <div className="flex items-center space-x-3 p-3 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-gray-300">
              <ShieldCheck className="w-5 h-5 text-neon-green shrink-0" />
              <span>We handle licensing, setup, grid synchronization, and automatic payouts.</span>
            </div>

            <Button
              variant="primary"
              size="lg"
              className="w-full text-xs font-bold"
              onClick={handleCelebrate}
            >
              {calculated ? "Recalculate Earnings" : "Calculate My ROI Setup"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
