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
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.categories-matrix',
          start: 'top 82%',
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
      className="relative border-t border-zinc-200 bg-[#f5f7fb] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-meta text-xs font-semibold tracking-widest text-[#0052ff] uppercase">
            02 / Explore by Category
          </p>
          <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#09090b] sm:text-4xl">
            Every gathering, one structured pulse
          </h2>
          <p className="mt-4 text-base text-zinc-600">
            From high-capacity warehouse concerts to focused 30-seat engineering labs—browse events
            organized with clarity.
          </p>
        </div>

        {/* Crisp hairline matrix */}
        <div className="categories-matrix mt-12 grid gap-px overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              to={`/events?category=${category.slug}`}
              className="category-tile group relative flex flex-col justify-between bg-white p-7 transition-colors duration-300 hover:bg-[#09090b]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-meta text-xs font-bold text-[#0052ff] transition-colors group-hover:text-[#60a5fa]">
                    {category.glyph}
                  </span>
                  <span className="font-mono-meta rounded-full border border-zinc-200 bg-[#f5f7fb] px-2.5 py-1 text-[11px] font-medium text-zinc-700 transition-colors group-hover:border-white/20 group-hover:bg-white/10 group-hover:text-white">
                    {category.count}
                  </span>
                </div>

                <h3 className="font-display mt-7 text-xl font-bold text-[#09090b] transition-colors group-hover:text-white">
                  {category.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 transition-colors group-hover:text-zinc-300">
                  {category.description}
                </p>
              </div>

              <div className="mt-8 inline-flex items-center gap-1.5 text-xs font-semibold text-[#09090b] transition-colors group-hover:text-[#60a5fa]">
                Explore category
                <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
