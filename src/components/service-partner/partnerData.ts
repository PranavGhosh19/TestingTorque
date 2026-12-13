export type PartnerLanguage = 'en' | 'hi';

export interface CalculatorInputs {
  carsAssigned: number;
  servicesPerCar: number;
  eligibleRate: number; // % between 80 and 100
  earningPerService: number; // Approved payout rate (locked placeholder)
  consumablesPerService: number;
  helperWages: number;
  deductionRate: number; // Platform deductions % (locked placeholder)
  otherMonthlyCosts: number;
}

export interface CalculatorResult {
  scheduledServices: number;
  eligibleServices: number;
  grossEarnings: number;
  variableCosts: number;
  helperWages: number;
  platformDeductions: number;
  otherMonthlyCosts: number;
  totalCosts: number;
  indicativeSurplus: number;
}

export interface ScenarioPreset {
  id: 'A' | 'B' | 'C';
  code: string;
  label: string;
  summary: string;
  inputs: CalculatorInputs;
}

export const DEFAULT_EARNING_PER_SERVICE = 35;
export const DEFAULT_DEDUCTION_RATE = 5;

export const SCENARIO_PRESETS: ScenarioPreset[] = [
  {
    id: 'A',
    code: 'Scenario A',
    label: 'Starter portfolio',
    summary: '20 cars · alternate-day washes (13/mo) · 90% eligible · solo',
    inputs: {
      carsAssigned: 20,
      servicesPerCar: 13,
      eligibleRate: 90,
      earningPerService: DEFAULT_EARNING_PER_SERVICE,
      consumablesPerService: 8,
      helperWages: 0,
      deductionRate: DEFAULT_DEDUCTION_RATE,
      otherMonthlyCosts: 2500,
    },
  },
  {
    id: 'B',
    code: 'Scenario B',
    label: 'Established solo operator',
    summary: '30 cars · weekday cadence (20/mo) · 95% eligible · solo',
    inputs: {
      carsAssigned: 30,
      servicesPerCar: 20,
      eligibleRate: 95,
      earningPerService: DEFAULT_EARNING_PER_SERVICE,
      consumablesPerService: 8,
      helperWages: 0,
      deductionRate: DEFAULT_DEDUCTION_RATE,
      otherMonthlyCosts: 3000,
    },
  },
  {
    id: 'C',
    code: 'Scenario C',
    label: 'Team with one helper',
    summary: '45 cars · 22 services/mo · 95% eligible · includes helper wages',
    inputs: {
      carsAssigned: 45,
      servicesPerCar: 22,
      eligibleRate: 95,
      earningPerService: DEFAULT_EARNING_PER_SERVICE,
      consumablesPerService: 8,
      helperWages: 9000,
      deductionRate: DEFAULT_DEDUCTION_RATE,
      otherMonthlyCosts: 4000,
    },
  },
];

export const V1_CEILING_REFERENCE: CalculatorInputs = {
  carsAssigned: 30,
  servicesPerCar: 26,
  eligibleRate: 100,
  earningPerService: 35,
  consumablesPerService: 8,
  helperWages: 0,
  deductionRate: 0,
  otherMonthlyCosts: 3000,
};

/**
 * Deterministic full-cost unit-economics formula matching Blueprint v2.0 Section 4.
 * Designed to share exact calculation rules between estimator UI and settlement math.
 */
export function calculatePartnerEconomics(inputs: CalculatorInputs): CalculatorResult {
  const cars = Math.max(0, Math.round(inputs.carsAssigned || 0));
  const services = Math.max(0, Math.round(inputs.servicesPerCar || 0));
  const rate = Math.min(100, Math.max(0, inputs.eligibleRate || 0));
  const payout = Math.max(0, inputs.earningPerService || 0);
  const consumables = Math.max(0, inputs.consumablesPerService || 0);
  const helpers = Math.max(0, Math.round(inputs.helperWages || 0));
  const deductionPct = Math.max(0, inputs.deductionRate || 0);
  const fixedOther = Math.max(0, Math.round(inputs.otherMonthlyCosts || 0));

  const scheduledServices = cars * services;
  const rawEligible = scheduledServices * (rate / 100);
  const eligibleServices = Math.floor(rawEligible);
  const grossEarnings = Math.round(rawEligible * payout);
  const variableCosts = Math.round(scheduledServices * consumables);
  const platformDeductions = Math.round(grossEarnings * (deductionPct / 100));
  const totalCosts = variableCosts + helpers + platformDeductions + fixedOther;
  const indicativeSurplus = grossEarnings - totalCosts;

  return {
    scheduledServices,
    eligibleServices,
    grossEarnings,
    variableCosts,
    helperWages: helpers,
    platformDeductions,
    otherMonthlyCosts: fixedOther,
    totalCosts,
    indicativeSurplus,
  };
}

