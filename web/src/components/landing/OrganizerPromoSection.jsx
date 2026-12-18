import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ORGANIZER_HIGHLIGHTS } from '../../data/landingData';
import { ArrowRightIcon, BarChartIcon } from '../Icons';
import OrganizerCanvas from './OrganizerCanvas';

gsap.registerPlugin(ScrollTrigger);

const TIER_BREAKDOWN = [
  { name: 'Early Bird', sold: '240 / 240', pct: 100, revenue: '₹2,39,760' },
  { name: 'General Access', sold: '512 / 600', pct: 85, revenue: '₹7,67,488' },
  { name: 'VIP Lounge', sold: '96 / 120', pct: 80, revenue: '₹2,87,904' },
];

export default function OrganizerPromoSection() {
  const sectionRef = useRef(null);
  const revenueRef = useRef(null);
  const soldRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.org-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.from('.org-tier-bar', {
        scaleX: 0,
        duration: 1.0,
        stagger: 0.12,
        ease: 'power3.out',
        transformOrigin: 'left center',
        scrollTrigger: {
          trigger: '.org-dashboard-card',
          start: 'top 80%',
          once: true,
        },
      });

      const counterState = { rev: 0, sold: 0 };
      gsap.to(counterState, {
        rev: 12.95,
        sold: 848,
        duration: 1.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.org-dashboard-card',
          start: 'top 80%',
          once: true,
        },
        onUpdate: () => {
          if (revenueRef.current) {
            revenueRef.current.textContent = `₹${counterState.rev.toFixed(2)}L`;
          }
          if (soldRef.current) {
            soldRef.current.textContent = `${Math.round(counterState.sold)} / 960`;
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="organizers"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#09090b] bg-[#09090b] py-24 text-white sm:py-28"
    >
      <div className="bg-swiss-grid-dark pointer-events-none absolute inset-0 opacity-60" />

      <OrganizerCanvas />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Live Organizer Dashboard Preview Card */}
          <div className="org-reveal order-2 lg:order-1 lg:col-span-6">
            <div className="org-dashboard-card rounded-3xl border border-white/15 bg-[#111116]/95 p-6 shadow-[0_28px_70px_rgba(0,0,0,0.6)] sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0052ff] text-white">
                    <BarChartIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono-meta text-[11px] text-zinc-400 uppercase">
                      Organizer Studio
                    </p>
                    <p className="font-display text-sm font-bold text-white">
                      Solstice Weekend · Live Sales
                    </p>
                  </div>
                </div>
                <span className="font-mono-meta rounded-full border border-[#0052ff]/50 bg-[#0052ff]/20 px-3 py-1 text-[11px] font-semibold text-[#60a5fa]">
                  ● LIVE
                </span>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="rounded-2xl border border-white/10 bg-[#09090b] p-3.5">
                  <p className="text-[11px] text-zinc-400">Gross Sales</p>
                  <p
                    ref={revenueRef}
                    className="font-mono-meta mt-1 text-base font-bold text-white sm:text-lg"
                  >
                    ₹12.95L
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#09090b] p-3.5">
                  <p className="text-[11px] text-zinc-400">Passes Sold</p>
                  <p
                    ref={soldRef}
                    className="font-mono-meta mt-1 text-base font-bold text-white sm:text-lg"
                  >
                    848 / 960
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#09090b] p-3.5">
                  <p className="text-[11px] text-zinc-400">Check-in Rate</p>
                  <p className="font-mono-meta mt-1 text-base font-bold text-[#60a5fa] sm:text-lg">
                    0.4s / QR
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {TIER_BREAKDOWN.map((tier) => (
                  <div
                    key={tier.name}
                    className="rounded-2xl border border-white/10 bg-[#09090b] p-4"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-white">{tier.name}</span>
                      <span className="font-mono-meta text-zinc-400">
                        {tier.sold} · <strong className="text-white">{tier.revenue}</strong>
                      </span>
                    </div>
                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="org-tier-bar h-full rounded-full bg-[#0052ff]"
                        style={{ width: `${tier.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Organizer Copy */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <p className="org-reveal font-mono-meta text-xs font-semibold tracking-widest text-[#60a5fa] uppercase">
              04 / For Organizers & Venues
            </p>
            <h2 className="org-reveal font-display mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Launch tiered ticketing & gate check-in in minutes
            </h2>
            <p className="org-reveal mt-4 text-base leading-relaxed text-zinc-300">
              Whether you’re hosting a 60-seat design workshop or a 5,000-attendee music festival,
              Converge gives your team real-time control over inventory, revenue, and verified entry.
            </p>

            <div className="org-reveal mt-8 space-y-5">
              {ORGANIZER_HIGHLIGHTS.map((item) => (
                <div key={item.title} className="border-l-2 border-[#0052ff] pl-4">
                  <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm text-zinc-400">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="org-reveal mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/register?role=ORGANIZER"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#09090b] transition-colors hover:bg-[#0052ff] hover:text-white"
              >
                Start Hosting on Converge
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                to="/login"
                className="text-sm font-medium text-zinc-300 underline-offset-4 hover:text-white hover:underline"
              >
                Organizer sign in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
