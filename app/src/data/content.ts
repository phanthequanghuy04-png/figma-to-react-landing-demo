/**
 * Central content data for the Whitepace landing page (v2).
 * English only. Components import from here instead of hardcoding copy,
 * so pricing, testimonials, FAQs, stats and the dashboard mini-app all
 * stay consistent with each other.
 */

// ---------------------------------------------------------------------------
// Pricing
// ---------------------------------------------------------------------------

export type PricingPlan = {
  name: string
  /** Monthly price in USD before any yearly discount. */
  monthly: number
  tagline: string
  features: string[]
  featured?: boolean
  cta: string
}

/** Yearly billing discount: 20% off the monthly price (monthly × 0.8). */
export const YEARLY_DISCOUNT = 0.2

export function priceFor(plan: PricingPlan, yearly: boolean): number {
  return yearly ? plan.monthly * (1 - YEARLY_DISCOUNT) : plan.monthly
}

export const pricingPlans: PricingPlan[] = [
  {
    name: 'Free',
    monthly: 0,
    tagline: 'Capture ideas and find them quickly',
    features: [
      'Sync unlimited devices',
      '10 GB monthly uploads',
      '200 MB max. note size',
      'Customize home dashboard and access extra widgets',
    ],
    cta: 'Get Started',
  },
  {
    name: 'Personal',
    monthly: 11.99,
    tagline: 'Keep home and Family on track',
    features: [
      'Sync unlimited devices',
      '10 GB monthly uploads',
      '200 MB max. note size',
      'Customize home dashboard and access extra widgets',
      'Connect primary Google Calendar account',
      'Add due dates, reminders, and notifications to your tasks',
    ],
    featured: true,
    cta: 'Get Started',
  },
  {
    name: 'Organization',
    monthly: 49.99,
    tagline: 'Capture ideas and find them quickly',
    features: [
      'Sync unlimited devices',
      '10 GB monthly uploads',
      '200 MB max. note size',
      'Customize home dashboard and access extra widgets',
      'Connect primary Google Calendar account',
      'Add due dates, reminders, and notifications to your tasks',
      'SSO (SAML) login for your whole team',
      'Priority support with 4-hour response time',
    ],
    cta: 'Get Started',
  },
]

// ---------------------------------------------------------------------------
// Testimonials
// ---------------------------------------------------------------------------

export type Testimonial = {
  quote: string
  name: string
  role: string
  initials: string
  /** Avatar background color. */
  color: string
  /** Avatar text color. */
  ink: string
  /** The middle card uses the navy background. */
  featured: boolean
}

export const testimonials: Testimonial[] = [
  {
    // Quote kept verbatim from the original Figma template.
    quote:
      'Whitepace is designed as a collection tool for business that is a full project management solution.',
    name: 'Maya Chen',
    role: 'Head of Product, North America',
    initials: 'MC',
    color: '#1D6AE5',
    ink: '#FFFFFF',
    featured: false,
  },
  {
    // Quote kept verbatim from the original Figma template.
    quote:
      'Whitepace is designed as a collection tool for business that is a full project management solution and more.',
    name: 'James Okafor',
    role: 'Head of Operations, Europe',
    initials: 'JO',
    color: '#FFE492',
    ink: '#043873',
    featured: true,
  },
  {
    // Quote kept verbatim from the original Figma template.
    quote:
      'Whitepace is designed as a collection tool for business that is a full project management solution.',
    name: 'Sofia Ramirez',
    role: 'Head of Design, Latin America',
    initials: 'SR',
    color: '#A7CEFC',
    ink: '#043873',
    featured: false,
  },
]

// ---------------------------------------------------------------------------
// FAQ (v2 addition — not in the original Figma file)
// ---------------------------------------------------------------------------

export type FaqItem = {
  question: string
  answer: string
}

export const faqs: FaqItem[] = [
  {
    question: 'How does the free trial work?',
    answer:
      'Every new workspace gets a 14-day free trial with full Personal plan features — no credit card required. When the trial ends, you can keep using the Free plan or upgrade to keep the extra features.',
  },
  {
    question: 'Can I cancel my subscription anytime?',
    answer:
      'Yes. You can cancel in one click from Settings → Billing. You keep access to your paid plan until the end of the current billing period, and you can export all your data before you leave.',
  },
  {
    question: 'Is my data private and secure?',
    answer:
      'Yes. Your notes and files are encrypted in transit and at rest, and only you hold the keys to your private workspace. We never sell your data, and you can delete your workspace — and everything in it — at any time.',
  },
  {
    question: 'Which apps does Whitepace integrate with?',
    answer:
      'Whitepace connects with Google Calendar, Slack, Dropbox, Zapier, Figma, Notion, Trello, and Asana, plus 120+ more through our API and Zapier. New integrations ship every month.',
  },
  {
    question: 'How do I get support?',
    answer:
      'Free plan users get community support and email help. Personal plan users get email support within one business day. Organization plan users get priority support with a 4-hour response time.',
  },
  {
    question: 'What happens to my data if I cancel?',
    answer:
      'Nothing is deleted right away. Your workspace stays available for 30 days after cancellation so you can export everything, then it is permanently deleted. You can also export your data at any time, even on the Free plan.',
  },
]