export const ECOSYSTEM_ROLES = [
  {
    participant: 'Customer',
    role: 'Subscribes to car-care services and expects reliable, visible service delivery.',
  },
  {
    participant: 'Torque Care platform',
    role: 'Coordinates subscriptions, schedules, service tracking, payments, complaints and operational records.',
  },
  {
    participant: 'Service Partner',
    role: 'Completes assigned services, uploads proof, manages availability and follows service standards.',
  },
  {
    participant: 'Operations team',
    role: 'Reviews onboarding, handles exceptions, supports backup allocation and resolves service issues.',
  },
];

export const PARTNER_RESPONSIBILITIES = [
  'Accept assigned vehicles and service schedules.',
  'Complete scheduled cleaning to the defined standard.',
  'Upload timestamped before-and-after photographs where required.',
  'Record missed, incomplete or blocked services accurately.',
  'Notify the platform when unavailable and support backup arrangements.',
  'Maintain customer-facing service quality and operational discipline.',
  'Review completed work and eligible earnings.',
];

export const CONVERSION_STAGES = [
  { stage: '01 Discover', question: 'What is the opportunity?', objective: 'Introduce the partner proposition.' },
  { stage: '02 Understand', question: 'How does the partnership work?', objective: 'Explain roles, workflow and platform support.' },
  { stage: '03 Visualise', question: 'What will my work look like?', objective: 'Show the partner dashboard and daily service flow.' },
  { stage: '04 Evaluate', question: 'What could the economics look like?', objective: 'Offer a transparent, assumption-based calculator with a range.' },
  { stage: '05 Trust', question: 'What are the rules and requirements?', objective: 'Explain eligibility, quality, deductions and support.' },
  { stage: '06 Register', question: 'How do I get started?', objective: 'Collect lead details and start onboarding.' },
];

export interface AppPreviewScreen {
  id: string;
  label: string;
  summary: string;
  title: string;
  subtitle: string;
  items: { primary: string; secondary: string; badge: string; tone: 'green' | 'amber' | 'red' | 'slate' }[];
}

