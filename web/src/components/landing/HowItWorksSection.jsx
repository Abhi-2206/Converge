import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HOW_IT_WORKS_STEPS } from '../../data/landingData';
import { QrCodeIcon, ShieldCheckIcon } from '../Icons';

gsap.registerPlugin(ScrollTrigger);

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
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const preview = STEP_PREVIEWS[activeStep];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      HOW_IT_WORKS_STEPS.forEach((_, idx) => {
        ScrollTrigger.create({
          trigger: `.how-step-${idx}`,
          start: 'top 58%',
          end: 'bottom 42%',
          onEnter: () => setActiveStep(idx),
          onEnterBack: () => setActiveStep(idx),
        });
      });

      gsap.from('.how-step-card', {
        x: -28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCardPointerMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    cardRef.current.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  };

  const resetCardTilt = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
  };

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative border-t border-zinc-200 bg-white py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono-meta text-xs font-semibold tracking-widest text-[#0052ff] uppercase">
              03 / How Converge Works
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#09090b] sm:text-4xl">
              From discovery to gate scan in three steps
            </h2>
            <p className="mt-4 text-base text-zinc-600">
              Scroll or select any stage to inspect how Converge locks seats atomically, clears
              payment, and issues your digital QR pass.
            </p>

            <div className="mt-10 space-y-4">
              {HOW_IT_WORKS_STEPS.map((item, idx) => {
                const isSelected = activeStep === idx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`how-step-card how-step-${idx} w-full rounded-2xl border p-6 text-left transition-all duration-300 ${
                      isSelected
                        ? 'border-[#09090b] bg-[#09090b] text-white shadow-[0_18px_40px_rgba(9,9,11,0.12)]'
                        : 'border-zinc-200 bg-white text-[#09090b] hover:border-[#0052ff]'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`font-mono-meta mt-0.5 rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                          isSelected
                            ? 'bg-[#0052ff] text-white'
                            : 'bg-zinc-100 text-zinc-700'
                        }`}
                      >
                        {item.step}
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold">{item.title}</h3>
                        <p
                          className={`mt-1.5 text-sm leading-relaxed ${
                            isSelected ? 'text-zinc-300' : 'text-zinc-600'
                          }`}
                        >
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive 3D-Tilt Black & Blue Digital Pass */}
          <div className="lg:sticky lg:top-28 lg:col-span-6">
            <div className="mx-auto max-w-md">
              <div
                ref={cardRef}
                onPointerMove={handleCardPointerMove}
                onPointerLeave={resetCardTilt}
                className="relative overflow-hidden rounded-3xl border border-[#09090b] bg-[#09090b] p-7 text-white shadow-[0_28px_65px_rgba(9,9,11,0.18)] transition-transform duration-200 ease-out sm:p-8"
              >
                <div className="bg-swiss-grid-dark pointer-events-none absolute inset-0 opacity-60" />

                <div className="relative z-10 flex items-center justify-between border-b border-dashed border-white/20 pb-5">
                  <span className="font-mono-meta text-[11px] font-semibold tracking-wider text-[#60a5fa]">
                    {preview.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0052ff] px-3 py-1 text-[11px] font-semibold text-white">
                    <ShieldCheckIcon className="h-3.5 w-3.5" />
                    {preview.status}
                  </span>
                </div>

                <div className="relative z-10 py-7">
                  <p className="font-mono-meta text-[11px] tracking-widest text-zinc-400 uppercase">
                    Converge Digital Pass
                  </p>
                  <h4 className="font-display mt-2 text-2xl font-bold text-white">
                    {preview.title}
                  </h4>
                  <p className="mt-2 text-sm text-zinc-300">{preview.detail}</p>
                </div>

                <div className="relative z-10 flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white p-4 text-[#09090b]">
                  <div>
                    <p className="font-mono-meta text-[11px] text-zinc-500">PASS CODE</p>
                    <p className="font-mono-meta mt-1 text-sm font-bold text-[#09090b]">
                      CNV-2026-8492
                    </p>
                    <p className="mt-2 text-xs text-zinc-600">
                      Single-use cryptographic token
                    </p>
                  </div>
                  <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-[#f5f7fb] p-2 text-[#09090b]">
                    <QrCodeIcon className="h-14 w-14" />
                    <div className="qr-scan-line pointer-events-none absolute inset-x-1 top-0 h-[2px] bg-[#0052ff] shadow-[0_0_8px_#0052ff]" />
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
