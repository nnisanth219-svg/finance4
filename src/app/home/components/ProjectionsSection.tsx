'use client';

import React, { useEffect, useRef } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';

// Retirement projections from age 42, $2,847/month contribution, starting 2025
const projectionData = [
  { year: '2025', conservative: 34000, balanced: 35000, growth: 36000 },
  { year: '2026', conservative: 69000, balanced: 72000, growth: 75000 },
  { year: '2027', conservative: 105000, balanced: 112000, growth: 119000 },
  { year: '2028', conservative: 143000, balanced: 155000, growth: 168000 },
  { year: '2029', conservative: 182000, balanced: 202000, growth: 222000 },
  { year: '2030', conservative: 223000, balanced: 253000, growth: 288000 },
  { year: '2031', conservative: 266000, balanced: 308000, growth: 362000 },
  { year: '2032', conservative: 310000, balanced: 368000, growth: 445000 },
  { year: '2033', conservative: 356000, balanced: 433000, growth: 539000 },
  { year: '2034', conservative: 404000, balanced: 503000, growth: 644000 },
  { year: '2035', conservative: 453000, balanced: 579000, growth: 762000 },
  { year: '2036', conservative: 504000, balanced: 661000, growth: 894000 },
  { year: '2037', conservative: 557000, balanced: 750000, growth: 1041000 },
  { year: '2038', conservative: 612000, balanced: 846000, growth: 1204000 },
  { year: '2039', conservative: 668000, balanced: 950000, growth: 1385000 },
  { year: '2040', conservative: 726000, balanced: 1063000, growth: 1585000 },
  { year: '2041', conservative: 786000, balanced: 1184000, growth: 1806000 },
  { year: '2042', conservative: 848000, balanced: 1314000, growth: 2050000 },
  { year: '2043', conservative: 912000, balanced: 1453000, growth: 2319000 },
  { year: '2044', conservative: 978000, balanced: 1601000, growth: 2615000 },
  { year: '2045', conservative: 1046000, balanced: 1760000, growth: 2942000 },
];

interface TooltipPayloadItem {
  name: string;
  value: number;
  color: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
}

const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: 'var(--color-deep-steel)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '6px', padding: '12px 16px' }}>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--color-aluminum)', letterSpacing: '0.1em', marginBottom: '8px' }}>
        {label}
      </p>
      {payload.map((entry) => (
        <div key={entry.name} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: entry.color, display: 'inline-block' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: '#fff' }}>
            {entry.name}: ${entry.value.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
};

const portfolios = [
  { key: 'conservative', label: 'Capital Preservation', return: '5.0%', allocation: '70% bonds, 30% equities', color: 'var(--color-silver)', fillOpacity: 0.06 },
  { key: 'balanced', label: 'Balanced Growth', return: '7.5%', allocation: '60% equities, 40% bonds', color: 'var(--color-navy)', fillOpacity: 0.08 },
  { key: 'growth', label: 'Growth Focused', return: '10.0%', allocation: '85% equities, 15% bonds', color: 'var(--color-amber)', fillOpacity: 0.12 },
];

const ProjectionsSection: React.FC = () => {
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
    <section id="projections" ref={sectionRef} className="py-28 border-t section-divider bg-cloud">
      <div className="max-w-report mx-auto px-6">
        {/* Section header */}
        <div className="reveal mb-12">
          <span className="section-index">Section 04 · Portfolio Projections · 2025–2045</span>
          <div className="h-px bg-divider my-4" />
        </div>

        <div className="reveal mb-10">
          <p className="insight-statement mb-4">
            The difference between conservative and growth portfolios at age 65:{' '}
            <span style={{ color: 'var(--color-amber)' }}>$1.9 million.</span>{' '}
            Same $2,847/month. Different allocation strategy.
          </p>
          <p className="text-slate text-base leading-relaxed max-w-2xl" style={{ fontFamily: 'var(--font-sans)' }}>
            Three model portfolios, all beginning with $2,847/month at age 42. The growth portfolio 
            maintains equity-heavy positioning through age 55, then gradually shifts toward capital 
            preservation. All projections assume retirement at age 65 in 2045 with continued contributions.
          </p>
        </div>

        {/* Portfolio legend */}
        <div className="reveal grid grid-cols-1 md:grid-cols-3 gap-px bg-divider border border-divider mb-8" style={{ borderRadius: '8px', overflow: 'hidden' }}>
          {portfolios.map((p) => {
            const finalVal = projectionData[projectionData.length - 1][p.key as keyof typeof projectionData[0]] as number;
            return (
              <div key={p.key} className="bg-white p-6">
                <div className="flex items-center gap-2 mb-3">
                  <div style={{ width: 12, height: 3, borderRadius: 2, background: p.color }} />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 600, color: 'var(--color-midnight)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    {p.label}
                  </span>
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '32px', fontWeight: 600, color: p.color, letterSpacing: '-0.02em', lineHeight: 1 }}>
                  ${(finalVal / 1000).toFixed(1)}M
                </div>
                <p className="data-label mt-2">Projected at retirement</p>
                <div className="mt-3 flex items-center gap-3">
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-silver)' }}>
                    {p.return} avg return
                  </span>
                  <div className="h-px flex-1 bg-divider" />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--color-silver)' }}>
                    {p.allocation}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Chart */}
        <div className="reveal bg-white border border-divider p-6" style={{ borderRadius: '8px' }}>
          <div className="flex items-center justify-between mb-6">
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 500, color: 'var(--color-silver)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Projected Portfolio Value · $2,847/month · Age 42 Start
            </p>
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={projectionData} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="gradConservative" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-silver)" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="var(--color-silver)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradBalanced" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-navy)" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="var(--color-navy)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradGrowth" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-amber)" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="var(--color-amber)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-divider-light)" vertical={false} />
              <XAxis
                dataKey="year"
                tick={{ fontFamily: 'var(--font-mono)', fontSize: 11, fill: 'var(--color-silver)' }}
                axisLine={{ stroke: 'var(--color-divider)' }}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
                tick={{ fontFamily: 'var(--font-mono)', fontSize: 11, fill: 'var(--color-silver)' }}
                axisLine={false}
                tickLine={false}
                width={56}
              />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine
                x="2025"
                stroke="var(--color-divider)"
                strokeDasharray="4 4"
                label={{ value: 'Today', fill: 'var(--color-silver)', fontFamily: 'var(--font-mono)', fontSize: 10, position: 'insideTopLeft' }}
              />
              <Area type="monotone" dataKey="conservative" name="Capital Preservation" stroke="var(--color-silver)" strokeWidth={1.5} fill="url(#gradConservative)" dot={false} />
              <Area type="monotone" dataKey="balanced" name="Balanced Growth" stroke="var(--color-navy)" strokeWidth={2} fill="url(#gradBalanced)" dot={false} />
              <Area type="monotone" dataKey="growth" name="Growth Focused" stroke="var(--color-amber)" strokeWidth={2.5} fill="url(#gradGrowth)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
          <p className="data-label mt-3" style={{ fontSize: '10px' }}>
            All projections assume $2,847/month contribution, age 42 start, 2025 dollars · Capital Preservation: 5.0% avg. annual return · Balanced: 7.5% · Growth: 10.0% · Actual returns will vary
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProjectionsSection;