import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import AOS from "aos";
import { PromoVideoModal } from "./components/PromoVideoModal.jsx";
import { useLoginModal } from "./context/LoginModalContext.jsx";

/** Annual effective monthly rate = 10% off the posted monthly rate (×0.9). */
function formatUsd(amount) {
  return `$${Math.round(amount).toLocaleString("en-US")}`;
}

const PRICING_TIERS = [
  {
    name: "Field Crew",
    variant: "dark",
    monthlyAmount: 299,
    /** Appended only when annual billing is selected (e.g. "starts at" tiers). */
    annualPriceSuffix: "",
    subtitle: "Per User",
    shortDescription:
      "Track jobs, runs and tools, with standard reports and basic billing.",
    features: [
      "Jobs and Runs Tracking",
      "Tool Inventory",
      "Standard Field Reports",
      "Basic Billing and Invoicing",
      "Standard Email Support",
    ],
    cta: "Get Started",
    ctaKind: "sky",
  },
  {
    name: "Operations",
    variant: "light",
    monthlyAmount: 1699,
    annualPriceSuffix: "",
    subtitle: "Up to 7 users",
    shortDescription:
      "Coordinate report approvals, user permissions and service alerts.",
    features: [
      "Collaborative Sign-Offs",
      "Circulation Hour Warnings",
      "Service Interval Alerts",
      "Communication Feature",
      "User Roles and Permissions",
      "Custom Reporting Templates",
      "Priority 24/7 Support",
      "2 Consulting Hours",
      "AI chatbot 10 inquiries per user"
    ],
    cta: "Contact Sales",
    ctaKind: "primary",
    highlight: true,
  },
  {
    name: "Enterprise",
    variant: "light",
    monthlyAmount: 2499,
    annualPriceSuffix: "",
    subtitle: "Up to 10 users",
    shortDescription:
      "Connect existing systems with API access, AI chat and custom dashboards.",
    features: [
      "Full Software Package",
      "API Integration Capability",
      "AI chatbot 30 inquiries per user",
      "Custom Dashboards",
      "10 Consulting Hours",
    ],
    cta: "Contact Sales",
    ctaKind: "primary",
  },
];

const ADDITIONAL_FEES_ROWS = [
  {
    item: "Onboarding/Setup",
    cost: "$1,500–$3,000",
    details: "One-time fee (Professional/Enterprise)",
  },
  {
    item: "AI Integration",
    cost: "$2500-$5000",
    details: "Create custom AI agents based on your needs",
  },
  {
    item: "Expert Consulting",
    cost: "$150–$250/hr",
    details: "Additional consulting and tech support to optimize your operations.",
  },
];

const FEATURE_COMPARISON_ROWS = [
  {
    group: "Field operations",
    capability: "Jobs and Runs Tracking",
    fieldCrew: "Included",
    operations: "Not listed",
    enterprise: "Full package",
  },
  {
    group: "Field operations",
    capability: "Tool Inventory",
    fieldCrew: "Included",
    operations: "Not listed",
    enterprise: "Full package",
  },
  {
    group: "Reporting",
    capability: "Standard Field Reports",
    fieldCrew: "Included",
    operations: "Not listed",
    enterprise: "Full package",
  },
  {
    group: "Billing",
    capability: "Basic Billing and Invoicing",
    fieldCrew: "Included",
    operations: "Not listed",
    enterprise: "Full package",
  },
  {
    group: "Collaboration",
    capability: "Collaborative Sign-Offs",
    fieldCrew: "Not included",
    operations: "Included",
    enterprise: "Full package",
  },
  {
    group: "Maintenance",
    capability: "Circulation Hour Warnings",
    fieldCrew: "Not included",
    operations: "Included",
    enterprise: "Full package",
  },
  {
    group: "Maintenance",
    capability: "Service Interval Alerts",
    fieldCrew: "Not included",
    operations: "Included",
    enterprise: "Full package",
  },
  {
    group: "Collaboration",
    capability: "Communication Feature",
    fieldCrew: "Not included",
    operations: "Included",
    enterprise: "Full package",
  },
  {
    group: "Administration",
    capability: "Roles and Permissions",
    fieldCrew: "Not included",
    operations: "Included",
    enterprise: "Full package",
  },
  {
    group: "Reporting",
    capability: "Custom Reporting Templates",
    fieldCrew: "Not included",
    operations: "Included",
    enterprise: "Full package",
  },
  {
    group: "Enterprise",
    capability: "Open API Capability",
    fieldCrew: "Not included",
    operations: "Not included",
    enterprise: "Included",
  },
  {
    group: "Enterprise",
    capability: "AI Integration and Chat",
    fieldCrew: "Not included",
    operations: "Not included",
    enterprise: "Included",
  },
  {
    group: "Analytics",
    capability: "Custom Dashboards",
    fieldCrew: "Not included",
    operations: "Not included",
    enterprise: "Included",
  },
  {
    group: "Service",
    capability: "Support",
    fieldCrew: "Standard email",
    operations: "Priority",
    enterprise: "Priority",
  },
  {
    group: "Service",
    capability: "Consulting Hours",
    fieldCrew: "None listed",
    operations: "2 hours",
    enterprise: "10 hours",
  },
];

