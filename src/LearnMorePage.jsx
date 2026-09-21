import { useEffect, useState } from "react";
import AOS from "aos";
import { PromoVideoModal } from "./components/PromoVideoModal.jsx";

const FEATURES = [
  {
    title: "Daily Operations Reporting",
    iconBg: "bg-blue-100 text-blue-600",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    description:
      "Standardize daily reports, reduce missed updates, and keep field teams aligned across rigs and shops.",
    bullets: ["Templates + quick fill", "Photo/attachments", "Approvals + audit trail"],
  },
  {
    title: "Tool & Asset Visibility",
    iconBg: "bg-orange-100 text-orange-600",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
    description:
      "Know what tools are where, what's in transit, and what needs attention — without chasing spreadsheets.",
    bullets: ["Inventory snapshots", "Shipments + receipts", "Maintenance notes"],
  },
  {
    title: "Smart Scheduling",
    iconBg: "bg-green-100 text-green-600",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
    ),
    description:
      "Coordinate tasks, inspections, and deliveries with lightweight scheduling designed for field reality.",
    bullets: ["Shift-friendly views", "Reminders", "Role-based access"],
  },
  {
    title: "Secure Document Control",
    iconBg: "bg-red-100 text-red-600",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
        <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
      </svg>
    ),
    description:
      "Store and share key docs with the right people — faster, safer, and trackable.",
    bullets: ["Permission controls", "Version history", "Download logs"],
  },
];

