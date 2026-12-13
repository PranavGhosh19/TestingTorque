'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronDown,
  ShieldCheck,
  Send,
  Phone,
  MessageSquare,
  HelpCircle,
  Lock,
} from 'lucide-react';
import TorqueLogo from '@/components/brand/TorqueLogo';
import {
  type PartnerLanguage,
  UI_COPY,
  BENEFIT_THEMES,
  PARTNER_FAQS,
} from './partnerData';

const WHATSAPP_URL =
  'https://wa.me/919999900001?text=Hi%20Torque%20Care%2C%20I%20would%20like%20to%20register%20as%20a%20Service%20Partner.';

export default function BenefitsEligibilityFaqForm({ lang }: { lang: PartnerLanguage }) {
  const prefersReducedMotion = useReducedMotion();
  const copy = UI_COPY[lang];

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [contactMode, setContactMode] = useState<'register' | 'callback'>('register');

  // Short mobile-first form state (Blueprint Section 6 & 7)
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [cityArea, setCityArea] = useState('');
  const [vehiclesServed, setVehiclesServed] = useState('');
  const [workersCount, setWorkersCount] = useState('');
  const [experienceRange, setExperienceRange] = useState('6m-2y');
  const [equipmentStatus, setEquipmentStatus] = useState('have-kit');
  const [consentChecked, setConsentChecked] = useState(false);
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    const digits = phone.replace(/\D/g, '');
    if (!name.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (digits.length < 10) {
      setFormError('Please enter a valid 10-digit mobile number for verification.');
      return;
    }
    if (!cityArea.trim()) {
      setFormError('Please enter your city and primary service area or radius.');
      return;
    }
    if (!consentChecked) {
      setFormError('Please confirm the plain-language privacy & onboarding consent box.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <>
      {/* 07 · PLATFORM CAPABILITIES (LIGHT SURFACE #E8ECF2) */}
      <section
        id="platform"
        className="bg-[#E8ECF2] text-[#141A2B] py-20 border-t border-slate-300/60 scroll-mt-16"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-3">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#E33B45]">
              07 · Platform Advantages
            </span>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-tight text-[#090D18]">
              Designed for reliable local operators
            </h2>
            <p className="text-[16px] text-[#141A2B] leading-relaxed">
              Clearer structure, transparent records and direct operational support—without inflated promises.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {BENEFIT_THEMES.map((benefit, idx) => (
              <motion.div
                key={benefit.title}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.5,
                  delay: prefersReducedMotion ? 0 : idx * 0.08,
                }}
                className="rounded-[20px] bg-white border border-slate-300/80 p-6 space-y-2.5 shadow-xs"
              >
                <div className="w-8 h-8 rounded-xl bg-[#E33B45]/10 text-[#E33B45] flex items-center justify-center font-mono font-bold text-xs">
                  0{idx + 1}
                </div>
                <h3 className="text-lg font-extrabold text-[#090D18]">{benefit.title}</h3>
                <p className="text-sm text-[#141A2B] leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 08 · ELIGIBILITY & PARTNER AGREEMENT SUMMARY (SURFACE #0E1422) */}
      <section
        id="eligibility"
        className="bg-[#0E1422] text-white py-20 border-t border-white/10 scroll-mt-16"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#E33B45]">
              08 · Eligibility &amp; Onboarding
            </span>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-tight leading-tight">
              Who this network is built for
            </h2>
            <p className="text-[16px] text-slate-300 leading-relaxed">
              Intended for independent car washers, apartment car-washing operators, small car-care businesses, detailing teams and local service entrepreneurs.
            </p>

            <div className="space-y-3 text-sm text-slate-200">
              {[
                'Independent washers looking for structured daily routes & digital service records',
                'Apartment car-cleaning operators managing local bays or morning schedules',
                'Small detailing teams and car-care businesses ready to expand capacity',
              ].map((line) => (
                <div key={line} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#1F8A5B] shrink-0 mt-1" />
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 rounded-[20px] bg-[#090D18] border border-white/15 p-6 sm:p-7 space-y-5">
            <div className="flex items-center gap-2.5 text-sm font-extrabold text-white">
              <Lock className="w-4 h-4 text-[#E33B45]" />
              <span>Two-stage verification protects your privacy</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-[16px] bg-[#0E1422] border border-white/10 space-y-2">
                <div className="font-bold text-white uppercase tracking-wider text-[11px]">
                  Stage 1 · On This Form
                </div>
                <p className="text-slate-300 leading-relaxed">
                  Only contact details, operating area &amp; radius, vehicle/worker capacity, experience range and equipment status are collected.
                </p>
              </div>
              <div className="p-4 rounded-[16px] bg-[#0E1422] border border-white/10 space-y-2">
                <div className="font-bold text-emerald-300 uppercase tracking-wider text-[11px]">
                  Stage 2 · After Approval
                </div>
                <p className="text-slate-300 leading-relaxed">
                  Identity documents and business/bank verification details are requested only after initial review—never on this landing page.
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed border-t border-white/10 pt-3">
              Plain-language agreement summary: Prior to activation, you receive a concise one-page summary of payout rates, listed deductions, dispute SLAs and full agreement terms.
            </p>
          </div>
        </div>
      </section>

      {/* 09 · ACCESSIBLE FAQS (LIGHT SURFACE #E8ECF2) */}
      <section
        id="faqs"
        className="bg-[#E8ECF2] text-[#141A2B] py-20 border-t border-slate-300/60 scroll-mt-16"
      >
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-300 text-xs font-bold text-[#090D18]">
              <HelpCircle className="w-3.5 h-3.5 text-[#E33B45]" />
              <span>09 · Partner FAQs</span>
            </div>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-tight text-[#090D18]">
              Clear answers before you join
            </h2>
          </div>

          <div className="space-y-3">
            {PARTNER_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              const panelId = `faq-panel-${idx}`;
              const btnId = `faq-btn-${idx}`;
              return (
                <div
                  key={faq.q}
                  className="rounded-[18px] bg-white border border-slate-300/80 overflow-hidden shadow-2xs"
                >
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full min-h-[48px] px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#090D18]"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#090D18]">{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#5A6478] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#E33B45]' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-1 text-sm text-[#141A2B] leading-[1.6] border-t border-slate-100">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10 · REGISTRATION CTA & MOBILE-FIRST FORM (DEEP NAVY #090D18) */}
      <section
        id="register"
        className="bg-[#090D18] text-white py-20 border-t border-white/10 scroll-mt-16"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Pitch & Direct Support / WhatsApp */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#E33B45]">
              10 · Registration
            </span>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-tight leading-tight">
              {copy.registrationHeading}
            </h2>
            <p className="text-[16px] text-slate-300 leading-relaxed">{copy.registrationSub}</p>

            {/* WhatsApp-first Option */}
            <div className="p-5 rounded-[20px] bg-[#0E1422] border border-white/15 space-y-3">
              <div className="text-sm font-bold text-white flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#1F8A5B]" />
                <span>Prefer WhatsApp-first onboarding?</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Start your registration by sending a quick message, or switch the form to &ldquo;Request a Call&rdquo; if you want to speak with our onboarding team first.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full min-h-[48px] px-5 py-3 rounded-[14px] bg-[#1F8A5B] hover:bg-[#19724b] text-white text-sm font-bold transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{copy.whatsappCta}</span>
              </a>
            </div>

            <div className="p-4 rounded-[16px] bg-white/5 border border-white/10 flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-white">Already a verified Service Partner?</div>
                <div className="text-xs text-slate-400">Open your console</div>
              </div>
              <Link
                href="/service_partner/login"
                className="min-h-[44px] px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-white border border-white/15 inline-flex items-center justify-center"
              >
                {copy.partnerLogin}
              </Link>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 rounded-[20px] bg-[#0E1422] border border-white/15 p-6 sm:p-8 shadow-2xl space-y-5">
            {/* Mode Switch: Web Registration vs Callback */}
            <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#090D18] border border-white/10">
              <button
                type="button"
                onClick={() => {
                  setContactMode('register');
                  setSubmitted(false);
                }}
                className={`min-h-[44px] rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  contactMode === 'register'
                    ? 'bg-[#E33B45] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Register Online
              </button>
              <button
                type="button"
                onClick={() => {
                  setContactMode('callback');
                  setSubmitted(false);
                }}
                className={`min-h-[44px] rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                  contactMode === 'callback'
                    ? 'bg-[#E33B45] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{copy.callbackCta}</span>
              </button>
            </div>

            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#1F8A5B]/20 text-emerald-300 border border-[#1F8A5B]/40 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-extrabold text-white">
                  {contactMode === 'callback' ? 'Callback Request Logged' : 'Registration Submitted'}
                </h3>
                <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-white">{name}</strong>. Our operations team has recorded your inquiry for <strong className="text-white">{cityArea}</strong> and will reach out on <span className="font-mono text-white">{phone}</span> during stated support hours for OTP and onboarding checks.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setPhone('');
                    setCityArea('');
                    setVehiclesServed('');
                    setWorkersCount('');
                    setConsentChecked(false);
                  }}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-white cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {formError && (
                  <div
                    role="alert"
                    className="p-3 rounded-xl bg-[#E33B45]/15 border border-[#E33B45]/40 text-xs font-semibold text-rose-200"
                  >
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="sp-name" className="text-xs font-bold text-slate-200 block">
                      Full Name *
                    </label>
                    <input
                      id="sp-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rajesh Kumar"
                      className="w-full min-h-[44px] bg-[#090D18] border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-hidden focus:border-[#E33B45]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="sp-phone" className="text-xs font-bold text-slate-200 block">
                      Mobile Number (OTP Verification) *
                    </label>
                    <input
                      id="sp-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full min-h-[44px] bg-[#090D18] border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-hidden focus:border-[#E33B45] font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="sp-city" className="text-xs font-bold text-slate-200 block">
                    City &amp; Operating Area / Service Radius *
                  </label>
                  <input
                    id="sp-city"
                    type="text"
                    required
                    value={cityArea}
                    onChange={(e) => setCityArea(e.target.value)}
                    placeholder="e.g. Whitefield, Bengaluru (within 5 km)"
                    className="w-full min-h-[44px] bg-[#090D18] border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-hidden focus:border-[#E33B45]"
                  />
                </div>

                {contactMode === 'register' && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="sp-vehicles" className="text-xs font-bold text-slate-200 block">
                          Current Vehicles Served (Approx.)
                        </label>
                        <input
                          id="sp-vehicles"
                          type="number"
                          min={0}
                          value={vehiclesServed}
                          onChange={(e) => setVehiclesServed(e.target.value)}
                          placeholder="e.g. 20"
                          className="w-full min-h-[44px] bg-[#090D18] border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-hidden focus:border-[#E33B45] tabular-nums"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="sp-workers" className="text-xs font-bold text-slate-200 block">
                          Current Workers / Helpers
                        </label>
                        <input
                          id="sp-workers"
                          type="number"
                          min={0}
                          value={workersCount}
                          onChange={(e) => setWorkersCount(e.target.value)}
                          placeholder="e.g. 0 (solo) or 2"
                          className="w-full min-h-[44px] bg-[#090D18] border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-hidden focus:border-[#E33B45] tabular-nums"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="sp-exp" className="text-xs font-bold text-slate-200 block">
                          Experience Range
                        </label>
                        <select
                          id="sp-exp"
                          value={experienceRange}
                          onChange={(e) => setExperienceRange(e.target.value)}
                          className="w-full min-h-[44px] bg-[#090D18] border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-hidden focus:border-[#E33B45]"
                        >
                          <option value="<6m">Less than 6 months</option>
                          <option value="6m-2y">6 months – 2 years</option>
                          <option value="2y+">2+ years car care / apartment ops</option>
                          <option value="team">Established car-care / detailing team</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="sp-equip" className="text-xs font-bold text-slate-200 block">
                          Equipment Availability
                        </label>
                        <select
                          id="sp-equip"
                          value={equipmentStatus}
                          onChange={(e) => setEquipmentStatus(e.target.value)}
                          className="w-full min-h-[44px] bg-[#090D18] border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-hidden focus:border-[#E33B45]"
                        >
                          <option value="have-kit">Have microfiber &amp; basic supplies</option>
                          <option value="need-checklist">Will arrange supplies after approval</option>
                          <option value="detailing-gear">Full detailing / pressure setup</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}

                {/* Plain-language Consent Checkbox (Section 6 & 14) */}
                <label className="flex items-start gap-3 p-3.5 rounded-xl bg-[#090D18] border border-white/10 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentChecked}
                    onChange={(e) => setConsentChecked(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#E33B45] shrink-0"
                  />
                  <span className="leading-relaxed">
                    I agree to be contacted by Torque Care regarding Service Partner onboarding. View our{' '}
                    <Link href="/privacy" className="text-white underline">
                      Privacy Notice
                    </Link>
                    . Identity documents are only requested at verification after approval.
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full min-h-[48px] px-6 py-3.5 rounded-[16px] bg-[#E33B45] hover:bg-[#cc2f39] text-white font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                >
                  <Send className="w-4 h-4" />
                  <span>{contactMode === 'callback' ? copy.callbackCta : copy.submitCta}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#090D18] border-t border-white/10 py-10 pb-24 sm:pb-12 text-center text-xs text-slate-400">
        <div className="max-w-[1200px] mx-auto px-4 space-y-3">
          <div className="flex items-center justify-center gap-2.5">
            <TorqueLogo emblemSize={24} />
            <span className="font-semibold text-white">Your car. Always cared for.</span>
          </div>
          <p className="max-w-2xl mx-auto text-[11px] leading-relaxed text-slate-400">
            Service Partner Portal · Concept economics &amp; illustrative preview. Payout rates, eligibility criteria, deductions, and feature rollout follow your approved Torque Care Partner Agreement.
          </p>
        </div>
      </footer>

      {/* Mobile Sticky Bottom CTA Bar (Section 11 Layout Rule) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-[#090D18]/95 backdrop-blur-lg border-t border-white/15 px-4 py-3 flex items-center gap-3">
        <a
          href="#register"
          className="flex-1 min-h-[48px] rounded-[14px] bg-[#E33B45] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg"
        >
          <span>{copy.primaryCta}</span>
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact on WhatsApp"
          className="min-h-[48px] px-4 rounded-[14px] bg-[#1F8A5B] text-white font-bold text-xs flex items-center justify-center"
        >
          <MessageSquare className="w-4 h-4" />
        </a>
      </div>
    </>
  );
}
