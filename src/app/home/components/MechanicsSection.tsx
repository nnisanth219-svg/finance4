'use client';

import React, { useEffect, useRef } from 'react';

interface ContributionRow {
  startAge: number;
  retirementAge: number;
  monthlyContrib: number;
  totalContrib: number;
  projectedValue: number;
  employerMatch: number;
}

const contributionData: ContributionRow[] = [
  { startAge: 25, retirementAge: 65, monthlyContrib: 500, totalContrib: 240000, projectedValue: 1245000, employerMatch: 120000 },
  { startAge: 25, retirementAge: 65, monthlyContrib: 1000, totalContrib: 480000, projectedValue: 2490000, employerMatch: 240000 },
  { startAge: 30, retirementAge: 65, monthlyContrib: 500, totalContrib: 210000, projectedValue: 875000, employerMatch: 105000 },
  { startAge: 30, retirementAge: 65, monthlyContrib: 1000, totalContrib: 420000, projectedValue: 1750000, employerMatch: 210000 },
  { startAge: 35, retirementAge: 65, monthlyContrib: 500, totalContrib: 180000, projectedValue: 612000, employerMatch: 90000 },
  { startAge: 35, retirementAge: 65, monthlyContrib: 1000, totalContrib: 360000, projectedValue: 1224000, employerMatch: 180000 },
  { startAge: 40, retirementAge: 65, monthlyContrib: 500, totalContrib: 150000, projectedValue: 418000, employerMatch: 75000 },
  { startAge: 40, retirementAge: 65, monthlyContrib: 1000, totalContrib: 300000, projectedValue: 836000, employerMatch: 150000 },
];

const AccountMechanicsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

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
    <section id="mechanics" ref={sectionRef} className="py-28 border-t section-divider bg-cloud">
      <div className="max-w-report mx-auto px-6">
        {/* Section header */}
        <div className="reveal mb-12">
          <span className="section-index">Section 02 · Retirement Account Mechanics</span>
          <div className="h-px bg-divider my-4" />
        </div>

        {/* Insight */}
        <div className="reveal mb-10">
          <p className="insight-statement mb-4">
            Starting at age 25 versus 35 can mean{' '}
            <span style={{ color: 'var(--color-amber)' }}>2× more</span>{' '}
            at retirement — with the same monthly contribution.
          </p>
          <p className="text-slate text-base leading-relaxed max-w-2xl" style={{ fontFamily: 'var(--font-sans)' }}>
            401(k) and IRA accounts are tax-advantaged investment vehicles designed specifically 
            for retirement savings. Contributions grow either tax-deferred or tax-free. 
            Employer matching is effectively free money that compounds alongside your contributions. 
            The power of starting early cannot be overstated — time is your greatest asset.
          </p>
        </div>

        {/* How it works — annotated */}
        <div className="reveal grid grid-cols-1 md:grid-cols-3 gap-px bg-divider border border-divider mb-10" style={{ borderRadius: '8px', overflow: 'hidden' }}>
          {[
            {
              step: '01',
              title: 'Contribute',
              body: 'Pre-tax or Roth dollars go in. Up to $23,500/year in 401(k), $7,000 in IRA. Catch-up contributions of $7,500 more if age 50+.',
              tag: 'Tax advantages begin immediately',
            },
            {
              step: '02',
              title: 'Invest',
              body: 'Select from target-date funds, index funds, or individual securities. Diversify across stocks, bonds, and alternatives.',
              tag: 'Market growth fuels compounding',
            },
            {
              step: '03',
              title: 'Withdraw',
              body: 'Qualified distributions begin at age 59½. Roth withdrawals are tax-free. Traditional withdrawals taxed as ordinary income.',
              tag: 'Strategic timing optimizes taxes',
            },
          ].map((item) => (
            <div key={item.step} className="bg-white p-8">
              <div className="flex items-center gap-3 mb-5">
                <span
                  style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 600, color: 'var(--color-amber)', letterSpacing: '0.08em' }}
                >
                  {item.step}
                </span>
                <div className="h-px flex-1" style={{ background: 'var(--color-divider)' }} />
              </div>
              <h3
                style={{ fontFamily: 'var(--font-sans)', fontSize: '18px', fontWeight: 600, color: 'var(--color-midnight)', marginBottom: '10px' }}
              >
                {item.title}
              </h3>
              <p className="text-slate text-sm leading-relaxed mb-5" style={{ fontFamily: 'var(--font-sans)' }}>
                {item.body}
              </p>
              <div
                className="insight-badge"
                style={{ background: 'rgba(245,158,11,0.08)', color: 'var(--color-amber)' }}
              >
                <span
                  style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--color-amber)', display: 'inline-block' }}
                />
                {item.tag}
              </div>
            </div>
          ))}
        </div>

        {/* Contribution table */}
        <div className="reveal">
          <div className="flex items-center justify-between mb-4">
            <p className="data-label">Contribution Timeline · Projected to Age 65 · 8% avg. annual return assumed</p>
            <div
              className="insight-badge"
              style={{ background: 'rgba(245,158,11,0.08)', color: 'var(--color-amber)', fontSize: '11px' }}
            >
              ★ Highlighted = starting before 30
            </div>
          </div>
          <div className="border border-divider overflow-x-auto" style={{ borderRadius: '8px' }}>
            <table className="data-table">
              <thead>
                <tr style={{ background: 'var(--color-cloud)' }}>
                  <th>Start Age</th>
                  <th>Years to 65</th>
                  <th>Monthly</th>
                  <th>Your Contribution</th>
                  <th>Employer Match</th>
                  <th>Projected Value</th>
                </tr>
              </thead>
              <tbody>
                {contributionData.map((row, i) => {
                  const isHighlight = row.startAge < 30;
                  const isCurrentAge = row.startAge === 42;
                  return (
                    <tr
                      key={i}
                      className={isHighlight ? 'highlight-row' : ''}
                      style={isCurrentAge ? { background: 'rgba(241,245,249,0.8)' } : {}}
                    >
                      <td style={{ color: isHighlight ? 'var(--color-amber)' : 'var(--color-midnight)', fontWeight: isHighlight ? 600 : 400 }}>
                        {row.startAge}
                        {isCurrentAge && (
                          <span className="ml-2 insight-badge" style={{ background: 'rgba(30,41,59,0.08)', color: 'var(--color-slate)', fontSize: '10px', padding: '3px 8px' }}>
                            Current position
                          </span>
                        )}
                      </td>
                      <td>{row.retirementAge - row.startAge}</td>
                      <td>${row.monthlyContrib.toLocaleString()}/mo</td>
                      <td>${row.totalContrib.toLocaleString()}</td>
                      <td style={{ color: 'var(--color-amber)', fontWeight: 500 }}>
                        +${row.employerMatch.toLocaleString()}
                      </td>
                      <td style={{ color: 'var(--color-midnight)', fontWeight: 600 }}>
                        ${row.projectedValue.toLocaleString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="data-label mt-2" style={{ fontSize: '10px' }}>
            * Assumes 50% employer match up to 6% of salary · Projections are illustrative based on historical market returns, not guaranteed
          </p>
        </div>
      </div>
    </section>
  );
};

export default AccountMechanicsSection;