export const PARTNER_APP_SCREENS: AppPreviewScreen[] = [
  {
    id: 'today',
    label: "Today's services",
    summary: 'Assigned vehicles and current status.',
    title: 'Morning Queue · 06:10 AM',
    subtitle: 'Assigned bays grouped by tower & parking slot',
    items: [
      { primary: 'Honda City · KA 03 MV 4812', secondary: 'Tower B · Bay B1-04 · Exterior wash', badge: 'Completed', tone: 'green' },
      { primary: 'Hyundai Creta · KA 01 NB 7721', secondary: 'Tower B · Bay B1-11 · Interior + wipe', badge: 'In Progress', tone: 'amber' },
      { primary: 'Tata Nexon · KA 05 KL 2093', secondary: 'Tower A · Bay A2-19 · Exterior wash', badge: 'Scheduled', tone: 'slate' },
    ],
  },
  {
    id: 'schedule',
    label: 'Service schedule',
    summary: 'Upcoming jobs and expected service windows.',
    title: 'Weekly Slot Calendar',
    subtitle: 'Expected wash windows across your portfolio',
    items: [
      { primary: '05:30 AM – 06:45 AM · Wing B1', secondary: '8 recurring exterior washes scheduled', badge: 'Confirmed', tone: 'green' },
      { primary: '06:45 AM – 08:15 AM · Wing A2', secondary: '12 morning commutes · gate priority', badge: 'Assigned', tone: 'slate' },
      { primary: 'Sunday Rest / Maintenance', secondary: 'Zero morning schedule · audit review', badge: 'Off Window', tone: 'slate' },
    ],
  },
  {
    id: 'details',
    label: 'Service details',
    summary: 'Vehicle, location, instructions and service type.',
    title: 'Job Card · #TC-4082',
    subtitle: 'Vehicle specs, bay instructions & checklist',
    items: [
      { primary: 'Honda City ZX (Silver Sedan)', secondary: 'Basement 1 · Pillar 14 · Prestige Falcon', badge: 'Verified Bay', tone: 'green' },
      { primary: 'Dry Microfibre Exterior + Glass', secondary: '2-cloth rule · Zero water pooling in basement', badge: 'SOP Active', tone: 'green' },
      { primary: 'Owner Note: Soft brush on alloy rims', secondary: 'Before-and-after photo angles required', badge: 'Checked', tone: 'amber' },
    ],
  },
  {
    id: 'proof',
    label: 'Photo proof',
    summary: 'Before-and-after evidence tied to the service record.',
    title: 'Evidence Capture Log',
    subtitle: 'Resume-on-failure upload with timestamp & partner ID',
    items: [
      { primary: 'Before Photo · Front-3/4 Angle', secondary: 'Captured 06:04 AM · Original camera frame', badge: 'Uploaded', tone: 'green' },
      { primary: 'After Photo · Clean Panel & Glass', secondary: 'Captured 06:16 AM · Verified angle match', badge: 'Passed', tone: 'green' },
      { primary: 'Blurry / Reused Image Guard', secondary: 'Blocked automatically with reason & retake prompt', badge: 'Protected', tone: 'amber' },
    ],
  },
  {
    id: 'status',
    label: 'Completion status',
    summary: 'Completed, missed, blocked, cancelled or under review.',
    title: 'Unambiguous Task States',
    subtitle: 'Every job closes with an owner, timestamp & next action',
    items: [
      { primary: 'Completed · Evidence Verified', secondary: 'Counts toward eligible services at approved rate', badge: 'Payable', tone: 'green' },
      { primary: 'Blocked · Car Not in Bay', secondary: 'Gate / vehicle access note recorded · not falsely completed', badge: 'Documented', tone: 'amber' },
      { primary: 'Missed / Rework Requested', secondary: 'Routed to operations review · reason logged', badge: 'Excluded', tone: 'red' },
    ],
  },
  {
    id: 'earnings',
    label: 'Earnings',
    summary: 'Completed work and eligible payout summary.',
    title: 'Eligible Earnings Ledger',
    subtitle: 'Every credit and listed adjustment shown line-by-line',
    items: [
      { primary: '234 Eligible Verified Services', secondary: 'Calculated at approved partner rate · Scenario A ref', badge: '+₹8,190', tone: 'green' },
      { primary: 'Listed Agreement Deduction (5%)', secondary: 'Linked explicitly to partner terms — no silent cuts', badge: '-₹410', tone: 'red' },
      { primary: 'Rework / Dispute Hold #TC-3910', secondary: 'Manual review open · attach proof to appeal', badge: 'Under Review', tone: 'amber' },
    ],
  },
  {
    id: 'complaints',
    label: 'Complaints',
    summary: 'Issues requiring a response or operations review.',
    title: 'Dispute & Exception Desk',
    subtitle: 'Respond directly with timestamped task evidence',
    items: [
      { primary: 'Case #EXP-118 · Mirror wipe missed', secondary: 'Opened against #TC-4051 · Respond within 1 working day', badge: 'Action Due', tone: 'amber' },
      { primary: 'Case #EXP-104 · Pre-existing scratch', secondary: 'Before-photo proved prior mark · appeal upheld', badge: 'Resolved', tone: 'green' },
      { primary: 'Escalation Status: Healthy', secondary: 'No penalty without listed rule & review trace', badge: 'Fairness', tone: 'green' },
    ],
  },
];

export const PROOF_WORKFLOW_STEPS = [
  { step: '1. Scheduled service', detail: 'Partner receives a vehicle and scheduled service assignment.' },
  { step: '2. Before-service photo', detail: 'Capture vehicle condition before work begins.' },
  { step: '3. Service completion', detail: 'Partner completes the assigned cleaning to the visual checklist.' },
  { step: '4. After-service photo', detail: 'Upload evidence after the work is complete.' },
  { step: '5. Verification', detail: 'Record completion and flag exceptions for review.' },
];

export const EXCEPTION_SCENARIOS = [
  { scenario: 'Partner unavailable', response: 'Record unavailability and route for backup allocation if supported.', owner: 'Operations' },
  { scenario: 'Service missed', response: 'Mark missed, capture reason, notify operations.', owner: 'Operations' },
  { scenario: 'Customer complaint', response: 'Open case linked to task and evidence.', owner: 'Support' },
  { scenario: 'Photo verification fails', response: 'Request replacement upload or manual review.', owner: 'Reviewer' },
  { scenario: 'Vehicle inaccessible', response: 'Record blocked-service reason; never mark as completed.', owner: 'Partner / operations' },
];

