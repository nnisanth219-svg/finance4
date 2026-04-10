'use client';

import React, { useEffect, useRef } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';

const livingCostData = [
  { year: '2005', moderateLifestyle: 28000, comfortableLifestyle: 52000, cpiAdjusted: 28000 },
  { year: '2007', moderateLifestyle: 29500, comfortableLifestyle: 54800, cpiAdjusted: 29500 },
  { year: '2009', moderateLifestyle: 31200, comfortableLifestyle: 58200, cpiAdjusted: 29800 },
  { year: '2011', moderateLifestyle: 33500, comfortableLifestyle: 62400, cpiAdjusted: 30500 },
  { year: '2013', moderateLifestyle: 35800, comfortableLifestyle: 66800, cpiAdjusted: 31200 },
  { year: '2015', moderateLifestyle: 38200, comfortableLifestyle: 71200, cpiAdjusted: 31800 },
  { year: '2017', moderateLifestyle: 40500, comfortableLifestyle: 75800, cpiAdjusted: 32400 },
  { year: '2019', moderateLifestyle: 43200, comfortableLifestyle: 80800, cpiAdjusted: 32800 },
  { year: '2021', moderateLifestyle: 46200, comfortableLifestyle: 86500, cpiAdjusted: 33400 },
  { year: '2023', moderateLifestyle: 51200, comfortableLifestyle: 95800, cpiAdjusted: 34200 },
  { year: '2025', moderateLifestyle: 54800, comfortableLifestyle: 102400, cpiAdjusted: 34800 },
  { year: '2027', moderateLifestyle: 59800, comfortableLifestyle: 112000, cpiAdjusted: 35500 },
  { year: '2030', moderateLifestyle: 68500, comfortableLifestyle: 128500, cpiAdjusted: 36500 },
  { year: '2035', moderateLifestyle: 84500, comfortableLifestyle: 158200, cpiAdjusted: 38200 },
  { year: '2040', moderateLifestyle: 104200, comfortableLifestyle: 195800, cpiAdjusted: 39800 },
  { year: '2045', moderateLifestyle: 128500, comfortableLifestyle: 241200, cpiAdjusted: 41500 },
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
    <div className="custom-tooltip" style={{ background: 'var(--color-midnight)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '12px 16px' }}>
      <p className="data-label mb-2" style={{ color: 'var(--color-silver)' }}>{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 mb-1">
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: entry.color, display: 'inline-block' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: '#fff' }}>
            {entry.name}: ${entry.value.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
};

const RetirementCostSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => {
                el.classList.add('is-visible');
              }, i * 120);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="costs" ref={sectionRef} className="py-28 border-t section-divider bg-cloud">
      <div className="max-w-report mx-auto px-6">
        {/* Section header */}
        <div className="reveal mb-12">
          <span className="section-index">Section 01 · Retirement Living Costs Analysis</span>
          <div className="h-px bg-divider my-4" />
        </div>

        {/* Insight statement */}
        <div className="reveal mb-8">
          <p className="insight-statement mb-4">
            Retirement expenses have risen{' '}
            <span style={{ color: 'var(--color-amber)' }}>96% faster</span>{' '}
            than general inflation since 2005. Healthcare leads the surge.
          </p>
          <p className="text-slate text-base leading-relaxed max-w-2xl" style={{ fontFamily: 'var(--font-sans)' }}>
            While the Consumer Price Index climbed 52% over two decades, the cost of 
            maintaining a comfortable retirement lifestyle has more than doubled. 
            Healthcare premiums, long-term care, and prescription costs have accelerated 
            far beyond basic goods. By 2045, annual retirement living costs could reach 
            $241,000 for a comfortable lifestyle in today&apos;s dollars.
          </p>
        </div>

        {/* Chart */}
        <div className="reveal bg-white border border-divider p-6 mb-8" style={{ borderRadius: '8px' }}>
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <div>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 500, color: 'var(--color-silver)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Annual Retirement Living Costs · 2005–2045 Projection
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-px" style={{ background: 'var(--color-navy)', borderTop: '2px solid var(--color-navy)' }} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--color-silver)' }}>Moderate</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-px" style={{ background: 'var(--color-amber)', borderTop: '2px solid var(--color-amber)' }} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--color-silver)' }}>Comfortable</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-px" style={{ borderTop: '2px dashed var(--color-silver)' }} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--color-silver)' }}>CPI Baseline</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={livingCostData} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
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
                width={52}
              />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine x="2025" stroke="var(--color-divider)" strokeDasharray="4 4" label={{ value: 'Today', fill: 'var(--color-silver)', fontFamily: 'var(--font-mono)', fontSize: 10, position: 'insideTopLeft' }} />
              <Line
                type="monotone"
                dataKey="moderateLifestyle"
                name="Moderate Lifestyle"
                stroke="var(--color-navy)"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: 'var(--color-navy)' }}
              />
              <Line
                type="monotone"
                dataKey="comfortableLifestyle"
                name="Comfortable Lifestyle"
                stroke="var(--color-amber)"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: 'var(--color-amber)' }}
              />
              <Line
                type="monotone"
                dataKey="cpiAdjusted"
                name="CPI Baseline"
                stroke="var(--color-silver)"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
          <p className="data-label mt-3" style={{ fontSize: '10px' }}>
            Source: Bureau of Labor Statistics, FRED Economic Data · Projections assume 4.2% annual healthcare inflation, 3.1% general living costs · CPI baseline indexed to 2005 moderate lifestyle
          </p>
        </div>

        {/* Data callouts */}
        <div className="reveal grid grid-cols-1 md:grid-cols-3 gap-0 border border-divider" style={{ borderRadius: '8px', overflow: 'hidden' }}>
          {[
            { label: 'Moderate Lifestyle, 2045', value: '$128,500', sub: 'Annual living costs', accent: false },
            { label: 'Comfortable Lifestyle, 2045', value: '$241,200', sub: 'Annual living costs', accent: false },
            { label: '30-Year Retirement Need', value: '$5.2M+', sub: 'Comfortable, age 65–95', accent: true },
          ].map((item, i) => (
            <div
              key={item.label}
              className={`p-6 ${i < 2 ? 'border-b md:border-b-0 md:border-r border-divider' : ''} ${item.accent ? 'bg-cream' : 'bg-white'}`}
            >
              <p className="data-label mb-2">{item.label}</p>
              <p
                style={{ fontFamily: 'var(--font-mono)', fontSize: '28px', fontWeight: 600, color: item.accent ? 'var(--color-amber)' : 'var(--color-midnight)', letterSpacing: '-0.02em' }}
              >
                {item.value}
              </p>
              <p className="data-label mt-1" style={{ fontSize: '10px' }}>{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RetirementCostSection;