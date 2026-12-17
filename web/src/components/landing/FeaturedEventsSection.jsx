import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EVENT_FILTERS, FEATURED_EVENTS } from '../../data/landingData';
import { ArrowRightIcon, CalendarIcon, MapPinIcon, TicketIcon } from '../Icons';

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedEventsSection({ searchFilter }) {
  const sectionRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.event-card-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const filteredEvents = useMemo(() => {
    const query = (searchFilter?.query || '').toLowerCase();
    const city = searchFilter?.city || 'All Cities';

    return FEATURED_EVENTS.filter((event) => {
      const matchesCategory = activeCategory === 'All' || event.category === activeCategory;
      const matchesCity = city === 'All Cities' || event.city === city;
      const matchesQuery =
        !query ||
        event.title.toLowerCase().includes(query) ||
        event.venue.toLowerCase().includes(query) ||
        event.category.toLowerCase().includes(query);

      return matchesCategory && matchesCity && matchesQuery;
    });
  }, [activeCategory, searchFilter]);

  return (
    <section
      id="featured-events"
      ref={sectionRef}
      className="relative border-t border-white/8 bg-[#07070b] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-meta text-xs tracking-widest text-[#ff5a36] uppercase">
              Featured & Trending
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#f5f3ee] sm:text-4xl">
              Experiences filling up right now
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {EVENT_FILTERS.map((filter) => {
              const active = activeCategory === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveCategory(filter)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                    active
                      ? 'bg-[#f5f3ee] text-[#07070b]'
                      : 'border border-white/10 bg-white/[0.03] text-[#a8a7b4] hover:border-white/25 hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {searchFilter?.query || (searchFilter?.city && searchFilter.city !== 'All Cities') ? (
          <div className="mt-6 flex items-center gap-3 text-xs text-[#a8a7b4]">
            <span>
              Showing {filteredEvents.length} result{filteredEvents.length === 1 ? '' : 's'}
              {searchFilter.query ? ` for "${searchFilter.query}"` : ''}
              {searchFilter.city !== 'All Cities' ? ` in ${searchFilter.city}` : ''}
            </span>
          </div>
        ) : null}

        {filteredEvents.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-white/10 bg-[#0d0d15] p-12 text-center">
            <p className="font-display text-lg font-semibold text-[#f5f3ee]">
              No matching events in this filter yet
            </p>
            <p className="mt-2 text-sm text-[#9b9ba6]">
              Try switching to another category or clearing your city search.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="mt-5 rounded-xl bg-[#ff5a36] px-5 py-2.5 text-xs font-semibold text-white"
            >
              Show All Featured Events
            </button>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event) => (
              <article
                key={event.id}
                className="event-card-reveal group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d15] transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20 hover:shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
              >
                {/* Curated abstract event artwork header */}
                <div className={`relative h-48 overflow-hidden bg-gradient-to-br ${event.accent} p-5`}>
                  <div className="bg-converge-grid pointer-events-none absolute inset-0 opacity-45" />
                  <div className="relative z-10 flex items-center justify-between">
                    <span
                      className={`rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wide ${event.tagColor}`}
                    >
                      {event.category}
                    </span>
                    {event.isTrending && (
                      <span className="font-mono-meta rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[10px] font-medium text-[#f5f3ee] backdrop-blur-md">
                        TRENDING
                      </span>
                    )}
                  </div>

                  {/* Decorative geometric vector emblem */}
                  <div
                    aria-hidden="true"
                    className="absolute -right-6 -bottom-6 h-36 w-36 rounded-full border border-white/15 bg-white/[0.03] transition-transform duration-500 group-hover:scale-110"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute right-6 bottom-6 h-16 w-16 rounded-2xl border border-white/15 bg-black/30 backdrop-blur-sm transition-transform duration-500 group-hover:rotate-12"
                  />

                  <div className="relative z-10 mt-14 flex items-center gap-2 text-xs text-[#e5e3ec]">
                    <CalendarIcon className="h-3.5 w-3.5 text-[#ff8a65]" />
                    <span className="font-mono-meta tracking-wide">{event.dateLabel}</span>
                  </div>
                </div>

                {/* Card body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-xl leading-snug font-bold text-[#f5f3ee] transition-colors group-hover:text-white">
                      {event.title}
                    </h3>
                    <div className="mt-2.5 flex items-center gap-2 text-sm text-[#9b9ba6]">
                      <MapPinIcon className="h-4 w-4 shrink-0 text-[#747380]" />
                      <span className="truncate">
                        {event.venue}, {event.city}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6">
                    {/* Seat allocation bar */}
                    <div className="mb-4">
                      <div className="mb-1.5 flex items-center justify-between text-[11px] text-[#9b9ba6]">
                        <span>{event.tierHint}</span>
                        <span className="font-mono-meta text-[#d6d4de]">{event.claimedPct}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#ff5a36] to-[#ff9b6a]"
                          style={{ width: `${event.claimedPct}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/8 pt-4">
                      <div>
                        <span className="block text-[11px] text-[#747380]">Starting at</span>
                        <span className="font-mono-meta text-lg font-semibold text-[#f5f3ee]">
                          {event.priceLabel}
                        </span>
                      </div>
                      <Link
                        to={`/events/${event.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/5 px-4 py-2 text-xs font-semibold text-[#f5f3ee] transition-colors hover:border-[#ff5a36]/50 hover:bg-[#ff5a36] hover:text-white"
                      >
                        <TicketIcon className="h-3.5 w-3.5" />
                        Book Pass
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="mt-12 flex justify-center">
          <Link
            to="/events"
            className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-[#f5f3ee] transition-colors hover:border-white/25 hover:bg-white/8"
          >
            Browse Full Event Calendar
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
