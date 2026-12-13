'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BadgePercent,
  Phone,
  Wallet,
} from 'lucide-react';
import {
  type PartnerLanguage,
  UI_COPY,
} from './partnerData';

const FLEET_PARTNER_BENEFITS = [
  {
    title: 'Zero onboarding fees',
    description:
      'Register and start building your car care fleet on Torque Care with zero upfront onboarding or platform setup fees.',
    icon: BadgePercent,
  },
  {
    title: '24x7 human support',
    description:
      'Direct round-the-clock human operations support to help resolve escalations, route questions, and onboarding issues quickly.',
    icon: Phone,
  },
  {
    title: 'Weekly fleet payout',
    description:
      'Predictable weekly fleet settlements calculated cleanly against completed, verified car care services.',
    icon: Wallet,
  },
];

export default function HeroAndOpportunity({ lang }: { lang: PartnerLanguage }) {
  const prefersReducedMotion = useReducedMotion();
  const copy = UI_COPY[lang];

  return (
    <>
      {/* 01 · HERO SECTION (CLEAN FULL-BLEED BACKGROUND + HEADLINE + JOIN NOW CTA) */}
      <section
        id="hero"
        className="relative bg-[#090D18] text-white overflow-hidden min-h-[540px] sm:min-h-[620px] flex items-center py-20 sm:py-28"
      >
        {/* Background Service Partner team imagery */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <Image
            src="/images/service_partner_hero.jpg"
            alt="Torque Care Service Partner team"
            fill
            preload
            quality={100}
            unoptimized
            sizes="100vw"
            className="object-cover object-[64%_center] opacity-100 brightness-100"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090D18]/30 to-[#090D18]/25" />
        </div>

        <div className="relative w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-6">
            <motion.h1
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.7 }}
              className="text-[36px] sm:text-[52px] lg:text-[60px] font-extrabold tracking-tight leading-[1.08] text-white whitespace-pre-line drop-shadow-md"
            >
              {copy.heroTitle}
            </motion.h1>

            <p className="text-[16px] sm:text-[18px] text-white max-w-xl leading-[1.6] drop-shadow-sm">
              {copy.heroSupport}
            </p>

            <div className="pt-2">
              <a
                href="#register"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3.5 rounded-[16px] bg-[#E33B45] hover:bg-[#cc2f39] text-white font-bold text-sm sm:text-base transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white shadow-lg"
              >
                <span>{copy.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 02 · FLEET PARTNER BENEFITS (LIGHT SURFACE #E8ECF2, BODY #141A2B) */}
      <section
        id="benefits"
        className="bg-[#E8ECF2] text-[#141A2B] py-20 border-t border-slate-300/60 scroll-mt-16"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#E33B45]">
              02 · Why Join
            </span>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-tight leading-tight text-[#090D18]">
              Fleet partner benefits
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FLEET_PARTNER_BENEFITS.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.5,
                    delay: prefersReducedMotion ? 0 : idx * 0.08,
                  }}
                  className="rounded-[20px] bg-white border border-slate-300/80 p-7 shadow-xs space-y-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#E33B45]/10 border border-[#E33B45]/25 text-[#E33B45] flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-extrabold text-[#090D18]">{benefit.title}</h3>
                  <p className="text-sm text-[#5A6478] leading-relaxed">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
