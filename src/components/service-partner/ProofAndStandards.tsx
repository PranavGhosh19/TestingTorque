'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Camera,
  CheckCircle2,
  ShieldCheck,
  AlertTriangle,
  Sliders,
} from 'lucide-react';
import {
  PROOF_WORKFLOW_STEPS,
  EXCEPTION_SCENARIOS,
  STATUS_DEFINITIONS,
  QUALITY_SCORE_SIGNALS,
  LISTED_DEDUCTIONS_TABLE,
  ESCALATION_LADDER,
} from './partnerData';

export default function ProofAndStandards() {
  const [sliderPosition, setSliderPosition] = useState(52);

  const statusPillStyle = (tone: 'green' | 'amber' | 'red' | 'slate') => {
    switch (tone) {
      case 'green':
        return 'bg-[#1F8A5B]/15 text-[#1F8A5B] border-[#1F8A5B]/30';
      case 'amber':
        return 'bg-[#B7791F]/15 text-[#8A5A12] border-[#B7791F]/30';
      case 'red':
        return 'bg-[#E33B45]/15 text-[#B8252E] border-[#E33B45]/30';
      default:
        return 'bg-slate-200 text-[#141A2B] border-slate-300';
    }
  };

  return (
    <section
      id="proof"
      className="bg-[#E8ECF2] text-[#141A2B] py-20 border-t border-slate-300/60 scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Heading + Before/After Comparison Slider */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#E33B45]">
                05 · Proof-Based Delivery & Standards
              </span>
              <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-tight leading-tight text-[#090D18]">
                Record completed work with verifiable evidence
              </h2>
              <p className="text-[16px] text-[#141A2B] leading-[1.6]">
                A structured 5-step workflow links every job, timestamped photo pair and exception log so disputes rely on clear evidence rather than opinion.
              </p>
            </div>

            {/* 5-step vertical proof flow */}
            <div className="space-y-2.5">
              {PROOF_WORKFLOW_STEPS.map((item, idx) => (
                <div
                  key={item.step}
                  className="p-4 rounded-[16px] bg-white border border-slate-300/80 shadow-xs flex items-start gap-3.5"
                >
                  <div className="w-7 h-7 rounded-lg bg-[#090D18] text-white text-xs font-mono font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#090D18]">{item.step.replace(/^\d+\.\s*/, '')}</div>
                    <p className="text-sm text-[#5A6478] leading-snug mt-0.5">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-[16px] bg-white border-l-4 border-[#1F8A5B] shadow-xs space-y-1.5">
              <div className="text-sm font-extrabold text-[#090D18] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#1F8A5B]" />
                <span>Evidence quality matters</span>
              </div>
              <p className="text-sm text-[#141A2B] leading-relaxed">
                A photograph alone does not prove service quality. Each robust record combines the vehicle assignment, timestamp, partner ID, before-and-after angles, completion status and exception history. Unclear or reused images are rejected with an explicit reason.
              </p>
            </div>
          </div>

          {/* Interactive Before / After Photo Comparison Slider */}
          <div className="lg:col-span-6 space-y-4">
            <div className="rounded-[20px] bg-white p-4 sm:p-5 border border-slate-300/80 shadow-sm space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#090D18]">
                  <Camera className="w-4 h-4 text-[#E33B45]" />
                  <span>Interactive Evidence Comparison</span>
                </div>
                <span className="text-[11px] font-mono font-semibold text-[#5A6478] tabular-nums">
                  After reveal: {sliderPosition}%
                </span>
              </div>

              <div className="relative w-full aspect-[4/3] rounded-[16px] overflow-hidden bg-[#090D18] select-none border border-slate-200">
                {/* Base Before Image */}
                <Image
                  src="/images/honda_city_before.jpg"
                  alt="Vehicle condition before cleaning service"
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />

                {/* Clipped After Image */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                >
                  <Image
                    src="/images/honda_city_after.jpg"
                    alt="Vehicle condition after completed cleaning service"
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover"
                  />
                </div>

                {/* Divider Line */}
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg pointer-events-none"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#E33B45] text-white border-2 border-white flex items-center justify-center shadow-md">
                    <Sliders className="w-4 h-4" />
                  </div>
                </div>

                {/* Corner Labels */}
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#090D18]/85 text-white text-[11px] font-bold">
                  After Photo
                </span>
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#090D18]/85 text-white text-[11px] font-bold">
                  Before Photo
                </span>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="before-after-slider"
                  className="text-xs font-semibold text-[#5A6478] flex items-center justify-between"
                >
                  <span>Drag slider to compare Before vs. After evidence</span>
                  <span className="font-mono text-[#090D18]">0% – 100%</span>
                </label>
                <input
                  id="before-after-slider"
                  type="range"
                  min={0}
                  max={100}
                  value={sliderPosition}
                  onChange={(e) => setSliderPosition(Number(e.target.value))}
                  className="w-full accent-[#E33B45] h-2 bg-slate-200 rounded-lg cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Status Definitions & Key Exceptions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Status Definitions Table */}
          <div className="rounded-[20px] bg-white border border-slate-300/80 p-6 sm:p-7 shadow-xs space-y-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#E33B45]">
                Unambiguous Task States
              </span>
              <h3 className="text-xl font-extrabold text-[#090D18] mt-0.5">
                Every scheduled service ends in a clear state
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase text-[#5A6478]">
                    <th className="py-2.5 pr-3 font-bold">State</th>
                    <th className="py-2.5 pr-3 font-bold">Meaning</th>
                    <th className="py-2.5 font-bold">Pays out?</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {STATUS_DEFINITIONS.map((row) => (
                    <tr key={row.state}>
                      <td className="py-3 pr-3 align-top">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold border ${statusPillStyle(row.tone)}`}>
                          {row.state}
                        </span>
                      </td>
                      <td className="py-3 pr-3 text-[#141A2B]">{row.meaning}</td>
                      <td className="py-3 font-semibold text-[#090D18]">{row.paysOut}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Key Exception Scenarios */}
          <div className="rounded-[20px] bg-white border border-slate-300/80 p-6 sm:p-7 shadow-xs space-y-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#B7791F]">
                Exception Handling
              </span>
              <h3 className="text-xl font-extrabold text-[#090D18] mt-0.5">
                How missed, blocked &amp; rejected cases work
              </h3>
            </div>
            <div className="space-y-2.5">
              {EXCEPTION_SCENARIOS.map((exc) => (
                <div
                  key={exc.scenario}
                  className="p-3.5 rounded-[14px] bg-[#E8ECF2]/70 border border-slate-200 flex items-start justify-between gap-3"
                >
                  <div className="space-y-0.5">
                    <div className="text-sm font-bold text-[#090D18] flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-[#B7791F] shrink-0" />
                      <span>{exc.scenario}</span>
                    </div>
                    <p className="text-xs text-[#141A2B]">{exc.response}</p>
                  </div>
                  <span className="text-[11px] font-bold text-[#5A6478] bg-white px-2.5 py-1 rounded-lg border border-slate-200 shrink-0">
                    {exc.owner}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quality Scoring, Transparent Deductions & Escalation Ladder */}
        <div id="standards" className="space-y-8 scroll-mt-20">
          <div className="max-w-3xl space-y-2">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#E33B45]">
              Partner Quality, Risk &amp; Fairness
            </span>
            <h2 className="text-[28px] sm:text-[32px] font-extrabold tracking-tight text-[#090D18]">
              Clear quality signals, zero silent deductions
            </h2>
            <p className="text-[16px] text-[#141A2B] leading-relaxed">
              Partners can view their quality score, understand every listed ledger adjustment, and appeal verification disagreements to a human reviewer.
            </p>
          </div>

          {/* Quality Signals + Escalation Ladder */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-[20px] bg-white border border-slate-300/80 p-6 space-y-4 shadow-xs">
              <h3 className="text-lg font-extrabold text-[#090D18]">
                Quality Score Signals (Conceptual Framework)
              </h3>
              <div className="divide-y divide-slate-100">
                {QUALITY_SCORE_SIGNALS.map((sig) => (
                  <div key={sig.signal} className="py-3 first:pt-0 last:pb-0 space-y-1">
                    <div className="text-sm font-bold text-[#090D18]">{sig.signal}</div>
                    <p className="text-xs text-[#141A2B]">{sig.measures}</p>
                    <p className="text-xs font-semibold text-[#1F8A5B]">{sig.use}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[20px] bg-white border border-slate-300/80 p-6 space-y-4 shadow-xs">
              <h3 className="text-lg font-extrabold text-[#090D18]">
                Escalation Ladder for Repeated Issues
              </h3>
              <div className="space-y-2.5">
                {ESCALATION_LADDER.map((lvl) => (
                  <div key={lvl.level} className="p-3.5 rounded-[14px] bg-[#E8ECF2]/60 border border-slate-200 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#090D18]">{lvl.level}</span>
                      <span className="text-xs font-medium text-[#5A6478]">{lvl.trigger}</span>
                    </div>
                    <p className="text-xs text-[#141A2B]">{lvl.response}</p>
                  </div>
                ))}
              </div>
              <div className="p-3.5 rounded-[14px] bg-[#1F8A5B]/10 border border-[#1F8A5B]/30 text-xs text-[#141A2B] flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#1F8A5B] shrink-0 mt-0.5" />
                <span>
                  <strong>Fairness principle:</strong> Dispute SLAs acknowledge within 1 working day, manual human review applies on photo disagreements, and nothing is deducted outside the published table below.
                </span>
              </div>
            </div>
          </div>

          {/* Listed Deductions Table */}
          <div className="rounded-[20px] bg-white border border-slate-300/80 p-6 shadow-xs space-y-4">
            <h3 className="text-lg font-extrabold text-[#090D18]">
              Published Deductions &amp; Appeal Schedule (Illustrative Structure)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase text-[#5A6478]">
                    <th className="py-2.5 pr-4 font-bold">Deduction Type</th>
                    <th className="py-2.5 pr-4 font-bold">Trigger</th>
                    <th className="py-2.5 pr-4 font-bold">Rule / Formula</th>
                    <th className="py-2.5 font-bold">Appeal Route</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {LISTED_DEDUCTIONS_TABLE.map((row) => (
                    <tr key={row.type}>
                      <td className="py-3 pr-4 font-bold text-[#090D18] align-top">{row.type}</td>
                      <td className="py-3 pr-4 text-[#141A2B] align-top">{row.trigger}</td>
                      <td className="py-3 pr-4 text-[#B8252E] font-medium align-top">{row.formula}</td>
                      <td className="py-3 text-[#1F8A5B] font-medium align-top">{row.appeal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
