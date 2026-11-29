import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { InstituteConfig } from '../data/instituteData';

gsap.registerPlugin(ScrollTrigger);

interface CounterMetric {
  id: string;
  target: number;
  suffix: string;
  label: string;
  detail: string;
}

interface CommunityStatsCounterProps {
  config: InstituteConfig;
}

export function CommunityStatsCounter({ config }: CommunityStatsCounterProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const numberRefs = useRef<Array<HTMLSpanElement | null>>([]);

  const metrics: CounterMetric[] = useMemo(() => {
    const parsedReviews = parseInt(config.reviews.replace(/[^0-9]/g, ''), 10) || 120;
    const hasPlusOnReviews = config.reviews.includes('+') || parsedReviews >= 100;

    return [
      {
        id: 'happy-students',
        target: 500,
        suffix: '+',
        label: 'Happy Students & Admissions',
        detail: `Active & alumni families across ${config.city}`,
      },
      {
        id: 'verified-reviews',
        target: parsedReviews,
        suffix: hasPlusOnReviews ? '+' : '',
        label: 'Verified Google Reviews',
        detail: `Rated ${config.rating}/5 by parents & scholars`,
      },
      {
        id: 'qualification-rate',
        target: 94,
        suffix: '%+',
        label: 'Distinction & Qualification Rate',
        detail: 'Consistent 90%+ & top percentile scores',
      },
      {
        id: 'batch-cap',
        target: 30,
        suffix: '',
        label: 'Max Students Per Classroom',
        detail: 'Personal notebook & doubt tracking daily',
      },
    ];
  }, [config.city, config.rating, config.reviews]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        metrics.forEach((metric, index) => {
          const el = numberRefs.current[index];
          if (!el) return;

          const counter = { value: 0 };
          el.textContent = `0${metric.suffix}`;

          gsap.to(counter, {
            value: metric.target,
            duration: 1.75,
            delay: index * 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 88%',
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${Math.round(counter.value).toLocaleString('en-IN')}${metric.suffix}`;
            },
          });
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      metrics.forEach((metric, index) => {
        const el = numberRefs.current[index];
        if (el) {
          el.textContent = `${metric.target.toLocaleString('en-IN')}${metric.suffix}`;
        }
      });
    });

    return () => mm.revert();
  }, [metrics]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="community-trust-heading"
      className="bg-white border-b border-[#E7E1D5] py-12 sm:py-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E7E1D5]">
          <div>
            <p className="text-sm font-semibold text-[#C2410C]">
              Community Trust &amp; Track Record
            </p>
            <h2
              id="community-trust-heading"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B] mt-1"
            >
              Trusted by 500+ Happy Students &amp; Parents in {config.city}
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md leading-relaxed">
            Real classroom outcomes built on personal mentorship, transparent parent reporting, and strictly capped batch sizes.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E7E1D5] pt-8 gap-y-8 sm:gap-y-0">
          {metrics.map((metric, index) => (
            <div
              key={metric.id}
              className="sm:px-6 first:sm:pl-0 last:sm:pr-0 pt-6 sm:pt-0 first:pt-0"
            >
              <p className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#1E3A8A] tabular-nums-strict leading-none">
                <span
                  ref={(node) => {
                    numberRefs.current[index] = node;
                  }}
                >
                  {metric.target.toLocaleString('en-IN')}
                  {metric.suffix}
                </span>
              </p>
              <h3 className="text-sm sm:text-base font-bold text-[#1E293B] mt-3 leading-snug">
                {metric.label}
              </h3>
              <p className="text-xs sm:text-[13px] text-slate-600 mt-1 leading-relaxed">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
