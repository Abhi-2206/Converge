import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useSmoothScroll } from '../../animations/SmoothScrollProvider';
import { ArrowRightIcon, MapPinIcon, SearchIcon, SparklesIcon } from '../Icons';
import HeroCanvas from './HeroCanvas';

export default function HeroSection({ onQuickSearch }) {
  const sectionRef = useRef(null);
  const { scrollTo } = useSmoothScroll();
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('All Cities');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onQuickSearch) {
      onQuickSearch({ query: query.trim(), city });
    }
    scrollTo('#featured-events');
  };

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#07070b] pt-28 pb-20 sm:pt-36 sm:pb-24"
    >
      <div className="bg-converge-grid pointer-events-none absolute inset-0 opacity-60" />

      {/* Atmospheric ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[460px] w-[460px] -translate-x-1/2 rounded-full bg-[#ff5a36]/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[440px] w-[440px] rounded-full bg-[#7c5cff]/18 blur-[140px]"
      />

      <HeroCanvas />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="hero-stagger mb-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3.5 py-1.5 backdrop-blur-md">
            <SparklesIcon className="h-3.5 w-3.5 text-[#ff5a36]" />
            <span className="font-mono-meta text-xs tracking-wider text-[#d6d4de] uppercase">
              Curated live events · Instant QR ticketing
            </span>
          </div>

          <h1 className="hero-stagger font-display text-4xl leading-[1.04] font-extrabold tracking-tight text-[#f5f3ee] sm:text-6xl lg:text-[4.4rem]">
            Where Live Moments{' '}
            <span className="text-gradient-converge">Converge.</span>
          </h1>

          <p className="hero-stagger mt-6 max-w-xl text-base leading-relaxed text-[#a8a7b4] sm:text-lg">
            Discover underground sound festivals, builder summits, and cultural experiences across
            India. Lock seats atomically, pay with Razorpay, and walk in with an encrypted QR pass.
          </p>

          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#featured-events"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#featured-events');
              }}
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#ff5a36] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(255,90,54,0.35)] transition-all hover:-translate-y-0.5 hover:bg-[#ff6d4d]"
            >
              Discover Upcoming Events
              <ArrowRightIcon className="h-4 w-4" />
            </a>
            <Link
              to="/register?role=ORGANIZER"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-[#f5f3ee] backdrop-blur-md transition-all hover:border-white/25 hover:bg-white/10"
            >
              Host an Event
            </Link>
          </div>

          {/* Integrated Discovery Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="hero-stagger glass-panel mt-10 flex flex-col gap-2 rounded-2xl p-2 sm:flex-row sm:items-center"
          >
            <div className="flex flex-1 items-center gap-3 rounded-xl px-3.5 py-2.5">
              <SearchIcon className="h-4 w-4 shrink-0 text-[#9b9ba6]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search festivals, AI summits, workshops..."
                className="w-full bg-transparent text-sm text-[#f5f3ee] placeholder-[#747380] focus:outline-none"
              />
            </div>

            <div className="hidden h-7 w-px bg-white/10 sm:block" />

            <div className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 sm:w-44">
              <MapPinIcon className="h-4 w-4 shrink-0 text-[#ff5a36]" />
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                aria-label="Filter by city"
                className="w-full bg-transparent text-sm text-[#d6d4de] focus:outline-none"
              >
                <option value="All Cities" className="bg-[#111119]">All Cities</option>
                <option value="Bengaluru" className="bg-[#111119]">Bengaluru</option>
                <option value="Mumbai" className="bg-[#111119]">Mumbai</option>
                <option value="Hyderabad" className="bg-[#111119]">Hyderabad</option>
                <option value="New Delhi" className="bg-[#111119]">New Delhi</option>
                <option value="Goa" className="bg-[#111119]">Goa</option>
                <option value="Pune" className="bg-[#111119]">Pune</option>
              </select>
            </div>

            <button
              type="submit"
              className="rounded-xl bg-[#f5f3ee] px-5 py-3 text-sm font-semibold text-[#07070b] transition-colors hover:bg-white"
            >
              Find Events
            </button>
          </form>

          {/* Compact telemetry strip */}
          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-xs text-[#9b9ba6]">
            <div>
              <span className="font-mono-meta font-semibold text-[#f5f3ee]">470+</span> curated events live
            </div>
            <div>
              <span className="font-mono-meta font-semibold text-[#f5f3ee]">140K+</span> QR passes issued
            </div>
            <div>
              <span className="font-mono-meta font-semibold text-[#f5f3ee]">0</span> oversold seats (ACID locked)
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
