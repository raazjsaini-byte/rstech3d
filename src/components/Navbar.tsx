import React, { useState } from 'react';
import { Phone, MessageSquare, Instagram, Menu, X, Sparkles, Layers, Code, Compass } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isBioHubActive: boolean;
  setIsBioHubActive: (val: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  isBioHubActive,
  setIsBioHubActive,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: '3d-sandbox', label: '3D Sandbox' },
    { id: 'portfolio', label: 'Projects' },
    { id: 'estimator', label: 'Cost Estimator' },
    { id: 'reels', label: 'Instagram' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setIsBioHubActive(false);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0A0A0A]/90 border-b border-white/10 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Branding */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleNavClick('hero')}>
            <div className="flex items-center justify-center w-10 h-10 bg-blue-600 text-white font-black text-lg tracking-wider uppercase border border-blue-400">
              RS
            </div>

            <div>
              <div className="flex items-center space-x-2">
                <span className="text-base font-black tracking-wider text-white uppercase">
                  RAJVEER<span className="text-blue-500">.DEV</span>
                </span>
                <span className="hidden sm:inline-block text-[10px] tracking-[0.2em] font-bold text-blue-500 uppercase border border-blue-500/30 px-2 py-0.5">
                  PRO
                </span>
              </div>
              <p className="text-[11px] text-gray-400 uppercase tracking-widest hidden sm:block font-medium">
                Web & 3D Specialist
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-1.5 text-xs font-bold uppercase tracking-widest transition-all ${
                  activeTab === item.id && !isBioHubActive
                    ? 'text-blue-400 border-b-2 border-blue-500'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Availability Status Badge */}
            <div className="hidden xl:flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/10 text-[10px] tracking-[0.25em] font-bold text-blue-500 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
              <span>Available</span>
            </div>

            {/* Bio Hub Switcher Toggle */}
            <button
              id="btn-toggle-biohub"
              onClick={() => setIsBioHubActive(!isBioHubActive)}
              className={`flex items-center space-x-1.5 px-3 py-2 text-xs font-bold uppercase tracking-widest border transition-all ${
                isBioHubActive
                  ? 'bg-pink-600 text-white border-pink-400'
                  : 'bg-white/5 text-gray-300 border-white/10 hover:border-pink-500 hover:text-pink-400'
              }`}
              title="Switch to Instagram Bio Links View"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Bio Hub</span>
            </button>

            {/* Direct Call Button */}
            <a
              id="btn-call-rajveer"
              href={`tel:${PERSONAL_INFO.phone}`}
              className="px-3.5 py-2 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all flex items-center space-x-1.5"
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">{PERSONAL_INFO.phoneFormatted}</span>
              <span className="xl:hidden">Call</span>
            </a>

            {/* Direct WhatsApp Button */}
            <a
              id="btn-whatsapp-rajveer"
              href={PERSONAL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center space-x-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-widest transition-all"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              id="btn-mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 bg-white/10 text-white border border-white/20 lg:hidden focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0A0A0A] border-b border-white/20 px-4 pt-4 pb-6 space-y-3">
          <div className="grid grid-cols-2 gap-2 mb-2">
            <a
              href={`tel:${PERSONAL_INFO.phone}`}
              className="flex items-center justify-center space-x-2 py-2 px-3 bg-white text-black text-xs font-bold uppercase tracking-wider"
            >
              <Phone className="w-4 h-4" />
              <span>Call 7014895683</span>
            </a>
            <a
              href={PERSONAL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 py-2 px-3 bg-blue-600 text-white text-xs font-bold uppercase tracking-wider"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>

          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors ${
                  activeTab === item.id && !isBioHubActive
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-white/10">
            <button
              onClick={() => {
                setIsBioHubActive(true);
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 bg-pink-600 text-white text-xs font-bold uppercase tracking-widest"
            >
              <Instagram className="w-4 h-4" />
              <span>Instagram Link-in-Bio View</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
