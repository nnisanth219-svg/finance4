'use client';

import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        scrolled
          ? 'bg-cloud/95 backdrop-blur-sm border-b border-divider'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-report mx-auto px-6 h-18 flex items-center justify-between">
        <AppLogo
          text="Longview"
          size={28}
          className="cursor-pointer"
        />
        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#costs"
            className="text-xs font-mono uppercase tracking-[0.1em] text-silver hover:text-midnight transition-colors"
            style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', color: 'var(--color-silver)' }}
          >
            Living Costs
          </a>
          <a
            href="#mechanics"
            className="text-xs font-mono uppercase tracking-[0.1em] text-silver hover:text-midnight transition-colors"
            style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', color: 'var(--color-silver)' }}
          >
            Account Types
          </a>
          <a
            href="#strategies"
            className="text-xs font-mono uppercase tracking-[0.1em] text-silver hover:text-midnight transition-colors"
            style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', color: 'var(--color-silver)' }}
          >
            Tax Strategies
          </a>
          <a
            href="#projections"
            className="text-xs font-mono uppercase tracking-[0.1em] text-silver hover:text-midnight transition-colors"
            style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', color: 'var(--color-silver)' }}
          >
            Projections
          </a>
        </nav>
        <a
          href="#download"
          className="cta-primary text-xs"
          style={{ padding: '10px 20px', fontSize: '12px' }}
        >
          Get Roadmap
        </a>
      </div>
    </header>
  );
};

export default Header;