import { Link } from 'react-router-dom';
import { ORGANIZER_HIGHLIGHTS } from '../../data/landingData';
import { ArrowRightIcon, BarChartIcon } from '../Icons';

const TIER_BREAKDOWN = [
  { name: 'Early Bird', sold: '240 / 240', pct: 100, revenue: '₹2,39,760' },
  { name: 'General Access', sold: '512 / 600', pct: 85, revenue: '₹7,67,488' },
  { name: 'VIP Lounge', sold: '96 / 120', pct: 80, revenue: '₹2,87,904' },
];

export default function OrganizerPromoSection() {
  return (
    <section
      id="organizers"
      className="relative overflow-hidden border-t border-white/8 bg-[#090910] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-0 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-[#7c5cff]/12 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Live Organizer Dashboard Preview Card */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="glass-panel rounded-3xl p-6 shadow-[0_24px_70px_rgba(0,0,0,0.55)] sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7c5cff]/20 text-[#a78bfa]">
                    <BarChartIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-[#9b9ba6]">Organizer Studio</p>
                    <p className="font-display text-sm font-bold text-[#f5f3ee]">
                      Solstice Weekend · Live Sales
                    </p>
                  </div>
                </div>
                <span className="font-mono-meta rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-medium text-emerald-300">
                  ● LIVE
                </span>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="rounded-2xl border border-white/8 bg-[#07070b]/80 p-3.5">
                  <p className="text-[11px] text-[#747380]">Gross Sales</p>
                  <p className="font-mono-meta mt-1 text-base font-bold text-[#f5f3ee] sm:text-lg">
                    ₹12.95L
                  </p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-[#07070b]/80 p-3.5">
                  <p className="text-[11px] text-[#747380]">Passes Sold</p>
                  <p className="font-mono-meta mt-1 text-base font-bold text-[#f5f3ee] sm:text-lg">
                    848 / 960
                  </p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-[#07070b]/80 p-3.5">
                  <p className="text-[11px] text-[#747380]">Check-in Rate</p>
                  <p className="font-mono-meta mt-1 text-base font-bold text-[#ff8a65] sm:text-lg">
                    0.4s / QR
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {TIER_BREAKDOWN.map((tier) => (
                  <div key={tier.name} className="rounded-2xl border border-white/8 bg-[#07070b]/60 p-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#f5f3ee]">{tier.name}</span>
                      <span className="font-mono-meta text-[#a8a7b4]">
                        {tier.sold} · <strong className="text-[#f5f3ee]">{tier.revenue}</strong>
                      </span>
                    </div>
                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#7c5cff] to-[#ff5a36]"
                        style={{ width: `${tier.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Organizer Copy */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <p className="font-mono-meta text-xs tracking-widest text-[#a78bfa] uppercase">
              For Organizers & Venues
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#f5f3ee] sm:text-4xl">
              Launch tiered ticketing & gate check-in in minutes
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#9b9ba6]">
              Whether you’re hosting a 60-seat design workshop or a 5,000-attendee music festival,
              Converge gives your team full control over pricing, attendees, and verified entry.
            </p>

            <div className="mt-8 space-y-5">
              {ORGANIZER_HIGHLIGHTS.map((item) => (
                <div key={item.title} className="border-l-2 border-[#ff5a36]/60 pl-4">
                  <h3 className="font-display text-base font-bold text-[#f5f3ee]">{item.title}</h3>
                  <p className="mt-1 text-sm text-[#9b9ba6]">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/register?role=ORGANIZER"
                className="inline-flex items-center gap-2 rounded-xl bg-[#f5f3ee] px-6 py-3.5 text-sm font-semibold text-[#07070b] transition-colors hover:bg-white"
              >
                Start Hosting on Converge
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                to="/login"
                className="text-sm font-medium text-[#d6d4de] underline-offset-4 hover:text-white hover:underline"
              >
                Organizer sign in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
