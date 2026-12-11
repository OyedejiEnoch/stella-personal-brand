'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { EVENT_START, nextLagosMidnight, pad, useCountdown, type TimeLeft } from '@/lib/offer';

type Unit = { key: Exclude<keyof TimeLeft, 'total'>; label: string };
const WITH_DAYS: Unit[] = [
  { key: 'days', label: 'Days' },
  { key: 'hours', label: 'Hrs' },
  { key: 'minutes', label: 'Min' },
  { key: 'seconds', label: 'Sec' },
];
const NO_DAYS = WITH_DAYS.slice(1);

export default function Countdown() {
  const offer = useCountdown(nextLagosMidnight);
  const event = useCountdown(EVENT_START);

  // Daily 24-hour "register today" clock until the mentorship starts; then the event state.
  const offerOn = event === null || event.total > 0;
  const left = offerOn ? offer : event;
  const isLive = !offerOn && event !== null && event.total === 0;
  // The daily timer counts in hours (e.g. 23:59:10).
  const units = !offerOn && left && left.days > 0 ? WITH_DAYS : NO_DAYS;
  const value = (key: Unit['key']) =>
    !left ? '--' : key === 'hours' && offerOn ? pad(left.days * 24 + left.hours) : pad(left[key]);

  return (
    <div className={`w-full text-white ${offerOn ? 'bg-black' : 'bg-brand-dark'}`}>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-white/40 to-transparent" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4 py-4 sm:flex-row sm:justify-between sm:gap-6">
          {/* Left: status + message */}
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] ring-1 ring-inset ${
                offerOn ? 'bg-red-500 text-white ring-red-400' : 'bg-white/15 text-white ring-white/30'
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              {offerOn ? 'Register today' : isLive ? 'Live now' : 'Starts soon'}
            </span>
            <p className="text-sm font-semibold text-white/90">
              {offerOn ? (
                <>
                  <span className="text-yellow-300">₦5,000</span> · today ends in
                </>
              ) : isLive ? (
                'The Mentorship is live'
              ) : (
                'Mentorship begins in'
              )}
            </p>
          </div>

          {/* Center: timer */}
          {!isLive && (
            <div className="flex items-center gap-2 sm:gap-3" role="timer" aria-live="off">
              {units.map((unit, i) => (
                <React.Fragment key={unit.key}>
                  <div className="flex flex-col items-center">
                    <div className="flex h-11 min-w-[2.75rem] items-center justify-center rounded-lg border border-white/10 bg-white/5 px-2 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
                      <span className="text-xl font-extrabold tabular-nums tracking-tight text-white sm:text-2xl">
                        {value(unit.key)}
                      </span>
                    </div>
                    <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/40">{unit.label}</span>
                  </div>
                  {i < units.length - 1 && <span className="-mt-4 text-lg font-bold text-white/50">:</span>}
                </React.Fragment>
              ))}
            </div>
          )}

          {/* Right: CTA */}
          <Link
            href="#pricing"
            className="group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-80"
          >
            {offerOn ? (
              <span className="flex flex-wrap items-baseline justify-center gap-x-1.5">
                Lock in $5/₦5k
                <span className="text-lg font-extrabold text-white/45 line-through sm:text-xl">$30/₦30k</span>
              </span>
            ) : (
              'Register now'
            )}
            <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
