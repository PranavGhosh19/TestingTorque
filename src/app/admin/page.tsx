'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2,
  ShieldCheck,
  Calculator,
  Users,
  TrendingUp,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  ArrowRight,
  Briefcase,
  Award,
  Clock,
  FileCheck,
  HelpCircle,
  ChevronDown,
  Copy,
  Check,
  LogIn,
  Sliders,
  Droplets,
  UserPlus,
  Star,
  HeartHandshake,
  MapPin,
  Car,
  BadgePercent,
  CheckCheck,
  Send,
  Zap,
} from 'lucide-react';
import TorqueLogo from '@/components/brand/TorqueLogo';

export default function AreaManagerAdminPage() {
  // Calculator States
  const [numCars, setNumCars] = useState<number>(300);
  const [avgPricePerCar, setAvgPricePerCar] = useState<number>(800);
  const [marginPerCar, setMarginPerCar] = useState<number>(250);
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);

  // Washer Playbook Active Tab
  const [activePlaybookTab, setActivePlaybookTab] = useState<'sourcing' | 'onboarding' | 'attendance' | 'retention'>('sourcing');

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Application Form State
  const [appName, setAppName] = useState('');
  const [appPhone, setAppPhone] = useState('');
  const [appCity, setAppCity] = useState('');
  const [appSocieties, setAppSocieties] = useState('');
  const [appFleetSize, setAppFleetSize] = useState('200-500');
  const [appSubmitted, setAppSubmitted] = useState(false);

  // Calculations
  const calculations = useMemo(() => {
    const cars = Math.max(0, numCars || 0);
    const price = Math.max(0, avgPricePerCar || 0);
    const margin = Math.max(0, marginPerCar || 0);

    const grossMonthlyTurnover = cars * price;
    const totalMonthlyProfit = cars * margin;
    const annualNetProfit = totalMonthlyProfit * 12;

    // Derived unit economics
    const marginPercentage = price > 0 ? ((margin / price) * 100).toFixed(1) : '0';
    const estimatedConsumablesPerCar = 75; // Microfiber & chemical replenishment / car / mo
    const estimatedWasherPayoutPerCar = Math.max(0, price - margin - estimatedConsumablesPerCar);

    // Operations requirements
    const carsPerWasher = 22; // Typical morning capacity (5:30 AM - 8:30 AM)
    const washersNeeded = Math.ceil(cars / carsPerWasher);
    const floatWashersNeeded = Math.max(1, Math.ceil(washersNeeded * 0.2)); // 20% backup buffer
    const avgWasherSalaryEstimate = washersNeeded > 0 ? Math.round((cars * estimatedWasherPayoutPerCar) / washersNeeded) : 0;
    const totalWasherPayroll = cars * estimatedWasherPayoutPerCar;

    return {
      cars,
      price,
      margin,
      grossMonthlyTurnover,
      totalMonthlyProfit,
      annualNetProfit,
      marginPercentage,
      estimatedConsumablesPerCar,
      estimatedWasherPayoutPerCar,
      washersNeeded,
      floatWashersNeeded,
      avgWasherSalaryEstimate,
      totalWasherPayroll,
    };
  }, [numCars, avgPricePerCar, marginPerCar]);

  // Handle Copy Projection Breakdown
  const handleCopyBreakdown = () => {
    const summaryText = `🚗 Torque Care Area Manager Projections:
• Fleet Size: ${calculations.cars} Vehicles
• Avg Subscription: ₹${calculations.price.toLocaleString('en-IN')}/car/mo
• Manager Margin: ₹${calculations.margin.toLocaleString('en-IN')}/car/mo (${calculations.marginPercentage}%)
─────────────────────────
💰 Gross Monthly Billing: ₹${calculations.grossMonthlyTurnover.toLocaleString('en-IN')}
💵 Net Monthly Profit: ₹${calculations.totalMonthlyProfit.toLocaleString('en-IN')}
💎 Annual Net Recurring: ₹${calculations.annualNetProfit.toLocaleString('en-IN')}
👥 Washers Required: ${calculations.washersNeeded} + ${calculations.floatWashersNeeded} floating buffers
Visit: https://torquecare.in/admin`;

    navigator.clipboard.writeText(summaryText);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2500);
  };

  // Handle Application Submit
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!appName || !appPhone || !appCity) return;
    setAppSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#080D1A] text-white selection:bg-[#2DD4A0] selection:text-black font-sans pb-24">
      {/* ─────────────────────────────────────────────────────────────
          1. DEDICATED AREA MANAGER TOP NAVIGATION BAR
      ───────────────────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 w-full bg-[#080D1A]/90 backdrop-blur-xl border-b border-white/10 px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Logo & Program Badge */}
          <div className="flex items-center gap-3">
            <Link href="/" className="hover:opacity-95 transition-opacity">
              <TorqueLogo emblemSize={36} />
            </Link>
            <div className="h-5 w-px bg-white/15 hidden sm:block" />
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[10px] font-black uppercase tracking-wider text-[#2DD4A0]">
              <Sparkles className="w-3 h-3 text-[#2DD4A0]" />
              <span>Area Manager Hub</span>
            </div>
          </div>

          {/* Quick Nav Anchors */}
          <div className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-300">
            <a href="#opportunity" className="hover:text-white transition-colors">
              Opportunity
            </a>
            <a href="#calculator" className="hover:text-[#2DD4A0] transition-colors flex items-center gap-1">
              <Calculator className="w-3.5 h-3.5 text-[#2DD4A0]" />
              <span>Calculator</span>
            </a>
            <a href="#benefits" className="hover:text-white transition-colors">
              Benefits
            </a>
            <a href="#rules" className="hover:text-white transition-colors">
              Rules
            </a>
            <a href="#washers" className="hover:text-white transition-colors">
              Washer SOP
            </a>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-3">
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 text-xs font-bold transition-all hover:border-white/30"
            >
              <LogIn className="w-3.5 h-3.5 text-[#2DD4A0]" />
              <span>Admin Login</span>
            </Link>
            <a
              href="#apply"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#2DD4A0] hover:bg-[#26bd8e] text-slate-950 text-xs font-extrabold transition-all shadow-md shadow-[#2DD4A0]/20 active:scale-95"
            >
              <span>Apply for Territory</span>
            </a>
          </div>
        </div>
      </nav>

      {/* ─────────────────────────────────────────────────────────────
          2. HERO SECTION & BUSINESS OPPORTUNITY
      ───────────────────────────────────────────────────────────── */}
      <section id="opportunity" className="relative pt-12 pb-20 overflow-hidden border-b border-white/10">
        {/* Ambient Gradient Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-emerald-500/10 blur-[130px] rounded-full pointer-events-none -z-10" />
        <div className="absolute top-1/3 right-10 w-[450px] h-[300px] bg-blue-600/10 blur-[140px] rounded-full pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          {/* Status Chip */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/15 text-xs font-semibold text-slate-200 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#2DD4A0] animate-pulse" />
            <span className="text-[#2DD4A0] font-mono">PRIVATE PARTNERSHIP</span>
            <span className="text-white/40">•</span>
            <span>Micro-Franchise & Society Operations</span>
          </div>

          {/* Main Title */}
          <div className="max-w-4xl mx-auto space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
              Own the Daily Car Care Network in Your Neighbourhood{' '}
              <span className="bg-gradient-to-r from-[#2DD4A0] via-emerald-300 to-sky-400 bg-clip-text text-transparent">
                Gated Societies.
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Step into an unorganized ₹8,000+ Crore market with institutional-grade technology.
              As a Torque Care <span className="text-white font-semibold">Area Manager</span>, you operate
              exclusive apartment society clusters with our digital attendance engine, camera-verified proof app,
              and automated billing infrastructure.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto pt-4">
            <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.03] border border-white/10 text-left backdrop-blur-md">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Upfront Royalty</div>
              <div className="text-2xl sm:text-3xl font-black text-white mt-1">₹0</div>
              <div className="text-[11px] text-[#2DD4A0] mt-1 font-medium">Keep 100% of agreed spread</div>
            </div>
            <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.03] border border-white/10 text-left backdrop-blur-md">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Society Retention</div>
              <div className="text-2xl sm:text-3xl font-black text-white mt-1">92%+</div>
              <div className="text-[11px] text-[#2DD4A0] mt-1 font-medium">Sticky recurring monthly fees</div>
            </div>
            <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.03] border border-white/10 text-left backdrop-blur-md">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Attendance Proof</div>
              <div className="text-2xl sm:text-3xl font-black text-white mt-1">100%</div>
              <div className="text-[11px] text-sky-400 mt-1 font-medium">Camera timestamped per car</div>
            </div>
            <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.03] border border-white/10 text-left backdrop-blur-md">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Typical Net Margin</div>
              <div className="text-2xl sm:text-3xl font-black text-white mt-1">28–35%</div>
              <div className="text-[11px] text-amber-400 mt-1 font-medium">Per car net cash return</div>
            </div>
          </div>

          {/* How the Opportunity Works Diagram */}
          <div className="pt-8 max-w-5xl mx-auto">
            <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">
              How the Torque Care Micro-Franchise Engine Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-left">
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3 relative group hover:border-[#2DD4A0]/40 transition-colors">
                <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-xs font-black font-mono text-white">
                  01
                </div>
                <h3 className="font-bold text-white text-sm">Lock Society Territory</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Sign up apartment complexes & high-rises. Torque Care issues official RWA presentations and exclusive rights for your pin code.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3 relative group hover:border-[#2DD4A0]/40 transition-colors">
                <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-xs font-black font-mono text-white">
                  02
                </div>
                <h3 className="font-bold text-white text-sm">Deploy Verified Washers</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Onboard morning cleaners using our 5-step SOP. Equip them with color-coded microfiber towels and the Torque mobile companion.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3 relative group hover:border-[#2DD4A0]/40 transition-colors">
                <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-xs font-black font-mono text-white">
                  03
                </div>
                <h3 className="font-bold text-white text-sm">Automated Proof</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Every wash takes 5 seconds to log. Car owners get instant push alerts with time-stamped proof, eliminating billing disputes.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3 relative group hover:border-[#2DD4A0]/40 transition-colors">
                <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-xs font-black font-mono text-white">
                  04
                </div>
                <h3 className="font-bold text-white text-sm">Keep the Spread</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Monthly collections are handled digitally. Pay washers punctually and pocket ₹75,000 to ₹2,50,000+ monthly net margin.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. INTERACTIVE CALCULATOR (CARS, AVG, MARGIN, TOTAL)
      ───────────────────────────────────────────────────────────── */}
      <section id="calculator" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-black uppercase tracking-wider text-[#2DD4A0]">
            <Calculator className="w-3.5 h-3.5 text-[#2DD4A0]" />
            <span>Interactive Profit Model</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Area Manager Earnings Calculator
          </h2>
          <p className="text-sm text-slate-300">
            Simulate your society fleet size, average monthly subscription charge, and net margin per car
            to project your monthly turnover and annual recurring profit.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Calculator Controls */}
          <div className="lg:col-span-7 bg-white/[0.03] border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-xl space-y-8">
            {/* Quick Preset Buttons */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 block">
                Quick Scale Presets
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setNumCars(100);
                    setAvgPricePerCar(700);
                    setMarginPerCar(220);
                  }}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all text-left ${
                    numCars === 100
                      ? 'bg-[#2DD4A0]/15 border-[#2DD4A0] text-[#2DD4A0]'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <div className="text-[10px] text-slate-400 font-mono">1 Society</div>
                  <div>100 Cars</div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setNumCars(300);
                    setAvgPricePerCar(800);
                    setMarginPerCar(250);
                  }}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all text-left ${
                    numCars === 300
                      ? 'bg-[#2DD4A0]/15 border-[#2DD4A0] text-[#2DD4A0]'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <div className="text-[10px] text-slate-400 font-mono">3 Societies</div>
                  <div>300 Cars</div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setNumCars(600);
                    setAvgPricePerCar(850);
                    setMarginPerCar(270);
                  }}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all text-left ${
                    numCars === 600
                      ? 'bg-[#2DD4A0]/15 border-[#2DD4A0] text-[#2DD4A0]'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <div className="text-[10px] text-slate-400 font-mono">6 Societies</div>
                  <div>600 Cars</div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setNumCars(1000);
                    setAvgPricePerCar(900);
                    setMarginPerCar(300);
                  }}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all text-left ${
                    numCars === 1000
                      ? 'bg-[#2DD4A0]/15 border-[#2DD4A0] text-[#2DD4A0]'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <div className="text-[10px] text-slate-400 font-mono">Cluster Lead</div>
                  <div>1,000 Cars</div>
                </button>
              </div>
            </div>

            {/* Input 1: Number of Cars */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    1. Number of Active Cars
                  </span>
                  <p className="text-[11px] text-slate-400">Total subscribed vehicles across your societies</p>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15">
                  <Car className="w-3.5 h-3.5 text-[#2DD4A0]" />
                  <input
                    type="number"
                    min={10}
                    max={3000}
                    step={10}
                    value={numCars}
                    onChange={(e) => setNumCars(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-16 bg-transparent text-sm font-black text-right text-white focus:outline-hidden font-mono"
                  />
                  <span className="text-[10px] text-slate-400 uppercase font-bold">Cars</span>
                </div>
              </div>
              <input
                type="range"
                min={50}
                max={1500}
                step={10}
                value={numCars}
                onChange={(e) => setNumCars(parseInt(e.target.value))}
                className="w-full accent-[#2DD4A0] h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-500">
                <span>50 Cars (Starter)</span>
                <span>500 Cars (Medium Cluster)</span>
                <span>1,500 Cars (Multi-Society)</span>
              </div>
            </div>

            {/* Input 2: Average Price Per Car */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    2. Average Subscription Price / Car
                  </span>
                  <p className="text-[11px] text-slate-400">Monthly fee paid by vehicle owners (₹600–₹1,200)</p>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15">
                  <span className="text-xs text-[#2DD4A0] font-black">₹</span>
                  <input
                    type="number"
                    min={400}
                    max={2500}
                    step={25}
                    value={avgPricePerCar}
                    onChange={(e) => setAvgPricePerCar(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-16 bg-transparent text-sm font-black text-right text-white focus:outline-hidden font-mono"
                  />
                  <span className="text-[10px] text-slate-400 uppercase font-bold">/ Mo</span>
                </div>
              </div>
              <input
                type="range"
                min={500}
                max={1500}
                step={25}
                value={avgPricePerCar}
                onChange={(e) => setAvgPricePerCar(parseInt(e.target.value))}
                className="w-full accent-[#2DD4A0] h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-500">
                <span>₹500 (Compact)</span>
                <span>₹800 (Sedan/SUV Blended)</span>
                <span>₹1,500 (Luxury Fleet)</span>
              </div>
            </div>

            {/* Input 3: Margin Per Car */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    3. Area Manager Net Margin / Car
                  </span>
                  <p className="text-[11px] text-slate-400">
                    Your net profit per car after washer payouts & consumables
                  </p>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30">
                  <span className="text-xs text-[#2DD4A0] font-black">₹</span>
                  <input
                    type="number"
                    min={50}
                    max={avgPricePerCar}
                    step={10}
                    value={marginPerCar}
                    onChange={(e) => setMarginPerCar(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-16 bg-transparent text-sm font-black text-right text-[#2DD4A0] focus:outline-hidden font-mono"
                  />
                  <span className="text-[10px] text-emerald-400 uppercase font-bold">Profit</span>
                </div>
              </div>
              <input
                type="range"
                min={100}
                max={500}
                step={10}
                value={marginPerCar}
                onChange={(e) => setMarginPerCar(parseInt(e.target.value))}
                className="w-full accent-[#2DD4A0] h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-500">
                <span>₹100/car (15%)</span>
                <span>₹250/car (31% typical)</span>
                <span>₹500/car (High margin)</span>
              </div>
            </div>

            {/* Unit Economics Breakdown Card */}
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Unit Economics per Car (Monthly ₹{calculations.price})</span>
                <span className="font-mono text-[#2DD4A0] font-bold">
                  {calculations.marginPercentage}% Net Margin
                </span>
              </div>
              {/* Visual Multi-Segment Bar */}
              <div className="w-full h-3 rounded-full bg-white/10 flex overflow-hidden">
                <div
                  style={{
                    width: `${Math.min(100, (calculations.estimatedWasherPayoutPerCar / calculations.price) * 100)}%`,
                  }}
                  className="bg-sky-400"
                  title="Washer Payout"
                />
                <div
                  style={{
                    width: `${Math.min(100, (calculations.estimatedConsumablesPerCar / calculations.price) * 100)}%`,
                  }}
                  className="bg-amber-400"
                  title="Microfiber & Chemicals"
                />
                <div
                  style={{
                    width: `${Math.min(100, (calculations.margin / calculations.price) * 100)}%`,
                  }}
                  className="bg-[#2DD4A0]"
                  title="Area Manager Net"
                />
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1 text-[11px]">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-sky-400 shrink-0" />
                  <span>Washer: ₹{calculations.estimatedWasherPayoutPerCar}</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                  <span>Supplies: ₹{calculations.estimatedConsumablesPerCar}</span>
                </div>
                <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#2DD4A0] shrink-0" />
                  <span>Your Net: ₹{calculations.margin}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Calculations Output & P&L Waterfall */}
          <div className="lg:col-span-5 space-y-6">
            {/* The Big Highlight Card */}
            <div className="relative rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-emerald-950/60 via-[#0A1628]/80 to-[#080D1A] border-2 border-[#2DD4A0]/40 shadow-2xl backdrop-blur-xl overflow-hidden">
              <div className="absolute top-0 right-0 w-44 h-44 bg-[#2DD4A0]/15 rounded-full blur-3xl pointer-events-none" />

              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black uppercase tracking-widest text-[#2DD4A0]">
                  Projected Net Profit
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#2DD4A0]/20 text-[#2DD4A0] font-mono font-bold">
                  {calculations.cars} Cars
                </span>
              </div>

              {/* Monthly Net Profit */}
              <div className="mt-4 mb-6">
                <div className="text-4xl sm:text-5xl font-black text-white tracking-tight font-mono">
                  ₹{calculations.totalMonthlyProfit.toLocaleString('en-IN')}
                </div>
                <div className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                  <span>Net monthly recurring earnings into your pocket</span>
                </div>
              </div>

              {/* Annual Recurring Profit */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    Annual Net Recurring
                  </span>
                  <div className="text-xl sm:text-2xl font-black text-[#2DD4A0] font-mono">
                    ₹{calculations.annualNetProfit.toLocaleString('en-IN')}
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    Gross Monthly Billing
                  </span>
                  <div className="text-base sm:text-lg font-bold text-slate-200 font-mono">
                    ₹{calculations.grossMonthlyTurnover.toLocaleString('en-IN')}
                  </div>
                </div>
              </div>

              {/* Copy Summary Button */}
              <button
                type="button"
                onClick={handleCopyBreakdown}
                className="mt-6 w-full py-3 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-bold transition-all flex items-center justify-center gap-2 active:scale-98"
              >
                {copiedSummary ? (
                  <>
                    <Check className="w-4 h-4 text-[#2DD4A0]" />
                    <span className="text-[#2DD4A0]">Projections Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-slate-300" />
                    <span>Copy Financial Summary</span>
                  </>
                )}
              </button>
            </div>

            {/* Operational Feasibility Specs */}
            <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 space-y-4">
              <div className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Users className="w-4 h-4 text-sky-400" />
                <span>Workforce & Staffing Needs</span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                  <div className="text-slate-400 text-[11px]">Active Washers</div>
                  <div className="text-lg font-bold text-white font-mono mt-0.5">
                    {calculations.washersNeeded} Staff
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">~22 cars / cleaner</div>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                  <div className="text-slate-400 text-[11px]">Float Backup Pool</div>
                  <div className="text-lg font-bold text-sky-400 font-mono mt-0.5">
                    {calculations.floatWashersNeeded} Float
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Guarantees zero missed cleans</div>
                </div>

                <div className="col-span-2 p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                  <div>
                    <div className="text-slate-400 text-[11px]">Total Monthly Washer Payout</div>
                    <div className="text-sm font-bold text-slate-200 font-mono">
                      ₹{calculations.totalWasherPayroll.toLocaleString('en-IN')}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-slate-400 text-[11px]">Est. Pay per Cleaner</div>
                    <div className="text-sm font-bold text-[#2DD4A0] font-mono">
                      ₹{calculations.avgWasherSalaryEstimate.toLocaleString('en-IN')}/mo
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. BENEFITS OF JOINING TORQUE CARE
      ───────────────────────────────────────────────────────────── */}
      <section id="benefits" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-[11px] font-black uppercase tracking-wider text-blue-400">
            <Award className="w-3.5 h-3.5" />
            <span>Why Partner with Us</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Benefits of Joining Torque Care
          </h2>
          <p className="text-sm text-slate-300">
            Why operate independently in the informal sector when you can deploy enterprise tooling,
            eliminate 90% of tenant disputes, and automate collections from day one?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Benefit 1 */}
          <div className="p-7 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-[#2DD4A0]/40 transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-[#2DD4A0] flex items-center justify-center group-hover:scale-110 transition-transform">
              <CameraIcon className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-[#2DD4A0] transition-colors">
              Zero Dispute Photo Proof Engine
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Traditional informal cleaners constantly face “did you clean my car today?” arguments.
              With Torque Care, washers snap a quick photo with encrypted timestamp and angle logging.
              Disputes drop to near zero immediately.
            </p>
          </div>

          {/* Benefit 2 */}
          <div className="p-7 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-sky-400/40 transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <BadgePercent className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-sky-400 transition-colors">
              Automated Digital Billing & Invoicing
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              No more awkward door-to-door cash collection at the end of the month.
              Subscriptions renew automatically through UPI, credit cards, or auto-debit,
              delivering prompt, predictable payouts directly into your bank account.
            </p>
          </div>

          {/* Benefit 3 */}
          <div className="p-7 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-amber-400/40 transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Building2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
              Protected Society Territory Exclusivity
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              We grant you exclusive territory protection in approved gated societies and high-rise apartments.
              No internal poaching, zero undercutting, and full ownership of your society cluster.
            </p>
          </div>

          {/* Benefit 4 */}
          <div className="p-7 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-purple-400/40 transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Droplets className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-purple-400 transition-colors">
              Bulk Supply Rates on Premium Microfiber
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Access 500+ GSM edgeless microfiber towels, pH-neutral car wash concentrate, and ergonomic sprayers
              at 35–45% bulk institutional discounts negotiated by Torque Care nationwide.
            </p>
          </div>

          {/* Benefit 5 */}
          <div className="p-7 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-emerald-400/40 transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
              Vernacular Washer App (Zero Tech Friction)
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Designed specifically for blue-collar cleaners. Intuitive Hindi & vernacular prompts,
              visual parking slot identifiers, and single-tap photo completions. No training barrier.
            </p>
          </div>

          {/* Benefit 6 */}
          <div className="p-7 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-pink-400/40 transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-pink-500/10 border border-pink-500/20 text-pink-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <FileCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-pink-400 transition-colors">
              RWA Negotiation Kits & Corporate Backing
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Get official pitch decks, insurance compliance documentation, water-saving certifications,
              and security audit templates to win over apartment Management Committees with zero friction.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. RULES OF JOINING TORQUE CARE (CODE OF CONDUCT)
      ───────────────────────────────────────────────────────────── */}
      <section id="rules" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-[11px] font-black uppercase tracking-wider text-amber-400">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Operational Integrity</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Rules of Joining Torque Care
          </h2>
          <p className="text-sm text-slate-300">
            Torque Care stands for unmatched reliability, scratch-free paint care, and ethical operations.
            Every Area Manager must formally agree and adhere to these mandatory operating standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Rule 1 */}
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs font-mono">
                01
              </div>
              <h3 className="font-bold text-white text-sm">100% Platform Logging (Zero Off-The-Book Cleans)</h3>
            </div>
            <p className="text-xs text-slate-400 pl-10 leading-relaxed">
              Every single vehicle washed inside a partner society must be tracked through the Torque Care system with timestamped photo proof.
              Taking private cash payments or bypassing the app leads to immediate territory termination.
            </p>
          </div>

          {/* Rule 2 */}
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs font-mono">
                02
              </div>
              <h3 className="font-bold text-white text-sm">Color-Coded 2-Cloth Scratch-Free Standard</h3>
            </div>
            <p className="text-xs text-slate-400 pl-10 leading-relaxed">
              Washers must never use the same cloth for tires and paint. Blue/Green microfiber towels are strictly reserved
              for body panels & glass; Yellow/Red towels for wheels, bumpers, and muddy door sills.
            </p>
          </div>

          {/* Rule 3 */}
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold text-xs font-mono">
                03
              </div>
              <h3 className="font-bold text-white text-sm">Morning Window SLA (5:30 AM – 9:00 AM)</h3>
            </div>
            <p className="text-xs text-slate-400 pl-10 leading-relaxed">
              Daily washes must be completed and marked verified before residents leave for their morning office commute.
              Consistent delays trigger automatic dispatch reviews and require route rebalancing.
            </p>
          </div>

          {/* Rule 4 */}
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-pink-500/20 text-pink-400 flex items-center justify-center font-bold text-xs font-mono">
                04
              </div>
              <h3 className="font-bold text-white text-sm">Punctual Washer Compensation (By the 5th)</h3>
            </div>
            <p className="text-xs text-slate-400 pl-10 leading-relaxed">
              Washers are the backbone of Torque Care. Area Managers must disburse washer salaries and earned performance bonuses
              on or before the 5th of every month without exception.
            </p>
          </div>

          {/* Rule 5 */}
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs font-mono">
                05
              </div>
              <h3 className="font-bold text-white text-sm">100% KYC & Police Verification for All Staff</h3>
            </div>
            <p className="text-xs text-slate-400 pl-10 leading-relaxed">
              Residential security is paramount. Every deployed washer must have verified Aadhaar identification and valid society gate passes.
              Zero unauthorized or unvetted individuals are permitted on property.
            </p>
          </div>

          {/* Rule 6 */}
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center font-bold text-xs font-mono">
                06
              </div>
              <h3 className="font-bold text-white text-sm">Water Conservation & Dry Basement Protocol</h3>
            </div>
            <p className="text-xs text-slate-400 pl-10 leading-relaxed">
              Strictly adhere to society RWA water regulations. Running hose pipes and flooding basement floors is strictly forbidden.
              Washers must use mist sprayers and ensure zero hazardous puddles around parked vehicles.
            </p>
          </div>

          {/* Rule 7 */}
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2.5 md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-[#2DD4A0]/20 text-[#2DD4A0] flex items-center justify-center font-bold text-xs font-mono">
                07
              </div>
              <h3 className="font-bold text-white text-sm">2-Hour Customer Grievance Resolution SLA</h3>
            </div>
            <p className="text-xs text-slate-400 pl-10 leading-relaxed">
              If a customer reports an unwashed spot, missing wipe, or requires an ad-hoc adjustment, the Area Manager must acknowledge
              and trigger a resolution within 120 minutes. Quality and customer delight are non-negotiable.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. HOW TO MAINTAIN & ONBOARD WASHERS (OPERATIONAL PLAYBOOK)
      ───────────────────────────────────────────────────────────── */}
      <section id="washers" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-black uppercase tracking-wider text-[#2DD4A0]">
            <Users className="w-3.5 h-3.5 text-[#2DD4A0]" />
            <span>Operations Field Manual</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            How to Onboard & Maintain Washers
          </h2>
          <p className="text-sm text-slate-300">
            A step-by-step masterclass on recruiting, vetting, training, and retaining high-performance
            morning car care professionals who show up every single day.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <button
            type="button"
            onClick={() => setActivePlaybookTab('sourcing')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activePlaybookTab === 'sourcing'
                ? 'bg-[#2DD4A0] text-slate-950 shadow-md shadow-[#2DD4A0]/20'
                : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>1. Sourcing & Hiring</span>
          </button>

          <button
            type="button"
            onClick={() => setActivePlaybookTab('onboarding')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activePlaybookTab === 'onboarding'
                ? 'bg-[#2DD4A0] text-slate-950 shadow-md shadow-[#2DD4A0]/20'
                : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10'
            }`}
          >
            <CheckCheck className="w-3.5 h-3.5" />
            <span>2. 5-Step Onboarding SOP</span>
          </button>

          <button
            type="button"
            onClick={() => setActivePlaybookTab('attendance')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activePlaybookTab === 'attendance'
                ? 'bg-[#2DD4A0] text-slate-950 shadow-md shadow-[#2DD4A0]/20'
                : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>3. Attendance & Float Buffer</span>
          </button>

          <button
            type="button"
            onClick={() => setActivePlaybookTab('retention')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activePlaybookTab === 'retention'
                ? 'bg-[#2DD4A0] text-slate-950 shadow-md shadow-[#2DD4A0]/20'
                : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10'
            }`}
          >
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>4. Retention & Incentives</span>
          </button>
        </div>

        {/* Tab Content Display */}
        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-6 sm:p-10 backdrop-blur-xl">
          {activePlaybookTab === 'sourcing' && (
            <div className="space-y-6">
              <div className="border-b border-white/10 pb-4">
                <span className="text-[11px] font-bold text-[#2DD4A0] uppercase tracking-wider">Phase 1</span>
                <h3 className="text-xl font-bold text-white mt-1">Where and How to Recruit Reliable Washers</h3>
                <p className="text-xs text-slate-400 mt-1">
                  The most reliable workers are already working informal gigs in and around target apartment complexes.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-[#2DD4A0] flex items-center justify-center font-bold text-xs">
                    01
                  </div>
                  <h4 className="font-bold text-sm text-white">Convert Existing Informal Cleaners</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Most informal society cleaners deal with delayed payments, lost cars, and difficult tenants.
                    Torque Care offers them guaranteed monthly salaries, digital route lists, and official uniform recognition.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="w-8 h-8 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center font-bold text-xs">
                    02
                  </div>
                  <h4 className="font-bold text-sm text-white">Society Security Staff Referrals</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Security supervisors and gate guards know hard-working locals living within a 2-3 km radius.
                    Offer a ₹500 referral bonus for every candidate who completes 30 active days.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-xs">
                    03
                  </div>
                  <h4 className="font-bold text-sm text-white">The Morning Shift Pitch</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Our shift runs exclusively from 5:30 AM to 8:30 AM (3 hours). Position this as an ideal primary or secondary income source
                    leaving their entire daytime completely open for other jobs.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activePlaybookTab === 'onboarding' && (
            <div className="space-y-6">
              <div className="border-b border-white/10 pb-4">
                <span className="text-[11px] font-bold text-[#2DD4A0] uppercase tracking-wider">Phase 2</span>
                <h3 className="text-xl font-bold text-white mt-1">The 5-Step Washer Onboarding Checklist</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Standardized procedure before a new cleaner sets foot in a resident basement.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/15 text-[#2DD4A0] font-black text-xs flex items-center justify-center shrink-0">
                    Step 1
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">KYC & Identity Verification</h4>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      Collect clear front-and-back Aadhaar photo, active mobile number, local address confirmation,
                      emergency contact details, and bank account / UPI ID for direct salary transfers.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                  <div className="w-8 h-8 rounded-xl bg-sky-500/15 text-sky-400 font-black text-xs flex items-center justify-center shrink-0">
                    Step 2
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">Society Gate Pass & RWA Approval</h4>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      Submit the washer’s verification dossier to the Society Management Office or MyGate / ApnaComplex portal
                      to generate their authorized morning entry badge.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                  <div className="w-8 h-8 rounded-xl bg-purple-500/15 text-purple-400 font-black text-xs flex items-center justify-center shrink-0">
                    Step 3
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">Equipment Kit Handover</h4>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      Issue the standard Torque Care starter pack: 4x color-coded microfiber towels (2 blue, 2 yellow),
                      pressure mist spray bottle, Torque Care ID badge, and branded quick-dry apron/shirt.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                  <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-400 font-black text-xs flex items-center justify-center shrink-0">
                    Step 4
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">Digital App Walkthrough (10 Minutes)</h4>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      Train the washer on the simple web app: how to view their morning car queue, locate the parking slot,
                      snap the vehicle photo, and tap "Done" to submit verified proof.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                  <div className="w-8 h-8 rounded-xl bg-pink-500/15 text-pink-400 font-black text-xs flex items-center justify-center shrink-0">
                    Step 5
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">3-Day Shadowing Protocol</h4>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      Pair the new recruit with a senior washer or accompany them yourself for the first 3 days.
                      Audit their wipe technique, wheel cleaning sequence, and ensure they complete 20–25 cars within the 3-hour window.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activePlaybookTab === 'attendance' && (
            <div className="space-y-6">
              <div className="border-b border-white/10 pb-4">
                <span className="text-[11px] font-bold text-[#2DD4A0] uppercase tracking-wider">Phase 3</span>
                <h3 className="text-xl font-bold text-white mt-1">Attendance Tracking & The Float Buffer Rule</h3>
                <p className="text-xs text-slate-400 mt-1">
                  How top Area Managers achieve 99.4% uninterrupted daily service without getting burnt out.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    <Clock className="w-4 h-4 text-emerald-400" />
                    <span>The 5:15 AM Roll-Call Protocol</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Set up an active WhatsApp broadcast or check-in ping at 5:15 AM.
                    Every washer pings when entering the gate. If a cleaner fails to check in by 5:25 AM,
                    your standby protocol activates automatically.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    <ShieldCheck className="w-4 h-4 text-sky-400" />
                    <span>The 1:4 Floating Backup Rule</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    For every 4 dedicated washers, always have 1 paid floating buffer worker on standby.
                    The float washer assists with spot inspections or immediately absorbs a cluster if someone takes emergency sick leave.
                    Zero customer cars are ever skipped.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3 md:col-span-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    <MapPin className="w-4 h-4 text-amber-400" />
                    <span>Basement Bay Route Clustering</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Never make a washer run between multiple towers. Group vehicles tightly by parking wing (e.g. Tower B - Basement 1).
                    Eliminating dead walking time allows each cleaner to service 22–25 cars effortlessly with superior attention to detail.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activePlaybookTab === 'retention' && (
            <div className="space-y-6">
              <div className="border-b border-white/10 pb-4">
                <span className="text-[11px] font-bold text-[#2DD4A0] uppercase tracking-wider">Phase 4</span>
                <h3 className="text-xl font-bold text-white mt-1">Retention, Payouts & Worker Welfare</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Informal washers churn because of irregular pay and disrespectful treatment. Torque Care solves both.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2.5">
                  <h4 className="font-bold text-white text-sm flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2DD4A0]" />
                    <span>Fixed-Date Salary Payouts</span>
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Disburse earnings on the 1st or 5th of every month without fail.
                    Predictable cash-flow creates immense loyalty and prevents workers from switching to informal competitors.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2.5">
                  <h4 className="font-bold text-white text-sm flex items-center gap-2">
                    <Star className="w-4 h-4 text-amber-400" />
                    <span>Monthly Zero-Absence Bonuses</span>
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Reward washers who maintain a 100% on-time record with a ₹1,000 monthly attendance bonus.
                    This single incentive reduces unexpected absenteeism by over 80%.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2.5">
                  <h4 className="font-bold text-white text-sm flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-sky-400" />
                    <span>Bi-Weekly Microfiber Cloth Refresh</span>
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Provide freshly laundered towels or replace worn-out cloths every 3-4 weeks.
                    Working with clean, high-grade tools makes their job easier and protects car paint.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2.5">
                  <h4 className="font-bold text-white text-sm flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-purple-400" />
                    <span>Protection Against False Accusations</span>
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    When an unreasonable resident accuses a cleaner of a pre-existing scratch or missed wash,
                    our timestamped photo history provides objective proof. Washers feel respected and defended.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          7. APPLICATION FORM & DIRECT OPERATIONS CONTACT
      ───────────────────────────────────────────────────────────── */}
      <section id="apply" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-black uppercase tracking-wider text-[#2DD4A0]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Territory Application</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Apply to Become an Area Manager in Your City
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              We approve Area Managers on a first-come, first-served basis per society cluster.
              Tell us about your target residential societies, and our Operations Team will review
              territory availability within 24 hours.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-[#2DD4A0] shrink-0" />
                <span>Zero franchise royalty or upfront license fee</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-[#2DD4A0] shrink-0" />
                <span>Dedicated Operations onboarding specialist assigned to you</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-[#2DD4A0] shrink-0" />
                <span>RWA society pitch decks and pricing templates included</span>
              </div>
            </div>

            {/* Existing Admin Login Quick Link */}
            <div className="pt-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-white">Already an Authorized Area Manager?</div>
                <div className="text-[11px] text-slate-400">Access your active society console</div>
              </div>
              <Link
                href="/admin/login"
                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-white border border-white/15 transition-colors"
              >
                Log In
              </Link>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 bg-white/[0.03] border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-xl">
            {appSubmitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-[#2DD4A0] border border-emerald-500/30 flex items-center justify-center mx-auto">
                  <CheckCheck className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-white">Application Received!</h3>
                <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="text-white font-bold">{appName}</span>. Our Regional Operations Director
                  will reach out to you at <span className="text-[#2DD4A0] font-mono">{appPhone}</span> within 24 hours
                  to confirm society territory availability for {appCity}.
                </p>
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setAppSubmitted(false);
                      setAppName('');
                      setAppPhone('');
                      setAppSocieties('');
                    }}
                    className="px-5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-white transition-all"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={appName}
                      onChange={(e) => setAppName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs font-medium text-white placeholder:text-slate-500 focus:outline-hidden focus:border-[#2DD4A0] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={appPhone}
                      onChange={(e) => setAppPhone(e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs font-medium text-white placeholder:text-slate-500 focus:outline-hidden focus:border-[#2DD4A0] transition-colors font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                      City & Locality *
                    </label>
                    <input
                      type="text"
                      required
                      value={appCity}
                      onChange={(e) => setAppCity(e.target.value)}
                      placeholder="e.g. Whitefield, Bengaluru"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs font-medium text-white placeholder:text-slate-500 focus:outline-hidden focus:border-[#2DD4A0] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                      Target Fleet Scale
                    </label>
                    <select
                      value={appFleetSize}
                      onChange={(e) => setAppFleetSize(e.target.value)}
                      className="w-full bg-[#080D1A] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs font-medium text-white focus:outline-hidden focus:border-[#2DD4A0] transition-colors"
                    >
                      <option value="50-150">Starter (50 - 150 Cars • 1 Society)</option>
                      <option value="200-500">Growth (200 - 500 Cars • 2-4 Societies)</option>
                      <option value="500-1000">Scale (500 - 1,000 Cars • 5+ Societies)</option>
                      <option value="1000+">Enterprise (1,000+ Cars • Regional Cluster)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                    Target Societies / Complexes (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={appSocieties}
                    onChange={(e) => setAppSocieties(e.target.value)}
                    placeholder="e.g. Prestige Shantiniketan (3,000 flats), Brigade Metropolis (1,500 flats)"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs font-medium text-white placeholder:text-slate-500 focus:outline-hidden focus:border-[#2DD4A0] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#2DD4A0] hover:bg-[#26bd8e] text-slate-950 font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-[#2DD4A0]/25 flex items-center justify-center gap-2 cursor-pointer active:scale-98"
                >
                  <Send className="w-3.5 h-3.5 text-slate-950" />
                  <span>Submit Territory Application</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          8. FREQUENTLY ASKED QUESTIONS
      ───────────────────────────────────────────────────────────── */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-[11px] font-black uppercase tracking-wider text-slate-300">
            <HelpCircle className="w-3.5 h-3.5 text-[#2DD4A0]" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight">Area Manager FAQ</h2>
        </div>

        <div className="space-y-3">
          {[
            {
              q: 'Do I need prior automotive or car wash experience?',
              a: 'No automotive background is required. The business is fundamentally about local coordination, maintaining morning punctuality, and managing relationships with society RWAs. Torque Care provides the complete cleaning protocols, chemical formulas, and mobile app tools.',
            },
            {
              q: 'How much upfront capital or investment is needed?',
              a: 'There is zero franchise fee or platform royalty. Your only initial working capital is the purchase of starter cleaning kits (microfiber towels, spray bottles, uniforms) and a 1-month payroll buffer for your washers. Most Area Managers launch comfortably with minimal outlay.',
            },
            {
              q: 'Can I operate this part-time alongside another job or business?',
              a: 'Yes! Washing operations occur strictly between 5:30 AM and 8:30 AM. Once your washer routes, float buffers, and RWA gate passes are stabilized, daily on-site supervision takes approximately 60–90 minutes each morning.',
            },
            {
              q: 'Who collects customer subscription payments?',
              a: 'Torque Care handles all digital billing, auto-renewal alerts, and payment receipts. Subscriber funds are settled into your account on a regular schedule, eliminating cash collection hassles.',
            },
            {
              q: 'What happens if a resident complains about a missed wash?',
              a: 'Every wash logged by your washer includes an encrypted, timestamped photo. If a wash was genuinely missed (e.g. washer fell ill without backup), the platform automatically issues a wash credit or schedules a rework.',
            },
          ].map((faq, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-white/[0.02] border border-white/10 overflow-hidden transition-colors"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
              >
                <span className="text-sm font-bold text-white">{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                    openFaq === idx ? 'rotate-180 text-[#2DD4A0]' : ''
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-5 pt-1 text-xs text-slate-300 leading-relaxed border-t border-white/5">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          9. FOOTER DISCLAIMER & COPYRIGHT
      ───────────────────────────────────────────────────────────── */}
      <footer className="pt-12 text-center text-xs text-slate-500 border-t border-white/10 space-y-2">
        <div className="flex items-center justify-center gap-2">
          <TorqueLogo emblemSize={24} />
          <span className="font-mono text-[11px] text-slate-400">Torque Care Private Operations Hub</span>
        </div>
        <p className="text-[11px]">
          Confidential internal portal for Torque Care Area Managers and Operations Supervisors.
        </p>
      </footer>
    </div>
  );
}

// Minimal inline Camera icon for crisp rendering
function CameraIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  );
}