const WHO_FOR = [
  {
    title: "Field teams",
    text: "Fast reporting, fewer steps, clear expectations.",
    icon: (
      <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: "Supervisors",
    text: "Visibility into progress, issues, and missing updates.",
    icon: (
      <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    title: "Shop / logistics",
    text: "Track tools, shipments, and readiness.",
    icon: (
      <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
];

const FAQS = [
  {
    q: "Which package is right for my team?",
    a: "Field Crew fits individual contributors and small field teams that need jobs and runs tracking, tool inventory, standard field reports, basic billing, and standard email support. Operations is built for teams of up to seven who need deeper workflow control—collaborative sign-offs, circulation and service alerts, in-app communication, roles and permissions, custom reporting templates, and priority 24/7 support. Enterprise is for organizations that need the full software package plus open API access, AI integration and chat, custom dashboards, and a larger consulting allotment. Use the Detailed Feature Comparison on our pricing page to match your audience and workflow depth to a tier.",
  },
  {
    q: "Does each plan include lower-tier features?",
    a: "What's included at each tier is defined in the Detailed Feature Comparison on our pricing page—not every higher tier repeats every lower-tier line item in that table. Enterprise is offered as the full software package. If you need a definitive answer on how capabilities stack across Field Crew, Operations, and Enterprise for your contract, contact us and we'll confirm entitlements before you subscribe.",
  },
  {
    q: "How do consulting hours work?",
    a: "Operations includes 2 consulting hours and Enterprise includes 10 consulting hours as listed on each plan. Those hours are for hands-on help such as onboarding, workflow setup, and operational best practices. When they can be scheduled, whether they renew with your billing period, and any expiration rules are confirmed in your agreement at signup—contact sales if you need the details for your team.",
  },
  {
    q: "Can Paloma Tech connect to our systems?",
    a: "Enterprise includes open API capability so your team can connect Paloma Tech to existing systems and data flows you operate today. That API access is distinct from native, out-of-the-box integrations we may add over time; those would be productized connections rather than custom work through your API. Talk to us about your stack and we'll outline what's available on Enterprise today.",
  },
];

export default function LearnMorePage() {
  const [faqOpen, setFaqOpen] = useState(() => FAQS.map(() => true));
  const [promoVideoOpen, setPromoVideoOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    AOS.refresh();
  }, []);

  const toggleFaq = (index) => {
    setFaqOpen((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  return (
    <main className="bg-white">
      <section className="px-4 py-16 sm:px-8 md:py-20 lg:px-12" aria-labelledby="core-features-heading">
        <div className="mx-auto mb-12 max-w-3xl text-center" data-aos="fade-up">
          <h1 id="core-features-heading" className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Our Core Features
          </h1>
          <p className="mt-4 text-pretty text-base leading-relaxed text-slate-600 sm:text-lg">
            Everything you need for consistent, reliable operations — with a product surface that stays believable even before advanced analytics is fully implemented.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
          {FEATURES.map((f, i) => (
            <article
              key={f.title}
              className="relative rounded-xl border border-slate-200/80 bg-white p-6 shadow-md shadow-slate-200/50 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] hover:z-10 hover:scale-[1.04] hover:shadow-xl sm:p-8"
              data-aos="fade-up"
              data-aos-delay={i * 60}
            >
              <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full ${f.iconBg}`}>{f.icon}</div>
              <h2 className="text-lg font-bold text-slate-900">{f.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{f.description}</p>
              <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                {f.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-navy" aria-hidden />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-slate-100 bg-slate-50/80 px-4 py-16 sm:px-8 md:py-20 lg:px-12" aria-labelledby="what-paloma-heading">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2 lg:gap-14 lg:items-start">
          <div data-aos="fade-up">
            <h2 id="what-paloma-heading" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              What Paloma Tech does
            </h2>
            <p className="mt-4 text-pretty text-base leading-relaxed text-slate-600 sm:text-lg">
              Paloma Tech is a lightweight operations hub for drilling teams. It brings reporting, tasks, tools, schedules, and documents into one place, so supervisors have visibility, and field teams don&apos;t lose time on admin.
            </p>
            <button
              type="button"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/25 transition-colors hover:bg-navy-deep sm:px-5 sm:py-3 sm:text-base"
              onClick={() => setPromoVideoOpen(true)}
              aria-haspopup="dialog"
            >
              <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden={true}>
                <path d="M8 5v14l11-7L8 5z" />
              </svg>
              Watch Demo
            </button>
          </div>
          <div
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
            data-aos="fade-up"
            data-aos-delay="80"
          >
            <h3 className="text-lg font-bold text-slate-900">Who it&apos;s for</h3>
            <ul className="mt-6 space-y-5">
              {WHO_FOR.map((item) => (
                <li key={item.title} className="flex gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-navy">{item.icon}</span>
                  <div>
                    <p className="font-semibold text-slate-900">{item.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-8 md:py-20 lg:px-12" aria-labelledby="faq-heading">
        <div className="mx-auto mb-10 max-w-2xl text-center" data-aos="fade-up">
          <h2 id="faq-heading" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            FAQ
          </h2>
          <p className="mt-3 text-slate-600">Quick answers for people who are ready to understand the product.</p>
        </div>
        <div className="mx-auto max-w-3xl space-y-3">
          {FAQS.map((item, i) => (
            <div
              key={item.q}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
              data-aos="fade-up"
              data-aos-delay={i * 40}
            >
              <button
                type="button"
                className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50 sm:px-6 sm:text-base"
                onClick={() => toggleFaq(i)}
                aria-expanded={faqOpen[i]}
                aria-controls={`faq-panel-${i}`}
                id={`faq-trigger-${i}`}
              >
                {item.q}
                <svg
                  className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${faqOpen[i] ? "rotate-180" : ""}`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              <div
                id={`faq-panel-${i}`}
                role="region"
                aria-labelledby={`faq-trigger-${i}`}
                className={`grid transition-[grid-template-rows] duration-200 ease-out ${faqOpen[i] ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="min-h-0 overflow-hidden">
                  <p className="border-t border-slate-100 px-5 pb-5 pt-3 text-sm leading-relaxed text-slate-600 sm:px-6 sm:text-base">
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <PromoVideoModal
        open={promoVideoOpen}
        onClose={() => setPromoVideoOpen(false)}
        title="Paloma Tech Introduction"
        titleId="learn-more-promo-video-title"
      />
    </main>
  );
}
