import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Interactive3DShowcase } from './components/Interactive3DShowcase';
import { ServicesSection } from './components/ServicesSection';
import { CostEstimator } from './components/CostEstimator';
import { PortfolioGrid } from './components/PortfolioGrid';
import { AdUnit } from './components/AdUnit';
import { InstagramReels } from './components/InstagramReels';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LinkInBioHub } from './components/LinkInBioHub';
import { AIConsultantDrawer } from './components/AIConsultantDrawer';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('hero');
  const [isBioHubActive, setIsBioHubActive] = useState<boolean>(false);

  const scrollToSection = (id: string) => {
    setActiveTab(id);
    setIsBioHubActive(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // If user toggled "Instagram Bio Hub" view mode
  if (isBioHubActive) {
    return (
      <LinkInBioHub
        onClose={() => setIsBioHubActive(false)}
        onNavigateSection={scrollToSection}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F0F0F0] font-sans selection:bg-blue-500 selection:text-white antialiased">
      {/* Header Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isBioHubActive={isBioHubActive}
        setIsBioHubActive={setIsBioHubActive}
      />

      {/* Main Sections */}
      <main>
        {/* Hero Section */}
        <Hero
          onExploreProjects={() => scrollToSection('portfolio')}
          onEstimateCost={() => scrollToSection('estimator')}
          onOpen3DSandbox={() => scrollToSection('3d-sandbox')}
        />

        {/* Services & Specializations */}
        <ServicesSection
          onSelectServiceForEstimate={(serviceId) => scrollToSection('estimator')}
        />

        {/* Interactive 3D Web Graphics Sandbox */}
        <Interactive3DShowcase />

        {/* Project Cost & Timeline Estimator */}
        <CostEstimator />

        {/* Featured Portfolio & Client Work */}
        <PortfolioGrid />

        {/* Google AdSense Unit */}
        <AdUnit />

        {/* Instagram Reels & Video Content */}
        <InstagramReels />

        {/* Client Reviews & Feedback */}
        <TestimonialsSection />

        {/* Direct Contact & WhatsApp Form */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* AI Assistant Drawer */}
      <AIConsultantDrawer />
    </div>
  );
}
