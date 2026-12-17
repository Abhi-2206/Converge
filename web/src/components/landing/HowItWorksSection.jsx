import { useState } from 'react';
import { HOW_IT_WORKS_STEPS } from '../../data/landingData';
import { QrCodeIcon, ShieldCheckIcon } from '../Icons';

const STEP_PREVIEWS = [
  {
    badge: 'STEP 01 · LIVE AVAILABILITY',
    title: 'Solstice Modular & Electronic Night',
    detail: '28 Dec · Jayamahal Palace · Phase 2 (14 passes left)',
    status: 'READY TO LOCK',
  },
  {
    badge: 'STEP 02 · ATOMIC SEAT HOLD',
    title: 'Razorpay Checkout · 10:00 Hold',
    detail: '2 × VIP Lounge · ₹5,998 · UPI / Card / Netbanking',
    status: 'INVENTORY LOCKED',
  },
  {
    badge: 'STEP 03 · ENCRYPTED GATE PASS',
    title: 'CNV-2026-8492 · Valid Entry',
    detail: 'Synced to Web, React Native App & Email confirmation',
    status: 'VERIFIED PASS',
  },
];

export default function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(2);
  const preview = STEP_PREVIEWS[activeStep];

  return (
    <section
      id="how-it-works"
      className="relative border-t border-white/8 bg-[#07070b] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono-meta text-xs tracking-widest text-[#ff5a36] uppercase">
              How Converge Works
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#f5f3ee] sm:text-4xl">
              From discovery to gate scan in three seamless steps
            </h2>
            <p className="mt-4 text-base text-[#9b9ba6]">
              Click any step below to see how Converge locks ticket inventory, processes payments,
              and issues verifiable passes.
            </p>

            <div className="mt-8 space-y-3">
              {HOW_IT_WORKS_STEPS.map((item, idx) => {
                const isSelected = activeStep === idx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`w-full rounded-2xl border p-5 text-left transition-all duration-200 ${
                      isSelected
                        ? 'border-[#ff5a36]/50 bg-[#12121d] shadow-[0_12px_32px_rgba(255,90,54,0.12)]'
                        : 'border-white/10 bg-[#0d0d15] hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`font-mono-meta mt-0.5 rounded-lg px-2.5 py-1 text-xs font-semibold ${
                          isSelected
                            ? 'bg-[#ff5a36] text-white'
                            : 'bg-white/5 text-[#9b9ba6]'
                        }`}
                      >
                        {item.step}
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#f5f3ee]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#9b9ba6]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Digital Ticket Pass Mockup */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-md">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[36px] bg-gradient-to-br from-[#ff5a36]/20 via-[#7c5cff]/15 to-transparent blur-2xl"
              />
              <div className="glass-panel relative overflow-hidden rounded-3xl p-6 shadow-[0_24px_70px_rgba(0,0,0,0.65)] sm:p-8">
                <div className="flex items-center justify-between border-b border-dashed border-white/15 pb-5">
                  <span className="font-mono-meta text-[11px] tracking-wider text-[#ff8a65]">
                    {preview.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                    <ShieldCheckIcon className="h-3.5 w-3.5" />
                    {preview.status}
                  </span>
                </div>

                <div className="py-6">
                  <p className="text-xs text-[#9b9ba6]">Converge Digital Pass</p>
                  <h4 className="font-display mt-1 text-2xl font-bold text-[#f5f3ee]">
                    {preview.title}
                  </h4>
                  <p className="mt-2 text-sm text-[#b8b7c2]">{preview.detail}</p>
                </div>

                {/* Stylized QR verification block */}
                <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#07070b]/90 p-4">
                  <div>
                    <p className="font-mono-meta text-[11px] text-[#747380]">PASS CODE</p>
                    <p className="font-mono-meta mt-1 text-sm font-semibold text-[#f5f3ee]">
                      CNV-2026-8492
                    </p>
                    <p className="mt-2 text-xs text-[#9b9ba6]">
                      Single-use cryptographic signature
                    </p>
                  </div>
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-[#f5f3ee] p-2 text-[#07070b]">
                    <QrCodeIcon className="h-14 w-14" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
