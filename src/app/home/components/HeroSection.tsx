'use client';

import React, { useEffect, useState, useRef } from 'react';

const CURRENT_AGE = 42;
const TARGET_RETIREMENT_AGE = 65;

function getDaysUntilRetirement(currentAge: number, targetAge: number): number {
  const yearsUntil = targetAge - currentAge;
  return Math.floor(yearsUntil * 365.25);
}

const HeroSection: React.FC = () => {
  const [days, setDays] = useState<number>(getDaysUntilRetirement(CURRENT_AGE, TARGET_RETIREMENT_AGE));
  const [flash, setFlash] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const startTime = Date.now();
    const baseDays = getDaysUntilRetirement(CURRENT_AGE, TARGET_RETIREMENT_AGE);

    intervalRef.current = setInterval(() => {
      const elapsed = (Date.now() - startTime) / 1000;
      const fractionalDaysElapsed = elapsed / 86400;
      const newDays = Math.max(0, Math.floor(baseDays - fractionalDaysElapsed));
      if (newDays !== days) {
        setDays(newDays);
        setFlash(true);
        setTimeout(() => setFlash(false), 800);
      }
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const formattedDays = days.toLocaleString('en-US');

  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-cloud pt-28 pb-24 px-6">
      <div className="max-w-report mx-auto w-full text-center">
        {/* Section index */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <div className="h-px w-12 bg-divider" />
          <span className="section-index">Longview · Retirement Planning Suite · 2026</span>
          <div className="h-px w-12 bg-divider" />
        </div>

        {/* Main headline */}
        <h1 className="hero-headline mb-6">
          You Are {CURRENT_AGE}.
          <br />
          Retirement Is{' '}
          <span style={{ color: 'var(--color-navy)' }}>
            8,402 Days Away.
          </span>
        </h1>

        {/* Animated counter */}
        <div className="flex flex-col items-center gap-3 my-12">
          <span className="data-label mb-1">Days Until Freedom · Live Count</span>
          <div className="flex items-baseline gap-3">
            <span
              className={`hero-counter${flash ? ' ticking' : ''}`}
              aria-live="polite"
              aria-label={`${formattedDays} days until retirement`}
            >
              {formattedDays}
            </span>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <span
              className="inline-block w-2.5 h-2.5 rounded-full"
              style={{ background: 'var(--color-amber)', boxShadow: '0 0 10px rgba(245, 158, 11, 0.4)' }}
            />
            <span className="data-label" style={{ color: 'var(--color-amber)' }}>
              Tracking in Real Time
            </span>
          </div>
        </div>

        {/* Subline */}
        <p
          className="text-slate text-lg md:text-xl font-medium max-w-xl mx-auto leading-relaxed mb-12"
          style={{ fontFamily: 'var(--font-sans)' }}
        >
          Every day is a building block. Here&apos;s how to make each one count.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#download" className="cta-primary">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 1v9M5 7l3 3 3-3M2 12v1a1 1 0 001 1h10a1 1 0 001-1v-1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Get Your Retirement Roadmap
          </a>
          <a href="#projections" className="cta-secondary">
            See Your Projections
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>

        {/* Bottom stats */}
        <div className="mt-20 flex items-center gap-8 justify-center flex-wrap">
          {[
            { value: '$1.2M', label: 'Recommended savings at 65' },
            { value: '$2,847/mo', label: 'Current suggested contribution' },
            { value: '$4,200/mo', label: 'To catch up from age 42' },
          ].map((stat, i) => (
            <React.Fragment key={stat.label}>
              {i > 0 && <div className="h-10 w-px bg-divider hidden sm:block" />}
              <div className="text-center px-4">
                <div
                  className="font-mono font-semibold"
                  style={{ fontFamily: 'var(--font-mono)', fontSize: '20px', fontWeight: 600, color: 'var(--color-midnight)' }}
                >
                  {stat.value}
                </div>
                <div className="data-label mt-1" style={{ fontSize: '10px' }}>{stat.label}</div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;