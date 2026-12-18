import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSmoothScroll } from '../../animations/SmoothScrollProvider';
import { ArrowRightIcon, MapPinIcon, SearchIcon } from '../Icons';
import HeroCanvas from './HeroCanvas';

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_ITEMS = [
  'LIVE CONCERTS',
  'TECH & AI SUMMITS',
  'ATOMIC SEAT LOCK',
  'INSTANT QR ENTRY',
  'INDEPENDENT CINEMA',
  'RAZORPAY CHECKOUT',
  'CREATIVE WORKSHOPS',
];

export default function HeroSection({ onQuickSearch }) {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const marqueeRef = useRef(null);
  const { scrollTo, scrollStateRef } = useSmoothScroll();
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('All Cities');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      // Masked line reveal for hero headline
      gsap.from('.hero-line-inner', {
        yPercent: 115,
        duration: 0.95,
        stagger: 0.11,
        ease: 'power4.out',
        clearProps: 'transform',
      });

      gsap.from('.hero-fade', {
        y: 22,
        opacity: 0,
        duration: 0.8,
        delay: 0.25,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Scroll-scrubbed subtle parallax lift on hero content
      gsap.to(contentRef.current, {
        y: -55,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    // Infinite kinetic marquee whose speed responds to Lenis scroll velocity
    let xPercent = 0;
    let frameId;
    const animateMarquee = () => {
      const velocity = Math.min(Math.abs(scrollStateRef.current?.velocity || 0), 30);
      xPercent -= 0.032 + velocity * 0.005;
      if (xPercent <= -50) {
        xPercent = 0;
      }
      if (marqueeRef.current) {
        marqueeRef.current.style.transform = `translate3d(${xPercent}%, 0, 0)`;
      }
      frameId = window.requestAnimationFrame(animateMarquee);
    };
    frameId = window.requestAnimationFrame(animateMarquee);

    return () => {
      window.cancelAnimationFrame(frameId);
      ctx.revert();
    };
  }, [scrollStateRef]);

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
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-white pt-28 sm:pt-36"
    >
      <div className="bg-swiss-grid pointer-events-none absolute inset-0 opacity-80" />

      <HeroCanvas />

      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pb-14 sm:px-6 lg:px-8"
      >
        <div className="max-w-3xl">
          <div className="hero-fade mb-6 inline-flex items-center gap-2.5 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 shadow-xs">
            <span className="h-2 w-2 rounded-full bg-[#0052ff]" />
            <span className="font-mono-meta text-[11px] font-medium tracking-wider text-zinc-700 uppercase">
              Curated Live Experiences · Real-Time QR Ticketing
            </span>
          </div>

          <h1 className="font-display text-4xl leading-[1.01] font-extrabold tracking-tight text-[#09090b] sm:text-6xl lg:text-[4.7rem]">
            <span className="block overflow-hidden pb-1">
              <span className="hero-line-inner block">Where Live</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-line-inner block">
                Moments <span className="text-[#0052ff]">Converge.</span>
              </span>
            </span>
          </h1>

          <p className="hero-fade mt-6 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
            Discover concerts, builder summits, and cultural gatherings. Reserve seats with atomic
            inventory locking, pay seamlessly via Razorpay, and check in with encrypted QR passes.
          </p>

          <div className="hero-fade mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#featured-events"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#featured-events');
              }}
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#0052ff] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#0040cc]"
            >
              Discover Upcoming Events
              <ArrowRightIcon className="h-4 w-4" />
            </a>
            <Link
              to="/register?role=ORGANIZER"
              className="inline-flex items-center gap-2 rounded-xl border border-[#09090b] bg-white px-6 py-3.5 text-sm font-semibold text-[#09090b] transition-all hover:bg-[#09090b] hover:text-white"
            >
              Host an Event
            </Link>
          </div>

          {/* Sharp Architectural Discovery Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="hero-fade mt-10 flex flex-col gap-2 rounded-2xl border border-zinc-300 bg-white p-2 shadow-[0_14px_40px_rgba(9,9,11,0.06)] sm:flex-row sm:items-center"
          >
            <div className="flex flex-1 items-center gap-3 rounded-xl px-3.5 py-2.5">
              <SearchIcon className="h-4 w-4 shrink-0 text-zinc-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search festivals, AI summits, workshops..."
                className="w-full bg-transparent text-sm text-[#09090b] placeholder-zinc-400 focus:outline-none"
              />
            </div>

            <div className="hidden h-7 w-px bg-zinc-200 sm:block" />

            <div className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 sm:w-44">
              <MapPinIcon className="h-4 w-4 shrink-0 text-[#0052ff]" />
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                aria-label="Filter by city"
                className="w-full bg-transparent text-sm font-medium text-zinc-800 focus:outline-none"
              >
                <option value="All Cities">All Cities</option>
                <option value="Bengaluru">Bengaluru</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="New Delhi">New Delhi</option>
                <option value="Goa">Goa</option>
                <option value="Pune">Pune</option>
              </select>
            </div>

            <button
              type="submit"
              className="rounded-xl bg-[#09090b] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0052ff]"
            >
              Find Events
            </button>
          </form>

          <div className="hero-fade mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-zinc-200 pt-5 text-xs text-zinc-600">
            <div>
              <span className="font-mono-meta font-semibold text-[#09090b]">470+</span> live events
            </div>
            <div>
              <span className="font-mono-meta font-semibold text-[#09090b]">140K+</span> passes issued
            </div>
            <div>
              <span className="font-mono-meta font-semibold text-[#0052ff]">ACID</span> zero-oversell locking
            </div>
          </div>
        </div>
      </div>

      {/* Kinetic velocity-reactive marquee strip */}
      <div className="relative z-10 overflow-hidden border-y border-[#09090b] bg-[#09090b] py-3 text-white">
        <div ref={marqueeRef} className="flex w-max whitespace-nowrap will-change-transform">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (item, index) => (
              <span
                key={`${item}-${index}`}
                className="font-mono-meta mx-6 inline-flex items-center gap-6 text-xs font-medium tracking-[0.2em] uppercase"
              >
                <span>{item}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#0052ff]" />
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
