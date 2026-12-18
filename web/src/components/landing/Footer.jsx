import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSmoothScroll } from '../../animations/SmoothScrollProvider';
import { ArrowRightIcon, ConvergeLogo } from '../Icons';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef(null);
  const { scrollTo } = useSmoothScroll();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.footer-wordmark-inner', {
        yPercent: 100,
        duration: 0.9,
        ease: 'power4.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.footer-wordmark',
          start: 'top 92%',
          once: true,
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer ref={footerRef} className="border-t border-[#09090b] bg-[#09090b] pt-16 pb-10 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <ConvergeLogo className="h-9 w-9" darkSurface />
              <span className="font-display text-xl font-bold text-white">Converge</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              Event discovery, atomic ticket booking, and QR entry verification for attendees,
              organizers, and venues.
            </p>

            <form onSubmit={handleSubscribe} className="mt-6 flex max-w-sm gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setSubscribed(false);
                  setEmail(e.target.value);
                }}
                placeholder="Weekly city drop email..."
                aria-label="Email for weekly event drops"
                className="flex-1 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#0052ff] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0052ff] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1d4ed8]"
              >
                Join
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 text-xs text-[#60a5fa]">
                You’re on the list for curated weekly drops.
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="font-mono-meta text-xs font-semibold tracking-wider text-white uppercase">
                Platform
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
                <li>
                  <a
                    href="#featured-events"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('#featured-events');
                    }}
                    className="hover:text-white"
                  >
                    Featured Events
                  </a>
                </li>
                <li>
                  <a
                    href="#categories"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('#categories');
                    }}
                    className="hover:text-white"
                  >
                    Categories
                  </a>
                </li>
                <li>
                  <a
                    href="#how-it-works"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('#how-it-works');
                    }}
                    className="hover:text-white"
                  >
                    How It Works
                  </a>
                </li>
                <li>
                  <Link to="/events" className="hover:text-white">
                    Event Calendar
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono-meta text-xs font-semibold tracking-wider text-white uppercase">
                Organizers
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
                <li>
                  <Link to="/register?role=ORGANIZER" className="hover:text-white">
                    Create Organizer Account
                  </Link>
                </li>
                <li>
                  <a
                    href="#organizers"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('#organizers');
                    }}
                    className="hover:text-white"
                  >
                    Ticketing & QR Check-in
                  </a>
                </li>
                <li>
                  <Link to="/login" className="hover:text-white">
                    Organizer Sign In
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono-meta text-xs font-semibold tracking-wider text-white uppercase">
                Apps & Access
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
                <li>
                  <Link to="/login" className="hover:text-white">
                    Attendee Sign In
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="hover:text-white">
                    Create Account
                  </Link>
                </li>
                <li>
                  <span className="text-zinc-600">React Native App (Upcoming)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Oversized kinetic wordmark */}
        <div className="footer-wordmark mt-14 overflow-hidden border-t border-white/10 pt-8">
          <p className="footer-wordmark-inner font-display text-center text-[14vw] leading-[0.88] font-extrabold tracking-tighter text-white/90 select-none sm:text-[10vw]">
            CONVERGE<span className="text-[#0052ff]">.</span>
          </p>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Converge. Built with React, Three.js, GSAP, Lenis & PostgreSQL.</p>
          <p className="font-mono-meta">v1.0 · Web + Mobile Shared Platform</p>
        </div>
      </div>
    </footer>
  );
}
