'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Magnet, MessagesSquare, ScanSearch } from 'lucide-react';

/** Copy taken from the "Why you should join the mentorship?" flyer. */
const REASONS = [
  {
    num: '01',
    icon: ScanSearch,
    title: 'Be discoverable',
    body: 'Position yourself so the right people can find you, recognise your value and remember your name.',
  },
  {
    num: '02',
    icon: MessagesSquare,
    title: 'Understand storytelling',
    body: 'Create content that attracts the right audience. Turn your visibility into brand partnerships & 6–7 figure income.',
  },
  {
    num: '03',
    icon: Magnet,
    title: 'Attract opportunities',
    body: 'Build a brand that creates long-term impact & be known for what you do.',
  },
];

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export default function WhyJoin() {
  const reduce = useReducedMotion();
  const rise = (delay = 0) => ({
    initial: { opacity: 0, y: reduce ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.6, ease: EASE_OUT, delay },
  });

  return (
    <section id="why-join" className="relative overflow-hidden bg-brand-light py-24 md:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          {/* Left: sticky heading */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <motion.span
              {...rise()}
              className="inline-flex items-center rounded-full bg-brand-primary/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-primary"
            >
              1-Day Virtual Training
            </motion.span>

            <motion.h2
              {...rise(0.05)}
              className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight text-brand-primary md:text-5xl"
            >
              Why you should join the mentorship
            </motion.h2>

            <motion.p {...rise(0.1)} className="mt-6 max-w-[46ch] text-lg leading-relaxed text-gray-600">
              In this one-day mentorship, learn how to build a{' '}
              <span className="font-semibold text-brand-primary">global and authentic</span> personal brand.
            </motion.p>

            <motion.div {...rise(0.15)} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href="#pricing"
                className="group inline-flex items-center gap-2 rounded-md bg-brand-primary px-7 py-4 text-base font-bold text-white transition-[transform,background-color] duration-150 ease-out hover:bg-brand-primary/90 active:scale-[0.97]"
              >
                Join for ₦5k / $5
                <ArrowRight size={18} className="transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
              </Link>
              <span className="text-sm font-medium text-gray-500">Mon, 21 Dec · Google Meet</span>
            </motion.div>
          </div>

          {/* Right: the three reasons */}
          <ol className="flex flex-col gap-5">
            {REASONS.map(({ num, icon: Icon, title, body }, i) => {
              const featured = i === 0;
              return (
                <motion.li
                  key={num}
                  {...rise(0.08 * i)}
                  className={`group relative overflow-hidden rounded-3xl p-8 transition-transform duration-200 ease-out md:p-10 [@media(hover:hover)]:hover:-translate-y-1 ${
                    featured
                      ? 'bg-brand-primary text-white shadow-[0_24px_48px_-24px_rgba(120,81,169,0.55)]'
                      : 'border border-brand-primary/10 bg-white text-brand-primary shadow-[0_20px_40px_-28px_rgba(120,81,169,0.35)]'
                  }`}
                >
                  {/* Oversized numeral, sits behind the content */}
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute -right-2 -top-6 select-none text-[9rem] font-extrabold leading-none tracking-tighter md:text-[11rem] ${
                      featured ? 'text-white/10' : 'text-brand-primary/[0.06]'
                    }`}
                  >
                    {num}
                  </span>

                  <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start">
                    <span
                      className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${
                        featured ? 'bg-white text-brand-primary' : 'bg-brand-primary/10 text-brand-primary'
                      }`}
                    >
                      <Icon size={26} strokeWidth={1.75} aria-hidden />
                    </span>
                    <div>
                      <p className={`text-xs font-bold uppercase tracking-[0.2em] ${featured ? 'text-white/70' : 'text-gray-500'}`}>
                        Reason {num}
                      </p>
                      <h3 className="mt-2 text-2xl font-bold uppercase tracking-tight md:text-[1.75rem]">{title}</h3>
                      <p className={`mt-3 max-w-[52ch] text-base leading-relaxed ${featured ? 'text-white/85' : 'text-gray-600'}`}>
                        {body}
                      </p>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
