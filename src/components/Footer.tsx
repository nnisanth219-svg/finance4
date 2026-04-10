import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

const Footer: React.FC = () => {
  return (
    <footer className="border-t section-divider py-12 bg-cloud">
      <div className="max-w-report mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-8">
            <AppLogo text="Longview" size={24} />
            <span
              className="text-silver"
              style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}
            >
              © 2026 Longview Financial Planning, Inc.
            </span>
          </div>
          <nav className="flex items-center gap-6">
            {['Methodology', 'Disclosures', 'Privacy', 'Terms'].map((link) => (
              <a
                key={link}
                href="#"
                className="text-silver hover:text-midnight transition-colors"
                style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.06em' }}
              >
                {link}
              </a>
            ))}
          </nav>
        </div>
        <p
          className="mt-8 text-slate leading-relaxed"
          style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', lineHeight: '1.7' }}
        >
          This content is for informational purposes only and does not constitute investment, tax, or legal advice. 
          Retirement account performance is not guaranteed. Past performance does not guarantee future results. 
          Consult a qualified financial advisor before making investment decisions. 
          Projections shown are illustrative based on historical market averages and assumed contribution rates.
        </p>
      </div>
    </footer>
  );
};

export default Footer;