import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EVENT_FILTERS, FEATURED_EVENTS } from '../../data/landingData';
import { ArrowRightIcon, CalendarIcon, MapPinIcon, TicketIcon } from '../Icons';

gsap.registerPlugin(ScrollTrigger);

const SURFACE_STYLES = {
  black: {
    header: 'bg-[#09090b] text-white',
    badge: 'border-white/25 bg-white/10 text-white',
    index: 'text-white/15',
    date: 'text-zinc-300',
    accentLine: 'bg-[#0052ff]',
  },
  blue: {
    header: 'bg-[#0052ff] text-white',
    badge: 'border-white/30 bg-white/15 text-white',
    index: 'text-white/20',
    date: 'text-blue-100',
    accentLine: 'bg-[#09090b]',
  },
  light: {
    header: 'bg-[#f4f6fa] text-[#09090b] border-b border-zinc-200',
    badge: 'border-zinc-300 bg-white text-[#09090b]',
    index: 'text-zinc-200',
    date: 'text-zinc-600',
    accentLine: 'bg-[#0052ff]',
  },
};

export default function FeaturedEventsSection({ searchFilter }) {
  const sectionRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.events-header-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.event-card-reveal', {
        y: 40,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.events-grid',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.seat-progress-fill', {
        scaleX: 0,
        duration: 1.05,
        stagger: 0.08,
        ease: 'power3.out',
        transformOrigin: 'left center',
        scrollTrigger: {
          trigger: '.events-grid',
          start: 'top 76%',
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
      className="relative bg-white py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-zinc-200 pb-8 md:flex-row md:items-end">
          <div className="events-header-reveal">
            <p className="font-mono-meta text-xs font-semibold tracking-widest text-[#0052ff] uppercase">
              01 / Featured & Trending
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#09090b] sm:text-4xl">
              Experiences filling up right now
            </h2>
          </div>

          <div className="events-header-reveal flex flex-wrap gap-2">
            {EVENT_FILTERS.map((filter) => {
              const active = activeCategory === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveCategory(filter)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-[#09090b] text-white'
                      : 'border border-zinc-200 bg-white text-zinc-600 hover:border-[#09090b] hover:text-[#09090b]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {searchFilter?.query || (searchFilter?.city && searchFilter.city !== 'All Cities') ? (
          <div className="mt-5 text-xs font-medium text-zinc-600">
            Showing {filteredEvents.length} result{filteredEvents.length === 1 ? '' : 's'}
            {searchFilter.query ? ` for "${searchFilter.query}"` : ''}
            {searchFilter.city !== 'All Cities' ? ` in ${searchFilter.city}` : ''}
          </div>
        ) : null}

        {filteredEvents.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-zinc-200 bg-[#f5f7fb] p-12 text-center">
            <p className="font-display text-lg font-bold text-[#09090b]">
              No matching events in this filter yet
            </p>
            <p className="mt-2 text-sm text-zinc-600">
              Try switching to another category or resetting your city filter.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="mt-5 rounded-xl bg-[#0052ff] px-5 py-2.5 text-xs font-semibold text-white"
            >
              Show All Featured Events
            </button>
          </div>
        ) : (
          <div className="events-grid mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event) => {
              const style = SURFACE_STYLES[event.surface] || SURFACE_STYLES.light;
              return (
                <article
                  key={event.id}
                  className="event-card-reveal group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#09090b] hover:shadow-[0_18px_45px_rgba(9,9,11,0.08)]"
                >
                  {/* Crisp Swiss Poster Header (zero gradients) */}
                  <div className={`relative flex h-44 flex-col justify-between p-5 ${style.header}`}>
                    <div className="relative z-10 flex items-center justify-between">
                      <span
                        className={`rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wide ${style.badge}`}
                      >
                        {event.category}
                      </span>
                      {event.isTrending && (
                        <span className="font-mono-meta rounded-full bg-[#0052ff] px-2.5 py-1 text-[10px] font-semibold text-white ring-1 ring-white/30">
                          TRENDING
                        </span>
                      )}
                    </div>

                    <span
                      aria-hidden="true"
                      className={`font-display pointer-events-none absolute right-4 bottom-1 text-7xl leading-none font-extrabold select-none transition-transform duration-500 group-hover:scale-105 ${style.index}`}
                    >
                      {event.index}
                    </span>

                    <div className={`relative z-10 flex items-center gap-2 text-xs ${style.date}`}>
                      <CalendarIcon className="h-3.5 w-3.5" />
                      <span className="font-mono-meta font-medium tracking-wide">
                        {event.dateLabel}
                      </span>
                    </div>

                    <div className={`absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${style.accentLine}`} />
                  </div>

                  {/* Card body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-display text-xl leading-snug font-bold text-[#09090b]">
                        {event.title}
                      </h3>
                      <div className="mt-2.5 flex items-center gap-2 text-sm text-zinc-600">
                        <MapPinIcon className="h-4 w-4 shrink-0 text-[#0052ff]" />
                        <span className="truncate">
                          {event.venue}, {event.city}
                        </span>
                      </div>
                    </div>

                    <div className="mt-6">
                      <div className="mb-4">
                        <div className="mb-1.5 flex items-center justify-between text-[11px] text-zinc-500">
                          <span>{event.tierHint}</span>
                          <span className="font-mono-meta font-semibold text-[#09090b]">
                            {event.claimedPct}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-100">
                          <div
                            className="seat-progress-fill h-full rounded-full bg-[#0052ff]"
                            style={{ width: `${event.claimedPct}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-zinc-200 pt-4">
                        <div>
                          <span className="block text-[11px] text-zinc-500">Starting at</span>
                          <span className="font-mono-meta text-lg font-bold text-[#09090b]">
                            {event.priceLabel}
                          </span>
                        </div>
                        <Link
                          to={`/events/${event.slug}`}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#09090b] bg-white px-4 py-2 text-xs font-semibold text-[#09090b] transition-colors hover:border-[#0052ff] hover:bg-[#0052ff] hover:text-white"
                        >
                          <TicketIcon className="h-3.5 w-3.5" />
                          Book Pass
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-12 flex justify-center">
          <Link
            to="/events"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-[#09090b] transition-colors hover:border-[#09090b] hover:bg-[#09090b] hover:text-white"
          >
            Browse Full Event Calendar
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
