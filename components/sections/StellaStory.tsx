'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Users } from 'lucide-react';

/** Copy and quotes supplied by Estelle (from the mentorship's Selar page). */
const LEARN = [
  'Strategies on how to get international remote roles',
  'How to build a 7-figure personal brand on LinkedIn',
  'How to position your career personal brand',
  'Strategies to attract high-paying clients, close sales and increase your revenue as a Founder, Creator and company employee',
  'Strategies to become visible and be an authority in your career niche',
];

const RESULTS = ['Clients have gotten speaking engagements', 'Clients have landed remote jobs in 14 days'];

const QUOTES = [
  {
    name: 'Gift Chukwuma',
    role: 'Digital Marketer · Ex Mainstack (Nigeria)',
    photo: '/story/gift-chukwuma.jpg',
    label: 'Personal brand growth',
    quote:
      'I joined Estelle Mentorship & took the courses. In less than 30 days, my LinkedIn personal brand had a 25% increase in followers, 307.83% increase in impressions & engagement, booked 5 clients for social media strategy consultation, speaking invitation, a full time job offer even without applying and other opportunities.',
  },
  {
    name: 'Komal Vivek',
    role: 'Content Writer (India)',
    photo: '/story/komal-vivek.jpg',
    label: null,
    quote:
      'Some people teach personal branding but Stella (Estelle Learning Founder) lives it. I had the opportunity to learn personal branding through the courses and masterclass sessions. I can confidently say she is one of the strongest educators & strategist in the space.',
  },
];

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export default function StellaStory() {
  const reduce = useReducedMotion();
  const rise = (delay = 0) => ({
    initial: { opacity: 0, y: reduce ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.6, ease: EASE_OUT, delay },
  });

  return (
    <section id="stella-story" className="bg-white py-24 md:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 1. The story: screenshot + words */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.figure {...rise()} className="relative">
            <div className="overflow-hidden rounded-3xl border border-brand-primary/10 shadow-[0_30px_60px_-30px_rgba(120,81,169,0.45)]">
              <Image
                src="/story/relocation-offer.jpg"
                alt="A recruiter's LinkedIn message to Stella, which led to an international relocation job offer"
                width={720}
                height={487}
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-3 text-center text-xs font-medium text-gray-500">
              The recruiter message that led to Stella&apos;s relocation offer
            </figcaption>
          </motion.figure>

          <div>
            <motion.span
              {...rise()}
              className="inline-flex rounded-full bg-brand-primary/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-primary"
            >
              Stella&apos;s story
            </motion.span>
            <motion.h2
              {...rise(0.05)}
              className="mt-5 text-3xl font-bold leading-[1.1] tracking-tight text-brand-primary md:text-5xl"
            >
              I got an international relocation job offer I didn&apos;t apply for!
            </motion.h2>
            <motion.div {...rise(0.1)} className="mt-6 space-y-4 text-lg leading-relaxed text-gray-600">
              <p>
                I had received so many job rejections that I started saying I won&apos;t get the job even before I applied.
              </p>
              <p>
                Everything changed when I started building my personal brand on LinkedIn. I started getting{' '}
                <span className="font-semibold text-brand-primary">multiple job offers I didn&apos;t apply to</span>, and
                even a relocation job offer.
              </p>
            </motion.div>
          </div>
        </div>

        {/* 2. The program + what you'll learn */}
        <div className="mt-24 grid grid-cols-1 gap-10 rounded-3xl bg-brand-primary p-8 text-white md:p-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <motion.div {...rise()}>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">This is a 1-day personal brand mentorship</p>
            <h3 className="mt-4 text-3xl font-bold leading-tight tracking-tight md:text-4xl">A very intentional program.</h3>
            <p className="mt-4 text-lg leading-relaxed text-white/85">
              I will be holding your hand alongside other mentors for one full day.
            </p>
            <p className="mt-8 flex items-start gap-3 rounded-2xl bg-white/10 p-5 text-base leading-relaxed">
              <Users size={22} className="mt-0.5 shrink-0" aria-hidden />
              <span>
                I have trained people from <span className="font-bold">20+ countries</span> on building their personal brand,
                including an ex-Mainstack employee.
              </span>
            </p>
          </motion.div>

          <div>
            <motion.h4 {...rise()} className="text-sm font-bold uppercase tracking-wide text-white/80">
              What you&apos;ll learn
            </motion.h4>
            <ul className="mt-5 space-y-4">
              {LEARN.map((item, i) => (
                <motion.li key={item} {...rise(0.05 * i)} className="flex items-start gap-3 text-base leading-relaxed">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-brand-primary">
                    <Check size={14} strokeWidth={3} aria-hidden />
                  </span>
                  {item}
                </motion.li>
              ))}
            </ul>
            <motion.div {...rise(0.3)} className="mt-8 flex flex-wrap gap-3 border-t border-white/15 pt-6">
              {RESULTS.map((r) => (
                <span key={r} className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium ring-1 ring-inset ring-white/20">
                  {r}
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* 3. Two client quotes */}
        <div className="mt-24">
          <motion.p
            {...rise()}
            className="text-center text-xs font-bold uppercase tracking-[0.2em] text-gray-500"
          >
            Testimonials from previous clients
          </motion.p>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {QUOTES.map((q, i) => (
              <motion.figure
                key={q.name}
                {...rise(0.08 * i)}
                className="flex flex-col rounded-3xl border border-brand-primary/10 bg-brand-light p-6 md:p-8"
              >
                <div className="flex items-center gap-4 rounded-2xl border border-brand-primary/10 bg-white p-4">
                  <Image
                    src={q.photo}
                    alt={q.name}
                    width={72}
                    height={72}
                    className="h-16 w-16 shrink-0 rounded-full object-cover md:h-[72px] md:w-[72px]"
                  />
                  <figcaption>
                    <p className="text-lg font-bold text-brand-primary">{q.name}</p>
                    <p className="text-sm text-gray-500">{q.role}</p>
                  </figcaption>
                </div>
                {q.label && (
                  <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">{q.label}</p>
                )}
                <blockquote className={`${q.label ? 'mt-3' : 'mt-6'} text-lg leading-relaxed text-gray-700`}>
                  &ldquo;{q.quote}&rdquo;
                </blockquote>
              </motion.figure>
            ))}
          </div>
        </div>

        {/* 4. Scarcity + CTA */}
        <motion.div
          {...rise()}
          className="mx-auto mt-16 flex max-w-3xl flex-col items-center gap-5 text-center"
        >
          <p className="text-2xl font-bold tracking-tight text-brand-primary md:text-3xl">Don&apos;t miss this mentorship.</p>
          <p className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-bold text-red-600 ring-1 ring-inset ring-red-200">
            Access is limited to 100 persons
          </p>
          <Link
            href="#pricing"
            className="group mt-2 inline-flex items-center gap-2 rounded-md bg-brand-primary px-8 py-4 text-base font-bold text-white transition-[transform,background-color] duration-150 ease-out hover:bg-brand-primary/90 active:scale-[0.97]"
          >
            Secure your spot
            <ArrowRight size={18} className="transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
