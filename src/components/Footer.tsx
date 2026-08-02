import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Phone, MessageSquare, Instagram, Mail, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black border-t border-white/10 text-gray-400 py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 border border-white/20 bg-blue-600 flex items-center justify-center font-bold text-white text-xs">
                RS
              </div>
              <span className="text-lg font-black text-white uppercase tracking-tighter">
                RS.TECH<span className="text-blue-500">3D</span>
              </span>
            </div>

            <p className="text-xs text-gray-400 max-w-sm leading-relaxed font-light">
              Professional website development, 3D WebGL experiences, developer portfolios, and custom business digital solutions by Rajveer Saini.
            </p>

            <div className="flex items-center space-x-3 pt-2">
              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="p-2.5 bg-white/5 hover:bg-emerald-500 hover:text-black text-emerald-400 border border-white/10 transition-colors"
                title="Call Rajveer"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-white/5 hover:bg-emerald-500 hover:text-black text-emerald-400 border border-white/10 transition-colors"
                title="WhatsApp Chat"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-white/5 hover:bg-blue-500 hover:text-white text-blue-400 border border-white/10 transition-colors"
                title="Instagram @rs.tech3d"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="p-2.5 bg-white/5 hover:bg-blue-500 hover:text-white text-blue-400 border border-white/10 transition-colors"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-widest mb-3">
              Services & Specializations
            </h4>
            <ul className="space-y-2 text-xs uppercase font-bold tracking-wider">
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Developer Portfolios</a></li>
              <li><a href="#3d-sandbox" className="hover:text-blue-400 transition-colors">3D WebGL Experiences</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Business Websites</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">AI & Gemini Integration</a></li>
              <li><a href="#estimator" className="hover:text-blue-400 transition-colors">Project Cost Estimator</a></li>
            </ul>
          </div>

          {/* Contact Direct */}
          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-widest mb-3">
              Direct Contact
            </h4>
            <div className="space-y-2 text-xs font-bold uppercase tracking-wider">
              <p className="text-white">Rajveer Saini (@rs.tech3d)</p>
              <p className="text-emerald-400">Phone: {PERSONAL_INFO.phoneFormatted}</p>
              <p className="text-gray-400 lowercase">{PERSONAL_INFO.email}</p>
              <p className="text-gray-400">{PERSONAL_INFO.location}</p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p className="uppercase tracking-wider">© {new Date().getFullYear()} Rajveer Saini (RS.TECH3D). All rights reserved.</p>

          <button
            onClick={scrollToTop}
            className="px-4 py-2 bg-white hover:bg-blue-500 hover:text-white text-black text-xs font-bold uppercase tracking-widest flex items-center space-x-1.5 transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
