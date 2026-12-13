'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  UserPlus,
  BadgeCheck,
  Layers,
  Wallet,
  CheckCircle2,
  Camera,
  Clock,
  ShieldAlert,
  Car,
  AlertTriangle,
} from 'lucide-react';
import { PARTNER_APP_SCREENS } from './partnerData';

const HOW_IT_WORKS_STEPS = [
  {
    num: '1',
    title: 'Get onboarded with us as a fleet partner',
    desc: 'Register your operating territory, complete partner verification, and activate your Torque Care fleet partner console.',
    icon: UserPlus,
  },
  {
    num: '2',
    title: 'Hire and onboard Car Care partners',
    desc: 'Recruit dependable morning Car Care partners, complete their KYC and onboarding checks, and assign them to residential bays.',
    icon: BadgeCheck,
  },
  {
    num: '3',
    title: 'Car Care partners complete everyday tasks on Torque Care',
    desc: 'Car Care partners follow their assigned daily queues, log every wash on Torque Care, and submit before-and-after photo proof.',
    icon: Layers,
  },
  {
    num: '4',
    title: 'Fleet Partners releases everyday payouts to Car Care partners',
    desc: 'Review completed tasks across your fleet and release transparent everyday payouts reliably to your Car Care partners.',
    icon: Wallet,
  },
];

