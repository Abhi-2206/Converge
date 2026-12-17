import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSmoothScroll } from '../../animations/SmoothScrollProvider';
import { ArrowRightIcon, ConvergeLogo } from '../Icons';

export default function Footer() {
  const { scrollTo } = useSmoothScroll();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="border-t border-white/10 bg-[#050508] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <ConvergeLogo className="h-9 w-9" />
              <span className="font-display text-xl font-bold text-[#f5f3ee]">Converge</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9b9ba6]">
              Production-grade event discovery, atomic ticket booking, and QR entry management for
              attendees, organizers, and venues.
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
                className="flex-1 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm text-[#f5f3ee] placeholder-[#747380] focus:border-[#ff5a36] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#ff5a36] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#ff6d4d]"
              >
                Join
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 text-xs text-emerald-300">
                You’re on the list for curated weekly drops.
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="font-mono-meta text-xs font-semibold tracking-wider text-[#f5f3ee] uppercase">
                Platform
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#9b9ba6]">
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
              <p className="font-mono-meta text-xs font-semibold tracking-wider text-[#f5f3ee] uppercase">
                Organizers
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#9b9ba6]">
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
              <p className="font-mono-meta text-xs font-semibold tracking-wider text-[#f5f3ee] uppercase">
                Apps & Access
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#9b9ba6]">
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
                  <span className="text-[#747380]">React Native App (Coming Soon)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/8 pt-8 text-xs text-[#747380] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Converge. Built with React, Three.js, GSAP, Lenis & PostgreSQL.</p>
          <p className="font-mono-meta">v1.0 · Web + Mobile Shared Platform</p>
        </div>
      </div>
    </footer>
  );
}
