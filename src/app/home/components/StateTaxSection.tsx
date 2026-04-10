'use client';

import React, { useEffect, useRef, useState } from 'react';

interface StrategyRow {
  strategy: string;
  accountType: string;
  taxAdvantage: string;
  incomeLimit: string;
  annualMax: number;
  effectiveRate: number;
  rating: 'A' | 'B' | 'C';
}

const strategyData: StrategyRow[] = [
  { strategy: 'Roth IRA', accountType: 'Individual Retirement', taxAdvantage: 'Tax-free growth & withdrawal', incomeLimit: '$153k single / $228k joint', annualMax: 7000, effectiveRate: 0, rating: 'A' },
  { strategy: 'Traditional 401(k)', accountType: 'Employer-Sponsored', taxAdvantage: 'Pre-tax contribution', incomeLimit: 'None', annualMax: 23500, effectiveRate: 24, rating: 'A' },
  { strategy: 'Roth 401(k)', accountType: 'Employer-Sponsored', taxAdvantage: 'Tax-free withdrawal', incomeLimit: 'None', annualMax: 23500, effectiveRate: 0, rating: 'A' },
  { strategy: 'Traditional IRA', accountType: 'Individual Retirement', taxAdvantage: 'Tax-deductible contribution', incomeLimit: 'Deductibility phases above $77k', annualMax: 7000, effectiveRate: 22, rating: 'B' },
  { strategy: 'SEP IRA', accountType: 'Self-Employed', taxAdvantage: 'Up to 25% of compensation', incomeLimit: 'Max $345k compensation', annualMax: 69000, effectiveRate: 24, rating: 'A' },
  { strategy: 'Solo 401(k)', accountType: 'Self-Employed', taxAdvantage: 'Employee + employer contribution', incomeLimit: 'Max $345k compensation', annualMax: 69000, effectiveRate: 24, rating: 'A' },
  { strategy: 'Backdoor Roth', accountType: 'Conversion Strategy', taxAdvantage: 'Roth benefits for high earners', incomeLimit: 'No effective limit', annualMax: 7000, effectiveRate: 0, rating: 'B' },
  { strategy: 'HSA Investment', accountType: 'Health Savings', taxAdvantage: 'Triple tax advantage', incomeLimit: 'HDHP required', annualMax: 4150, effectiveRate: 0, rating: 'B' },
  { strategy: 'Taxable Brokerage', accountType: 'After-Tax Account', taxAdvantage: 'Long-term capital gains rate', incomeLimit: 'None', annualMax: 999999, effectiveRate: 15, rating: 'C' },
  { strategy: 'Municipal Bonds', accountType: 'Fixed Income', taxAdvantage: 'Federal tax-free interest', incomeLimit: 'None', annualMax: 999999, effectiveRate: 0, rating: 'B' },
];

type SortKey = keyof Pick<StrategyRow, 'strategy' | 'accountType' | 'annualMax' | 'effectiveRate' | 'rating'>;

const ratingColor: Record<string, string> = {
  A: 'var(--color-amber)',
  B: 'var(--color-slate)',
  C: 'var(--color-silver)',
};

const TaxStrategySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [sortKey, setSortKey] = useState<SortKey>('rating');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const sorted = [...strategyData].sort((a, b) => {
    const av = a[sortKey];
    const bv = b[sortKey];
    if (typeof av === 'string' && typeof bv === 'string') {
      return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
    }
    return sortDir === 'asc' ? (av as number) - (bv as number) : (bv as number) - (av as number);
  });

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const thClass = (key: SortKey) =>
    `${sortKey === key ? (sortDir === 'asc' ? 'sort-asc' : 'sort-desc') : ''}`;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('is-visible'), i * 120);
            });
          }
        });
      },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="strategies" ref={sectionRef} className="py-28 border-t section-divider bg-cloud">
      <div className="max-w-report mx-auto px-6">
        {/* Section header */}
        <div className="reveal mb-12">
          <span className="section-index">Section 03 · Tax Strategy Comparison</span>
          <div className="h-px bg-divider my-4" />
        </div>

        <div className="reveal mb-10">
          <p className="insight-statement mb-4">
            The right account mix can save{' '}
            <span style={{ color: 'var(--color-amber)' }}>$200k+</span>{' '}
            in lifetime taxes — if you optimize across account types.
          </p>
          <p className="text-slate text-base leading-relaxed max-w-2xl" style={{ fontFamily: 'var(--font-sans)' }}>
            Strategic use of tax-advantaged accounts can dramatically impact your retirement outcome. 
            Roth accounts provide tax-free growth for those expecting higher future tax rates. 
            Traditional accounts offer immediate deductions when your current tax rate is highest. 
            The optimal strategy often involves balancing both across your career.
          </p>
        </div>

        {/* Sortable table */}
        <div className="reveal">
          <p className="data-label mb-3">Click any column header to sort · Top 10 retirement account strategies</p>
          <div className="border border-divider overflow-x-auto" style={{ borderRadius: '8px' }}>
            <table className="data-table">
              <thead>
                <tr style={{ background: 'var(--color-cloud)' }}>
                  <th className={thClass('strategy')} onClick={() => handleSort('strategy')}>Strategy</th>
                  <th>Account Type</th>
                  <th>Tax Advantage</th>
                  <th className={thClass('annualMax')} onClick={() => handleSort('annualMax')}>Annual Max</th>
                  <th>Income Limit</th>
                  <th className={thClass('rating')} onClick={() => handleSort('rating')}>Rating</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((row) => (
                  <tr key={row.strategy}>
                    <td style={{ fontWeight: 600, color: 'var(--color-midnight)' }}>{row.strategy}</td>
                    <td style={{ color: 'var(--color-slate)' }}>{row.accountType}</td>
                    <td style={{ color: 'var(--color-navy)' }}>{row.taxAdvantage}</td>
                    <td style={{ fontWeight: 500 }}>
                      {row.annualMax > 100000 ? 'No limit' : `$${row.annualMax.toLocaleString()}`}
                    </td>
                    <td style={{ color: 'var(--color-slate)', fontSize: '12px' }}>{row.incomeLimit}</td>
                    <td>
                      <span
                        className="insight-badge"
                        style={{
                          background: `${ratingColor[row.rating]}15`,
                          color: ratingColor[row.rating],
                          padding: '4px 10px',
                        }}
                      >
                        {row.rating}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="data-label mt-2" style={{ fontSize: '10px' }}>
            Rating based on tax efficiency, contribution limits, and flexibility · Source: IRS 2025 limits · Consult a tax professional for your situation
          </p>
        </div>

        {/* Callout box */}
        <div
          className="reveal mt-8 p-6 border-l-3 flex gap-4"
          style={{ borderLeftColor: 'var(--color-amber)', background: 'var(--color-cream)', borderRadius: '0 8px 8px 0' }}
        >
          <div
            style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(245,158,11,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
          >
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
              <path d="M8 1v6l3 3" stroke="var(--color-amber)" strokeWidth="1.5" strokeLinecap="round"/>
              <circle cx="8" cy="8" r="7" stroke="var(--color-amber)" strokeWidth="1.5"/>
            </svg>
          </div>
          <div>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '15px', fontWeight: 600, color: 'var(--color-midnight)', marginBottom: '6px' }}>
              Diversify across tax treatments for retirement flexibility
            </p>
            <p className="text-slate text-sm leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
              Having both pre-tax (Traditional) and post-tax (Roth) accounts gives you strategic options 
              in retirement. Withdraw from Traditional accounts in low-income years, Roth in high-income years. 
              This tax diversification can reduce your overall lifetime tax burden significantly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TaxStrategySection;