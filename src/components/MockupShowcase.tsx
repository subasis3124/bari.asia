"use client";

import React, { useState, useEffect } from "react";
import { 
  Smartphone, MapPin, Zap, CreditCard, Shield, 
  History, LayoutDashboard, Lock, Battery, Wifi, Signal, CheckCircle2,
  Mail, Eye, Plus, ArrowLeft, Search, User, Sliders, MapPinIcon, HelpCircle,
  Compass, Navigation
} from "lucide-react";

type MockScreen = 
  | "login" 
  | "map" 
  | "nearby" 
  | "details" 
  | "start_charge" 
  | "charging" 
  | "payment" 
  | "history" 
  | "host";

const SCREENS: { id: MockScreen; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "login", label: "Host Auth", icon: Lock },
  { id: "map", label: "Bhubaneswar Map", icon: MapPin },
  { id: "nearby", label: "Nearby list", icon: Search },
  { id: "details", label: "Station Details", icon: Shield },
  { id: "start_charge", label: "Start Session", icon: Plus },
  { id: "charging", label: "Active Charging", icon: Zap },
  { id: "payment", label: "Settle Payment", icon: CreditCard },
  { id: "history", label: "User History", icon: History },
  { id: "host", label: "Partner Hub", icon: LayoutDashboard },
];

