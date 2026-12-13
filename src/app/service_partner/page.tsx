'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { LogIn, Calculator } from 'lucide-react';
import TorqueLogo from '@/components/brand/TorqueLogo';
import HeroAndOpportunity from '@/components/service-partner/HeroAndOpportunity';
import HowItWorksAndPreview from '@/components/service-partner/HowItWorksAndPreview';
import ProofAndStandards from '@/components/service-partner/ProofAndStandards';
import EarningsCalculator from '@/components/service-partner/EarningsCalculator';
import BenefitsEligibilityFaqForm from '@/components/service-partner/BenefitsEligibilityFaqForm';
import { type PartnerLanguage, UI_COPY } from '@/components/service-partner/partnerData';

export default function ServicePartnerPage() {
  const [lang, setLang] = useState<PartnerLanguage>('en');
  const copy = UI_COPY[lang];

  return (
    <div className="min-h-screen bg-[#090D18] text-white selection:bg-[#E33B45] selection:text-white font-sans">
      {/* Dedicated Sticky Service Partner Navigation Bar */}
      <nav
        aria-label="Service Partner navigation"
        className="sticky top-0 z-50 w-full bg-[#090D18]/95 backdrop-blur-xl border-b border-white/10 px-4 sm:px-6 lg:px-8 py-3"
      >
        <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="hover:opacity-95 transition-opacity">
              <TorqueLogo emblemSize={34} />
            </Link>
            <div className="h-5 w-px bg-white/15 hidden sm:block" />
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E33B45]/15 border border-[#E33B45]/35 text-[10px] font-bold uppercase tracking-wider text-white">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E33B45]" />
              <span>Service Partner</span>
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-6 text-xs font-semibold text-slate-300">
            <a href="#benefits" className="hover:text-white transition-colors">
              Benefits
            </a>
            <a href="#how-it-works" className="hover:text-white transition-colors">
              How It Works
            </a>
            <a href="#app-preview" className="hover:text-white transition-colors">
              App Preview
            </a>
            <a
              href="#calculator"
              className="hover:text-white transition-colors flex items-center gap-1 text-white"
            >
              <Calculator className="w-3.5 h-3.5 text-[#E33B45]" />
              <span>Calculator</span>
            </a>
            <a href="#faqs" className="hover:text-white transition-colors">
              FAQs
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'en' ? 'hi' : 'en'))}
              aria-label={`Switch language to ${lang === 'en' ? 'Hindi' : 'English'}`}
              className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold text-slate-200 transition-colors cursor-pointer"
            >
              {copy.languageLabel}
            </button>

            <Link
              href="/service_partner/login"
              className="hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 text-xs font-bold transition-colors"
            >
              <LogIn className="w-3.5 h-3.5 text-[#E33B45]" />
              <span>{copy.partnerLogin}</span>
            </Link>

            <a
              href="#register"
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-1.5 rounded-xl bg-[#E33B45] hover:bg-[#cc2f39] text-white text-xs font-bold transition-colors shadow-md"
            >
              <span>{copy.primaryCta}</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Ten-Section Blueprint Architecture */}
      <main>
        {/* 01 · Hero + 02 · Opportunity & Ecosystem */}
        <HeroAndOpportunity lang={lang} />

        {/* 03 · How It Works + 04 · Partner App Preview */}
        <HowItWorksAndPreview />

        {/* 05 · Proof-Based Delivery, Exceptions & Standards */}
        <ProofAndStandards />

        {/* 06 · Scenario-Based Full-Cost Earnings Calculator */}
        <EarningsCalculator estimateNotice={copy.estimateNotice} />

        {/* 07 · Benefits, 08 · Eligibility, 09 · FAQs & 10 · Registration */}
        <BenefitsEligibilityFaqForm lang={lang} />
      </main>
    </div>
  );
}