export const STATUS_DEFINITIONS = [
  { state: 'Completed', meaning: 'Work done and evidence verified.', paysOut: 'Yes, at the approved rate.', tone: 'green' as const },
  { state: 'Under review', meaning: 'Evidence or complaint awaiting a decision.', paysOut: 'Held until resolved.', tone: 'amber' as const },
  { state: 'Missed', meaning: 'Not performed in the scheduled window; reason recorded.', paysOut: 'No.', tone: 'red' as const },
  { state: 'Blocked', meaning: 'Could not be performed for an external reason (e.g. no access).', paysOut: 'Per approved partner terms.', tone: 'slate' as const },
  { state: 'Cancelled', meaning: 'Cancelled by customer or platform.', paysOut: 'Per approved partner terms.', tone: 'slate' as const },
];

export const QUALITY_SCORE_SIGNALS = [
  { signal: 'On-time completion', measures: 'Share of services done within the agreed window.', use: 'Visible to the partner; drives allocation priority.' },
  { signal: 'Evidence pass rate', measures: 'Share of jobs whose proof passes first time.', use: 'Coaching trigger when low.' },
  { signal: 'Complaint rate', measures: 'Valid complaints per 100 services.', use: 'Review trigger above an agreed threshold.' },
  { signal: 'Reliability', measures: 'Missed or late-notified absences.', use: 'Backup eligibility and allocation.' },
];

export const LISTED_DEDUCTIONS_TABLE = [
  { type: 'Unverified / rejected photo', trigger: 'Unclear, wrong-angle, or reused photo not retaken after prompt', formula: 'Task excluded from eligible services', appeal: 'Attach original photo for manual review within SLA' },
  { type: 'Missed scheduled wash', trigger: 'Assigned job not performed in window without prior notice', formula: 'No payout for missed service + logged reliability event', appeal: 'Log valid external blocker or excused notice via console' },
  { type: 'Verified service quality rework', trigger: 'Confirmed defect on service record requiring rework', formula: 'Adjustment strictly per approved partner schedule', appeal: 'Review timestamped before/after record & respond' },
  { type: 'Platform service adjustment', trigger: 'Published percentage per signed partner agreement', formula: 'Fixed % of eligible gross earnings (shown on ledger)', appeal: 'Full ledger breakdown; no unlisted deductions allowed' },
];

export const ESCALATION_LADDER = [
  { level: '1. Notice', trigger: 'First flagged issue in a period.', response: 'Plain-language message with the evidence and guidance.' },
  { level: '2. Coaching', trigger: 'Repeated pattern.', response: 'Call or in-app tips; checklist refresher.' },
  { level: '3. Allocation review', trigger: 'Pattern continues.', response: 'Reduced new allocations while support is provided.' },
  { level: '4. Suspension / exit', trigger: 'Serious or persistent breach.', response: 'Structured process with written reasons and appeal, per the agreement.' },
];

export const BENEFIT_THEMES = [
  { title: 'Organised work', description: 'Manage assigned services, bays, and schedules through one structured workflow.' },
  { title: 'Service visibility', description: 'See completed, pending, blocked, and exception cases clearly without confusion.' },
  { title: 'Digital records', description: 'Keep an auditable record of your daily washes, helper logs, and proof photos.' },
  { title: 'Earnings transparency', description: 'Review eligible service payments and every listed adjustment line-by-line.' },
  { title: 'Operational support', description: 'Get structured operations help for access issues, rework, and exception reviews.' },
  { title: 'Network growth', description: 'Build verified quality scores and expand vehicle capacity sustainably over time.' },
];

export const PARTNER_FAQS = [
  {
    q: 'Who can become a Torque Care Service Partner?',
    a: 'Independent car washers, apartment car-washing operators, small car-care businesses, detailing teams and local service operators who complete onboarding and quality checks.',
  },
  {
    q: 'Is prior experience or formal training required?',
    a: 'Practical car-cleaning experience is helpful. Specific experience criteria and short onboarding orientation on the visual wash checklist are shared clearly during verification before activation.',
  },
  {
    q: 'Do I need my own equipment and microfiber consumables?',
    a: 'Core cleaning supplies (such as dual-cloth microfibre sets and mist sprayers) factor into the operating cost model above. Approved equipment lists and any supply support options are confirmed in your partner agreement prior to launch.',
  },
  {
    q: 'How are vehicles and schedules assigned?',
    a: 'Torque Care assigns available vehicles and morning schedules based on your operating area, team capacity and quality record. Assignment volume depends on active customer demand and is not guaranteed.',
  },
  {
    q: 'How are services verified?',
    a: 'Partners upload timestamped before-and-after photos matching defined angles. Completed, verified services count toward eligible earnings; unclear or blocked cases go through transparent exception review.',
  },
  {
    q: 'How and when are earnings calculated and paid?',
    a: 'Earnings are calculated from completed, verified eligible services at your approved partner rate, net of published agreement adjustments. Exact payout cycle and bank settlement terms are confirmed in your partner agreement summary before onboarding.',
  },
  {
    q: 'What happens if I cannot complete a scheduled service?',
    a: 'Notify the platform as early as possible so the absence is logged accurately and, where supported in your cluster, reassigned for backup coverage. Automatic backup is not guaranteed across every zone.',
  },
  {
    q: 'Can I bring helpers or manage a small washing team?',
    a: 'Helper deployment rules—including mandatory identity verification, onboarding approval, and operator responsibility for worker quality and fair pay—are defined in your partner agreement before adding staff.',
  },
  {
    q: 'What if a customer raises a complaint?',
    a: 'A structured case is opened directly against the service record and timestamped before-and-after evidence. You can review the claim, attach proof, and track manual review outcomes instead of facing silent penalties.',
  },
  {
    q: 'How do I register to get started?',
    a: 'Submit the short mobile registration form below, request a callback, or reach out via WhatsApp Click-to-Chat. Our operations team reviews applications and guides approved partners through identity and equipment onboarding.',
  },
];