export function MockupShowcase() {
  const [activeScreen, setActiveScreen] = useState<MockScreen>("map");
  const [chargingPercentage, setChargingPercentage] = useState(58);

  // Charging animation loop
  useEffect(() => {
    if (activeScreen !== "charging") return;
    const interval = setInterval(() => {
      setChargingPercentage((prev) => (prev >= 100 ? 58 : prev + 1));
    }, 850);
    return () => clearInterval(interval);
  }, [activeScreen]);

  return (
    <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center px-4">
      
      {/* Dynamic Screen Tabs */}
      <div className="lg:col-span-4 order-2 lg:order-1 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-2 py-4 no-scrollbar">
        {SCREENS.map((screen) => {
          const Icon = screen.icon;
          const isActive = activeScreen === screen.id;
          return (
            <button
              key={screen.id}
              onClick={() => setActiveScreen(screen.id)}
              className={`flex items-center space-x-3 px-4 py-3.5 rounded-xl border text-left transition-all duration-300 shrink-0 cursor-pointer ${
                isActive
                  ? "bg-white text-black border-white shadow-[0_4px_20px_rgba(255,255,255,0.1)]"
                  : "bg-white/[0.02] border-white/5 text-gray-400 hover:bg-white/[0.05] hover:border-white/10 hover:text-white"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="text-xs font-bold tracking-wide uppercase">
                {screen.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Phone Frame Simulator */}
      <div className="lg:col-span-8 order-1 lg:order-2 flex justify-center">
        <div className="relative w-[310px] h-[620px] rounded-[52px] border-[10px] border-[#1d1d1d] bg-black shadow-[0_25px_60px_-15px_rgba(0,0,0,0.95),0_0_40px_rgba(16,185,129,0.08)] overflow-hidden flex flex-col justify-between select-none">
          
          {/* Dynamic Top Notch */}
          <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full z-50 flex items-center justify-between px-4">
            <div className="w-3.5 h-3.5 rounded-full bg-zinc-900 border border-zinc-800" />
            <div className="w-2 h-2 rounded-full bg-zinc-900" />
          </div>

          {/* Status Bar */}
          <div className="h-10 px-6 pt-4 flex items-center justify-between text-[10px] font-bold text-gray-400 font-sans z-40 bg-black/40 backdrop-blur-md">
            <span>12:16</span>
            <div className="flex items-center space-x-1.5">
              <Signal className="w-3.5 h-3.5" />
              <span className="text-[9px]">5G</span>
              <Wifi className="w-3.5 h-3.5" />
              <Battery className="w-4 h-4 text-neon-green" />
            </div>
          </div>

          {/* Screen Content Wrapper */}
          <div className="flex-1 bg-[#090b10] text-zinc-200 p-4 overflow-hidden flex flex-col relative font-sans text-xs">
            
            {/* 1. HOST LOGIN SCREEN (media__1784055174092.png) */}
            {activeScreen === "login" && (
              <div className="flex-1 flex flex-col justify-between py-2">
                <div className="space-y-4">
                  <div className="flex items-center pt-2">
                    <button className="p-1 rounded-lg bg-zinc-900 border border-white/5 text-gray-400">
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-white tracking-tight">Welcome Back</h3>
                    <p className="text-xs text-gray-500">Sign in to continue as host</p>
                  </div>
                </div>

                <div className="space-y-4 my-auto">
                  {/* Glassmorphic login box */}
                  <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-4">
                    <div className="space-y-1">
                      <div className="w-full bg-[#050608] border border-white/5 rounded-xl p-3 text-xs text-gray-400 flex items-center space-x-2.5 focus-within:border-neon-green/30">
                        <Mail className="w-4 h-4 text-gray-500" />
                        <input type="text" placeholder="Email" disabled className="bg-transparent border-none outline-none w-full text-zinc-200" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="w-full bg-[#050608] border border-white/5 rounded-xl p-3 text-xs text-gray-400 flex items-center justify-between focus-within:border-neon-green/30">
                        <div className="flex items-center space-x-2.5 w-full">
                          <Lock className="w-4 h-4 text-gray-500" />
                          <input type="password" placeholder="Password" value="••••••••" disabled className="bg-transparent border-none outline-none w-full text-zinc-200" />
                        </div>
                        <Eye className="w-4 h-4 text-gray-500 cursor-pointer" />
                      </div>
                    </div>

                    {/* Gradient cyan Sign In button */}
                    <button className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-cyan-500/10 cursor-pointer transition-all active:scale-98">
                      Sign In
                    </button>

                    {/* Divider */}
                    <div className="flex items-center justify-between text-[9px] text-gray-600 font-semibold uppercase tracking-wider py-1">
                      <div className="w-full h-px bg-white/5" />
                      <span className="px-2">OR</span>
                      <div className="w-full h-px bg-white/5" />
                    </div>

                    {/* Google OAuth Button */}
                    <button className="w-full py-3 bg-[#0d0e12] hover:bg-zinc-900 border border-white/5 text-zinc-200 font-bold text-xs rounded-xl flex items-center justify-center space-x-2">
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                        <path fill="#EA4335" d="M12 5.04c1.66 0 3.2.57 4.38 1.69l3.27-3.27C17.67 1.57 15.03 1 12 1 7.24 1 3.2 3.75 1.28 7.74l3.86 3C6.07 7.72 8.78 5.04 12 5.04z"/>
                        <path fill="#4285F4" d="M23.49 12.27c0-.81-.07-1.59-.2-2.34H12v4.44h6.45c-.28 1.48-1.12 2.73-2.38 3.58l3.7 2.87c2.16-2 3.72-4.94 3.72-8.55z"/>
                        <path fill="#FBBC05" d="M5.14 14.28a7.18 7.18 0 0 1 0-4.56l-3.86-3a11.96 11.96 0 0 0 0 10.56l3.86-3z"/>
                        <path fill="#34A853" d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.7-2.87c-1.03.69-2.34 1.1-4.26 1.1-3.22 0-5.93-2.68-6.86-5.7l-3.86 3C3.2 20.25 7.24 23 12 23z"/>
                      </svg>
                      <span>Sign in with Google</span>
                    </button>
                  </div>
                </div>

                <div className="text-center pb-2 text-[10px] text-gray-500">
                  <span>Don&apos;t have an account? </span>
                  <span className="text-cyan-400 font-bold cursor-pointer">Sign Up</span>
                </div>
              </div>
            )}

            {/* 2. HOME MAP SCREEN (media__1784055157724.png) */}
            {activeScreen === "map" && (
              <div className="flex-1 flex flex-col justify-between -m-4 relative overflow-hidden">
                {/* SVG Maps grid representation pointing to Bhubaneswar */}
                <div className="absolute inset-0 bg-[#0c0d12] grid-bg opacity-45" />

                {/* Simulated Roads/Grid lines for Odisha Bhubaneswar Map */}
                <svg className="absolute inset-0 w-full h-full text-zinc-900/60 opacity-30 stroke-current" strokeWidth="2.5" fill="none">
                  <path d="M 0,100 L 320,130" />
                  <path d="M 50,0 L 70,620" />
                  <path d="M 230,0 L 210,620" />
                  <path d="M 0,380 C 100,380 200,320 320,310" />
                  <path d="M 0,500 L 320,530" />
                </svg>

                {/* Odisha Locations label overlays on Map */}
                <span className="absolute top-[80px] left-[35px] text-[8px] font-bold text-gray-600 uppercase tracking-widest">BARAMUNDA</span>
                <span className="absolute top-[280px] left-[15px] text-[8px] font-bold text-gray-600 uppercase tracking-widest">ARYA VILLAGE</span>
                <span className="absolute top-[220px] left-[85px] text-[9px] font-extrabold text-gray-400 tracking-wide">JAGAMARA</span>
                <span className="absolute top-[270px] left-[165px] text-[8px] font-bold text-gray-500 uppercase tracking-widest font-sans">GREEN PARK</span>
                <span className="absolute top-[320px] left-[90px] text-[8px] font-bold text-gray-600 uppercase tracking-widest leading-none">JAGMOHAN<br/>NAGAR</span>
                <span className="absolute top-[350px] left-[175px] text-[8px] font-extrabold text-zinc-500 uppercase tracking-wide">KHANDAGIRI</span>
                <span className="absolute top-[480px] left-[160px] text-[9px] font-extrabold text-gray-400 tracking-wide">POKHARIPUT</span>
                <span className="absolute top-[400px] left-[240px] text-[8px] text-gray-700 font-extrabold uppercase leading-tight text-right">Biju Patnaik<br/>International<br/>Airport</span>
                
                {/* Search Bar at Top */}
                <div className="absolute top-4 left-4 right-4 z-20 space-y-2">
                  <div className="bg-[#0f111a]/95 border border-white/10 backdrop-blur-md p-3 rounded-xl flex items-center justify-between text-xs shadow-xl">
                    <div className="flex items-center space-x-2.5 text-zinc-300 w-[80%]">
                      <Search className="w-4 h-4 text-zinc-500" />
                      <input type="text" placeholder="Search charging stations..." disabled className="bg-transparent border-none outline-none text-xs w-full" />
                    </div>
                    <Sliders className="w-3.5 h-3.5 text-zinc-400 cursor-pointer" />
                  </div>

                  {/* Horizontal Scroll filter pills */}
                  <div className="flex space-x-1.5 overflow-x-auto no-scrollbar py-0.5">
                    {["Charger: All", "Available Only", "Low Crowd", "Rating"].map((pill, idx) => (
                      <span key={idx} className={`px-2.5 py-1 rounded-full text-[9px] font-bold border shrink-0 ${
                        idx === 1 
                          ? "bg-zinc-800 text-white border-zinc-700" 
                          : "bg-black/60 text-zinc-400 border-white/5 backdrop-blur-sm"
                      }`}>
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Map Pins */}
                {/* 1. User Position Blue Ring Pin (at Jagmohan Nagar) */}
                <div className="absolute top-[380px] left-[142px] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-30">
                  <div className="w-5 h-5 rounded-full bg-blue-500/20 border-2 border-white flex items-center justify-center shadow-lg relative animate-pulse">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                  </div>
                </div>

                {/* 2. Green Station Pins (Active/Available in Jagamara & Khandagiri) */}
                <div className="absolute top-[205px] left-[110px] z-30 cursor-pointer" onClick={() => setActiveScreen("details")}>
                  <div className="relative group">
                    <MapPinIcon className="w-7 h-7 text-emerald-500 fill-emerald-500/20 filter drop-shadow-md" />
                    <div className="w-2 h-2 rounded-full bg-black absolute top-1.5 left-2.5 flex items-center justify-center">
                      <div className="w-1 h-1 rounded-full bg-white" />
                    </div>
                  </div>
                </div>

                <div className="absolute top-[345px] left-[210px] z-30">
                  <MapPinIcon className="w-7 h-7 text-emerald-500 fill-emerald-500/20 filter drop-shadow-md" />
                  <div className="w-2 h-2 rounded-full bg-black absolute top-1.5 left-2.5 flex items-center justify-center">
                    <div className="w-1 h-1 rounded-full bg-white" />
                  </div>
                </div>

                {/* Floating GPS buttons on the right */}
                <div className="absolute right-4 top-[170px] flex flex-col space-y-2 z-20">
                  {["target", "plus", "minus", "nav", "orange", "blue"].map((btn, idx) => (
                    <button key={idx} className={`w-8 h-8 rounded-xl flex items-center justify-center border font-bold shadow-lg ${
                      btn === "orange" 
                        ? "bg-amber-500 border-amber-600 text-white" 
                        : btn === "blue" 
                        ? "bg-sky-500 border-sky-600 text-white" 
                        : "bg-[#0f111a]/95 border-white/5 text-zinc-400"
                    }`}>
                      {btn === "target" && <Compass className="w-4 h-4" />}
                      {btn === "plus" && <span className="text-xs">+</span>}
                      {btn === "minus" && <span className="text-xs">-</span>}
                      {btn === "nav" && <Navigation className="w-4 h-4" />}
                      {btn === "orange" && <span className="text-[10px]">⚙️</span>}
                      {btn === "blue" && <CreditCard className="w-4 h-4" />}
                    </button>
                  ))}
                </div>

                {/* Google logo branding at bottom left */}
                <div className="absolute bottom-16 left-4 z-20 opacity-80 text-[10px] font-black text-white/50 tracking-tighter">
                  Google
                </div>

                {/* Bottom App Tab Bar (Exactly like the screenshots) */}
                <div className="h-14 bg-[#0a0c10] border-t border-white/5 z-40 flex items-center justify-around px-2 mt-auto">
                  <button className="flex flex-col items-center text-cyan-400">
                    <MapPin className="w-4 h-4" />
                    <span className="text-[9px] font-bold mt-0.5">Map</span>
                  </button>
                  <button className="flex flex-col items-center text-zinc-500 hover:text-zinc-300" onClick={() => setActiveScreen("history")}>
                    <History className="w-4 h-4" />
                    <span className="text-[9px] font-medium mt-0.5">Bookings</span>
                  </button>
                  <button className="flex flex-col items-center text-zinc-500 hover:text-zinc-300" onClick={() => setActiveScreen("history")}>
                    <User className="w-4 h-4" />
                    <span className="text-[9px] font-medium mt-0.5">Profile</span>
                  </button>
                </div>
              </div>
            )}

            {/* 3. NEARBY STATIONS LIST */}
            {activeScreen === "nearby" && (
              <div className="flex-1 flex flex-col justify-between py-1">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider">Nearby Stations</h4>
                    <span className="text-[10px] text-neon-green font-bold font-mono">2 Active</span>
                  </div>

                  <div className="space-y-2">
                    {[
                      { name: "bari khandagiri", area: "Jagamara, Bhubaneswar", dist: "0.8 km", status: "AVAILABLE", speed: "60 kW DC", price: "₹15/kWh" },
                      { name: "Evec Hub - Patia", area: "Patia (Near ITER University)", dist: "4.2 km", status: "AVAILABLE", speed: "22 kW AC", price: "₹18/kWh" },
                    ].map((st, idx) => (
                      <div 
                        key={idx}
                        onClick={() => idx === 0 && setActiveScreen("details")}
                        className="p-3.5 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors flex items-center justify-between cursor-pointer"
                      >
                        <div className="space-y-1 w-[70%]">
                          <h5 className="font-extrabold text-white text-xs truncate uppercase">{st.name}</h5>
                          <p className="text-[10px] text-gray-500 truncate">{st.area}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400 text-[8px] font-bold">{st.speed}</span>
                            <span className="text-[9px] text-gray-400 font-bold">{st.price}</span>
                          </div>
                        </div>
                        <div className="text-right space-y-1">
                          <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 text-[8px] font-bold block text-center">
                            {st.status}
                          </span>
                          <span className="text-[9px] text-gray-500 block font-mono font-bold">{st.dist}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={() => setActiveScreen("map")}
                  className="w-full py-2.5 bg-white/10 hover:bg-white/15 border border-white/5 text-white font-bold text-xs rounded-xl mt-4"
                >
                  Return to Map View
                </button>
              </div>
            )}

            {/* 4. STATION DETAILS (Odisha Details) */}
            {activeScreen === "details" && (
              <div className="flex-1 flex flex-col justify-between py-1">
                <div className="space-y-4">
                  <div className="flex items-center justify-between pt-1">
                    <button onClick={() => setActiveScreen("map")} className="p-1 rounded-lg bg-zinc-900 border border-white/5 text-gray-400">
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-bold text-white">Station Details</span>
                    <div className="w-6 h-6" />
                  </div>

                  <div className="h-32 w-full rounded-2xl bg-gradient-to-br from-zinc-800/80 to-zinc-950/80 border border-white/5 relative overflow-hidden flex items-center justify-center">
                    {/* SVG map segment representation */}
                    <div className="absolute inset-0 grid-bg opacity-20" />
                    <div className="relative z-10 text-center">
                      <MapPin className="w-8 h-8 text-neon-green mx-auto mb-1 animate-bounce" />
                      <span className="text-[10px] font-bold text-white uppercase tracking-widest bg-zinc-950/90 px-3 py-1 rounded-full border border-white/10">
                        JAGAMARA, BHUBANESWAR
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9px] font-extrabold text-neon-green uppercase tracking-widest block">Bari Hub BBI-03</span>
                    <h4 className="text-base font-black text-white tracking-tight uppercase">bari khandagiri</h4>
                    <p className="text-[10px] text-gray-400 leading-normal">
                      Near Jagamara Square, Khandagiri Road, Bhubaneswar, Odisha
                    </p>
                  </div>

                  {/* Connectors Status */}
                  <div className="grid grid-cols-2 gap-2 text-center">
                    <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                      <span className="text-[8px] text-gray-500 uppercase block font-semibold">CCS2 DC Fast</span>
                      <span className="text-xs font-black text-white block mt-0.5">60 kW</span>
                      <span className="text-[8px] text-emerald-500 font-bold block mt-0.5">1 AVAILABLE</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                      <span className="text-[8px] text-gray-500 uppercase block font-semibold">Type 2 AC</span>
                      <span className="text-xs font-black text-white block mt-0.5">22 kW</span>
                      <span className="text-[8px] text-amber-500 font-bold block mt-0.5">IN USE (0.5h left)</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 pt-4">
                  <div className="flex justify-between items-center text-xs py-2 border-t border-white/5">
                    <span className="text-gray-400 font-bold uppercase tracking-wider text-[9px]">Rate per unit</span>
                    <span className="font-extrabold text-white">₹15.00 / kWh</span>
                  </div>
                  <button 
                    onClick={() => setActiveScreen("start_charge")}
                    className="w-full py-3 bg-neon-green text-black font-extrabold text-xs rounded-xl shadow-lg shadow-neon-green/10 cursor-pointer"
                  >
                    Configure Charging Session
                  </button>
                </div>
              </div>
            )}

            {/* 5. START CHARGING PRE-CONFIG */}
            {activeScreen === "start_charge" && (
              <div className="flex-1 flex flex-col justify-between py-1">
                <div className="space-y-4">
                  <div className="flex items-center justify-between pt-1">
                    <button onClick={() => setActiveScreen("details")} className="p-1 rounded-lg bg-zinc-900 border border-white/5 text-gray-400">
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-bold text-white">Configure Session</span>
                    <div className="w-6 h-6" />
                  </div>

                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                    <span className="text-[8px] uppercase tracking-wider text-gray-500 block">Selected Station</span>
                    <h5 className="text-xs font-bold text-white uppercase">bari khandagiri</h5>
                    <p className="text-[9px] text-gray-400">CCS2 (DC Fast) · Bay #01</p>
                  </div>

                  {/* Saved Vehicle Block (Inspired by media__1784055169848.png) */}
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase font-extrabold tracking-widest text-zinc-500">Selected Vehicle</label>
                    <div className="p-3 rounded-xl bg-zinc-950/80 border border-white/5 flex items-center justify-between">
                      <div className="flex items-center space-x-2.5">
                        <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-500">
                          <Smartphone className="w-3.5 h-3.5 transform rotate-90" />
                        </div>
                        <div>
                          <h6 className="text-[11px] font-bold text-white">xuv3x0</h6>
                          <span className="text-[9px] text-gray-500 uppercase font-mono font-bold">OD33AU3330</span>
                        </div>
                      </div>
                      <span className="text-[10px] text-gray-500 font-bold uppercase cursor-pointer hover:text-white">Change</span>
                    </div>
                  </div>

                  {/* Payment Method Block (Inspired by media__1784055169848.png) */}
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase font-extrabold tracking-widest text-zinc-500">Payment Gateway</label>
                    <div className="p-3 rounded-xl bg-zinc-950/80 border border-white/5 flex items-center justify-between">
                      <div className="flex items-center space-x-2.5">
                        <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-500">
                          <CreditCard className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <h6 className="text-[11px] font-bold text-white uppercase">upi</h6>
                          <span className="text-[9px] text-gray-500 font-mono font-bold">9078912431</span>
                        </div>
                      </div>
                      <span className="text-[10px] text-gray-500 font-bold uppercase cursor-pointer hover:text-white">Edit</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 pt-4">
                  <button 
                    onClick={() => setActiveScreen("charging")}
                    className="w-full py-3 bg-neon-green text-black font-extrabold text-xs rounded-xl shadow-lg shadow-neon-green/20"
                  >
                    Initiate Charging Session
                  </button>
                </div>
              </div>
            )}

            {/* 6. ACTIVE CHARGING STATUS SCREEN */}
            {activeScreen === "charging" && (
              <div className="flex-1 flex flex-col justify-between py-2 items-center">
                <div className="text-center space-y-1.5 mt-2">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[8px] font-extrabold tracking-widest uppercase">
                    Session Charging Active
                  </span>
                  <p className="text-xs text-white uppercase font-bold mt-2">bari khandagiri</p>
                  <p className="text-[9px] text-gray-500">CCS2 DC Fast · Bay #01</p>
                </div>

                {/* Animated Battery Dial */}
                <div className="relative w-36 h-36 rounded-full flex items-center justify-center border border-white/5 shadow-[0_0_40px_rgba(16,185,129,0.12)]">
                  <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                    <circle
                      cx="72"
                      cy="72"
                      r="60"
                      fill="transparent"
                      stroke="#10b981"
                      strokeWidth="5"
                      strokeDasharray={2 * Math.PI * 60}
                      strokeDashoffset={2 * Math.PI * 60 * (1 - chargingPercentage / 100)}
                      className="transition-all duration-300"
                    />
                  </svg>
                  <div className="text-center">
                    <span className="text-3xl font-black font-mono tracking-tighter text-white">{chargingPercentage}%</span>
                    <span className="text-[8px] text-gray-400 uppercase tracking-widest block mt-0.5">State of Charge</span>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="w-full grid grid-cols-2 gap-3 text-center bg-white/[0.01] border border-white/5 rounded-xl p-3">
                  <div>
                    <span className="text-[8px] text-gray-500 uppercase font-semibold">Charging Power</span>
                    <p className="text-xs font-bold text-white mt-0.5">52.4 kW</p>
                  </div>
                  <div>
                    <span className="text-[8px] text-gray-500 uppercase font-semibold">Delivered Units</span>
                    <p className="text-xs font-bold text-white mt-0.5">28.6 kWh</p>
                  </div>
                </div>

                <button 
                  onClick={() => setActiveScreen("payment")}
                  className="w-full py-2.5 bg-red-950/20 hover:bg-red-950/40 border border-red-500/20 text-red-500 font-bold text-xs rounded-xl cursor-pointer"
                >
                  Stop Charging Session
                </button>
              </div>
            )}

            {/* 7. PAYMENT SETTLEMENT SCREEN */}
            {activeScreen === "payment" && (
              <div className="flex-1 flex flex-col justify-between py-4 items-center">
                <div className="text-center space-y-2 mt-4">
                  <CheckCircle2 className="w-14 h-14 text-neon-green mx-auto animate-bounce" />
                  <h4 className="text-base font-extrabold text-white tracking-tight">Payment Settled</h4>
                  <p className="text-[10px] text-gray-500">Processed securely via Razorpay API</p>
                </div>

                {/* Receipt Box */}
                <div className="w-full p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-[10px]">
                  <div className="flex justify-between text-gray-400">
                    <span>Transaction Token</span>
                    <span className="text-white font-mono font-bold">pay_Bari_OD92810</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Location</span>
                    <span className="text-white uppercase font-bold">bari khandagiri</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Delivered Energy</span>
                    <span className="text-white">32.4 kWh</span>
                  </div>
                  <div className="flex justify-between text-gray-400 border-t border-white/5 pt-2 font-extrabold text-xs">
                    <span className="text-white">Amount Charged</span>
                    <span className="text-neon-green">₹486.00</span>
                  </div>
                </div>

                <button 
                  onClick={() => setActiveScreen("history")}
                  className="w-full py-3 bg-white/10 hover:bg-white/15 text-white font-bold text-xs rounded-xl border border-white/5"
                >
                  View Charging History
                </button>
              </div>
            )}

            {/* 8. USER PROFILE & HISTORY LOGS (Inspired by media__1784055164288.png) */}
            {activeScreen === "history" && (
              <div className="flex-1 flex flex-col justify-between py-1 overflow-hidden">
                <div className="space-y-3 flex-1 flex flex-col">
                  {/* User Profile Card segment (avatar, name, email) */}
                  <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center font-bold text-xs text-white tracking-wider relative">
                      SM
                      <div className="w-3.5 h-3.5 rounded-full bg-cyan-500 border border-[#090b10] absolute -bottom-0.5 -right-0.5 flex items-center justify-center text-[7px]">
                        ✏️
                      </div>
                    </div>
                    <div>
                      <h5 className="text-xs font-extrabold text-white tracking-wide">subasis Mishra</h5>
                      <p className="text-[9px] text-gray-500">subasismishra3124@gmail.com</p>
                    </div>
                  </div>

                  <h5 className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest mt-2">Charging Sessions</h5>
                  
                  {/* Session logs matching screenshots */}
                  <div className="space-y-1.5 overflow-y-auto pr-0.5 no-scrollbar flex-1">
                    {[
                      { name: "bari khandagiri", date: "2026-07-12 00:22:19", val: "0.1 kWh · ₹1.5", status: "Paid", isPaid: true },
                      { name: "bari khandagiri", date: "2026-07-12 00:21:43", val: "0.0 kWh · ₹0.4", status: "Paid", isPaid: true },
                      { name: "Evec Hub - Patia", date: "2026-07-12 00:13:16", val: "0.0 kWh · ₹0.0", status: "Pending Payment", isPaid: false },
                      { name: "bari khandagiri", date: "2026-07-12 00:13:07", val: "0.0 kWh · ₹0.0", status: "Pending Payment", isPaid: false },
                    ].map((hist, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-zinc-950/70 border border-white/5 flex justify-between items-center">
                        <div className="space-y-0.5 w-[65%]">
                          <p className="font-extrabold text-white text-[10px] uppercase truncate">{hist.name}</p>
                          <span className="text-gray-500 text-[8px] block font-mono">{hist.date}</span>
                          <span className="text-[9px] text-gray-400 font-bold block">{hist.val}</span>
                        </div>
                        <span className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded shrink-0 ${
                          hist.isPaid 
                            ? "bg-emerald-500/10 text-emerald-500" 
                            : "bg-amber-500/10 text-amber-500"
                        }`}>
                          {hist.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button 
                    onClick={() => setActiveScreen("host")}
                    className="w-full py-2 bg-zinc-900 hover:bg-zinc-800 border border-white/5 text-zinc-300 font-bold text-[10px] rounded-lg mt-2"
                  >
                    Go to Host portal
                  </button>
                </div>
              </div>
            )}

            {/* 9. PARTNER HOST DASHBOARD */}
            {activeScreen === "host" && (
              <div className="flex-1 flex flex-col justify-between py-1">
                <div className="space-y-3">
                  <div className="flex justify-between items-center pt-1">
                    <span className="text-xs font-bold text-white uppercase tracking-wider">Host Dashboard</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 text-[8px] font-bold uppercase">
                      GRID OK
                    </span>
                  </div>

                  {/* Revenue metrics */}
                  <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                    <span className="text-[8px] text-zinc-500 uppercase block font-semibold">Weekly Net Earnings</span>
                    <div className="text-lg font-black text-white">₹14,850</div>
                    <span className="text-[8px] text-emerald-500 block">▲ +8% payouts from last week</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-center">
                    <div className="p-2 bg-[#0d0e12]/80 border border-white/5 rounded-xl">
                      <span className="text-[7.5px] text-gray-500 block uppercase">Total Bays</span>
                      <span className="text-xs font-bold text-white">3 Active</span>
                    </div>
                    <div className="p-2 bg-[#0d0e12]/80 border border-white/5 rounded-xl">
                      <span className="text-[7.5px] text-gray-500 block uppercase">Active Uptime</span>
                      <span className="text-xs font-bold text-white">99.9%</span>
                    </div>
                  </div>

                  {/* Simulated line chart */}
                  <div className="p-2 rounded-xl bg-zinc-950/80 border border-white/5 h-20 relative overflow-hidden">
                    <div className="absolute top-1 left-2 text-[8px] text-zinc-500 font-bold uppercase">Uptime Load Chart</div>
                    <svg className="absolute bottom-1 left-0 right-0 w-full h-10 text-neon-green opacity-40" viewBox="0 0 100 10" preserveAspectRatio="none">
                      <path d="M 0,10 Q 20,2 40,8 T 80,4 T 100,2 L 100,10 L 0,10 Z" fill="currentColor" />
                    </svg>
                  </div>
                </div>

                <button 
                  onClick={() => setActiveScreen("login")}
                  className="w-full py-2.5 bg-red-950/10 hover:bg-red-950/20 border border-red-500/10 text-red-500 font-bold text-[10px] rounded-lg"
                >
                  Disconnect Host Console
                </button>
              </div>
            )}

          </div>

          {/* Bottom simulated Home navigation bar */}
          <div className="h-10 bg-black flex items-center justify-center pb-2 z-40">
            <div 
              onClick={() => setActiveScreen("map")}
              className="w-28 h-1 bg-zinc-800 rounded-full cursor-pointer hover:bg-zinc-700 transition-colors" 
            />
          </div>

        </div>
      </div>
    </div>
  );
}
