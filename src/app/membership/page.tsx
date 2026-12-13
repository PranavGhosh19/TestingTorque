'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import {
  Sparkles,
  ShieldCheck,
  Award,
  Check,
  ArrowRight,
  ChevronDown,
  Car,
  Camera,
  Droplets,
  Clock,
  Star,
  CheckCircle2,
  DollarSign,
  Heart,
  Users,
  Repeat,
  BadgeCheck,
  Send,
  HelpCircle,
  ThumbsUp,
  Smile,
  ShieldAlert,
  X,
} from 'lucide-react';
import TorqueLogo from '@/components/brand/TorqueLogo';

// Animation Variants
const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

export default function MembershipPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'quarterly'>('monthly');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Reservation Form State
  const [ownerName, setOwnerName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [societyName, setSocietyName] = useState('');
  const [flatNumber, setFlatNumber] = useState('');
  const [carModel, setCarModel] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('sedan');
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Accessible, Honest Plans for Every Car Owner
  const plans = {
    hatchback: {
      name: 'Hatchback & Compact',
      subtitle: 'For Hatchbacks, Small Sedans & Compact City Cars',
      examples: 'Maruti Swift, Baleno, WagonR, Alto, Tata Tiago, Altroz, Hyundai i10/i20',
      monthly: 599,
      quarterly: 1617, // ~₹539/mo (10% off)
      dailyApprox: '₹20/day',
      features: [
        'Daily morning wash with scratch-free microfiber',
        'Daily Photo Proof uploaded every morning',
        'Audit Proof before 12 PM in your app',
        'Guaranteed Backup Washer (Never miss a clean)',
        'Automatic Money Credit if wash is missed',
      ],
    },
    sedan: {
      name: 'Sedan & Compact SUV',
      subtitle: 'For Mid-Size Sedans & Compact SUVs',
      examples: 'Honda City, Maruti Dzire, Verna, Brezza, Tata Nexon, Creta, Seltos, Fronx',
      monthly: 799,
      quarterly: 2157, // ~₹719/mo (10% off)
      dailyApprox: '₹26/day',
      isPopular: true,
      features: [
        'Everything in Hatchback plan, plus:',
        'Daily SUV cladding, grille & bumper deep wipe',
        'Daily Photo Proof & Audit confirmed before 12 PM',
        'Trained Backup Washer standby pool',
        'No-Wash, Zero-Pay: automatic pro-rata credit',
        'Deep tire arch & wheel rim brake-dust cleansing',
      ],
    },
    suv: {
      name: 'Full-Size SUV & Premium',
      subtitle: 'For 7-Seater SUVs, Overland 4x4s & Executive Cars',
      examples: 'Mahindra XUV700, Scorpio-N, Thar, Harrier, Safari, Fortuner, Innova, BMW/Audi',
      monthly: 1099,
      quarterly: 2967, // ~₹989/mo (10% off)
      dailyApprox: '₹36/day',
      features: [
        'Everything in Sedan/SUV plan, plus:',
        'Full high-roof & rear spoiler glass detailing',
        'Hydrophobic windshield rain-repellent coat',
        'Priority early morning arrival (before 7:45 AM)',
        'Guaranteed Standby Washer deployment on washer leave',
        'Instant money credit directly adjusted on next bill',
      ],
    },
  };

  const getPlanPrice = (planKey: 'hatchback' | 'sedan' | 'suv') => {
    return billingCycle === 'monthly'
      ? `₹${plans[planKey].monthly.toLocaleString('en-IN')}`
      : `₹${plans[planKey].quarterly.toLocaleString('en-IN')}`;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ownerName || !ownerPhone || !societyName) return;
    setFormSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#0A0D12] text-white selection:bg-[#2DD4A0] selection:text-black font-sans pb-32">
      {/* ─────────────────────────────────────────────────────────────
          1. HERO: REAL CARE FOR EVERY CAR ENTHUSIAST
      ───────────────────────────────────────────────────────────── */}
      <section className="relative pt-12 pb-20 sm:pt-20 sm:pb-28 overflow-hidden border-b border-white/[0.08]">
        {/* Subtle Ambient Mint & Soft Blue Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-[#2DD4A0]/15 via-emerald-500/5 to-transparent rounded-full blur-[140px] pointer-events-none -z-10" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-7"
        >
          {/* Badge */}
          <motion.div variants={fadeInUp} className="inline-flex justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-slate-200 backdrop-blur-xl">
              <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
              <span className="font-mono tracking-wider uppercase text-[10px] font-bold text-[#2DD4A0]">
                TORQUE CARE MEMBERSHIP
              </span>
              <span className="text-white/20">•</span>
              <span className="text-white/80">For Everyone Who Loves Their Car</span>
            </div>
          </motion.div>

          {/* Main Title */}
          <motion.div variants={fadeInUp} className="max-w-4xl mx-auto space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight uppercase font-automotive-title leading-[1.1] text-white">
              <span className="bg-gradient-to-r from-[#2DD4A0] via-emerald-300 to-sky-400 bg-clip-text text-transparent">
                Your car deserves real care.
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
              You don’t need an exotic sports car to be a car lover. If you take pride in a clean car every morning,
              Torque Care Membership gives you reliable daily washing with photo proof, backup washers, and zero lost money.
            </p>
          </motion.div>

          {/* The 4 Core Torque Care Feature Cards */}
          <motion.div variants={fadeInUp} className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto pt-4 text-left">
            {/* Feature 1: Daily Proof */}
            <motion.div
              whileHover={{ y: -4, borderColor: 'rgba(45, 212, 160, 0.4)' }}
              transition={{ duration: 0.2 }}
              className="p-4 sm:p-5 rounded-2xl bg-[#11161D] border border-white/[0.08] shadow-lg space-y-1"
            >
              <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-[#2DD4A0] flex items-center justify-center">
                <Camera className="w-4 h-4" />
              </div>
              <div className="text-base font-bold text-white pt-1">Daily Photo Proof</div>
              <p className="text-[11px] text-slate-400 leading-snug">
                Photo of your clean car sent every morning. Zero guessing.
              </p>
            </motion.div>

            {/* Feature 2: Audit Before 12 PM */}
            <motion.div
              whileHover={{ y: -4, borderColor: 'rgba(56, 189, 248, 0.4)' }}
              transition={{ duration: 0.2 }}
              className="p-4 sm:p-5 rounded-2xl bg-[#11161D] border border-white/[0.08] shadow-lg space-y-1"
            >
              <div className="w-8 h-8 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </div>
              <div className="text-base font-bold text-white pt-1">Audit Before 12 PM</div>
              <p className="text-[11px] text-slate-400 leading-snug">
                Service status verified and logged before noon every single day.
              </p>
            </motion.div>

            {/* Feature 3: Backup Washer */}
            <motion.div
              whileHover={{ y: -4, borderColor: 'rgba(251, 191, 36, 0.4)' }}
              transition={{ duration: 0.2 }}
              className="p-4 sm:p-5 rounded-2xl bg-[#11161D] border border-white/[0.08] shadow-lg space-y-1"
            >
              <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
                <Repeat className="w-4 h-4" />
              </div>
              <div className="text-base font-bold text-white pt-1">Backup Washer</div>
              <p className="text-[11px] text-slate-400 leading-snug">
                Washer on leave? Standby cleaner deploys. Never an unwashed car.
              </p>
            </motion.div>

            {/* Feature 4: Money Credit */}
            <motion.div
              whileHover={{ y: -4, borderColor: 'rgba(168, 85, 247, 0.4)' }}
              transition={{ duration: 0.2 }}
              className="p-4 sm:p-5 rounded-2xl bg-[#11161D] border border-white/[0.08] shadow-lg space-y-1"
            >
              <div className="w-8 h-8 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center">
                <DollarSign className="w-4 h-4" />
              </div>
              <div className="text-base font-bold text-white pt-1">Money Credit</div>
              <p className="text-[11px] text-slate-400 leading-snug">
                Car not washed? Automatic pro-rata credit. No money loss.
              </p>
            </motion.div>
          </motion.div>

          {/* Action CTAs */}
          <motion.div variants={fadeInUp} className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#plans"
              className="px-7 py-3.5 rounded-full bg-[#2DD4A0] hover:bg-[#25B88A] text-slate-950 font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-[#2DD4A0]/25 flex items-center gap-2 cursor-pointer"
            >
              <span>Compare Free &amp; Membership Plans</span>
              <ArrowRight className="w-4 h-4" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#you-get"
              className="px-7 py-3.5 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/15 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
            >
              See What YOU Get
            </motion.a>
          </motion.div>
        </motion.div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. DEDICATED "WHAT YOU GET" SECTION
      ───────────────────────────────────────────────────────────── */}
      <section id="you-get" className="py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-white/[0.08]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-3"
        >
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#2DD4A0] uppercase block">
            BUILT AROUND YOUR PEACE OF MIND
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white uppercase font-automotive-title">
            What <span className="text-[#2DD4A0]">YOU</span> Get as a Member
          </h2>
          <p className="text-sm text-slate-300">
            No more arguing with cleaners, checking wheels in the dark, or paying for washes that never happened.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* YOU Get 1: Satisfaction with Proof */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -6, borderColor: 'rgba(45, 212, 160, 0.4)' }}
            className="p-8 rounded-3xl bg-[#11161D] border border-white/[0.08] flex flex-col justify-between space-y-6 shadow-xl"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-[#2DD4A0] flex items-center justify-center">
                <Camera className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-black uppercase text-[#2DD4A0] tracking-wider">
                  01. SATISFACTION GUARANTEED
                </span>
                <h3 className="text-xl font-bold text-white">YOU Get Proof, Not Promises</h3>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Before you even pick up your car keys in the morning, a clear photo of your freshly cleaned car is in your phone. Audit confirmation is complete before 12 PM every day. You walk down to your car with total peace of mind.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-[11px] text-emerald-400 font-mono flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Timestamped daily photo in app</span>
            </div>
          </motion.div>

          {/* YOU Get 2: Backup Washer */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -6, borderColor: 'rgba(251, 191, 36, 0.4)' }}
            className="p-8 rounded-3xl bg-[#11161D] border border-white/[0.08] flex flex-col justify-between space-y-6 shadow-xl"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
                <Repeat className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-black uppercase text-amber-400 tracking-wider">
                  02. ZERO DISRUPTION
                </span>
                <h3 className="text-xl font-bold text-white">YOU Never Go Out with an Unwashed Car</h3>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Informal apartment cleaners disappear without notice when they fall sick or go to their village. Torque Care maintains active Standby Backup Washers for every society. If your primary washer is absent, a backup steps in automatically.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-[11px] text-amber-400 font-mono flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Active standby washer pool</span>
            </div>
          </motion.div>

          {/* YOU Get 3: Money Credit */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -6, borderColor: 'rgba(168, 85, 247, 0.4)' }}
            className="p-8 rounded-3xl bg-[#11161D] border border-white/[0.08] flex flex-col justify-between space-y-6 shadow-xl"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center">
                <DollarSign className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-black uppercase text-purple-400 tracking-wider">
                  03. NO MONEY LOSS
                </span>
                <h3 className="text-xl font-bold text-white">YOU Get Credited for Every Missed Wash</h3>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                If a wash is missed on our end, you don’t lose a rupee. Our platform automatically calculates the pro-rata credit and deducts it from your next month’s bill. Zero arguments, zero awkward talks. (Please note: in the event of a Natural Calamity, the service will be charged).
              </p>
            </div>
            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-[11px] text-purple-400 font-mono flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Automatic wallet credit deduction</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. THE REAL CONTRAST: STREET CLEANER VS TORQUE CARE
      ───────────────────────────────────────────────────────────── */}
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-white/[0.08]">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#2DD4A0] uppercase block">
            WHY SWITCH TO TORQUE CARE
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-white uppercase font-automotive-title">
            Your Old Cleaner vs. Torque Care Membership
          </h2>
          <p className="text-sm text-slate-300">
            See the difference between informal building washing and verified daily car care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Old Building Cleaner */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#11161D] border border-rose-500/20 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <span className="font-bold text-rose-400 text-sm">Typical Building Cleaner</span>
              <span className="w-6 h-6 rounded-full bg-rose-500/10 text-rose-400 text-xs flex items-center justify-center font-bold">✕</span>
            </div>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <span className="text-rose-400 font-bold shrink-0">✕</span>
                <span>Frequently skips days without telling you</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-rose-400 font-bold shrink-0">✕</span>
                <span>Charges full month even if he missed 6–8 washes</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-rose-400 font-bold shrink-0">✕</span>
                <span>Uses same dirty cloth for muddy tires and clean paint</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-rose-400 font-bold shrink-0">✕</span>
                <span>No proof: “I washed it sir, you must have checked late”</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-rose-400 font-bold shrink-0">✕</span>
                <span>Floods basement parking floors, violating society rules</span>
              </div>
            </div>
          </div>

          {/* Torque Care Member */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#11161D] via-[#101F1A] to-[#11161D] border-2 border-[#2DD4A0] shadow-[0_0_40px_rgba(45,212,160,0.12)] space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <span className="font-bold text-[#2DD4A0] text-sm">Torque Care Member Experience</span>
              <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-[#2DD4A0] text-xs flex items-center justify-center font-bold">✓</span>
            </div>
            <div className="space-y-3 text-xs text-white/90">
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#2DD4A0] shrink-0" />
                <span><strong>Backup Washer Guarantee:</strong> Cleaner sick? Standby cleaner deploys.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#2DD4A0] shrink-0" />
                <span><strong>Automatic Money Credit:</strong> Car not washed? Direct pro-rata credit.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#2DD4A0] shrink-0" />
                <span><strong>Microfibre Cloth</strong></span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#2DD4A0] shrink-0" />
                <span><strong>Daily Photo Proof &amp; Audit before 12 PM:</strong> Transparent every day.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. FREE TRACKER & TRANSPARENT MEMBERSHIP PLANS
      ───────────────────────────────────────────────────────────── */}
      <section id="plans" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#2DD4A0] uppercase block">
            FREE TRACKER &amp; MEMBERSHIP PRICING
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white uppercase font-automotive-title">
            Free Tracking vs. Full Membership
          </h2>
          <p className="text-sm text-slate-300">
            Start 100% free with your existing cleaner to log daily washes and eliminate month-end arguments — or choose a Torque Care Membership for verified washers, daily photo proof, 12 PM audits, backup coverage, and automatic money credits.
          </p>

          {/* Monthly / Quarterly Toggle */}
          <div className="pt-4 flex items-center justify-center">
            <div className="p-1 rounded-full bg-[#11161D] border border-white/10 flex items-center gap-1">
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer relative ${
                  billingCycle === 'monthly'
                    ? 'text-slate-950 font-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {billingCycle === 'monthly' && (
                  <motion.div
                    layoutId="activeCyclePill"
                    className="absolute inset-0 bg-[#2DD4A0] rounded-full shadow-md"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">Monthly Plan</span>
              </button>

              <button
                type="button"
                onClick={() => setBillingCycle('quarterly')}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 cursor-pointer relative ${
                  billingCycle === 'quarterly'
                    ? 'text-slate-950 font-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {billingCycle === 'quarterly' && (
                  <motion.div
                    layoutId="activeCyclePill"
                    className="absolute inset-0 bg-[#2DD4A0] rounded-full shadow-md"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">Quarterly (Save 10%)</span>
              </button>
            </div>
          </div>
        </div>

        {/* 4 Plans Grid: Free Version + 3 Membership Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {/* Plan 0: Individual Car Owner (Free Forever) */}
          <motion.div
            whileHover={{ y: -6, borderColor: 'rgba(255, 255, 255, 0.28)' }}
            transition={{ duration: 0.25 }}
            className="p-7 rounded-3xl bg-[#0F141B] border border-white/15 flex flex-col justify-between space-y-6 shadow-xl relative"
          >
            <div className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-[10px] font-mono font-bold uppercase tracking-wider backdrop-blur-md">
              100% Free • Own Cleaner
            </div>

            <div className="space-y-4 pt-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-300 font-bold">
                  Individual Owner
                </span>
                <CheckCircle2 className="w-5 h-5 text-slate-300" />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white">Daily Wash Tracking</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Everything you need to eliminate month-end arguments and track missed washes accurately.
                </p>
                <div className="text-[10px] text-slate-300 font-mono mt-1">
                  Use with your existing building cleaner
                </div>
              </div>

              <div className="pt-2">
                <div className="text-4xl font-extrabold text-white font-mono">₹0</div>
                <div className="text-xs text-slate-400 font-mono mt-1">
                  / forever free • no credit card required
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08] space-y-2.5 text-xs text-slate-300">
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2DD4A0] shrink-0 mt-0.5" />
                  <span>1-Tap daily Yes / No wash confirmation</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2DD4A0] shrink-0 mt-0.5" />
                  <span>Midnight auto-confirmation if unreviewed</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2DD4A0] shrink-0 mt-0.5" />
                  <span>Monthly calendar view with missed days logged</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2DD4A0] shrink-0 mt-0.5" />
                  <span>Multi-vehicle support for your family cars</span>
                </div>
                <div className="pt-2 border-t border-white/[0.06] space-y-2 text-slate-500">
                  <div className="flex items-start gap-2.5">
                    <X className="w-4 h-4 text-rose-400/70 shrink-0 mt-0.5" />
                    <span>No Torque Care washer or backup pool</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <X className="w-4 h-4 text-rose-400/70 shrink-0 mt-0.5" />
                    <span>No morning photo proof or 12 PM audit</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <X className="w-4 h-4 text-rose-400/70 shrink-0 mt-0.5" />
                    <span>No automatic missed-wash money credit</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="/auth/signup"
                className="w-full py-3.5 px-4 rounded-full bg-white hover:bg-slate-100 text-slate-950 font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-lg transition-colors"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Plan 1: Hatchback & Compact */}
          <motion.div
            whileHover={{ y: -6, borderColor: 'rgba(45, 212, 160, 0.4)' }}
            transition={{ duration: 0.25 }}
            className="p-7 rounded-3xl bg-[#11161D] border border-white/[0.08] flex flex-col justify-between space-y-6 shadow-xl relative"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#2DD4A0] font-bold">
                  Membership • Hatchback
                </span>
                <Car className="w-5 h-5 text-slate-400" />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white">{plans.hatchback.name}</h3>
                <p className="text-xs text-slate-400 mt-1">{plans.hatchback.subtitle}</p>
                <div className="text-[10px] text-[#2DD4A0] font-mono mt-1">
                  e.g. {plans.hatchback.examples}
                </div>
              </div>

              <div className="pt-2">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={billingCycle + 'hatchback'}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="text-4xl font-extrabold text-white font-mono"
                  >
                    {getPlanPrice('hatchback')}
                  </motion.div>
                </AnimatePresence>
                <div className="text-xs text-slate-400 font-mono mt-1">
                  {billingCycle === 'monthly' ? '/ month' : '/ quarter (~₹539/mo)'} • approx {plans.hatchback.dailyApprox}
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08] space-y-3 text-xs text-slate-300">
                {plans.hatchback.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#2DD4A0] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6">
              <motion.a
                whileTap={{ scale: 0.98 }}
                href="#reserve"
                onClick={() => setSelectedPlan('hatchback')}
                className="w-full py-3.5 px-4 rounded-full bg-white/5 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-wider text-center block border border-white/10 transition-colors cursor-pointer"
              >
                Select Hatchback Plan
              </motion.a>
            </div>
          </motion.div>

          {/* Plan 2: Sedan & Compact SUV (Most Popular) */}
          <motion.div
            whileHover={{ y: -8, borderColor: 'rgba(45, 212, 160, 0.9)' }}
            transition={{ duration: 0.25 }}
            className="p-7 rounded-3xl bg-gradient-to-b from-[#141d24] via-[#10201a] to-[#141d24] border-2 border-[#2DD4A0] shadow-[0_0_50px_rgba(45,212,160,0.2)] flex flex-col justify-between space-y-6 relative xl:-translate-y-2"
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#2DD4A0] text-slate-950 text-[10px] font-mono font-black uppercase tracking-wider shadow-md whitespace-nowrap">
              MOST POPULAR
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#2DD4A0] font-bold">
                  Membership • Sedan &amp; SUV
                </span>
                <Sparkles className="w-5 h-5 text-[#2DD4A0]" />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white">{plans.sedan.name}</h3>
                <p className="text-xs text-slate-300 mt-1">{plans.sedan.subtitle}</p>
                <div className="text-[10px] text-[#2DD4A0] font-mono mt-1">
                  e.g. {plans.sedan.examples}
                </div>
              </div>

              <div className="pt-2">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={billingCycle + 'sedan'}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="text-4xl font-extrabold text-[#2DD4A0] font-mono"
                  >
                    {getPlanPrice('sedan')}
                  </motion.div>
                </AnimatePresence>
                <div className="text-xs text-slate-400 font-mono mt-1">
                  {billingCycle === 'monthly' ? '/ month' : '/ quarter (~₹719/mo)'} • approx {plans.sedan.dailyApprox}
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08] space-y-3 text-xs text-slate-200">
                {plans.sedan.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#2DD4A0] shrink-0 mt-0.5" />
                    <span className={i === 0 ? 'font-bold text-white' : ''}>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6">
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#reserve"
                onClick={() => setSelectedPlan('sedan')}
                className="w-full py-4 px-5 rounded-full bg-[#2DD4A0] hover:bg-[#25B88A] text-slate-950 font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
              >
                <span>Select Sedan &amp; SUV</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </div>
          </motion.div>

          {/* Plan 3: Full-Size SUV & Premium */}
          <motion.div
            whileHover={{ y: -6, borderColor: 'rgba(45, 212, 160, 0.4)' }}
            transition={{ duration: 0.25 }}
            className="p-7 rounded-3xl bg-[#11161D] border border-white/[0.08] flex flex-col justify-between space-y-6 shadow-xl"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#2DD4A0] font-bold">
                  Membership • Full-Size
                </span>
                <ShieldCheck className="w-5 h-5 text-slate-400" />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white">{plans.suv.name}</h3>
                <p className="text-xs text-slate-400 mt-1">{plans.suv.subtitle}</p>
                <div className="text-[10px] text-[#2DD4A0] font-mono mt-1">
                  e.g. {plans.suv.examples}
                </div>
              </div>

              <div className="pt-2">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={billingCycle + 'suv'}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="text-4xl font-extrabold text-white font-mono"
                  >
                    {getPlanPrice('suv')}
                  </motion.div>
                </AnimatePresence>
                <div className="text-xs text-slate-400 font-mono mt-1">
                  {billingCycle === 'monthly' ? '/ month' : '/ quarter (~₹989/mo)'} • approx {plans.suv.dailyApprox}
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08] space-y-3 text-xs text-slate-300">
                {plans.suv.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#2DD4A0] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6">
              <motion.a
                whileTap={{ scale: 0.98 }}
                href="#reserve"
                onClick={() => setSelectedPlan('suv')}
                className="w-full py-3.5 px-4 rounded-full bg-white/5 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-wider text-center block border border-white/10 transition-colors cursor-pointer"
              >
                Select Full-Size SUV Plan
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Direct Side-by-Side Comparison: Free Version vs. Membership */}
        <div className="mt-16 rounded-3xl bg-[#11161D] border border-white/[0.08] overflow-hidden shadow-2xl">
          <div className="p-6 sm:p-8 border-b border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#2DD4A0]">
                SIDE-BY-SIDE DIFFERENCE
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                Free Tracking App vs. Torque Care Membership
              </h3>
            </div>
            <p className="text-xs text-slate-400 max-w-md">
              Use the Free version if you already trust your cleaner and just want accurate records. Choose Membership when you want Torque Care to run the entire morning wash end-to-end.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/[0.08] bg-white/[0.02]">
                  <th className="py-4 px-5 sm:px-6 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Feature
                  </th>
                  <th className="py-4 px-5 sm:px-6 font-bold text-white">
                    Free Tracking App <span className="font-mono text-xs text-slate-400 font-normal">(₹0)</span>
                  </th>
                  <th className="py-4 px-5 sm:px-6 font-bold text-[#2DD4A0]">
                    Torque Care Membership <span className="font-mono text-xs text-[#2DD4A0]/80 font-normal">(From ₹599/mo)</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {[
                  {
                    feature: 'Who washes your car',
                    free: 'Your existing building cleaner',
                    member: 'Verified, trained Torque Care washer',
                    freeOk: true,
                  },
                  {
                    feature: '1-Tap Yes / No daily tracking',
                    free: 'Included forever free',
                    member: 'Included + automated morning status',
                    freeOk: true,
                  },
                  {
                    feature: 'Midnight auto-confirmation & calendar',
                    free: 'Included with missed-day log',
                    member: 'Included with full audit history',
                    freeOk: true,
                  },
                  {
                    feature: 'Multi-vehicle household support',
                    free: 'Track all family cars free',
                    member: 'Per-car care & parking bay tracking',
                    freeOk: true,
                  },
                  {
                    feature: 'Daily Morning Photo Proof',
                    free: 'Not included',
                    member: 'Timestamped photo every morning',
                    freeOk: false,
                  },
                  {
                    feature: 'Verified Audit Before 12 PM',
                    free: 'Self-logged only',
                    member: 'Confirmed before noon every day',
                    freeOk: false,
                  },
                  {
                    feature: 'Backup Washer Guarantee',
                    free: 'Missed if your cleaner is on leave',
                    member: 'Standby washer deployed automatically',
                    freeOk: false,
                  },
                  {
                    feature: 'Automatic Missed-Wash Money Credit',
                    free: 'Settle manually at month-end',
                    member: 'Instant pro-rata credit on next bill',
                    freeOk: false,
                  },
                  {
                    feature: 'Microfibre & RWA parking compliance',
                    free: 'Depends on your cleaner',
                    member: 'Scratch-free microfibre, zero flooding',
                    freeOk: false,
                  },
                ].map((row) => (
                  <tr key={row.feature} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-5 sm:px-6 font-semibold text-white">
                      {row.feature}
                    </td>
                    <td className="py-3.5 px-5 sm:px-6 text-slate-300">
                      <span className="inline-flex items-center gap-2">
                        {row.freeOk ? (
                          <Check className="w-4 h-4 text-[#2DD4A0] shrink-0" />
                        ) : (
                          <X className="w-4 h-4 text-rose-400/80 shrink-0" />
                        )}
                        <span className={row.freeOk ? 'text-slate-200' : 'text-slate-500'}>{row.free}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-5 sm:px-6 text-white">
                      <span className="inline-flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#2DD4A0] shrink-0" />
                        <span>{row.member}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. SOCIETY RESERVATION FORM
      ───────────────────────────────────────────────────────────── */}
      <section id="reserve" className="py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-white/[0.08]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-black uppercase tracking-wider text-[#2DD4A0]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>EASY ACTIVATION</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight uppercase font-automotive-title text-white">
              Activate Torque Care in Your Apartment Society
            </h2>

            <p className="text-sm text-slate-300 leading-relaxed font-normal">
              Enter your society details and car model. Our local Service Partner will check active cleaner routes in your building and confirm your start date.
            </p>

            <div className="space-y-3 pt-2 text-xs text-slate-300">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#2DD4A0] shrink-0" />
                <span>Zero advance deposit • Dedicated morning daily rounds</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#2DD4A0] shrink-0" />
                <span>Trained background-verified cleaners with society gate passes</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#2DD4A0] shrink-0" />
                <span>Responsible cleaning compliant with society parking &amp; RWA rules</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#11161D] border border-white/[0.08] flex items-center justify-between mt-4">
              <div>
                <div className="text-xs font-bold text-white">Already have your own cleaner?</div>
                <div className="text-[11px] text-slate-400">Use our 100% Free Daily Tracking App</div>
              </div>
              <Link
                href="/auth/signup"
                className="px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-white border border-white/10 transition-colors"
              >
                Free Tracker
              </Link>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7 bg-[#11161D] border border-white/[0.08] rounded-3xl p-7 sm:p-9 backdrop-blur-xl shadow-2xl">
            {formSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-[#2DD4A0] border border-emerald-500/40 flex items-center justify-center mx-auto shadow-lg">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-white font-automotive-title uppercase">
                  Reservation Received!
                </h3>
                <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="text-white font-bold">{ownerName}</span>. Your request for{' '}
                  <span className="text-[#2DD4A0] font-semibold">{societyName}</span> has been assigned to your society's Service Partner.
                  We will contact you on <span className="text-white font-mono">{ownerPhone}</span> within 2 hours to confirm your cleaner's morning schedule.
                </p>
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setFormSubmitted(false);
                      setOwnerName('');
                      setOwnerPhone('');
                      setSocietyName('');
                      setFlatNumber('');
                      setCarModel('');
                    }}
                    className="px-6 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-white transition-all cursor-pointer"
                  >
                    Add Another Vehicle
                  </button>
                </div>
              </motion.div>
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
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      placeholder="e.g. Ramesh Kumar"
                      className="w-full bg-[#0A0D12] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs font-medium text-white placeholder:text-slate-600 focus:outline-hidden focus:border-[#2DD4A0] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={ownerPhone}
                      onChange={(e) => setOwnerPhone(e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full bg-[#0A0D12] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs font-medium text-white placeholder:text-slate-600 focus:outline-hidden focus:border-[#2DD4A0] transition-colors font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                      Apartment Society Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={societyName}
                      onChange={(e) => setSocietyName(e.target.value)}
                      placeholder="e.g. Prestige Lakeside, Sobha Dream Acres, DLF"
                      className="w-full bg-[#0A0D12] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs font-medium text-white placeholder:text-slate-600 focus:outline-hidden focus:border-[#2DD4A0] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                      Flat / Tower &amp; Parking Slot
                    </label>
                    <input
                      type="text"
                      value={flatNumber}
                      onChange={(e) => setFlatNumber(e.target.value)}
                      placeholder="e.g. Tower B, Flat 402 (Slot B-18)"
                      className="w-full bg-[#0A0D12] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs font-medium text-white placeholder:text-slate-600 focus:outline-hidden focus:border-[#2DD4A0] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                      Car Model *
                    </label>
                    <input
                      type="text"
                      required
                      value={carModel}
                      onChange={(e) => setCarModel(e.target.value)}
                      placeholder="e.g. Maruti Swift / Creta / Nexon / City"
                      className="w-full bg-[#0A0D12] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs font-medium text-white placeholder:text-slate-600 focus:outline-hidden focus:border-[#2DD4A0] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                      Select Your Plan
                    </label>
                    <select
                      value={selectedPlan}
                      onChange={(e) => setSelectedPlan(e.target.value)}
                      className="w-full bg-[#0A0D12] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs font-medium text-white focus:outline-hidden focus:border-[#2DD4A0] transition-colors cursor-pointer"
                    >
                      <option value="hatchback">Hatchback &amp; Compact (₹599/mo)</option>
                      <option value="sedan">Sedan &amp; Compact SUV (₹799/mo - Popular)</option>
                      <option value="suv">Full-Size SUV &amp; Premium (₹1,099/mo)</option>
                    </select>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  type="submit"
                  className="w-full py-4 rounded-full bg-[#2DD4A0] hover:bg-[#25B88A] text-slate-950 font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-[#2DD4A0]/25 flex items-center justify-center gap-2 cursor-pointer mt-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-slate-950" />
                  <span>Activate Membership for My Society</span>
                </motion.button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. COMMON QUESTIONS (FAQ)
      ───────────────────────────────────────────────────────────── */}
      <section className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 space-y-3">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#2DD4A0] uppercase block">
            EVERYTHING YOU NEED TO KNOW
          </span>
          <h2 className="text-3xl font-bold tracking-tight uppercase font-automotive-title text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {[
            {
              q: 'Is the daily car wash tracking app really free for car owners?',
              a: 'Yes, 100% free forever. You can log daily Yes / No washes, mark missed days, view your monthly attendance calendar, and track multiple family vehicles without paying a single rupee or entering credit card/bank details.',
            },
            {
              q: 'Does my existing cleaner need to install a special app for the free version?',
              a: 'No! You can use Torque Care as your own personal tracker. With the Free Daily Wash Tracking plan, your existing cleaner doesn’t need to install anything.',
            },
            {
              q: 'What is the main difference between the Free tracker and Torque Care Membership?',
              a: 'The Free version gives you 1-tap wash tracking and attendance records with your own cleaner. Torque Care Membership assigns a trained, background-verified Torque Care washer to your society with daily morning photo proof, audit confirmation before 12 PM, standby backup washers when someone is on leave, and automatic pro-rata money credits.',
            },
            {
              q: 'How does the Backup Washer guarantee work if my regular washer is absent?',
              a: 'Every society cluster has standby backup washers managed by the Torque Care Service Partner. If your assigned washer falls sick or takes emergency leave, the backup cleaner is automatically dispatched to cover your car. You never step out to an unwashed vehicle.',
            },
            {
              q: 'When do I get the photo proof and audit report?',
              a: 'Your washer takes a timestamped photo right as the wash finishes in the morning. The photo is delivered to your app/WhatsApp, and the full audit confirmation is closed before 12 PM every day.',
            },
            {
              q: 'What happens if my car wasn’t washed?',
              a: 'You get an immediate automatic pro-rata credit deducted directly from your next month’s bill. No wash = no pay. You never lose a single rupee or have to calculate deductions manually. However, in the event of a Natural Calamity, the service will be charged.',
            },
            {
              q: 'I own a Maruti / Tata / Hyundai car. Is this service right for me?',
              a: 'Absolutely! Torque Care is built for everyone who takes pride in keeping their car clean and well-maintained. Whether it’s your first car or your family SUV, we give every vehicle the exact same high-standard care.',
            },
            {
              q: 'How does Torque Care ensure basement parking rules are respected?',
              a: 'Our washers clean carefully using microfibre cloths without running hose pipes or flooding parking floors, keeping basement areas clean and fully compliant with society RWA regulations.',
            },
            {
              q: 'Can I pause my membership when I go out of town or on vacation?',
              a: 'No, you cannot pause the membership. The washer is going on their daily rounds at your apartment society; if you or your car are not there, it is not the washer’s fault.',
            },
          ].map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="rounded-2xl bg-[#11161D] border border-white/[0.08] overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-sm font-bold text-white">{faq.q}</span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-colors ${
                        isOpen ? 'text-[#2DD4A0]' : 'text-slate-400'
                      }`}
                    />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-1 text-xs text-slate-300 leading-relaxed border-t border-white/[0.05]">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          7. FOOTER
      ───────────────────────────────────────────────────────────── */}
      <footer className="pt-16 text-center text-xs text-slate-500 border-t border-white/[0.08] space-y-3">
        <div className="flex items-center justify-center gap-2">
          <TorqueLogo emblemSize={24} />
          <span className="font-mono text-[11px] text-[#2DD4A0] tracking-wider uppercase">
            Torque Care • Your Car. Always Cared For.
          </span>
        </div>
        <p className="text-[11px] text-slate-500 max-w-md mx-auto">
          Daily photo proof, backup washers, and honest billing for car owners in residential societies.
        </p>
      </footer>
    </div>
  );
}
