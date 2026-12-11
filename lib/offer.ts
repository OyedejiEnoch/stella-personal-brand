'use client';

import * as React from 'react';

/**
 * The daily clock counts down to the next midnight in Lagos (UTC+1, no daylight saving),
 * so every visitor sees the same time left today. It runs until the mentorship starts.
 */
export function nextLagosMidnight(now = Date.now()): number {
  const LAGOS = 60 * 60 * 1000; // UTC+1
  const day = 24 * 60 * 60 * 1000;
  return Math.floor((now + LAGOS) / day) * day + day - LAGOS;
}

/** Mentorship starts Monday 21 Dec 2026, 5:00 PM Lagos, on Google Meet. */
export const EVENT_START = new Date('2026-12-21T17:00:00+01:00').getTime();

export type TimeLeft = { total: number; days: number; hours: number; minutes: number; seconds: number };

function timeLeft(target: number): TimeLeft {
  const total = Math.max(0, target - Date.now());
  return {
    total,
    days: Math.floor(total / 86_400_000),
    hours: Math.floor((total / 3_600_000) % 24),
    minutes: Math.floor((total / 60_000) % 60),
    seconds: Math.floor((total / 1000) % 60),
  };
}

/** Ticks once a second. Returns null until mounted, so server and client markup match. */
export function useCountdown(target: number | (() => number)): TimeLeft | null {
  const [left, setLeft] = React.useState<TimeLeft | null>(null);
  React.useEffect(() => {
    const tick = () => setLeft(timeLeft(typeof target === 'function' ? target() : target));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  return left;
}

export const pad = (n: number) => n.toString().padStart(2, '0');
