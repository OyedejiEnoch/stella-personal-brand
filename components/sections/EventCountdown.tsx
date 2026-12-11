'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, CalendarDays, Clock, Video } from 'lucide-react';
import { EVENT_START, pad, useCountdown } from '@/lib/offer';

const UNITS = [
  { key: 'days', label: 'Days' },
  { key: 'hours', label: 'Hours' },
  { key: 'minutes', label: 'Minutes' },
  { key: 'seconds', label: 'Seconds' },
] as const;

const DETAILS = [
  { icon: CalendarDays, text: 'Monday, 21 December 2026' },
  { icon: Clock, text: '5:00 – 9:00 PM (Lagos)' },
  { icon: Video, text: 'Live on Google Meet' },
];

/** Countdown to the mentorship itself (21 Dec, 5pm Lagos), shown just above the footer. */
export default function EventCountdown() {
  const left = useCountdown(EVENT_START);
  const isLive = left !== null && left.total === 0;
  const reduce = useReducedMotion();

  return (
    <section className="bg-brand-light px-4 py-14 sm:px-6 md:py-20 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        className="relative mx-auto max-w-3xl overflow-hidden rounded-[1.75rem] bg-[#2a1745] px-6 py-10 text-center text-white shadow-[0_40px_80px_-40px_rgba(42,23,69,0.8)] sm:px-10 md:py-12"
      >
        {/* soft brand light + faint grid, kept behind the content */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-80 w-[44rem] max-w-[160%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-primary/50 blur-[110px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.05] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:48px_48px]"
        />

        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] ring-1 ring-inset ring-white/20">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-300 opacity-75 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-yellow-300" />
            </span>
            {isLive ? 'Live now' : 'Starts soon'}
          </span>

          <h2 className="mx-auto mt-5 max-w-xl text-2xl font-bold leading-tight tracking-tight md:text-4xl">
            {isLive ? 'The mentorship is live' : 'The mentorship begins in'}
          </h2>

          {!isLive && (
            <div className="mx-auto mt-7 grid max-w-lg grid-cols-4 gap-2 sm:gap-3" role="timer" aria-live="off">
              {UNITS.map((unit) => (
                <div
                  key={unit.key}
                  className="rounded-xl bg-white/[0.07] px-1 py-3 ring-1 ring-inset ring-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:py-4"
                >
                  <div className="text-2xl font-extrabold tabular-nums tracking-tight sm:text-4xl">
                    {left ? pad(left[unit.key]) : '--'}
                  </div>
                  <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55 sm:text-xs">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-white/80">
            {DETAILS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2">
                <Icon size={16} className="text-yellow-300" aria-hidden />
                {text}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-col items-center gap-3">
            <Link
              href="#pricing"
              className="group inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-white px-6 py-3.5 text-sm font-bold sm:px-7 text-[#2a1745] transition-[transform,background-color] duration-150 ease-out hover:bg-brand-light active:scale-[0.97]"
            >
              Secure your spot · ₦5,000 / $5
              <ArrowRight size={18} className="transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
            </Link>
            <p className="text-xs font-medium text-white/60">Access is limited to 100 persons</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
