'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import {
  Calculator,
  AlertCircle,
  Lock,
  Info,
  FileText,
  ChevronDown,
} from 'lucide-react';
import {
  type CalculatorInputs,
  SCENARIO_PRESETS,
  V1_CEILING_REFERENCE,
  calculatePartnerEconomics,
} from './partnerData';

function AnimatedRupees({ value }: { value: number }) {
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(value);
      prevRef.current = value;
      return;
    }
    const start = prevRef.current;
    const end = value;
    if (start === end) return;
    const duration = 300;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(start + (end - start) * eased));
      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        prevRef.current = end;
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value, prefersReducedMotion]);

  const absFormatted = Math.abs(display).toLocaleString('en-IN');
  return <span className="tabular-nums">{display < 0 ? `−₹${absFormatted}` : `₹${absFormatted}`}</span>;
}

export default function EarningsCalculator({ estimateNotice }: { estimateNotice: string }) {
  // Always open on Scenario A (Starter portfolio) — never the unmodelled ceiling
  const [activePresetId, setActivePresetId] = useState<'A' | 'B' | 'C' | 'custom'>('A');
  const [inputs, setInputs] = useState<CalculatorInputs>(SCENARIO_PRESETS[0].inputs);
  const [showSampleStatement, setShowSampleStatement] = useState(false);

  const result = useMemo(() => calculatePartnerEconomics(inputs), [inputs]);
  const ceilingResult = useMemo(() => calculatePartnerEconomics(V1_CEILING_REFERENCE), []);

  const scenarioComparisons = useMemo(
    () =>
      SCENARIO_PRESETS.map((preset) => ({
        preset,
        res: calculatePartnerEconomics(preset.inputs),
      })),
    []
  );

  const handleSelectScenario = (presetId: 'A' | 'B' | 'C') => {
    const found = SCENARIO_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setActivePresetId(presetId);
    setInputs({ ...found.inputs });
  };

  const updateField = <K extends keyof CalculatorInputs>(field: K, rawVal: number, min: number, max: number) => {
    const clamped = Number.isNaN(rawVal) ? min : Math.min(max, Math.max(min, rawVal));
    setActivePresetId('custom');
    setInputs((prev) => ({ ...prev, [field]: clamped }));
  };

  // Breakdown segments normalized against Gross Earnings
  const grossBase = Math.max(1, result.grossEarnings);
  const varPct = Math.min(100, (result.variableCosts / grossBase) * 100);
  const helperPct = Math.min(100 - varPct, (result.helperWages / grossBase) * 100);
  const deductPct = Math.min(100 - varPct - helperPct, (result.platformDeductions / grossBase) * 100);
  const otherPct = Math.min(100 - varPct - helperPct - deductPct, (result.otherMonthlyCosts / grossBase) * 100);
  const surplusPct = Math.max(0, 100 - varPct - helperPct - deductPct - otherPct);

  return (
    <section
      id="calculator"
      className="bg-[#090D18] text-white py-20 border-t border-white/10 scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#E33B45]">
            06 · Earnings Calculator · Full Cost Model
          </span>
          <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-tight leading-tight">
            See real scenarios before committing
          </h2>
          <p className="text-[16px] text-slate-300 leading-relaxed">
            This estimator models eligible completed services alongside consumables, helper wages, platform deductions and monthly operating costs. It is an estimate—never guaranteed income.
          </p>
        </div>

        {/* Scenario Chips (A / B / C) */}
        <div className="space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Jump to Illustrative Scenario (Opens on Scenario A)
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {SCENARIO_PRESETS.map((preset) => {
              const isSelected = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSelectScenario(preset.id)}
                  className={`p-4 rounded-[16px] border text-left transition-all min-h-[48px] cursor-pointer ${
                    isSelected
                      ? 'bg-[#0E1422] border-[#E33B45] text-white shadow-md'
                      : 'bg-[#0E1422]/60 border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold text-[#E33B45]">{preset.code}</span>
                    {isSelected && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E33B45]/20 text-white">
                        Active
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-bold text-white mt-1">{preset.label}</div>
                  <p className="text-xs text-slate-400 mt-0.5">{preset.summary}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Inputs */}
          <div className="lg:col-span-7 rounded-[20px] bg-[#0E1422] border border-white/10 p-6 sm:p-7 space-y-6">
            {/* Cars Assigned */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="calc-cars" className="text-sm font-bold text-white">
                  Cars assigned <span className="text-xs font-normal text-slate-400">(5–100 vehicles)</span>
                </label>
                <div className="flex items-center gap-2 bg-[#090D18] border border-white/15 rounded-xl px-3 py-1.5">
                  <input
                    id="calc-cars-num"
                    type="number"
                    min={5}
                    max={100}
                    value={inputs.carsAssigned}
                    onChange={(e) => updateField('carsAssigned', Number(e.target.value), 5, 100)}
                    aria-label="Cars assigned numeric input"
                    className="w-16 bg-transparent text-right text-sm font-bold text-white tabular-nums focus:outline-hidden"
                  />
                  <span className="text-xs text-slate-400">cars</span>
                </div>
              </div>
              <input
                id="calc-cars"
                type="range"
                min={5}
                max={100}
                value={inputs.carsAssigned}
                onChange={(e) => updateField('carsAssigned', Number(e.target.value), 5, 100)}
                className="w-full accent-[#E33B45] h-2 bg-white/10 rounded-lg cursor-pointer"
              />
            </div>

            {/* Services per car per month */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="calc-services" className="text-sm font-bold text-white">
                  Services per car / month <span className="text-xs font-normal text-slate-400">(alternate-day ~13, daily ~26)</span>
                </label>
                <div className="flex items-center gap-2 bg-[#090D18] border border-white/15 rounded-xl px-3 py-1.5">
                  <input
                    id="calc-services-num"
                    type="number"
                    min={4}
                    max={30}
                    value={inputs.servicesPerCar}
                    onChange={(e) => updateField('servicesPerCar', Number(e.target.value), 4, 30)}
                    aria-label="Services per car per month numeric input"
                    className="w-16 bg-transparent text-right text-sm font-bold text-white tabular-nums focus:outline-hidden"
                  />
                  <span className="text-xs text-slate-400">visits</span>
                </div>
              </div>
              <input
                id="calc-services"
                type="range"
                min={4}
                max={30}
                value={inputs.servicesPerCar}
                onChange={(e) => updateField('servicesPerCar', Number(e.target.value), 4, 30)}
                className="w-full accent-[#E33B45] h-2 bg-white/10 rounded-lg cursor-pointer"
              />
            </div>

            {/* Eligible-service rate */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="calc-rate" className="text-sm font-bold text-white">
                  Eligible-service rate <span className="text-xs font-normal text-slate-400">(completed &amp; verified, 80–100%)</span>
                </label>
                <div className="flex items-center gap-1.5 bg-[#090D18] border border-white/15 rounded-xl px-3 py-1.5">
                  <input
                    id="calc-rate-num"
                    type="number"
                    min={80}
                    max={100}
                    value={inputs.eligibleRate}
                    onChange={(e) => updateField('eligibleRate', Number(e.target.value), 80, 100)}
                    aria-label="Eligible service rate numeric input"
                    className="w-14 bg-transparent text-right text-sm font-bold text-white tabular-nums focus:outline-hidden"
                  />
                  <span className="text-xs text-slate-400">%</span>
                </div>
              </div>
              <input
                id="calc-rate"
                type="range"
                min={80}
                max={100}
                value={inputs.eligibleRate}
                onChange={(e) => updateField('eligibleRate', Number(e.target.value), 80, 100)}
                className="w-full accent-[#E33B45] h-2 bg-white/10 rounded-lg cursor-pointer"
              />
            </div>

            {/* Numeric Operating Costs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-white/10">
              <div className="space-y-1.5">
                <label htmlFor="calc-consumables" className="text-xs font-bold text-slate-200 block">
                  Consumables / job (₹)
                </label>
                <input
                  id="calc-consumables"
                  type="number"
                  min={0}
                  max={50}
                  value={inputs.consumablesPerService}
                  onChange={(e) => updateField('consumablesPerService', Number(e.target.value), 0, 50)}
                  className="w-full bg-[#090D18] border border-white/15 rounded-xl px-3 py-2 text-sm font-bold text-white tabular-nums focus:outline-hidden focus:border-[#E33B45]"
                />
                <span className="text-[11px] text-slate-400 block">Applied to all scheduled visits</span>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="calc-helpers" className="text-xs font-bold text-slate-200 block">
                  Helper wages (₹/mo)
                </label>
                <input
                  id="calc-helpers"
                  type="number"
                  min={0}
                  max={100000}
                  step={500}
                  value={inputs.helperWages}
                  onChange={(e) => updateField('helperWages', Number(e.target.value), 0, 100000)}
                  className="w-full bg-[#090D18] border border-white/15 rounded-xl px-3 py-2 text-sm font-bold text-white tabular-nums focus:outline-hidden focus:border-[#E33B45]"
                />
                <span className="text-[11px] text-slate-400 block">Monthly cost of employed helpers</span>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="calc-other" className="text-xs font-bold text-slate-200 block">
                  Other costs (₹/mo)
                </label>
                <input
                  id="calc-other"
                  type="number"
                  min={0}
                  max={50000}
                  step={250}
                  value={inputs.otherMonthlyCosts}
                  onChange={(e) => updateField('otherMonthlyCosts', Number(e.target.value), 0, 50000)}
                  className="w-full bg-[#090D18] border border-white/15 rounded-xl px-3 py-2 text-sm font-bold text-white tabular-nums focus:outline-hidden focus:border-[#E33B45]"
                />
                <span className="text-[11px] text-slate-400 block">Tools, travel, phone &amp; admin</span>
              </div>
            </div>

            {/* Locked Approved-Terms Placeholders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-xl bg-[#090D18] border border-white/10 flex items-center justify-between gap-2 text-xs">
                <span className="text-slate-300 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-slate-400" />
                  <span>Payout / eligible service</span>
                </span>
                <span className="font-mono font-bold text-white tabular-nums">
                  ₹{inputs.earningPerService} (placeholder)
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#090D18] border border-white/10 flex items-center justify-between gap-2 text-xs">
                <span className="text-slate-300 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-slate-400" />
                  <span>Platform deduction rate</span>
                </span>
                <span className="font-mono font-bold text-white tabular-nums">
                  {inputs.deductionRate}% (placeholder)
                </span>
              </div>
            </div>
          </div>

          {/* Right Output Card + Stacked Chart */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-[20px] bg-[#0E1422] border border-white/15 p-6 sm:p-7 space-y-5 shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Calculator className="w-4 h-4 text-[#E33B45]" />
                  <span>Indicative Surplus Before Tax</span>
                </span>
                <span className="text-[11px] font-mono text-slate-300 tabular-nums">
                  {result.eligibleServices} / {result.scheduledServices} payable
                </span>
              </div>

              <div
                className={`text-4xl sm:text-5xl font-extrabold tracking-tight ${
                  result.indicativeSurplus >= 0 ? 'text-white' : 'text-[#E33B45]'
                }`}
              >
                <AnimatedRupees value={result.indicativeSurplus} />
                <span className="text-sm font-medium text-slate-400 ml-1.5">/ month</span>
              </div>

              {/* Stacked Breakdown Bar Chart */}
              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-slate-300">
                  Monthly Gross Earnings Allocation (₹{result.grossEarnings.toLocaleString('en-IN')})
                </div>
                <div
                  className="w-full h-4 rounded-full bg-white/10 overflow-hidden flex"
                  role="img"
                  aria-label={`Gross earnings breakdown: surplus ₹${result.indicativeSurplus}, consumables ₹${result.variableCosts}, helper wages ₹${result.helperWages}, deductions ₹${result.platformDeductions}, other costs ₹${result.otherMonthlyCosts}`}
                >
                  <div style={{ width: `${surplusPct}%` }} className="bg-[#1F8A5B]" title="Indicative surplus" />
                  <div style={{ width: `${varPct}%` }} className="bg-[#B7791F]" title="Consumables" />
                  <div style={{ width: `${helperPct}%` }} className="bg-sky-500" title="Helper wages" />
                  <div style={{ width: `${deductPct}%` }} className="bg-[#E33B45]" title="Platform deductions" />
                  <div style={{ width: `${otherPct}%` }} className="bg-slate-500" title="Other monthly costs" />
                </div>

                {/* Line-by-Line Deterministic Ledger */}
                <div className="space-y-2 pt-2 text-xs border-t border-white/10 tabular-nums">
                  <div className="flex justify-between">
                    <span className="text-slate-300">Gross earnings ({result.eligibleServices} eligible services)</span>
                    <span className="font-bold text-white">₹{result.grossEarnings.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#B7791F]" /> Consumables ({result.scheduledServices} scheduled)
                    </span>
                    <span className="text-amber-300">−₹{result.variableCosts.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-sky-500" /> Helper wages
                    </span>
                    <span className="text-sky-300">−₹{result.helperWages.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#E33B45]" /> Platform deductions ({inputs.deductionRate}%)
                    </span>
                    <span className="text-rose-300">−₹{result.platformDeductions.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-slate-500" /> Other monthly costs
                    </span>
                    <span className="text-slate-300">−₹{result.otherMonthlyCosts.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-white/10 font-bold text-sm">
                    <span className="text-white flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#1F8A5B]" /> Indicative surplus before tax
                    </span>
                    <span className="text-emerald-300">
                      <AnimatedRupees value={result.indicativeSurplus} />
                    </span>
                  </div>
                </div>
              </div>

              {/* Required Plain-Language Disclaimer directly under result */}
              <div className="p-3.5 rounded-xl bg-[#090D18] border border-white/10 text-xs text-slate-300 leading-relaxed flex items-start gap-2">
                <Info className="w-4 h-4 text-[#E33B45] shrink-0 mt-0.5" />
                <span>{estimateNotice} Excludes taxes, partner&apos;s own labour and unmodelled financing costs.</span>
              </div>

              {/* Sample Statement Toggle */}
              <button
                type="button"
                onClick={() => setShowSampleStatement(!showSampleStatement)}
                aria-expanded={showSampleStatement}
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold text-white flex items-center justify-between cursor-pointer transition-colors"
              >
                <span className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#E33B45]" />
                  <span>View Anonymised Sample Earnings Statement</span>
                </span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showSampleStatement ? 'rotate-180' : ''}`} />
              </button>

              {showSampleStatement && (
                <div className="p-4 rounded-xl bg-[#090D18] border border-white/15 space-y-2 text-xs tabular-nums">
                  <div className="flex items-center justify-between text-[11px] text-amber-300 font-bold uppercase tracking-wider">
                    <span>Sample Statement · Labelled Placeholder</span>
                    <span>Partner #TC-DEMO</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Verified eligible washes (234 × ₹35)</span>
                    <span>₹8,190</span>
                  </div>
                  <div className="flex justify-between text-rose-300">
                    <span>Listed agreement deduction (5% itemised)</span>
                    <span>−₹410</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Unverified photo tasks (excluded pre-payout)</span>
                    <span>26 jobs</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-white/10 font-bold text-white">
                    <span>Gross Payout Before Partner Operating Costs</span>
                    <span>₹7,780</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Scenario Comparison Table & How to Read the Range */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 rounded-[20px] bg-[#0E1422] border border-white/10 p-6 space-y-4">
            <h3 className="text-lg font-bold text-white">Scenario Comparison (Placeholder Terms)</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs tabular-nums">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400 uppercase">
                    <th className="py-2 pr-3">Metric</th>
                    {scenarioComparisons.map(({ preset }) => (
                      <th key={preset.id} className="py-2 pr-3 font-bold text-white">
                        {preset.id}. {preset.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-300">
                  <tr>
                    <td className="py-2 pr-3">Cars / Scheduled visits</td>
                    {scenarioComparisons.map(({ preset, res }) => (
                      <td key={preset.id} className="py-2 pr-3">
                        {preset.inputs.carsAssigned} / {res.scheduledServices}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2 pr-3">Eligible rate / Payable jobs</td>
                    {scenarioComparisons.map(({ preset, res }) => (
                      <td key={preset.id} className="py-2 pr-3">
                        {preset.inputs.eligibleRate}% ({res.eligibleServices})
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2 pr-3">Gross earnings (₹35/service)</td>
                    {scenarioComparisons.map(({ preset, res }) => (
                      <td key={preset.id} className="py-2 pr-3 font-semibold text-white">
                        ₹{res.grossEarnings.toLocaleString('en-IN')}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2 pr-3">Consumables + Helper + Ded. + Fixed</td>
                    {scenarioComparisons.map(({ preset, res }) => (
                      <td key={preset.id} className="py-2 pr-3 text-rose-300">
                        −₹{res.totalCosts.toLocaleString('en-IN')}
                      </td>
                    ))}
                  </tr>
                  <tr className="bg-white/[0.03] font-bold">
                    <td className="py-2.5 pr-3 text-white">Indicative surplus before tax</td>
                    {scenarioComparisons.map(({ preset, res }) => (
                      <td key={preset.id} className="py-2.5 pr-3 text-emerald-300">
                        ₹{res.indicativeSurplus.toLocaleString('en-IN')}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-[20px] bg-[#0E1422] border border-white/10 p-6 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[#E33B45]" />
              <span>How to read the range</span>
            </h3>
            <ul className="space-y-3 text-xs text-slate-300 leading-relaxed">
              <li>
                <strong className="text-white">Scale is not the same as surplus:</strong> Scenario C handles 45 cars vs. Scenario B&apos;s 30 cars, yet produces a similar surplus (₹10,352 vs. ₹11,152) because helper wages absorb the extra volume.
              </li>
              <li>
                <strong className="text-white">Failed or missed jobs still cost money:</strong> Consumables and effort are spent on scheduled visits, while only completed, verified services earn payout.
              </li>
              <li>
                <strong className="text-white">Illustrative ceiling comparison:</strong> An unmodelled 100%-utilisation ceiling (30 cars, 26 visits, zero deductions) shows ₹{ceilingResult.grossEarnings.toLocaleString('en-IN')} gross / ₹{ceilingResult.indicativeSurplus.toLocaleString('en-IN')} surplus—kept strictly as an upper reference, not a realistic planning baseline.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