export const UI_COPY: Record<
  PartnerLanguage,
  {
    badge: string;
    heroTitle: string;
    heroSupport: string;
    primaryCta: string;
    secondaryCta: string;
    pillars: { title: string; desc: string }[];
    partnerLogin: string;
    languageLabel: string;
    estimateNotice: string;
    registrationHeading: string;
    registrationSub: string;
    submitCta: string;
    whatsappCta: string;
    callbackCta: string;
  }
> = {
  en: {
    badge: 'TORQUE CARE · SERVICE PARTNER NETWORK',
    heroTitle: 'Build a scalable\ncar care business',
    heroSupport:
      'A program that allows fleet owners and entrepreneurs to build and manage their own car care fleet for Torque Care.',
    primaryCta: 'Join Now',
    secondaryCta: 'How It Works',
    pillars: [
      { title: 'EARN', desc: 'Understand eligible service earnings' },
      { title: 'MANAGE', desc: 'Run schedules, vehicles and assignments' },
      { title: 'PROVE', desc: 'Record work with evidence and clear exceptions' },
    ],
    partnerLogin: 'Partner Login',
    languageLabel: 'हिन्दी',
    estimateNotice:
      'This is an estimate. Your actual earnings depend on assigned work, completed services and approved terms.',
    registrationHeading: "Let's Build Better Car Care Together.",
    registrationSub:
      'Share your service area and capacity below. Identity documents are collected only after initial approval—never on this form.',
    submitCta: 'Submit Partner Application',
    whatsappCta: 'Start on WhatsApp',
    callbackCta: 'Request a Call Back',
  },
  hi: {
    badge: 'TORQUE CARE · सर्विस पार्टनर नेटवर्क',
    heroTitle: 'एक स्केलेबल\nकार केयर बिज़नेस बनाएं',
    heroSupport:
      'एक ऐसा प्रोग्राम जो फ्लीट मालिकों और उद्यमियों को Torque Care के लिए अपना स्वयं का कार केयर फ्लीट बनाने और संचालित करने में सक्षम बनाता है।',
    primaryCta: 'अभी जुड़ें',
    secondaryCta: 'प्रक्रिया जानें',
    pillars: [
      { title: 'EARN · कमाई', desc: 'योग्य सेवाओं की स्पष्ट गणना समझें' },
      { title: 'MANAGE · प्रबंधन', desc: 'शेड्यूल, वाहन और कार्य क्रम संभालें' },
      { title: 'PROVE · प्रमाण', desc: 'फ़ोटो सबूत और अपवाद स्थिति दर्ज करें' },
    ],
    partnerLogin: 'पार्टनर लॉगिन',
    languageLabel: 'English',
    estimateNotice:
      'यह केवल एक अनुमान है। आपकी वास्तविक आय सौंपे गए कार्य, पूर्ण-प्रमाणित सेवाओं और स्वीकृत शर्तों पर निर्भर करती है।',
    registrationHeading: 'आइए मिलकर बेहतर कार केयर बनाएं।',
    registrationSub:
      'अपना शहर, कार्य क्षेत्र और वर्तमान क्षमता साझा करें। पहचान पत्र केवल प्रारंभिक स्वीकृति के बाद लिए जाते हैं।',
    submitCta: 'पार्टनर आवेदन भेजें',
    whatsappCta: 'WhatsApp से शुरू करें',
    callbackCta: 'कॉल बैक का अनुरोध करें',
  },
};
