"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Accordion } from "@/components/ui/Accordion";
import { 
  Zap, MapPin, CreditCard, Shield, Clock, Lock,
  BarChart3, BrainCircuit, MessageSquare, ArrowRight, 
  Sparkles, Mail, Phone, Navigation, Play, Plus, Compass, TrendingUp, Bell
} from "lucide-react";

// Client-Heavy components dynamically imported to optimize Lighthouse scores
const ChargeScene = dynamic(() => import("@/components/ChargeScene"), { ssr: false });
const ScrollTimeline = dynamic(() => import("@/components/ScrollTimeline").then(m => m.ScrollTimeline), { ssr: false });
const EarningsCalc = dynamic(() => import("@/components/EarningsCalc").then(m => m.EarningsCalc), { ssr: false });
const MockupShowcase = dynamic(() => import("@/components/MockupShowcase").then(m => m.MockupShowcase), { ssr: false });

export default function Home() {
  const [activeSection, setActiveSection] = useState("hero");

  // Navigation Smooth Scroll Helper
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  // Q&A Accordion Items
  const faqItems = [
    {
      title: "How do I become a charging host on Bari?",
      content: "Becoming a host is simple. Sign up in the Bari app, navigate to 'Become a Host', input your property details, and submit. Our installation partners will reach out to assess your electrical compatibility and install our smart charger. Once live, your charger is discoverable on the Bari network.",
    },
    {
      title: "How much money can I earn as a host?",
      content: "Earnings depend on your charger type (AC/DC), location, and hours of availability. AC chargers in residential hubs can generate ₹15,000 to ₹35,000 monthly, while DC Fast Chargers in commercial centers can generate over ₹1,50,000 per month. Use our interactive Earnings Calculator to project your specific ROI.",
    },
    {
      title: "Is my transaction and personal data secure?",
      content: "Absolutely. We use Firebase Authentication for logins, and Razorpay for payment orchestration. We do not store credit card or bank details on our servers. All transaction tokens are encrypted using bank-grade AES-256 standards.",
    },
    {
      title: "What charging speeds and connectors does Bari support?",
      content: "Bari supports all major Indian EV standards: Type 2 AC (7.4kW - 22kW) for slow/medium charging, and CCS2 DC Fast Chargers (25kW - 120kW) for rapid charging. Our real-time map filters chargers based on your vehicle's specific connector.",
    },
    {
      title: "How does Bari handle electricity billing for hosts?",
      content: "Bari integrates directly with local power meters or offers dedicated sub-meters. Our system calculates the exact units consumed (kWh) during a session, deducts the power utility cost, and credits the host's passive margin directly to their linked bank account every week.",
    },
  ];

  return (
    <div className="flex-1 flex flex-col relative w-full overflow-x-hidden">
      
      {/* 1. Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-white/5 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollTo("hero")}>
            <img src="/bari-logo-transparent.png" alt="Bari Logo" className="h-12 w-12 object-contain" />
            <div className="flex flex-col text-left">
              <span className="text-lg font-black tracking-wider text-white leading-tight">BARI</span>
              <span className="text-[8px] font-bold text-zinc-400 uppercase tracking-[0.2em] leading-none">EV CHARGING NETWORK</span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-8 text-xs font-semibold uppercase tracking-wider text-gray-400">
            {["why-bari", "how-it-works", "host", "mockup", "ai-vision", "faq"].map((sec) => (
              <button
                key={sec}
                onClick={() => scrollTo(sec)}
                className={`hover:text-white transition-colors cursor-pointer ${
                  activeSection === sec ? "text-neon-green" : ""
                }`}
              >
                {sec.replace("-", " ")}
              </button>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm" onClick={() => scrollTo("host")} className="hidden sm:inline-flex">
              Become a Host
            </Button>
            <Button variant="primary" size="sm" onClick={() => scrollTo("download")}>
              Download App
            </Button>
          </div>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        {/* Three.js interactive WebGL Canvas Background */}
        <ChargeScene />

        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-background z-10 pointer-events-none" />
        <div className="absolute top-[20%] left-[10%] w-[30vw] h-[30vw] glow-green opacity-25 z-0" />
        <div className="absolute bottom-[20%] right-[10%] w-[30vw] h-[30vw] glow-blue opacity-25 z-0" />

        <div className="max-w-5xl mx-auto text-center px-6 relative z-20 space-y-8">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-neon-green/20 bg-neon-green/5 text-neon-green text-[10px] sm:text-xs font-bold uppercase tracking-widest animate-pulse">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Powering India&apos;s EV Future</span>
          </div>
          
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.1] max-w-4xl mx-auto">
            Powering India&apos;s Next <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-electric-blue">EV Revolution</span>
          </h1>

          <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Find nearby charging stations, charge seamlessly, and empower every property owner to become part of India&apos;s decentralized EV charging network.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button variant="primary" size="lg" onClick={() => scrollTo("download")} className="w-full sm:w-auto">
              Download App
            </Button>
            <Button variant="outline" size="lg" onClick={() => scrollTo("host")} className="w-full sm:w-auto">
              Become a Host
            </Button>
          </div>
        </div>
      </section>



      {/* 4. Why Bari Section */}
      <section id="why-bari" className="py-24 relative z-20">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-bold text-neon-green uppercase tracking-widest">Why Choose Bari</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Ecosystem Advantages for EV Owners & Hosts
            </h2>
            <p className="text-sm text-gray-400">
              Built on cutting-edge cloud infrastructure to deliver high uptime, fast transactions, and smooth discovery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card variant="green">
              <MapPin className="w-8 h-8 text-neon-green mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Smart Station Discovery</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Locate and navigate to chargers with custom filter settings matching your vehicle compatibility, connector type, and charging capacities.
              </p>
            </Card>

            <Card variant="blue">
              <Clock className="w-8 h-8 text-electric-blue mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Live Availability</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Never wait in queues. Real-time Firebase Firestore updates tell you instantly whether a bay is occupied, reserved, or ready for charging.
              </p>
            </Card>

            <Card variant="default">
              <CreditCard className="w-8 h-8 text-white mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Secure Payments</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Transact directly via Razorpay with multi-method capabilities including UPI, Credit/Debit cards, NetBanking, and automated wallets.
              </p>
            </Card>

            <Card variant="default">
              <Clock className="w-8 h-8 text-zinc-400 mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Charging History</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Log charging details, energy consumption units (kWh), amount paid, and export reports for tax deductions or personal mileage tracking.
              </p>
            </Card>

            <Card variant="green">
              <BarChart3 className="w-8 h-8 text-neon-green mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Host Dashboard</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Property hosts receive full visibility of earnings, charging logs, user reviews, electricity pricing variables, and direct bank payouts.
              </p>
            </Card>

            <Card variant="blue">
              <Shield className="w-8 h-8 text-electric-blue mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Enterprise Security</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Security-first architecture protects user identities and financial transactions. Backed by Google Cloud storage and secure node execution.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* 5. How It Works Section */}
      <section id="how-it-works" className="py-24 bg-black/40 border-t border-b border-white/5 relative z-20">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-bold text-electric-blue uppercase tracking-widest">Simplifying Mobility</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Seamless Charging Flow in 5 Steps
            </h2>
            <p className="text-sm text-gray-400">
              From application launch to full charge state and automated payment, we keep the experience smooth and simple.
            </p>
          </div>

          <ScrollTimeline />
        </div>
      </section>

      {/* 6. Host Program Section */}
      <section id="host" className="py-24 relative z-20">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-bold text-neon-green uppercase tracking-widest">Become A Bari Charging Partner</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Become a Bari Charging Partner
            </h2>
            <p className="text-sm text-gray-400">
              Whether you own a residential property, apartment, commercial building, hotel, restaurant, shopping mall, parking space, fuel station, or highway property, Bari enables you to install EV chargers and generate additional income while supporting Odisha&apos;s growing EV ecosystem.
            </p>
          </div>

          <EarningsCalc />
        </div>
      </section>

      {/* 7. Mobile App Showcase Section */}
      <section id="mockup" className="py-24 bg-black/40 border-t border-b border-white/5 relative z-20">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-bold text-electric-blue uppercase tracking-widest">Live Interactive Showcase</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Intuitive Interface, Built for India on the Move
            </h2>
            <p className="text-sm text-gray-400">
              Interactive interface designed for ultra-fast response. Click on the selector options to preview screens.
            </p>
          </div>

          <MockupShowcase />
        </div>
      </section>



      {/* 9. Future AI Vision Section */}
      <section id="ai-vision" className="py-24 bg-black/40 border-t border-b border-white/5 relative z-20">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Visual AI dashboard preview */}
            <div className="space-y-6">
              <span className="text-xs font-bold text-neon-green uppercase tracking-widest block">Coming in Q4 2026</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                AI-Driven Charge Optimization Engine
              </h2>
              <p className="text-sm text-gray-400 leading-relaxed">
                Bari is developing intelligent predictive modeling to maximize grid efficiency, battery lifespan, and pricing structures.
              </p>

              <div className="space-y-4 pt-2">
                {[
                  { title: "Predictive Charger Availability", desc: "Forecasts charger occupancy rates based on historic usage, vehicle route queues, and city holidays." },
                  { title: "Battery-Aware Speed Throttling", desc: "Monitors vehicle battery health curves to modulate DC speed, preserving cell life and thermal efficiency." },
                  { title: "Intelligent Route Scheduler", desc: "Recommends stopping targets along inter-city highway corridors based on range forecasts, grid loads, and dining facilities." },
                ].map((item, idx) => (
                  <div key={idx} className="flex space-x-3 text-left">
                    <div className="p-1 rounded bg-neon-green/10 text-neon-green self-start">
                      <Plus className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-white">{item.title}</h5>
                      <p className="text-xs text-gray-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Mock Visual Interface */}
            <div className="p-8 rounded-3xl glass-panel border border-white/5 relative overflow-hidden flex flex-col justify-between h-[360px]">
              <div className="absolute inset-0 grid-bg opacity-15" />
              <div className="absolute top-0 right-0 w-48 h-48 glow-blue opacity-25" />
              
              <div className="relative z-10 flex justify-between items-center pb-4 border-b border-white/5">
                <div className="flex items-center space-x-2">
                  <BrainCircuit className="w-5 h-5 text-neon-green animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-wider text-white">Bari AI Engine v1.0</span>
                </div>
                <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-white/10 text-white">SIMULATION</span>
              </div>

              <div className="relative z-10 py-6 space-y-4">
                <div className="p-4 rounded-xl bg-white/[0.01] border border-white/5 flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] text-gray-500 uppercase block font-medium">Recommended Node</span>
                    <span className="text-xs font-bold text-white">bari khandagiri (Jagamara)</span>
                  </div>
                  <div className="text-right space-y-0.5">
                    <span className="text-[10px] text-neon-green block">94% Match</span>
                    <span className="text-[10px] text-gray-400 block">No Queue Target</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.01] border border-white/5 flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] text-gray-500 uppercase block font-medium">Dynamic Pricing Suggestion</span>
                    <span className="text-xs font-bold text-white">₹16.50 / kWh (Off-Peak)</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-electric-blue block">Save ₹45 (12% off)</span>
                  </div>
                </div>
              </div>

              <div className="relative z-10 pt-4 border-t border-white/5 flex justify-between items-center text-[10px] text-gray-400">
                <span className="flex items-center space-x-1">
                  <Compass className="w-3.5 h-3.5 text-zinc-500" />
                  <span>Route calculation active</span>
                </span>
                <span className="font-mono text-neon-green font-bold">ACTIVE</span>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* 11. Testimonials Section */}
      <section className="py-24 bg-black/40 border-t border-b border-white/5 relative z-20">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-bold text-neon-green uppercase tracking-widest">Community Feedback</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              What EV Owners & Hosts Say About Bari
            </h2>
            <p className="text-sm text-gray-400">
              Discover real experiences of homeowners earning margins and drivers locating reliable, fast charging slots.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-2xl glass-panel border border-white/5 flex flex-col justify-between h-64 bg-white/[0.01]">
              <p className="text-sm text-gray-300 leading-relaxed italic">
                &ldquo;Installing a Bari 7.4kW charger in my parking bay was the best decision. The installation was done by their team, and I receive payouts directly in my account every week. It&apos;s truly passive profit.&rdquo;
              </p>
              <div className="flex items-center space-x-3 pt-6 border-t border-white/5 mt-4">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-neon-green">
                  AR
                </div>
                <div>
                  <h5 className="text-xs font-bold text-white">Anil Raghav</h5>
                  <p className="text-[10px] text-gray-500">Apartment Host, Bhubaneswar, Odisha</p>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-2xl glass-panel border border-white/5 flex flex-col justify-between h-64 bg-white/[0.01]">
              <p className="text-sm text-gray-300 leading-relaxed italic">
                &ldquo;Bari solved my range anxiety. I drive an EV sedan and travel between Bhubaneswar and Cuttack. The route maps show active compatible chargers with prices up front. The payment step via UPI works seamlessly.&rdquo;
              </p>
              <div className="flex items-center space-x-3 pt-6 border-t border-white/5 mt-4">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-electric-blue">
                  SM
                </div>
                <div>
                  <h5 className="text-xs font-bold text-white">Siddharth Mehta</h5>
                  <p className="text-[10px] text-gray-500">EV Owner, Patia, Bhubaneswar</p>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-2xl glass-panel border border-white/5 flex flex-col justify-between h-64 bg-white/[0.01]">
              <p className="text-sm text-gray-300 leading-relaxed italic">
                &ldquo;We have 4 parking lots at our hotel near Bhubaneswar Airport. Integrating Bari DC fast chargers brought premium EV client traffic to our location. The dashboard is clean, and the automated billing works flawlessly.&rdquo;
              </p>
              <div className="flex items-center space-x-3 pt-6 border-t border-white/5 mt-4">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-white">
                  PK
                </div>
                <div>
                  <h5 className="text-xs font-bold text-white">Pooja Kapoor</h5>
                  <p className="text-[10px] text-gray-500">Hotel Owner, Cuttack Road, Bhubaneswar</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. FAQ Section */}
      <section id="faq" className="py-24 relative z-20">
        <div className="max-w-4xl mx-auto px-6 space-y-12">
          <div className="text-center space-y-4">
            <span className="text-xs font-bold text-electric-blue uppercase tracking-widest">Common Questions</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-gray-400">
              Clear details regarding installation costs, hosting, payment safety, and grid requirements.
            </p>
          </div>

          <Accordion items={faqItems} />
        </div>
      </section>

      {/* 13. Download & Contact Section */}
      <section id="download" className="py-24 bg-gradient-to-b from-background to-black border-t border-white/5 relative z-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Download App */}
          <div className="space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <span className="text-xs font-bold text-neon-green uppercase tracking-widest block">Available Now</span>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Ready to Join India&apos;s Next Charging Grid?
              </h2>
              <p className="text-sm text-gray-400 leading-relaxed">
                Download the Bari mobile application today to find, book, and initiate charging. Or claim your host spot and start earning passive profit.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap gap-4">
                {/* Android App store (functional download simulator mockup) */}
                <a
                  href="https://play.google.com/store/apps/details?id=com.Bari.evec"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-4 rounded-2xl bg-zinc-900 border border-white/10 hover:border-neon-green/30 hover:bg-zinc-950 transition-all duration-300 flex items-center space-x-3 cursor-pointer shadow-lg group"
                >
                  <Play className="w-6 h-6 text-neon-green group-hover:scale-110 transition-transform" />
                  <div className="text-left">
                    <span className="text-[10px] text-gray-500 uppercase block font-bold font-sans">Get it on</span>
                    <span className="text-sm font-bold text-white tracking-tight">Google Play Store</span>
                  </div>
                </a>

                {/* Coming Soon iOS App store button */}
                <div
                  className="px-6 py-4 rounded-2xl bg-zinc-900/40 border border-white/5 flex items-center space-x-3 opacity-60 cursor-not-allowed select-none"
                >
                  <Lock className="w-5 h-5 text-gray-600" />
                  <div className="text-left">
                    <span className="text-[10px] text-gray-500 uppercase block font-bold font-sans">App Store</span>
                    <span className="text-sm font-bold text-gray-400 tracking-tight">Coming Soon</span>
                  </div>
                </div>
              </div>

              <div className="text-xs text-gray-500">
                *Compatible with all Android devices running Android 10 and above.
              </div>
            </div>
          </div>

          {/* Contact Details / Quick Form */}
          <div className="p-8 rounded-3xl glass-panel border border-white/5 space-y-6">
            <h4 className="text-lg font-bold text-white">Contact Bari Representative</h4>
            <p className="text-xs text-gray-400">
              Have unique grid capability questions, or want to discuss enterprise partner setups? Write to our team.
            </p>

            <form onSubmit={(e) => { e.preventDefault(); alert("Message submitted successfully! Our representative will call you."); }} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  className="w-full bg-white/[0.03] border border-white/5 focus:border-neon-green/30 rounded-xl p-3 text-xs text-white focus:outline-none"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  required
                  className="w-full bg-white/[0.03] border border-white/5 focus:border-neon-green/30 rounded-xl p-3 text-xs text-white focus:outline-none"
                />
              </div>
              <input
                type="text"
                placeholder="Topic / Query Subject"
                required
                className="w-full bg-white/[0.03] border border-white/5 focus:border-neon-green/30 rounded-xl p-3 text-xs text-white focus:outline-none"
              />
              <textarea
                placeholder="Type your message details here..."
                rows={4}
                required
                className="w-full bg-white/[0.03] border border-white/5 focus:border-neon-green/30 rounded-xl p-3 text-xs text-white focus:outline-none resize-none"
              />
              <Button type="submit" variant="primary" className="w-full py-3.5 text-xs">
                Submit Inquiries
              </Button>
            </form>

            <div className="flex flex-col sm:flex-row justify-between text-[11px] text-gray-500 pt-4 border-t border-white/5 gap-2">
              <span className="flex items-center space-x-1">
                <Mail className="w-3.5 h-3.5" />
                <span>support@bari.in</span>
              </span>
              <span className="flex items-center space-x-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>Bhubaneswar, Odisha</span>
              </span>
              <span className="flex items-center space-x-1">
                <Phone className="w-3.5 h-3.5" />
                <span>+91 90789 12431</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 14. Footer */}
      <footer className="bg-black py-16 border-t border-white/5 relative z-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-5 gap-8">
          
          {/* Brand info */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollTo("hero")}>
              <img src="/bari-logo-transparent.png" alt="Bari Logo" className="h-10 w-10 object-contain" />
              <div className="flex flex-col text-left">
                <span className="text-base font-black tracking-wider text-white leading-tight">BARI</span>
                <span className="text-[8px] font-bold text-gray-500 uppercase tracking-[0.2em] leading-none">EV CHARGING NETWORK</span>
              </div>
            </div>
            <p className="text-xs text-gray-500 max-w-sm leading-relaxed">
              Bari is a next-generation decentralized EV charging network enabling seamless charging grid slots and passive host monetization nodes across Indian states.
            </p>
            <div className="text-xs text-gray-600">
              © {new Date().getFullYear()} Bari Technologies Pvt. Ltd. All rights reserved.
            </div>
          </div>

          {/* Links 1 */}
          <div className="space-y-4">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white">Platform</h5>
            <ul className="space-y-2 text-xs text-gray-500">
              <li><button onClick={() => scrollTo("why-bari")} className="hover:text-white transition-colors cursor-pointer">Why Bari</button></li>
              <li><button onClick={() => scrollTo("how-it-works")} className="hover:text-white transition-colors cursor-pointer">How It Works</button></li>
              <li><button onClick={() => scrollTo("host")} className="hover:text-white transition-colors cursor-pointer">Become a Host</button></li>
              <li><button onClick={() => scrollTo("mockup")} className="hover:text-white transition-colors cursor-pointer">App Walkthrough</button></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div className="space-y-4">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white">Company</h5>
            <ul className="space-y-2 text-xs text-gray-500">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Press & Media</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Center</a></li>
            </ul>
          </div>

          {/* Links 3 */}
          <div className="space-y-4">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white">Compliance</h5>
            <ul className="space-y-2 text-xs text-gray-500">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Refund SLA</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Razorpay Terms</a></li>
            </ul>
          </div>
        </div>
      </footer>

    </div>
  );
}