export default function HowItWorksAndPreview() {
  const prefersReducedMotion = useReducedMotion();
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);
  const currentScreen = PARTNER_APP_SCREENS[activeScreenIdx];

  const toneBadgeClass = (tone: 'green' | 'amber' | 'red' | 'slate') => {
    switch (tone) {
      case 'green':
        return 'bg-[#1F8A5B]/20 text-emerald-300 border-[#1F8A5B]/40';
      case 'amber':
        return 'bg-[#B7791F]/20 text-amber-300 border-[#B7791F]/40';
      case 'red':
        return 'bg-[#E33B45]/20 text-rose-300 border-[#E33B45]/40';
      default:
        return 'bg-white/10 text-slate-300 border-white/15';
    }
  };

  return (
    <>
      {/* 03 · HOW IT WORKS (DEEP NAVY #090D18) */}
      <section
        id="how-it-works"
        className="bg-[#090D18] text-white py-20 border-t border-white/10 scroll-mt-16"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-3">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#E33B45]">
              03 · Fleet Onboarding &amp; Operations
            </span>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-tight leading-tight">
              How Fleet program works?
            </h2>
            <p className="text-[16px] text-slate-300 leading-relaxed">
              Four clear steps from fleet partner onboarding to daily execution and Car Care partner payouts.
            </p>
          </div>

          <div className="relative">
            {/* Desktop connecting progress track */}
            <div className="hidden lg:block absolute top-8 left-10 right-10 h-0.5 bg-white/10" aria-hidden="true">
              <div className="h-full w-full bg-gradient-to-r from-[#E33B45] via-[#1F8A5B] to-[#E33B45]/40 opacity-60" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative">
              {HOW_IT_WORKS_STEPS.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.num}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.55,
                      delay: prefersReducedMotion ? 0 : idx * 0.1,
                    }}
                    className="rounded-[20px] bg-[#0E1422] border border-white/10 p-6 space-y-4 shadow-lg"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-2xl bg-[#E33B45]/15 border border-[#E33B45]/35 text-[#E33B45] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono font-bold text-[#E33B45]">
                        Step {step.num}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white">{step.title}</h3>
                    <p className="text-[14px] text-slate-300 leading-[1.55]">{step.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 04 · PARTNER APP PREVIEW (SURFACE #0E1422 — HONESTLY LABELLED PREVIEW) */}
      <section
        id="app-preview"
        className="bg-[#0E1422] text-white py-20 border-t border-white/10 scroll-mt-16"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Selector List */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  <Clock className="w-3.5 h-3.5 text-[#B7791F]" />
                  <span>04 · Preview of the partner app</span>
                </div>
                <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-tight leading-tight">
                  See your daily workflow before you apply
                </h2>
                <p className="text-[16px] text-slate-300 leading-relaxed">
                  Click any workflow module below to inspect how tasks, schedules, photo proof and itemized earnings work together.
                </p>
              </div>

              <div className="space-y-2" role="tablist" aria-label="Partner app workflow screens">
                {PARTNER_APP_SCREENS.map((screen, idx) => {
                  const isActive = idx === activeScreenIdx;
                  return (
                    <button
                      key={screen.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveScreenIdx(idx)}
                      className={`w-full text-left px-4 py-3.5 rounded-[16px] border transition-all min-h-[48px] flex items-center justify-between gap-3 cursor-pointer ${
                        isActive
                          ? 'bg-[#090D18] border-[#E33B45] text-white shadow-md'
                          : 'bg-white/[0.02] border-white/10 text-slate-300 hover:bg-white/[0.05] hover:text-white'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-bold flex items-center gap-2">
                          <span className={`font-mono text-xs ${isActive ? 'text-[#E33B45]' : 'text-slate-400'}`}>
                            0{idx + 1}
                          </span>
                          <span>{screen.label}</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">{screen.summary}</p>
                      </div>
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          isActive ? 'bg-[#E33B45]' : 'bg-white/20'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-slate-400 border-l-2 border-[#E33B45] pl-3 leading-relaxed">
                Preview notice: Illustrative screens show planned Phase 3 partner app capabilities. Specific app screens activate progressively per launch roadmap rather than all at initial onboarding.
              </p>
            </div>

            {/* Right Interactive Phone Mockup */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="w-full max-w-[380px] rounded-[36px] bg-[#090D18] border-[6px] border-slate-700/80 p-4 shadow-2xl space-y-4">
                {/* Phone Status Bar & Banner */}
                <div className="flex items-center justify-between px-2 pt-1 text-[11px] font-mono text-slate-400">
                  <span>06:12 AM</span>
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 font-sans font-bold text-[10px]">
                    Preview of the partner app
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentScreen.id}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
                    className="rounded-[24px] bg-[#0E1422] border border-white/10 p-4 space-y-4 min-h-[380px] flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-2 border-b border-white/10 pb-3">
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-[#E33B45] font-bold">
                            {currentScreen.label}
                          </span>
                          <h3 className="text-base font-extrabold text-white mt-0.5">
                            {currentScreen.title}
                          </h3>
                          <p className="text-[11px] text-slate-400">{currentScreen.subtitle}</p>
                        </div>
                        <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                          {currentScreen.id === 'proof' ? (
                            <Camera className="w-4 h-4 text-[#1F8A5B]" />
                          ) : currentScreen.id === 'complaints' ? (
                            <AlertTriangle className="w-4 h-4 text-[#B7791F]" />
                          ) : currentScreen.id === 'earnings' ? (
                            <Wallet className="w-4 h-4 text-[#1F8A5B]" />
                          ) : currentScreen.id === 'status' ? (
                            <ShieldAlert className="w-4 h-4 text-[#E33B45]" />
                          ) : (
                            <Car className="w-4 h-4 text-slate-200" />
                          )}
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        {currentScreen.items.map((item) => (
                          <div
                            key={item.primary}
                            className="p-3.5 rounded-[16px] bg-[#090D18]/90 border border-white/10 space-y-1.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-white leading-snug">
                                {item.primary}
                              </span>
                              <span
                                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 tabular-nums ${toneBadgeClass(
                                  item.tone
                                )}`}
                              >
                                {item.badge}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-400 leading-relaxed">
                              {item.secondary}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#1F8A5B]" />
                        <span>Screen {activeScreenIdx + 1} of {PARTNER_APP_SCREENS.length}</span>
                      </span>
                      <span className="font-mono text-[10px] text-slate-500">Torque Partner UI</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
