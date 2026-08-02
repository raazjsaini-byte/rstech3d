import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Phone, MessageSquare, Box, Sparkles, UserCheck, ShieldCheck, Instagram, ArrowRight, X, Globe, CheckCircle2 } from 'lucide-react';

interface LinkInBioHubProps {
  onClose: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const LinkInBioHub: React.FC<LinkInBioHubProps> = ({
  onClose,
  onNavigateSection,
}) => {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      
      {/* Background glow graphics */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-600/15 rounded-full blur-[120px] pointer-events-none" />

      {/* Top bar with back to full site */}
      <div className="w-full max-w-md flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-pink-500 animate-pulse" />
          <span className="text-xs font-mono text-pink-400 font-bold">@rs.tech3d Bio Hub</span>
        </div>
        <button
          onClick={onClose}
          className="px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-300 font-semibold hover:text-white flex items-center space-x-1"
        >
          <span>Full Website</span>
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Hub Card Container */}
      <div className="w-full max-w-md bg-slate-900/80 rounded-3xl p-6 border border-slate-800 shadow-2xl backdrop-blur-2xl space-y-6 text-center">
        
        {/* Avatar & Profile */}
        <div className="relative inline-block mx-auto">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-cyan-400 via-purple-500 to-pink-500 p-[3px] shadow-xl shadow-purple-500/20">
            <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center font-mono font-extrabold text-3xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-400">
              RS
            </div>
          </div>
          <div className="absolute bottom-0 right-0 p-1.5 bg-emerald-500 rounded-full border-2 border-slate-950 text-slate-950">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>

        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center justify-center space-x-1.5">
            <span>Rajveer Saini</span>
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
          </h1>
          <p className="text-xs font-mono text-pink-400 mt-0.5">@rs.tech3d • Digital Creator & Tech Enthusiast</p>
          <p className="text-xs text-slate-300 mt-2 px-2 leading-relaxed">
            🚀 Building 3D Web Experiences & Custom Business Solutions. Transforming ideas into high-converting websites.
          </p>
        </div>

        {/* Primary Contact Buttons */}
        <div className="space-y-3">
          
          {/* Live Netlify Site Button */}
          <a
            id="biohub-live-site-btn"
            href={PERSONAL_INFO.liveWebsiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-extrabold flex items-center justify-between shadow-lg shadow-blue-600/30 transition-all hover:scale-[1.02]"
          >
            <div className="flex items-center space-x-2.5">
              <Globe className="w-4 h-4" />
              <span>Visit Live Web App Demo</span>
            </div>
            <span className="text-[10px] bg-blue-950 px-2 py-0.5 rounded-full border border-blue-400/40">Netlify Live</span>
          </a>

          {/* Call button */}
          <a
            id="biohub-call-btn"
            href={`tel:${PERSONAL_INFO.phone}`}
            className="w-full py-3.5 px-4 rounded-2xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs font-extrabold flex items-center justify-between transition-all hover:scale-[1.02]"
          >
            <div className="flex items-center space-x-2.5">
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>Call Rajveer Saini</span>
            </div>
            <span className="font-mono text-emerald-300">7014895683</span>
          </a>

          {/* WhatsApp button */}
          <a
            id="biohub-whatsapp-btn"
            href={PERSONAL_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-extrabold flex items-center justify-between shadow-lg shadow-emerald-600/30 transition-all hover:scale-[1.02]"
          >
            <div className="flex items-center space-x-2.5">
              <MessageSquare className="w-4 h-4" />
              <span>Instant WhatsApp Chat</span>
            </div>
            <ArrowRight className="w-4 h-4" />
          </a>

          {/* Project Estimator button */}
          <button
            onClick={() => {
              onClose();
              onNavigateSection('estimator');
            }}
            className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-extrabold flex items-center justify-between shadow-lg shadow-cyan-500/20 transition-all hover:scale-[1.02]"
          >
            <div className="flex items-center space-x-2.5">
              <Sparkles className="w-4 h-4" />
              <span>Website Cost Estimator</span>
            </div>
            <span className="text-[10px] bg-cyan-950 px-2 py-0.5 rounded-full border border-cyan-400/40">Instant</span>
          </button>

          {/* 3D Sandbox View */}
          <button
            onClick={() => {
              onClose();
              onNavigateSection('3d-sandbox');
            }}
            className="w-full py-3.5 px-4 rounded-2xl bg-slate-950 hover:bg-slate-800 text-slate-200 border border-cyan-500/30 text-xs font-bold flex items-center justify-between transition-all"
          >
            <div className="flex items-center space-x-2.5">
              <Box className="w-4 h-4 text-cyan-400" />
              <span>Try Interactive 3D Web Sandbox</span>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-500" />
          </button>

          {/* View Projects */}
          <button
            onClick={() => {
              onClose();
              onNavigateSection('portfolio');
            }}
            className="w-full py-3.5 px-4 rounded-2xl bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs font-bold flex items-center justify-between transition-all"
          >
            <div className="flex items-center space-x-2.5">
              <Globe className="w-4 h-4 text-purple-400" />
              <span>Browse Completed Client Projects</span>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-500" />
          </button>

        </div>

        {/* Follow IG */}
        <div className="pt-2 border-t border-slate-800/80">
          <a
            href={PERSONAL_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 text-xs font-bold text-pink-400 hover:underline"
          >
            <Instagram className="w-4 h-4" />
            <span>Follow @rs.tech3d on Instagram</span>
          </a>
        </div>

      </div>

      <p className="text-[11px] text-slate-500 mt-6 font-mono">
        © Rajveer Saini • Web Development & 3D Experiences
      </p>

    </div>
  );
};