// ---------------------------------------------------------------------------
// Stats strip (v2 addition — not in the original Figma file)
// ---------------------------------------------------------------------------

export type Stat = {
  /** Numeric value for the count-up animation. */
  value: number
  /** Text appended to the animated number, e.g. "k+" or "%". */
  suffix: string
  /** Decimal places shown when the number animates (e.g. 4.9). */
  decimals: number
  label: string
}

export const stats: {
  /** These are illustrative demo figures, not real Whitepace metrics. */
  illustrative: boolean
  note: string
  items: Stat[]
} = {
  illustrative: true,
  note: 'Illustrative demo figures',
  items: [
    { value: 12, suffix: 'k+', decimals: 0, label: 'teams using Whitepace' },
    { value: 4.9, suffix: '/5', decimals: 1, label: 'average user rating' },
    { value: 99.9, suffix: '%', decimals: 1, label: 'uptime, guaranteed' },
    { value: 120, suffix: '+', decimals: 0, label: 'app integrations' },
  ],
}

// ---------------------------------------------------------------------------
// Dashboard mini-app tasks
// ---------------------------------------------------------------------------

export type DashboardTask = {
  label: string
  tag: string
  color: string
  done: boolean
  /** 0–100; done tasks are always 100. */
  progress: number
}

/**
 * The dashboard mini-app task list. It totals 24 tasks with 18 done, so it
 * matches the "Weekly goal — 18 of 24 tasks done" progress bar exactly.
 * The first four tasks are the ones shown in the original v1 mockup.
 */
export const dashboardTasks: DashboardTask[] = [
  { label: 'Design new landing page', tag: 'Design', color: '#FFE492', done: true, progress: 100 },
  { label: 'Review Q3 roadmap', tag: 'Planning', color: '#A7CEFC', done: true, progress: 100 },
  { label: 'Prepare sprint retro notes', tag: 'Team', color: '#FFC1C1', done: false, progress: 64 },
  { label: 'Update onboarding docs', tag: 'Docs', color: '#C3F0C8', done: false, progress: 32 },
  { label: 'Draft release notes for v2.4', tag: 'Docs', color: '#C3F0C8', done: true, progress: 100 },
  { label: 'Fix mobile nav overlap', tag: 'Design', color: '#FFE492', done: true, progress: 100 },
  { label: 'Review pull request #128', tag: 'Planning', color: '#A7CEFC', done: true, progress: 100 },
  { label: 'Schedule user interviews', tag: 'Team', color: '#FFC1C1', done: true, progress: 100 },
  { label: 'Update pricing page copy', tag: 'Docs', color: '#C3F0C8', done: true, progress: 100 },
  { label: 'QA checkout flow on staging', tag: 'Planning', color: '#A7CEFC', done: true, progress: 100 },
  { label: 'Prepare demo for client call', tag: 'Team', color: '#FFC1C1', done: true, progress: 100 },
  { label: 'Export analytics report', tag: 'Docs', color: '#C3F0C8', done: true, progress: 100 },
  { label: 'Redesign settings panel', tag: 'Design', color: '#FFE492', done: true, progress: 100 },
  { label: 'Triage inbox feedback', tag: 'Team', color: '#FFC1C1', done: true, progress: 100 },
  { label: 'Write onboarding email series', tag: 'Docs', color: '#C3F0C8', done: true, progress: 100 },
  { label: 'Approve new brand illustrations', tag: 'Design', color: '#FFE492', done: true, progress: 100 },
  { label: 'Migrate legacy notes to v2', tag: 'Planning', color: '#A7CEFC', done: true, progress: 100 },
  { label: 'Record product walkthrough', tag: 'Team', color: '#FFC1C1', done: true, progress: 100 },
  { label: 'Update API documentation', tag: 'Docs', color: '#C3F0C8', done: true, progress: 100 },
  { label: 'Test dark mode contrast', tag: 'Design', color: '#FFE492', done: true, progress: 100 },
  { label: 'Finalize Q4 OKRs', tag: 'Planning', color: '#A7CEFC', done: false, progress: 45 },
  { label: 'Interview frontend candidate', tag: 'Team', color: '#FFC1C1', done: false, progress: 20 },
  { label: 'Audit accessibility checklist', tag: 'Docs', color: '#C3F0C8', done: false, progress: 70 },
  { label: 'Plan January content calendar', tag: 'Planning', color: '#A7CEFC', done: false, progress: 10 },
]

/** Weekly goal, derived from `dashboardTasks` so the numbers can never drift. */
export const weeklyGoal = {
  done: dashboardTasks.filter((task) => task.done).length,
  total: dashboardTasks.length,
  get percent(): number {
    return Math.round((this.done / this.total) * 100)
  },
}
