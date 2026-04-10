'use client';

import React, { useState, useEffect, useRef } from 'react';

const StickyCTABar: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');
  const [currentAge, setCurrentAge] = useState('');
  const [error, setError] = useState('');
  const triggerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const mechanics = document.getElementById('mechanics');
      if (!mechanics) return;
      const rect = mechanics.getBoundingClientRect();
      setVisible(rect.top < 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    const age = parseInt(currentAge, 10);
    if (!currentAge || age < 25 || age > 70) {
      setError('Please enter your current age (25–70).');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div ref={triggerRef} className={`sticky-cta${visible ? ' visible' : ''}`} id="download">
      <div style={{ background: 'var(--color-midnight)', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="max-w-report mx-auto px-6 py-4">
          {submitted ? (
            <div className="flex items-center justify-center gap-4 py-2">
              <span style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--color-amber)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="14" height="14" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6l3 3 5-5" stroke="var(--color-midnight)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: '15px', fontWeight: 500, color: '#fff' }}>
                Your personalized Retirement Roadmap is on its way to {email}
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <div className="flex-shrink-0">
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 600, color: '#fff', whiteSpace: 'nowrap' }}>
                  Get Your Retirement Roadmap
                </p>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-silver)', letterSpacing: '0.04em' }}>
                  Personalized to your age and goals · No spam, ever
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 flex-1 w-full">
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="data-input flex-1"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    borderColor: 'rgba(255,255,255,0.1)',
                    color: '#fff',
                    fontSize: '14px',
                    padding: '11px 16px',
                  }}
                  required
                />
                <input
                  type="number"
                  placeholder="Current age (e.g. 42)"
                  value={currentAge}
                  onChange={(e) => setCurrentAge(e.target.value)}
                  min={25}
                  max={70}
                  className="data-input"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    borderColor: 'rgba(255,255,255,0.1)',
                    color: '#fff',
                    fontSize: '14px',
                    padding: '11px 16px',
                    width: '180px',
                  }}
                  required
                />
                <button type="submit" className="cta-primary" style={{ flexShrink: 0, padding: '11px 24px' }}>
                  <svg width="16" height="16" viewBox="0 0 14 14" fill="none">
                    <path d="M7 1v8M4 6l3 3 3-3M1.5 11v.5a1 1 0 001 1h9a1 1 0 001-1V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Get Roadmap
                </button>
              </div>
              {error && (
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#fbbf24', marginTop: '4px', width: '100%' }}>
                  {error}
                </p>
              )}
              <a
                href="#projections"
                className="hidden sm:flex items-center gap-1.5 flex-shrink-0"
                style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-silver)', letterSpacing: '0.04em', whiteSpace: 'nowrap', textDecoration: 'none' }}
              >
                Or view projections →
              </a>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default StickyCTABar;