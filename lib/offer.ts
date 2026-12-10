'use client';

import * as React from 'react';

/**
 * The ₦5,000 price ends at this fixed moment for everyone (Fri 11 Dec 2026, 9:30 AM Lagos).
 * When it passes, change the price on Selar and update the pricing card.
 */
export const OFFER_DEADLINE = new Date('2026-12-11T09:30:00+01:00').getTime();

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
export function useCountdown(target: number): TimeLeft | null {
  const [left, setLeft] = React.useState<TimeLeft | null>(null);
  React.useEffect(() => {
    const tick = () => setLeft(timeLeft(target));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  return left;
}

export const pad = (n: number) => n.toString().padStart(2, '0');
