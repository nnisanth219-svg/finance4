import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import RetirementCostSection from './components/TuitionInflationSection';
import AccountMechanicsSection from './components/MechanicsSection';
import TaxStrategySection from './components/StateTaxSection';
import ProjectionsSection from './components/ProjectionsSection';
import StickyCTABar from './components/StickyCTABar';

export default function HomePage() {
  return (
    <div className="bg-cloud min-h-screen" style={{ background: 'var(--color-cloud)' }}>
      {/* Subtle texture overlay */}
      <div className="texture-overlay" aria-hidden="true" />

      {/* Navigation */}
      <Header />

      {/* Main content */}
      <main>
        {/* 01 — Hero */}
        <HeroSection />

        {/* 02 — Retirement Cost Analysis */}
        <RetirementCostSection />

        {/* 03 — Account Mechanics */}
        <AccountMechanicsSection />

        {/* 04 — Tax Strategy Comparison */}
        <TaxStrategySection />

        {/* 05 — Portfolio Projections */}
        <ProjectionsSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Sticky CTA bar (appears after mechanics section) */}
      <StickyCTABar />
    </div>
  );
}