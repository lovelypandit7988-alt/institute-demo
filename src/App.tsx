import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Phone,
  MessageCircle,
  Star,
  CheckCircle2,
  Users,
  BookOpen,
  Award,
  MapPin,
  Clock,
  ShieldCheck,
  GraduationCap,
  Navigation,
  FileText,
  ArrowRight,
  BellRing,
  ClipboardCheck,
} from 'lucide-react';
import {
  COURSE_PRESETS,
  TOPPERS_PRESETS,
  getInstituteFaqs,
  getInstituteReviews,
  parseInstituteConfig,
} from './data/instituteData';
import { applyDynamicSeo } from './lib/seo';
import { DemoInquiryCard } from './components/DemoInquiryCard';
import { CommunityStatsCounter } from './components/CommunityStatsCounter';
import { FaqAccordion } from './components/FaqAccordion';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);

  // 1. Exact URL query parameter compatibility (?name, ?city, ?course, ?rating, ?reviews, ?address, ?phone, ?type)
  const config = useMemo(() => parseInstituteConfig(window.location.search), []);
  const batches = useMemo(() => COURSE_PRESETS[config.type], [config.type]);
  const toppers = useMemo(() => TOPPERS_PRESETS[config.type], [config.type]);
  const reviews = useMemo(() => getInstituteReviews(config), [config]);
  const faqs = useMemo(() => getInstituteFaqs(config), [config]);

  // 2. Dynamic Document Head, Open Graph, Twitter Card & Dual JSON-LD SEO Engine
  useEffect(() => {
    applyDynamicSeo(config, batches, faqs);
  }, [config, batches, faqs]);

  // 3. Lightweight GSAP + ScrollTrigger Entrance Animations (respects prefers-reduced-motion)
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.hero-animate', {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        const revealSections = gsap.utils.toArray<HTMLElement>('.reveal-section');
        revealSections.forEach((section) => {
          gsap.from(section, {
            y: 28,
            opacity: 0,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 88%',
              once: true,
            },
          });
        });
      }, rootRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  // 4. Direct Conversion Links (Zero window.open / window.alert)
  const buildWhatsAppUrl = (customText?: string) => {
    const text =
      customText ||
      `Hi ${config.name} team! I visited your website and want to book a FREE 3-Day Demo Class and check 2026–27 batch timings for ${config.course} in ${config.city}.`;
    return `https://wa.me/${config.phone}?text=${encodeURIComponent(text)}`;
  };

  const defaultWhatsAppUrl = buildWhatsAppUrl();
  const telHref = `tel:+${config.phone}`;

  const mapQuery = encodeURIComponent(`${config.name}, ${config.address}`);
  const googleMapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
  const googleMapsEmbedUrl = `https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <div
      ref={rootRef}
      className="min-h-screen bg-[#FDFBF7] text-[#1E293B] antialiased selection:bg-orange-200 selection:text-[#1E293B] pb-[72px] md:pb-0"
    >
      {/* SECTION 1A: Top Admission Urgency Bar — Royal Navy with Pulsing Coral-Orange Indicator */}
      <div
        role="region"
        aria-label="2026–27 Admissions Announcement"
        className="bg-[#1E3A8A] text-white text-xs sm:text-[13px] py-2.5 px-4 border-b border-blue-900"
      >
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-2.5 flex-wrap text-center">
          <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-300 opacity-80" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#F97316]" />
          </span>
          <span className="font-bold text-orange-300 tracking-wide">
            Admissions Open 2026–27:
          </span>
          <span className="text-blue-50">
            Book a{' '}
            <a
              href="#book-demo"
              className="font-semibold text-white underline decoration-[#F97316] underline-offset-2 hover:text-orange-200 transition-colors"
            >
              3-Day Free Demo Class
            </a>{' '}
            at {config.name}, {config.city}
          </span>
        </div>
      </div>

      {/* SECTION 1B: Sticky Glass Header on Soft Cream */}
      <header className="sticky top-0 z-40 bg-[#FDFBF7]/92 backdrop-blur-md border-b border-[#E7E1D5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Brand Mark */}
          <a
            href="#top"
            aria-label={`${config.name} Home`}
            className="flex items-center gap-2.5 min-w-0 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A] rounded-lg"
          >
            <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-[#1E3A8A] text-white flex items-center justify-center shrink-0 shadow-xs">
              <GraduationCap className="h-5 w-5 text-orange-300" aria-hidden="true" />
            </div>
            <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-[#1E293B] truncate max-w-[180px] sm:max-w-[260px]">
              {config.name}
            </span>
          </a>

          {/* Primary Smooth-Scroll Navigation */}
          <nav
            aria-label="Primary sections"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#results"
              className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
            >
              Results
            </a>
            <a
              href="#batches"
              className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
            >
              Batches
            </a>
            <a
              href="#why-us"
              className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
            >
              Methodology
            </a>
            <a
              href="#reviews"
              className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
            >
              Reviews
            </a>
            <a
              href="#faq"
              className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
            >
              FAQs
            </a>
            <a
              href="#location"
              className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
            >
              Campus
            </a>
          </nav>

          {/* Header Actions: Call Now + Coral-Orange Book Demo CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={telHref}
              aria-label={`Call ${config.name} at ${config.formattedPhone}`}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl border border-[#D8D0C1] bg-white hover:bg-[#F5F0E6]/60 text-[#1E293B] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
            >
              <Phone className="h-4 w-4 text-[#1E3A8A]" aria-hidden="true" />
              <span>Call Now</span>
            </a>

            <a
              href={defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Book a 3-day free demo at ${config.name} on WhatsApp`}
              className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-gradient-to-b from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Book Demo</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* SECTION 2: 2-Column Split Hero on Luminous Soft Cream */}
        <section
          aria-labelledby="hero-heading"
          className="relative bg-gradient-to-b from-[#FDFBF7] via-[#FDFBF7] to-[#F5F0E6]/75 pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-[#E7E1D5]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Left Column */}
            <div className="lg:col-span-7 space-y-6">
              {/* Google Rating Pill */}
              <div className="hero-animate inline-flex items-center gap-2.5 bg-[#FFF7ED] border border-orange-200/90 px-3.5 py-1.5 rounded-full">
                <div className="flex items-center gap-0.5 text-[#F97316]" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star key={star} className="h-3.5 w-3.5 fill-[#F97316] text-[#F97316]" />
                  ))}
                </div>
                <span className="text-xs sm:text-sm font-bold text-[#1E293B] tabular-nums-strict">
                  {config.rating}/5 Google Rating · {config.reviews} Reviews in {config.city}
                </span>
              </div>

              {/* Single Keyword-Rich H1 */}
              <h1
                id="hero-heading"
                className="hero-animate text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold tracking-tight text-[#1E293B] leading-[1.13]"
              >
                Result-Oriented{' '}
                <span className="text-[#1E3A8A] underline decoration-[#F97316] decoration-4 underline-offset-4">
                  {config.course}
                </span>{' '}
                Coaching in {config.city} at {config.name}
              </h1>

              <p className="hero-animate text-base sm:text-[17px] text-slate-600 leading-relaxed max-w-2xl">
                Small classrooms capped at 30 students, printed NCERT &amp; exam workbooks, and weekly OMR mock evaluations. Experience our teaching firsthand with{' '}
                <strong className="font-semibold text-[#1E293B]">3 Free Trial Classes</strong> before admission.
              </p>

              {/* Hero Conversion Actions */}
              <div className="hero-animate flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={defaultWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-gradient-to-b from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white font-bold text-sm sm:text-base shadow-md shadow-orange-500/20 transition-all hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Book Free Demo on WhatsApp</span>
                </a>

                <a
                  href={telHref}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-[#1E3A8A] hover:bg-blue-950 text-white font-bold text-sm sm:text-base transition-all hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                >
                  <Phone className="h-4 w-4 text-orange-300 shrink-0" aria-hidden="true" />
                  <span>Call Counselor</span>
                </a>

                <a
                  href="#location"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-white hover:bg-[#F5F0E6]/60 text-[#1E293B] font-semibold text-sm sm:text-base border border-[#D8D0C1] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                >
                  <Navigation className="h-4 w-4 text-[#1E3A8A] shrink-0" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>
              </div>

              {/* 3 Trust Micro-Highlights */}
              <div
                aria-label="Key academic benchmarks"
                className="hero-animate grid grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-[#E7E1D5] max-w-xl"
              >
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E3A8A] tabular-nums-strict">
                    Max 30
                  </p>
                  <p className="text-xs sm:text-[13px] text-slate-600 font-medium mt-0.5">
                    Students Per Batch
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E3A8A] tabular-nums-strict">
                    94%+
                  </p>
                  <p className="text-xs sm:text-[13px] text-slate-600 font-medium mt-0.5">
                    Board &amp; Exam Pass Rate
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E3A8A]">
                    Daily
                  </p>
                  <p className="text-xs sm:text-[13px] text-slate-600 font-medium mt-0.5">
                    1-on-1 Doubt Desk
                  </p>
                </div>
              </div>
            </div>

            {/* Hero Right Column: Interactive Lead & Demo Form Card */}
            <div className="hero-animate lg:col-span-5">
              <DemoInquiryCard
                config={config}
                batches={batches}
                buildWhatsAppUrl={buildWhatsAppUrl}
              />
            </div>
          </div>
        </section>

        {/* Dynamic GSAP 'Happy Students' Community Trust Counter */}
        <CommunityStatsCounter config={config} />

        {/* SECTION 3: Hall of Fame / Top Results 4-Card Achiever Showcase */}
        <section
          id="results"
          aria-labelledby="results-heading"
          className="reveal-section scroll-mt-24 py-16 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#C2410C]">
                Hall of Fame · Verified Academic Results
              </p>
              <h2
                id="results-heading"
                className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1E293B] mt-1.5"
              >
                Top Results &amp; Rankers at {config.name}, {config.city}
              </h2>
            </div>
            <p className="text-sm sm:text-[15px] text-slate-600 max-w-md leading-relaxed">
              Consistent board distinctions and national selections achieved through weekly OMR assessments and individual mentor feedback.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {toppers.map((topper) => (
              <article
                key={topper.name}
                className="bg-white rounded-2xl border border-[#E7E1D5] p-6 transition-all duration-200 hover:border-blue-200 hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      aria-hidden="true"
                      className="h-10 w-10 rounded-xl bg-[#EFF6FF] border border-blue-200/80 text-[#1E3A8A] font-display font-bold text-sm flex items-center justify-center shrink-0"
                    >
                      {topper.initials}
                    </div>
                    <span className="text-xs font-medium text-slate-500">
                      {topper.year}
                    </span>
                  </div>

                  <p className="font-display text-3xl font-extrabold text-[#1E3A8A] tracking-tight tabular-nums-strict mt-5">
                    {topper.score}
                  </p>
                  <h3 className="text-base font-bold text-[#1E293B] mt-1">
                    {topper.name}
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">{topper.exam}</p>
                </div>

                <p className="mt-4 pt-3.5 border-t border-[#F0EAE0] text-xs font-semibold text-[#C2410C]">
                  {topper.recognition}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 4: Dynamic 3-Card Batches & Programs Grid */}
        <section
          id="batches"
          aria-labelledby="batches-heading"
          className="reveal-section scroll-mt-24 py-16 sm:py-20 bg-white border-y border-[#E7E1D5]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-12">
              <p className="text-sm font-semibold text-[#C2410C]">
                Academic Calendar 2026–27
              </p>
              <h2
                id="batches-heading"
                className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1E293B] mt-1.5"
              >
                2026–27 {config.course} Batches in {config.city}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2.5 leading-relaxed">
                Select a structured batch aligned with your upcoming exam timeline and request the detailed fee structure directly on WhatsApp.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {batches.map((batch) => {
                const batchWaUrl = buildWhatsAppUrl(
                  `Hi ${config.name}, please share the 2026–27 fee card, syllabus schedule, and 3-day free demo timing for "${batch.title}" in ${config.city}.`
                );

                return (
                  <article
                    key={batch.id}
                    className="bg-[#FDFBF7] rounded-2xl border border-[#E7E1D5] p-6 sm:p-7 hover:bg-white hover:border-blue-200 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                  >
                    <div>
                      {/* Clean Metadata Line + Seat Availability */}
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[#1E3A8A]">
                          {batch.tag}
                        </span>
                        <span className="font-bold text-[#C2410C] bg-[#FFF7ED] border border-orange-200/90 px-2.5 py-0.5 rounded-md tabular-nums-strict whitespace-nowrap shrink-0">
                          {batch.seats}
                        </span>
                      </div>

                      <h3 className="text-xl font-extrabold text-[#1E293B] mt-3.5 leading-snug">
                        {batch.title}
                      </h3>

                      <p className="text-xs font-medium text-slate-600 flex items-center gap-1.5 mt-2">
                        <Clock className="h-3.5 w-3.5 text-[#F97316] shrink-0" aria-hidden="true" />
                        <span>{batch.schedule}</span>
                      </p>

                      <ul className="mt-5 pt-5 border-t border-[#E7E1D5] space-y-3">
                        {batch.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2.5 text-sm text-slate-700 leading-snug"
                          >
                            <CheckCircle2
                              className="h-4 w-4 text-[#1E3A8A] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={batchWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 w-full min-h-[44px] py-3 px-4 rounded-xl bg-[#1E3A8A] hover:bg-blue-950 text-white text-sm font-bold transition-colors flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                    >
                      <FileText className="h-4 w-4 text-orange-300 shrink-0" aria-hidden="true" />
                      <span>Get Fee Card on WhatsApp</span>
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 5: 3-Step Admission Process Strip */}
        <section
          aria-labelledby="admission-process-heading"
          className="reveal-section py-16 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6"
        >
          <div className="bg-white rounded-3xl border border-[#E7E1D5] p-6 sm:p-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E7E1D5]">
              <div>
                <p className="text-sm font-semibold text-[#C2410C]">
                  Transparent Enrollment
                </p>
                <h2
                  id="admission-process-heading"
                  className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B] mt-1"
                >
                  3-Step Admission Process at {config.name}, {config.city}
                </h2>
              </div>
              <a
                href="#book-demo"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E3A8A] hover:text-blue-950 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Reserve Trial Slot</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E7E1D5] pt-2">
              {[
                {
                  number: '01',
                  title: 'Free 3-Day Trial',
                  desc: `Attend 3 full regular classes at our ${config.city} campus at zero cost to evaluate teaching clarity and classroom discipline.`,
                },
                {
                  number: '02',
                  title: 'Diagnostic Assessment',
                  desc: 'Complete a short concept-baseline test with faculty to map weak topics and confirm merit scholarship eligibility.',
                },
                {
                  number: '03',
                  title: 'Personal Mentorship',
                  desc: 'Join your capped 30-student batch, receive the printed study module kit, and activate weekly parent score reports.',
                },
              ].map((step) => (
                <article
                  key={step.number}
                  className="py-6 md:py-4 md:px-6 first:md:pl-0 last:md:pr-0"
                >
                  <p className="font-display text-sm font-extrabold text-[#C2410C] tabular-nums-strict">
                    {step.number}.
                  </p>
                  <h3 className="text-lg font-extrabold text-[#1E293B] mt-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {step.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: 4-Pillar Bento Grid ("Why Parents in {city} Choose {name}") — Warm Cream & Royal Navy Accent */}
        <section
          id="why-us"
          aria-labelledby="why-us-heading"
          className="reveal-section scroll-mt-24 bg-[#F5F0E6]/75 border-y border-[#E7E1D5] py-16 sm:py-24"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-12">
              <p className="text-sm font-semibold text-[#C2410C]">
                The {config.name} Academic System
              </p>
              <h2
                id="why-us-heading"
                className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1E293B] mt-1.5"
              >
                Why Parents in {config.city} Choose {config.name}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                Built around individual student accountability rather than crowded lecture halls.
              </p>
            </div>

            {/* Asymmetric 12-Column Bento Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Pillar 1 — Wide Card (7 cols) */}
              <article className="lg:col-span-7 rounded-2xl bg-white border border-[#E7E1D5] p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="h-11 w-11 rounded-xl bg-[#EFF6FF] border border-blue-200/80 text-[#1E3A8A] flex items-center justify-center">
                      <Users className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-semibold text-[#C2410C] tabular-nums-strict">
                      Strict 30-Seat Cap
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#1E293B] mt-5">
                    Small Batch Size (Max 30 Students)
                  </h3>
                  <p className="text-sm sm:text-[15px] text-slate-600 mt-2.5 leading-relaxed max-w-xl">
                    Unlike 150-student coaching halls where backbenchers go unnoticed, every faculty member at {config.name} tracks each student’s notebook, homework completion, and concept grip personally.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-5 border-t border-[#E7E1D5]">
                  <div>
                    <p className="font-display text-xl sm:text-2xl font-extrabold text-[#1E3A8A] tabular-nums-strict">
                      1 : 30
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Maximum Teacher-Student Ratio
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-xl sm:text-2xl font-extrabold text-[#C2410C] tabular-nums-strict">
                      100%
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Weekly Copy &amp; Assignment Audits
                    </p>
                  </div>
                </div>
              </article>

              {/* Pillar 2 (5 cols) */}
              <article className="lg:col-span-5 rounded-2xl bg-white border border-[#E7E1D5] p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="h-11 w-11 rounded-xl bg-[#FFF7ED] border border-orange-200/80 text-[#EA580C] flex items-center justify-center">
                    <BookOpen className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1E293B] mt-5">
                    Printed Study Material
                  </h3>
                  <p className="text-sm sm:text-[15px] text-slate-600 mt-2.5 leading-relaxed">
                    Structured chapter booklets, formula handbooks, NCERT Exemplar drills, and 10-year PYQ workbooks are included in the batch kit—eliminating random guidebooks.
                  </p>
                </div>
                <p className="mt-6 pt-4 border-t border-[#E7E1D5] text-xs font-medium text-slate-500">
                  Updated for 2026–27 NCERT &amp; exam blueprints
                </p>
              </article>

              {/* Pillar 3 (5 cols) */}
              <article className="lg:col-span-5 rounded-2xl bg-white border border-[#E7E1D5] p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="h-11 w-11 rounded-xl bg-[#FFF7ED] border border-orange-200/80 text-[#EA580C] flex items-center justify-center">
                    <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1E293B] mt-5">
                    Daily Doubt Counters
                  </h3>
                  <p className="text-sm sm:text-[15px] text-slate-600 mt-2.5 leading-relaxed">
                    Dedicated post-class faculty desks let students stay back for 1-on-1 numericals and conceptual clearance so confusion never piles up before exams.
                  </p>
                </div>
                <p className="mt-6 pt-4 border-t border-[#E7E1D5] text-xs font-medium text-slate-500">
                  Includes 1-on-1 backup classes for missed school-exam days
                </p>
              </article>

              {/* Pillar 4 — Focal Royal Navy Marquee Card (7 cols) */}
              <article className="lg:col-span-7 rounded-2xl bg-[#1E3A8A] text-white border border-blue-900 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="h-11 w-11 rounded-xl bg-white/10 border border-white/20 text-orange-300 flex items-center justify-center">
                      <BellRing className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-semibold text-orange-300">
                      Every Monday on WhatsApp
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mt-5">
                    Parent Test-Score &amp; Attendance Alerts
                  </h3>
                  <p className="text-sm sm:text-[15px] text-blue-100 mt-2.5 leading-relaxed max-w-xl">
                    Parents receive direct weekly WhatsApp scorecards showing chapter-test marks, batch rank progression, absent notifications, and teacher remarks—keeping home and classroom aligned.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-5 border-t border-blue-800 text-xs sm:text-sm text-blue-50">
                  <span className="inline-flex items-center gap-2 font-medium">
                    <Award className="h-4 w-4 text-orange-300 shrink-0" aria-hidden="true" />
                    Weekly OMR &amp; Subjective Tests
                  </span>
                  <span className="inline-flex items-center gap-2 font-medium">
                    <ShieldCheck className="h-4 w-4 text-orange-300 shrink-0" aria-hidden="true" />
                    Monthly Parent-Teacher Reviews
                  </span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* SECTION 7: Verified Parent & Student Google Reviews Grid */}
        <section
          id="reviews"
          aria-labelledby="reviews-heading"
          className="reveal-section scroll-mt-24 py-16 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-semibold text-[#C2410C]">
                Google Verified Feedback
              </p>
              <h2
                id="reviews-heading"
                className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1E293B] mt-1.5"
              >
                Verified Parent &amp; Student Reviews in {config.city}
              </h2>
            </div>

            <div className="flex items-center gap-3 bg-white border border-[#E7E1D5] rounded-xl px-4 py-2.5 self-start md:self-auto">
              <div className="flex items-center gap-0.5 text-[#F97316]" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-[#F97316]" />
                ))}
              </div>
              <span className="text-sm font-bold text-[#1E293B] tabular-nums-strict">
                {config.rating} / 5.0
              </span>
              <span className="text-xs text-slate-600">
                ({config.reviews} Reviews)
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="bg-white rounded-2xl border border-[#E7E1D5] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div
                      className="flex items-center gap-0.5 text-[#F97316]"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-[#F97316]" aria-hidden="true" />
                      ))}
                    </div>
                    <span className="text-xs text-slate-500">{review.date}</span>
                  </div>

                  <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                    “{review.quote}”
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F0EAE0]">
                  <h3 className="text-sm font-bold text-[#1E293B]">
                    {review.author}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {review.role} ·{' '}
                    <span className="font-semibold text-[#1E3A8A]">{review.outcome}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 8: Interactive FAQ Accordion (Synced with FAQPage JSON-LD) */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="reveal-section scroll-mt-24 py-16 sm:py-20 bg-white border-y border-[#E7E1D5]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm font-semibold text-[#C2410C]">
                Parent Admissions Desk
              </p>
              <h2
                id="faq-heading"
                className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1E293B]"
              >
                Frequently Asked Questions — {config.name}, {config.city}
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Clear answers regarding free trial sessions, batch capacity, missed-class backup support, and flexible fee installments.
              </p>

              <div className="pt-3 flex flex-wrap gap-3">
                <a
                  href={defaultWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-gradient-to-b from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white text-sm font-bold shadow-xs transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Ask on WhatsApp</span>
                </a>
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl border border-[#D8D0C1] bg-[#FDFBF7] hover:bg-[#F5F0E6] text-[#1E293B] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 text-[#1E3A8A] shrink-0" aria-hidden="true" />
                  <span>{config.formattedPhone}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <FaqAccordion faqs={faqs} />
            </div>
          </div>
        </section>

        {/* SECTION 9: Campus Visit & Directions Hub — Deep Royal Navy Brand Band */}
        <section
          id="location"
          aria-labelledby="location-heading"
          className="reveal-section scroll-mt-24 py-16 sm:py-20 bg-[#1E3A8A] text-white"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Campus Details & Direct Conversion Buttons */}
            <div className="lg:col-span-5 space-y-5">
              <p className="text-sm font-semibold text-orange-300">
                Campus Visit &amp; Counseling Desk
              </p>
              <h2
                id="location-heading"
                className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white"
              >
                Visit {config.name} Campus in {config.city}
              </h2>

              <address className="not-italic space-y-3.5 text-sm sm:text-[15px] text-blue-100">
                <p className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-orange-300 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{config.address}</span>
                </p>
                <p className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-orange-300 shrink-0" aria-hidden="true" />
                  <span>Visiting &amp; Demo Hours: Mon – Sun, 8:00 AM – 8:00 PM</span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-orange-300 shrink-0" aria-hidden="true" />
                  <a
                    href={telHref}
                    className="hover:text-white underline decoration-blue-400 underline-offset-4 transition-colors tabular-nums-strict"
                  >
                    {config.formattedPhone}
                  </a>
                </p>
              </address>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-3 rounded-xl bg-white hover:bg-[#FDFBF7] text-[#1E3A8A] font-bold text-sm transition-colors whitespace-nowrap"
                >
                  <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>

                <a
                  href={telHref}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/25 transition-colors whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 text-orange-300 shrink-0" aria-hidden="true" />
                  <span>Call Center</span>
                </a>

                <a
                  href={defaultWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:col-span-2 inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-3 rounded-xl bg-gradient-to-b from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white font-bold text-sm shadow-md shadow-blue-950/25 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Zero-API-Key Lazy-Loaded Google Maps Embed with Explicit CLS Dimensions */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl overflow-hidden border-2 border-white/20 bg-blue-950/40 h-[320px] sm:h-[360px] w-full shadow-lg">
                <iframe
                  title={`Google Map location for ${config.name} in ${config.city}`}
                  src={googleMapsEmbedUrl}
                  width="640"
                  height="360"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Semantic Footer on Soft Cream */}
      <footer className="bg-[#FDFBF7] text-slate-600 border-t border-[#E7E1D5] py-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm">
          <div>
            <p className="font-display font-bold text-[#1E293B]">{config.name}</p>
            <p className="mt-0.5 text-slate-600">
              {config.course} Coaching · {config.city}
            </p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
            <a href="#results" className="hover:text-[#1E3A8A] transition-colors">
              Results
            </a>
            <a href="#batches" className="hover:text-[#1E3A8A] transition-colors">
              Batches
            </a>
            <a href="#why-us" className="hover:text-[#1E3A8A] transition-colors">
              Methodology
            </a>
            <a href="#faq" className="hover:text-[#1E3A8A] transition-colors">
              FAQs
            </a>
            <a href="#location" className="hover:text-[#1E3A8A] transition-colors">
              Directions
            </a>
          </nav>
          <p className="text-xs text-slate-500">
            © 2026 {config.name}. All rights reserved.
          </p>
        </div>
      </footer>

      {/* SECTION 10: Sticky 3-Button Mobile Bottom Bar (Call | WhatsApp | Map) */}
      <nav
        aria-label="Mobile quick actions"
        className="fixed bottom-0 inset-x-0 z-50 md:hidden bg-[#FDFBF7]/95 backdrop-blur-md border-t border-[#E7E1D5] px-3 py-2 grid grid-cols-3 gap-2 shadow-lg"
      >
        <a
          href={telHref}
          aria-label={`Call ${config.name}`}
          className="min-h-[44px] bg-[#1E3A8A] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <Phone className="h-4 w-4 text-orange-300 shrink-0" aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href={defaultWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat on WhatsApp with ${config.name}`}
          className="min-h-[44px] bg-gradient-to-b from-[#F97316] to-[#EA580C] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <a
          href={googleMapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Get directions to ${config.name}`}
          className="min-h-[44px] bg-[#1E293B] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <Navigation className="h-4 w-4 text-orange-300 shrink-0" aria-hidden="true" />
          <span>Map</span>
        </a>
      </nav>
    </div>
  );
}