function featureComparisonGroupRowSpans(rows) {
  return rows.map((row, i) => {
    if (i > 0 && rows[i - 1].group === row.group) return 0;
    let span = 1;
    while (i + span < rows.length && rows[i + span].group === row.group) span += 1;
    return span;
  });
}

const FEATURE_COMPARISON_GROUP_ROW_SPANS = featureComparisonGroupRowSpans(FEATURE_COMPARISON_ROWS);

const comparisonPillBase =
  "inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold leading-none whitespace-nowrap";

function ComparisonCheckIcon({ className = "h-3.5 w-3.5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden={true}>
      <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ComparisonStatusBadge({ value }) {
  switch (value) {
    case "Included":
      return (
        <span className={`${comparisonPillBase} bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200/80`}>
          <ComparisonCheckIcon className="h-3 w-3 text-emerald-600" />
          Included
        </span>
      );
    case "Full package":
      return (
        <span className={`${comparisonPillBase} bg-[#1e293b] text-white shadow-sm`}>
          <ComparisonCheckIcon className="h-3 w-3 text-white" />
          Full package
        </span>
      );
    case "Not included":
      return (
        <span className={`${comparisonPillBase} bg-slate-100 text-slate-500 ring-1 ring-slate-200/80`}>
          <svg className="h-3 w-3 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden={true}>
            <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
          </svg>
          Not included
        </span>
      );
    case "Not listed":
    case "None listed":
      return (
        <span className={`${comparisonPillBase} bg-slate-100 text-slate-500 ring-1 ring-slate-200/80`}>
          <span className="text-[10px] font-bold leading-none text-slate-400" aria-hidden={true}>
            —
          </span>
          {value}
        </span>
      );
    case "Standard email":
      return (
        <span className={`${comparisonPillBase} bg-sky-50 text-sky-800 ring-1 ring-sky-200/80`}>
          <svg className="h-3.5 w-3.5 shrink-0 text-sky-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden={true}>
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" strokeLinecap="round" strokeLinejoin="round" />
            <path d="m22 6-10 7L2 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Standard email
        </span>
      );
    case "Priority 24/7":
      return (
        <span className={`${comparisonPillBase} bg-[#1e293b] text-white shadow-sm`}>
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white" aria-hidden={true} />
          Priority 24/7
        </span>
      );
    case "Priority":
      return (
        <span className={`${comparisonPillBase} bg-navy text-white shadow-sm`}>
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white" aria-hidden={true} />
          Priority
        </span>
      );
    case "Confirm by Noah":
      return (
        <span className={`${comparisonPillBase} bg-amber-50 text-amber-900 ring-1 ring-amber-200/90`}>
          Confirm by Noah
        </span>
      );
    case "2 hours":
    case "10 hours":
      return (
        <span className={`${comparisonPillBase} bg-sky-50 text-sky-800 ring-1 ring-sky-200/80`}>
          <svg className="h-3.5 w-3.5 shrink-0 text-sky-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden={true}>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {value}
        </span>
      );
    default:
      return <span className={`${comparisonPillBase} bg-slate-100 text-slate-600`}>{value}</span>;
  }
}

const TESTIMONIALS = [
  {
    quote: "The design and flow are very intuitive and easy to use.",
    name: "Michael D.",
    role: "Engineer",
  },
  {
    quote: "Data is cleaner and easier to use than legacy systems.",
    name: "Jesse R.",
    role: "MWD Operator",
  },
];

function TestimonialUserIcon({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={true}
    >
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5.5 20.5c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5" />
    </svg>
  );
}

const section = "px-4 pt-16 pb-12 sm:px-8 md:pt-24 md:pb-16 lg:px-12";
const sectionHead = "mx-auto mb-12 max-w-3xl text-center";
const sectionTitle = "text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl md:text-4xl";
const sectionLead = "mt-3 text-base leading-relaxed text-slate-600 sm:text-lg";

const featureCard =
  "rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.12)] transition-shadow duration-300 ease-out hover:shadow-[0_12px_40px_-12px_rgba(15,23,42,0.16)]";

/** Bottom row (#4–5): equal height with top row cards */
const featureCardWide = `${featureCard} flex h-full flex-col`;

function DocIcon({ className = "" }) {
  return (
    <svg
      className={`h-5 w-5 ${className}`.trim()}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={true}
    >
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
    </svg>
  );
}

export default function LandingPage() {
  const { openLogin } = useLoginModal();
  const [billing, setBilling] = useState("monthly");
  // const [featureComparisonOpen, setFeatureComparisonOpen] = useState(false);
  const [promoVideoOpen, setPromoVideoOpen] = useState(false);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [testimonialPaused, setTestimonialPaused] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const el = document.getElementById(id);
    if (!el) return;
    const t = window.setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    return () => window.clearTimeout(t);
  }, [location.hash, location.pathname]);

  useEffect(() => {
    if (testimonialPaused) return;
    const id = window.setInterval(() => {
      setTestimonialIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 7000);
    return () => window.clearInterval(id);
  }, [testimonialPaused]);

  return (
    <main>
        <section className="relative rounded-2xl flex min-h-[min(560px,85vh)] items-center justify-center overflow-hidden px-4 py-16 sm:px-8 lg:px-12" aria-labelledby="hero-title">
          <div className="absolute brightness-50 inset-0 bg-[url('/images/paloma-banner.jpg')] bg-cover bg-center" role="img" aria-label="Hero banner" />
          <div className="absolute inset-0 bg-gradient-to-b from-[rgb(15,42,72)]/72 to-[rgb(15,26,46)]/82" aria-hidden={true} />
          <div className="absolute inset-x-3 top-3 z-20 flex items-start justify-between gap-3 sm:inset-x-5 sm:top-5 lg:inset-x-6 lg:top-6">
            <div className="flex min-w-0 max-w-[min(calc(100vw-8rem),22rem)] items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white px-2.5 py-2 shadow-[0_8px_24px_-8px_rgba(15,23,42,0.35)] sm:gap-3.5 sm:px-3.5 sm:py-2.5">
              <img
                src="/images/design-masterprize-2026-winner.png"
                alt=""
                className="h-11 w-11 shrink-0 rounded-lg object-contain sm:h-14 sm:w-14"
                width="56"
                height="56"
              />
              <div className="min-w-0 text-left">
                <p className="text-[13px] font-bold leading-tight text-slate-900 sm:text-base">
                  2026 Design MasterPrize Winner
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-slate-500 sm:text-sm">
                  Award-winning user interface design
                </p>
              </div>
            </div>
            <p className="shrink-0 rounded-full bg-sky-100 px-3 py-1.5 text-xs font-semibold text-navy-deep shadow-[0_8px_24px_-8px_rgba(15,23,42,0.35)] sm:px-3.5 sm:py-2 sm:text-sm">
              14 days free trial
            </p>
          </div>
          <div className="relative z-10 mx-auto w-full max-w-4xl px-2 text-center">
            <h1 id="hero-title" className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl" data-aos="fade-in">
              Revolutionize Your Drilling Operations Today
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-base text-white/90 sm:text-lg">
              A comprehensive platform built for the next generation of field operations.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                className="rounded-lg bg-navy px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-navy-deep"
                onClick={openLogin}
              >
                Get Started
              </button>
              <Link
                className="rounded-lg border-2 border-white px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10"
                to="/learn-more"
              >
                Learn More
              </Link>
            </div>
          </div>
        </section>

        <section className={`${section} bg-white`} id="features">
          <div className={sectionHead} data-aos="fade-up">
            <h2 className={sectionTitle}>Built for Field Operations – Refined for Speed</h2>
            <p className={sectionLead}>
              Powerful tools for real-time coordination, visibility, and control—where it matters most.
            </p>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-3">
            <div data-aos="fade-up">
              <article className={featureCard}>
                <div
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1d4ed8] text-white"
                  aria-hidden={true}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900">Job &amp; Run Management</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Manage jobs, well details, runs, mud properties, and EOWS records.
                </p>
              </article>
            </div>
            <div data-aos="fade-up" data-aos-delay="80">
              <article className={featureCard}>
                <div
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#ea580c] text-white"
                  aria-hidden={true}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900">MWD &amp; DD Inventory Control</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Track tools, rig assignments, circulation hours, orders, and shipments.
                </p>
              </article>
            </div>
            <div data-aos="fade-up" data-aos-delay="160">
              <article className={featureCard}>
                <div
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#16a34a] text-white"
                  aria-hidden={true}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                    <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900">Field Reporting Workflow</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Create, review, approve, download, and update field reports.
                </p>
              </article>
            </div>
          </div>
          <div className="mx-auto mt-5 grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-6 md:items-stretch">
            <div className="h-full min-h-0 md:col-span-3" data-aos="fade-up" data-aos-delay="40">
              <article className={featureCardWide}>
                <div
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#f43f5e] text-white"
                  aria-hidden={true}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                    <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900">Operational Billing &amp; Invoicing</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  Create job-based invoices, manage charges, and track invoice status.
                </p>
              </article>
            </div>
            <div className="h-full min-h-0 md:col-span-3" data-aos="fade-up" data-aos-delay="120">
              <article className={featureCardWide}>
                <div
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#7c3aed] text-white"
                  aria-hidden={true}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900">Team, Access &amp; Audit Tracking</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  Manage users, permissions, communication, schedules, and audit logs.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className={`${section} pt-0 md:pt-8`}>
          <div className="mx-auto mb-6 max-w-3xl text-center" data-aos="fade-up">
            <h2 className={sectionTitle}>Drive Smarter Operations from One Hub</h2>
            <p className={sectionLead}>
              A centralized platform to track, monitor, and manage all aspects of your field operations in real-time.
            </p>
          </div>
          <div className="relative mx-auto max-w-4xl pb-12" data-aos="fade-up" data-aos-delay="100">
            <div className="relative">
              <img
                className="w-full"
                src="/images/Laptop.png"
                alt=""
                width="1000"
                height="620"
                loading="lazy"
              />
              <div
                className="pointer-events-none absolute top-[15.79%] left-[23.83%] z-[1] h-[61.2%] w-[51.73%] overflow-hidden rounded-[3px] sm:rounded-[5px]"
              >
                <img
                  src="/images/paloma-dashboard.png"
                  alt="Laptop displaying Paloma Tech operations dashboard"
                  className="h-full w-full object-cover object-left-top"
                  width="1600"
                  height="900"
                  loading="lazy"
                />
              </div>
            </div>
            <button
              type="button"
              className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/25 transition-colors hover:bg-navy-deep sm:bottom-6 sm:px-5 sm:py-3 sm:text-base"
              onClick={() => setPromoVideoOpen(true)}
              aria-haspopup="dialog"
            >
              <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden={true}>
                <path d="M8 5v14l11-7L8 5z" />
              </svg>
              Watch Demo
            </button>
          </div>

          <PromoVideoModal
            open={promoVideoOpen}
            onClose={() => setPromoVideoOpen(false)}
            title="Paloma Tech Introduction"
            titleId="promo-video-title"
          />
        </section>

        <section className="mt-5 mb-12" id="solutions">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="text-center" data-aos="fade-up">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
                Streamlined Drilling Solutions
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-slate-600 sm:text-lg">
                Unify planning, execution, and reporting so every stakeholder works from the same source of truth—from spud to TD.
              </p>
            </div>
            <div className="relative min-h-[320px]" data-aos="fade-up" data-aos-delay="60">
              <div
                className="absolute right-0 top-1/2 h-[min(100%,480px)] w-[min(100%,480px)] -translate-y-1/2 rounded-full bg-gradient-to-br from-sky-200 via-blue-100 to-sky-100 opacity-95"
                aria-hidden={true}
              />
              <ul className="relative z-10 flex w-full flex-col gap-4">
                <li className="mr-auto w-full max-w-md rounded-xl border border-slate-200/80 bg-white p-5 text-center shadow-lg shadow-slate-200/50">
                  <h3 className="text-base font-bold text-slate-900">Real-time data insights</h3>
                  <p className="mt-1 text-sm text-slate-600">Surface trends before they become downtime with live analytics.</p>
                </li>
                <li className="ml-auto w-full max-w-md rounded-xl border border-slate-200/80 bg-white p-5 text-center shadow-lg shadow-slate-200/50">
                  <h3 className="text-base font-bold text-slate-900">Collaborative workflow management</h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Assign tasks, approvals, and handoffs without leaving the platform.
                  </p>
                </li>
                <li className="mr-auto w-full max-w-md rounded-xl border border-slate-200/80 bg-white p-5 text-center shadow-lg shadow-slate-200/50">
                  <h3 className="text-base font-bold text-slate-900">Field data management</h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Structured capture for surveys, fluids, and BHA—ready for reporting.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className={section}>
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="relative order-2 mx-auto w-full max-w-lg lg:order-1" data-aos="fade-up">
              <div
                className="relative min-h-[400px] overflow-visible rounded-2xl bg-sky-50 p-5 sm:min-h-[430px] sm:p-7"
                aria-hidden={true}
              >
                {/* Card 1 — top-left: Inventory Overview */}
                <div className="absolute left-3 top-3 z-10 w-[calc(100%-1.5rem)] max-w-[280px] sm:left-5 sm:top-5">
                  <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-xl shadow-slate-300/30">
                    <p className="text-xs font-medium text-slate-400">Inventory Overview</p>
                    <div className="mt-4 space-y-4">
                      <div>
                        <p className="text-xs font-bold text-slate-800">Clean Tools</p>
                        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                          <div className="h-full w-[80%] rounded-full bg-emerald-500" />
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-800">Dirty Tools</p>
                        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                          <div className="h-full w-[20%] rounded-full bg-amber-400" />
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-800">Tools Ready for Pickup</p>
                        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                          <div className="h-full w-[10%] rounded-full bg-red-500" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card 2 — bottom-right: Recent Reports */}
                <div className="absolute bottom-2 right-0 z-20 w-[calc(100%-0.5rem)] max-w-[300px] translate-x-1 sm:bottom-4 sm:right-1 sm:translate-x-3">
                  <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-xl shadow-slate-300/30">
                    <p className="text-xs font-medium text-slate-400">Recent Reports</p>
                    <ul className="mt-4 space-y-4">
                      <li className="flex gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-100">
                          <DocIcon className="text-sky-700" />
                        </div>
                        <div className="min-w-0 text-left">
                          <p className="text-sm font-bold leading-tight text-slate-800">MWD Post-Run Summary</p>
                          <p className="mt-0.5 text-xs text-slate-400">27 November 2024</p>
                        </div>
                      </li>
                      <li className="flex gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100">
                          <DocIcon className="text-orange-600" />
                        </div>
                        <div className="min-w-0 text-left">
                          <p className="text-sm font-bold leading-tight text-slate-800">Daily Drilling Report</p>
                          <p className="mt-0.5 text-xs text-slate-400">25 November 2024</p>
                        </div>
                      </li>
                      <li className="flex gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-200">
                          <DocIcon className="text-slate-600" />
                        </div>
                        <div className="min-w-0 text-left">
                          <p className="text-sm font-bold leading-tight text-slate-800">Tool Utilization Report</p>
                          <p className="mt-0.5 text-xs text-slate-400">24 November 2024</p>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 text-center lg:order-2" data-aos="fade-up" data-aos-delay="80">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
                Built for the Field. Backed by Experience.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-slate-600 sm:text-lg">
                We combine rig-floor pragmatism with enterprise-grade reliability so your teams can move fast without breaking compliance.
              </p>
              <ul className="mx-auto mt-6 max-w-xl space-y-3 text-left">
                <li className="flex gap-3 text-slate-900">
                  <span className="mt-0.5 shrink-0 text-red-600" aria-hidden={true}>
                    ✓
                  </span>
                  <span>Designed with drilling supervisors and toolpushers in the loop</span>
                </li>
                <li className="flex gap-3 text-slate-900">
                  <span className="mt-0.5 shrink-0 text-red-600" aria-hidden={true}>
                    ✓
                  </span>
                  <span>Offline-tolerant capture where connectivity is never guaranteed</span>
                </li>
                <li className="flex gap-3 text-slate-900">
                  <span className="mt-0.5 shrink-0 text-red-600" aria-hidden={true}>
                    ✓
                  </span>
                  <span>Security and retention policies aligned with operator requirements</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className={`${section} bg-gradient-to-b from-slate-50 to-white`} id="pricing">
          <div className={sectionHead} data-aos="fade-up">
            <h2 className={sectionTitle}>Pricing Built for Real Operations</h2>
            <p className={sectionLead}>Simple, transparent pricing for drilling field operations.</p>
          </div>
          <div className="mx-auto mb-10 flex w-fit justify-center" data-aos="fade-up" data-aos-delay="50">
            <div className="flex w-fit justify-center rounded-full bg-slate-200 p-1" role="group" aria-label="Billing period">
              <button
                type="button"
                className={`rounded-full px-6 py-2 text-sm font-semibold transition-all ${
                  billing === "monthly" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
                }`}
                onClick={() => setBilling("monthly")}
                id="period-monthly"
              >
                Monthly
              </button>
              <button
                type="button"
                className={`rounded-full px-6 py-2 text-sm font-semibold transition-all ${
                  billing === "annual" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
                }`}
                onClick={() => setBilling("annual")}
                id="period-annual"
              >
                Annually
              </button>
            </div>
          </div>
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3" data-aos="fade-up">
            {PRICING_TIERS.map((tier, i) => {
              const isDark = tier.variant === "dark";
              const price =
                billing === "monthly"
                  ? formatUsd(tier.monthlyAmount)
                  : formatUsd(tier.monthlyAmount * 0.9) + tier.annualPriceSuffix;
              const articleClass = isDark
                ? "relative flex flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-navy to-navy-deep p-8 text-white shadow-xl"
                : "relative flex flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm";
              const ctaClass =
                tier.ctaKind === "sky"
                  ? "mt-auto block w-full rounded-lg bg-sky-100 py-3 text-center text-sm font-semibold text-navy transition-colors hover:bg-sky-200"
                  : tier.ctaKind === "primary"
                    ? "mt-auto block w-full rounded-lg bg-navy py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
                    : "mt-auto block w-full rounded-lg border border-slate-200 bg-slate-100 py-3 text-center text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-200";
              return (
                <article
                  key={tier.name}
                  className={`${articleClass} ${tier.highlight ? "ring-2 ring-navy ring-offset-2" : ""}`}
                  data-aos="fade-up"
                  data-aos-delay={i * 80}
                >
                  {billing === "annual" ? (
                    <div className="pointer-events-none absolute right-0 top-0 z-10 h-[5.25rem] w-[5.25rem] overflow-hidden sm:h-24 sm:w-24">
                      <div
                        className={`absolute right-[-35%] top-[18%] flex w-[140%] max-w-none justify-center bg-gradient-to-r from-navy to-navy-deep py-1.5 text-xs font-bold tracking-wide text-white shadow-md ring-1 ring-white/25 [transform:rotate(45deg)] sm:right-[-32%] sm:top-[20%] sm:py-2 sm:text-sm`}
                        role="img"
                        aria-label="10 percent off versus monthly"
                      >
                        <span className="-translate-y-px" aria-hidden={true}>
                          -10%
                        </span>
                      </div>
                    </div>
                  ) : null}
                  <h3
                    className={`text-lg font-semibold ${billing === "annual" ? "pr-10 sm:pr-12" : ""} ${isDark ? "opacity-95" : "text-slate-900"}`}
                  >
                    {tier.name}
                  </h3>
                  {tier.shortDescription ? (
                    <p
                      className={`mt-2 text-sm leading-relaxed ${isDark ? "text-white/85" : "text-slate-600"}`}
                    >
                      {tier.shortDescription}
                    </p>
                  ) : null}
                  <p className={`mt-2 text-4xl font-bold tracking-tight ${!isDark ? "text-slate-900" : ""}`}>
                    {price}
                    <span className={`text-base font-medium ${isDark ? "opacity-85" : "text-slate-500"}`}></span>
                  </p>
                  <p className={`mt-2 text-sm leading-relaxed ${isDark ? "opacity-90" : "text-slate-600"}`}>{tier.subtitle}</p>
                  <ul className={`my-6 flex-1 space-y-2 text-sm ${isDark ? "" : "text-slate-800"}`}>
                    {tier.features.map((f) => (
                      <li
                        key={f}
                        className={`relative pl-6 before:absolute before:left-0 before:font-bold before:content-['✓'] ${isDark ? "" : "before:text-slate-900"}`}
                      >
                        {f}
                      </li>
                    ))}
                  </ul>
                  {tier.cta === "Contact Sales" ? (
                    <Link className={ctaClass} to="/contact">
                      {tier.cta}
                    </Link>
                  ) : (
                    <button type="button" className={ctaClass} onClick={openLogin}>
                      {tier.cta}
                    </button>
                  )}
                </article>
              );
            })}
          </div>

          <div className="mx-auto mt-16 max-w-4xl sm:mt-20" data-aos="fade-up" data-aos-delay="80">
            <h3
              id="additional-fees-heading"
              className="text-center text-xl font-bold tracking-tight text-navy sm:text-2xl"
            >
              One Time Fees &amp; Add-Ons
            </h3>
            <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200 bg-white px-2 shadow-sm sm:px-0">
              <table
                className="w-full min-w-[28rem] text-left text-sm text-slate-800"
                aria-labelledby="additional-fees-heading"
              >
                <thead>
                  <tr className="border-b border-slate-900/25">
                    <th scope="col" className="px-4 py-4 font-semibold text-slate-900 sm:px-6 sm:py-5">
                      Item
                    </th>
                    <th scope="col" className="px-4 py-4 font-semibold text-slate-900 sm:px-6 sm:py-5">
                      Cost
                    </th>
                    <th scope="col" className="px-4 py-4 font-semibold text-slate-900 sm:px-6 sm:py-5">
                      Details
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {ADDITIONAL_FEES_ROWS.map((row) => (
                    <tr key={row.item} className="border-b border-slate-100 transition-colors last:border-0 hover:bg-slate-50">
                      <td className="px-4 py-5 align-top font-medium text-slate-900 sm:px-6 sm:py-6">{row.item}</td>
                      <td className="px-4 py-5 align-top text-slate-800 sm:px-6 sm:py-6">{row.cost}</td>
                      <td className="px-4 py-5 align-top text-slate-600 sm:px-6 sm:py-6">{row.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/*
          <div className="mx-auto mt-16 max-w-6xl sm:mt-20" data-aos="fade-up" data-aos-delay="120">
            <h3
              id="feature-comparison-heading"
              className="text-center text-xl font-bold tracking-tight text-navy sm:text-2xl"
            >
              Detailed Feature Comparison
            </h3>
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-lg bg-navy px-6 py-2.5 text-sm font-semibold text-white shadow-sm shadow-navy/20 transition-[background-color,transform,box-shadow] duration-300 ease-out hover:bg-navy-deep hover:shadow-md hover:shadow-navy/25 active:scale-[0.98]"
                aria-expanded={featureComparisonOpen}
                aria-controls="feature-comparison-panel"
                onClick={() => setFeatureComparisonOpen((open) => !open)}
              >
                {featureComparisonOpen ? "Hide Features" : "Compare All Features"}
                <svg
                  className={`h-4 w-4 shrink-0 transition-transform duration-300 ease-out ${featureComparisonOpen ? "rotate-180" : "rotate-0"}`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden={true}
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
            </div>
            <div
              id="feature-comparison-panel"
              className={`grid transition-[grid-template-rows,opacity,margin-top] duration-500 ease-in-out motion-reduce:transition-none ${
                featureComparisonOpen ? "mt-8 grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-0"
              }`}
              aria-hidden={!featureComparisonOpen}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
                  <table
                    className="w-full min-w-[44rem] border-collapse text-sm text-slate-800"
                    aria-labelledby="feature-comparison-heading"
                  >
                    <thead>
                      <tr className="bg-[#f8fafc]">
                        <th
                          scope="col"
                          className="border border-slate-200 px-4 py-4 text-left text-sm font-bold text-slate-800 sm:px-5 sm:py-4"
                        >
                          Group
                        </th>
                        <th
                          scope="col"
                          className="border border-slate-200 px-4 py-4 text-left text-sm font-bold text-slate-800 sm:px-5 sm:py-4"
                        >
                          Capability
                        </th>
                        <th
                          scope="col"
                          className="border border-slate-200 px-4 py-4 text-center text-sm font-bold text-slate-800 sm:px-5 sm:py-4"
                        >
                          Field Crew
                        </th>
                        <th
                          scope="col"
                          className="border border-slate-200 px-4 py-4 text-center text-sm font-bold text-slate-800 sm:px-5 sm:py-4"
                        >
                          Operations
                        </th>
                        <th
                          scope="col"
                          className="border border-slate-200 px-4 py-4 text-center text-sm font-bold text-slate-800 sm:px-5 sm:py-4"
                        >
                          Enterprise
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {FEATURE_COMPARISON_ROWS.map((row, i) => (
                        <tr
                          key={`${row.group}-${row.capability}`}
                          className="transition-colors hover:bg-slate-50/80"
                        >
                          {FEATURE_COMPARISON_GROUP_ROW_SPANS[i] > 0 ? (
                            <td
                              rowSpan={FEATURE_COMPARISON_GROUP_ROW_SPANS[i]}
                              className="border border-slate-200 px-4 py-4 align-middle text-sm font-semibold text-slate-800 sm:px-5 sm:py-4"
                            >
                              {row.group}
                            </td>
                          ) : null}
                          <td className="border border-slate-200 px-4 py-4 align-middle text-sm text-slate-700 sm:px-5 sm:py-4">
                            {row.capability}
                          </td>
                          <td className="border border-slate-200 px-3 py-4 text-center align-middle sm:px-4 sm:py-4">
                            <ComparisonStatusBadge value={row.fieldCrew} />
                          </td>
                          <td className="border border-slate-200 px-3 py-4 text-center align-middle sm:px-4 sm:py-4">
                            <ComparisonStatusBadge value={row.operations} />
                          </td>
                          <td className="border border-slate-200 px-3 py-4 text-center align-middle sm:px-4 sm:py-4">
                            <ComparisonStatusBadge value={row.enterprise} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
          */}
        </section>

        <section
          className={`${section} pb-16 md:pb-24`}
          id="testimonials"
          aria-roledescription="carousel"
          aria-label="Customer testimonials"
        >
          <div data-aos="fade-up">
            <h2 className={`${sectionTitle} mb-10 text-center`}>Trusted by Leading Field Teams</h2>
          </div>
          <div
            className="relative mx-auto max-w-2xl px-2"
            data-aos="fade-up"
            onMouseEnter={() => setTestimonialPaused(true)}
            onMouseLeave={() => setTestimonialPaused(false)}
          >
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${testimonialIndex * 100}%)` }}
                aria-live="polite"
              >
                {TESTIMONIALS.map((t) => (
                  <div key={t.name} className="w-full shrink-0 px-3 text-center">
                    <blockquote className="text-pretty text-base italic leading-relaxed text-slate-600 sm:text-lg">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    <div
                      className="mx-auto mb-3 mt-6 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 text-slate-900"
                      aria-hidden={true}
                    >
                      <TestimonialUserIcon className="h-10 w-10" />
                    </div>
                    <p className="font-bold text-slate-900">{t.name}</p>
                    <p className="mt-1 text-sm text-slate-600">{t.role}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                className="rounded-full border border-slate-200 bg-white p-2.5 text-slate-700 shadow-sm transition hover:bg-slate-50 hover:text-navy"
                aria-label="Previous testimonial"
                onClick={() =>
                  setTestimonialIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                }
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden={true}>
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <div className="flex gap-2" role="tablist" aria-label="Choose testimonial">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={i === testimonialIndex}
                    aria-label={`Testimonial ${i + 1} of ${TESTIMONIALS.length}`}
                    className={`h-2 rounded-full transition-all ${
                      i === testimonialIndex ? "w-8 bg-navy" : "w-2 bg-slate-300 hover:bg-slate-400"
                    }`}
                    onClick={() => setTestimonialIndex(i)}
                  />
                ))}
              </div>
              <button
                type="button"
                className="rounded-full border border-slate-200 bg-white p-2.5 text-slate-700 shadow-sm transition hover:bg-slate-50 hover:text-navy"
                aria-label="Next testimonial"
                onClick={() => setTestimonialIndex((i) => (i + 1) % TESTIMONIALS.length)}
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden={true}>
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </section>

        <section className={`${section} scroll-mt-24 pt-4 md:pt-8`} id="founder" aria-labelledby="founder-heading">
          <div className="relative mx-auto max-w-5xl" data-aos="fade-up">
            <div className="relative overflow-hidden rounded-[1.75rem] bg-[#eef4fb] px-6 py-8 sm:rounded-[2rem] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
              <div
                className="pointer-events-none absolute left-0 top-0 h-36 w-36 rounded-br-[2.25rem] bg-sky-100 sm:h-52 sm:w-52"
                aria-hidden={true}
              />
              <div className="relative grid items-start gap-8 md:grid-cols-[minmax(0,240px)_1fr] md:gap-12 lg:grid-cols-[minmax(0,260px)_1fr] lg:gap-16">
                <div className="relative mx-auto w-full max-w-[240px] md:mx-0 md:max-w-none">
                  <img
                    src="/images/Professional Office Portrait with Warm Smile 3.png"
                    alt="Noah Hobbs, Founder of Paloma Tech"
                    className="aspect-square w-full rounded-3xl object-cover object-[center_20%] shadow-sm"
                    width="560"
                    height="560"
                    loading="lazy"
                  />
                </div>
                <div className="text-center md:text-left">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                    A message from our founder
                  </p>
                  <h2
                    id="founder-heading"
                    className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-[2.05rem] lg:leading-[1.2]"
                  >
                    Built for the field. Made for the people in it.
                  </h2>
                  <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-slate-600 sm:text-lg md:mx-0">
                    After years working in the field, I saw how disconnected reporting, inventory, and daily operations can be. I founded Paloma Tech to bring those tools into one practical platform—helping field and office teams stay aligned and get more done.
                  </p>
                  <p className="mt-6 font-bold text-slate-900">Noah Hobbs</p>
                  <p className="mt-0.5 text-sm text-slate-500">Founder, Paloma Tech</p>
                </div>
              </div>
            </div>
          </div>
        </section>
    </main>
  );
}
