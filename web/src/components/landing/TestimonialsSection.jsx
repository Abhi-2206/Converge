import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TESTIMONIALS } from '../../data/landingData';

gsap.registerPlugin(ScrollTrigger);

const PLATFORM_STATS = [
  { value: '140K+', label: 'Digital Passes Issued' },
  { value: '99.98%', label: 'Gate Verification Uptime' },
  { value: '4.9 / 5', label: 'Attendee Checkout Score' },
];

export default function TestimonialsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.testimonial-card', {
        y: 32,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.testimonials-grid',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-zinc-200 bg-white py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-zinc-200 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-meta text-xs font-semibold tracking-widest text-[#0052ff] uppercase">
              05 / Social Proof
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#09090b] sm:text-4xl">
              Trusted by collectives, summits & attendees
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {PLATFORM_STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-extrabold text-[#09090b] sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-zinc-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="testimonials-grid mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <figure
              key={item.author}
              className="testimonial-card flex flex-col justify-between rounded-2xl border border-zinc-200 bg-[#f5f7fb] p-7 transition-colors duration-300 hover:border-[#09090b] hover:bg-white"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-meta inline-block rounded-full border border-[#0052ff]/25 bg-[#0052ff]/10 px-3 py-1 text-[11px] font-semibold text-[#0052ff]">
                    {item.metric}
                  </span>
                  <span className="font-mono-meta text-xs font-bold text-zinc-300">
                    0{idx + 1}
                  </span>
                </div>
                <blockquote className="mt-5 text-sm leading-relaxed text-zinc-700">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-7 border-t border-zinc-200 pt-4">
                <p className="font-display text-sm font-bold text-[#09090b]">{item.author}</p>
                <p className="mt-0.5 text-xs text-zinc-500">{item.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
