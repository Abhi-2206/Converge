import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CATEGORIES } from '../../data/landingData';
import { ArrowRightIcon } from '../Icons';

gsap.registerPlugin(ScrollTrigger);

export default function CategoriesSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.category-tile', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="categories"
      ref={sectionRef}
      className="relative border-t border-white/8 bg-[#090910] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-meta text-xs tracking-widest text-[#ff5a36] uppercase">
            Explore by Category
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#f5f3ee] sm:text-4xl">
            Every gathering, one shared pulse
          </h2>
          <p className="mt-4 text-base text-[#9b9ba6]">
            From high-voltage warehouse sets to intimate engineering salons—filter events built for
            real connection.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              to={`/events?category=${category.slug}`}
              className="category-tile group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0e0e17] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#ff5a36]/40 hover:bg-[#12121d]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-meta text-xs font-semibold text-[#ff5a36]">
                  {category.glyph}
                </span>
                <span className="font-mono-meta rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-[#9b9ba6]">
                  {category.count}
                </span>
              </div>

              <h3 className="font-display mt-6 text-xl font-bold text-[#f5f3ee] transition-colors group-hover:text-white">
                {category.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9b9ba6]">
                {category.description}
              </p>

              <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#d6d4de] transition-colors group-hover:text-[#ff8a65]">
                Explore category
                <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
