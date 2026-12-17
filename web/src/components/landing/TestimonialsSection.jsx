import { TESTIMONIALS } from '../../data/landingData';

const PLATFORM_STATS = [
  { value: '140K+', label: 'Digital Passes Issued' },
  { value: '99.98%', label: 'Gate Verification Uptime' },
  { value: '4.9 / 5', label: 'Attendee Checkout Score' },
];

export default function TestimonialsSection() {
  return (
    <section className="relative border-t border-white/8 bg-[#07070b] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-meta text-xs tracking-widest text-[#ff5a36] uppercase">
              Social Proof
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#f5f3ee] sm:text-4xl">
              Trusted by collectives, summits & attendees
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-6 border-t border-white/10 pt-6 lg:border-t-0 lg:pt-0">
            {PLATFORM_STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-bold text-[#f5f3ee] sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-[#9b9ba6]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.author}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0d0d15] p-7"
            >
              <div>
                <span className="font-mono-meta inline-block rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-[#ff8a65]">
                  {item.metric}
                </span>
                <blockquote className="mt-5 text-sm leading-relaxed text-[#d6d4de]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-7 border-t border-white/8 pt-4">
                <p className="font-display text-sm font-bold text-[#f5f3ee]">{item.author}</p>
                <p className="mt-0.5 text-xs text-[#9b9ba6]">{item.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
