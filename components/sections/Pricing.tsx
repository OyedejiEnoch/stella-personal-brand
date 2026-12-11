'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Calendar, Check, Clock, MapPin, Timer } from 'lucide-react';
import { nextLagosMidnight, pad, useCountdown } from '@/lib/offer';

/** Single ticket, taken from the Selar listing + flyer (1-day Personal Brand Mentorship). */
const TICKET = {
  name: 'VIP Access',
  price: '₦5,000',
  usd: '$5',
  oldPrice: '₦30,000',
  event: [
    { icon: Calendar, text: '21 Dec 2026 · 1-day virtual training' },
    { icon: Clock, text: '17:00 – 21:00 (Africa/Lagos)' },
    { icon: MapPin, text: 'Online' },
  ],
  /** Both parts come with the one VIP ticket. Copy supplied by Estelle. */
  parts: [
    {
      tagline: '“Get Visible”',
      description: 'Perfect for you to gain clarity, if you’re trying to stop being invisible.',
      includes: [
        'Full-day virtual mentorship access',
        'Access to recordings & materials',
        'LinkedIn profile & content optimization guide',
      ],
      promise: [
        'Learn how to position your personal brand professionally',
        'Build a LinkedIn profile that attracts attention',
        'Understand what to post and why',
        'Gain clarity on your niche and audience',
      ],
      quote: '“If people can’t understand your value in 5 seconds, they’ll ignore you.”',
    },
    {
      tagline: '“Attract Opportunities”',
      description: 'Perfect for freelancers, creators and founders ready to start attracting clients, recruiters and partnerships.',
      includes: [
        'Client acquisition & attraction DM scripts',
        'Free personal brand growth roadmap',
        'Access to Q&A with the host',
      ],
      promise: [
        'Learn how to attract higher-paying opportunities',
        'Position yourself as an authority instead of just another freelancer or founder',
        'Increase profile views and inbound leads',
        'Learn how to turn content into conversations and clients',
      ],
      quote: '“You don’t need more skills. You need better positioning.”',
    },
  ],
  buttonText: 'Get In Now',
};

const PAYMENT_URL = 'https://selar.com/Personalbrandmentorship';

function OfferTimer() {
  const left = useCountdown(nextLagosMidnight);
  if (left && left.total === 0) return null;
  const hours = left ? left.days * 24 + left.hours : null;
  return (
    <div className="mx-auto mb-8 flex w-fit flex-col items-center gap-1 rounded-2xl bg-black/25 px-6 py-3 text-center ring-1 ring-inset ring-white/15">
      <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-yellow-300">
        <Timer size={14} /> Register today · today ends in
      </span>
      <span className="text-3xl font-extrabold tabular-nums tracking-tight">
        {left ? `${pad(hours!)}:${pad(left.minutes)}:${pad(left.seconds)}` : '--:--:--'}
      </span>
      <span className="text-xs text-white/70">Lock in your spot at ₦5,000 / $5</span>
    </div>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-brand-light">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-brand-primary mb-6"
          >
            Choose Your Access Level
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-brand-primary/70"
          >
            Invest in your Personal Brand ($5/₦5k)
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative mx-auto flex max-w-5xl flex-col rounded-3xl border border-brand-accent bg-brand-primary p-8 text-white shadow-2xl sm:p-10"
        >
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-primary">
            Entry fee {TICKET.price}/{TICKET.usd}
          </div>

          <div className="mb-8 text-center">
            <h3 className="text-xl font-bold mb-2">{TICKET.name}</h3>
            <div className="flex flex-wrap items-baseline justify-center gap-3">
              <span className="text-5xl font-extrabold">{TICKET.price}</span>
              <span className="text-lg font-semibold text-white/60 line-through">{TICKET.oldPrice}</span>
              <span className="text-sm font-semibold text-white/80">or {TICKET.usd}</span>
            </div>
          </div>

          <OfferTimer />

          <ul className="mx-auto mb-10 flex flex-wrap justify-center gap-x-6 gap-y-3 rounded-2xl bg-white/10 px-5 py-4 text-sm">
            {TICKET.event.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2">
                <Icon size={18} className="shrink-0" />
                {text}
              </li>
            ))}
          </ul>

          <div className="grid gap-8 md:grid-cols-2 md:gap-0 md:divide-x md:divide-white/15">
            {TICKET.parts.map((part, i) => (
              <div key={part.tagline} className={`flex flex-col ${i === 0 ? 'md:pr-8' : 'border-t border-white/15 pt-8 md:border-t-0 md:pl-8 md:pt-0'}`}>
                <div className="text-2xl font-bold">{part.tagline}</div>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{part.description}</p>

                <h4 className="mt-6 mb-3 text-sm font-bold uppercase tracking-wide opacity-90">Includes:</h4>
                <ul className="space-y-3">
                  {part.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm">
                      <Check size={18} className="mt-0.5 shrink-0 text-white" />
                      <span className="opacity-90">{item}</span>
                    </li>
                  ))}
                </ul>

                <h4 className="mt-6 mb-3 text-sm font-bold uppercase tracking-wide opacity-90">Transformation promise:</h4>
                <ul className="space-y-3">
                  {part.promise.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                      <span className="opacity-90">{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 text-sm font-medium italic text-white/90 md:mt-auto md:pt-6">{part.quote}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t border-white/15">
                        <a
              href={PAYMENT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-4 px-6 rounded-md font-bold text-center uppercase tracking-wide transition-all bg-white text-brand-primary hover:bg-brand-light"
            >
              {TICKET.buttonText}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
