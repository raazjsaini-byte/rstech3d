import React from 'react';
import { Phone, MessageSquare, Sparkles, Box, CheckCircle2, ArrowRight, Code2, Zap, ShieldCheck, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onExploreProjects: () => void;
  onEstimateCost: () => void;
  onOpen3DSandbox: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreProjects,
  onEstimateCost,
  onOpen3DSandbox,
}) => {
  return (
    <section id="hero" className="relative pt-10 pb-20 border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Badge / Metadata */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6 mb-10">
          <div className="text-xs tracking-[0.3em] font-bold text-blue-500 uppercase flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            Available for Projects & Portfolios
          </div>
          <div className="flex items-center gap-6 text-xs font-medium uppercase tracking-widest text-gray-400">
            <span>INSTAGRAM / @RS.TECH3D</span>
            <div className="px-3 py-1 bg-white text-black text-xs font-bold uppercase tracking-widest">
              Contact: {PERSONAL_INFO.phoneFormatted}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Main Hero Typography */}
          <div className="lg:col-span-7 space-y-8">
            <div className="relative">
              <h1 className="text-[64px] sm:text-[90px] md:text-[110px] lg:text-[130px] leading-[0.85] font-black uppercase tracking-tighter">
                RAJVEER<br />
                <span className="stroke-text">SAINI</span>
              </h1>
              <p className="max-w-xl text-base sm:text-lg text-gray-400 font-light leading-relaxed mt-6">
                Expert Web Developer & 3D Specialist crafting high-performance portfolio services, custom business solutions, and WebGL experiences that scale with your vision.
              </p>
            </div>

            {/* Quick Phone Call & WhatsApp Bar */}
            <div className="p-4 bg-white/5 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-blue-500/20 text-blue-400 border border-blue-500/30">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 block">Direct Line & WhatsApp</span>
                  <a href={`tel:${PERSONAL_INFO.phone}`} className="text-base font-bold text-white hover:text-blue-400 tracking-wider">
                    {PERSONAL_INFO.phoneFormatted}
                  </a>
                </div>
              </div>
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Chat</span>
              </a>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                id="btn-hero-live-demo"
                href={PERSONAL_INFO.liveWebsiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-blue-600 text-white text-xs font-bold uppercase tracking-widest hover:bg-blue-500 transition-all flex items-center space-x-2"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Visit Live Website</span>
              </a>

              <button
                id="btn-hero-estimate"
                onClick={onEstimateCost}
                className="px-6 py-3.5 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all flex items-center space-x-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Calculate Cost</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="btn-hero-3d-sandbox"
                onClick={onOpen3DSandbox}
                className="px-5 py-3.5 bg-white/5 border border-white/20 text-gray-300 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all flex items-center space-x-2"
              >
                <Box className="w-4 h-4" />
                <span>3D Sandbox</span>
              </button>

              <button
                id="btn-hero-projects"
                onClick={onExploreProjects}
                className="px-5 py-3.5 bg-white/5 border border-white/20 text-gray-300 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all"
              >
                All Projects
              </button>
            </div>

            {/* Bullet Highlights Grid */}
            <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <div className="text-[32px] font-black text-blue-500 leading-none">01</div>
                <div className="text-xs font-bold uppercase tracking-wider text-white mt-1">Rapid Delivery</div>
                <div className="text-[11px] text-gray-500 mt-0.5">3–5 Days Turnaround</div>
              </div>
              <div>
                <div className="text-[32px] font-black text-blue-500 leading-none">02</div>
                <div className="text-xs font-bold uppercase tracking-wider text-white mt-1">3D Graphics</div>
                <div className="text-[11px] text-gray-500 mt-0.5">WebGL & Interactive</div>
              </div>
              <div>
                <div className="text-[32px] font-black text-blue-500 leading-none">03</div>
                <div className="text-xs font-bold uppercase tracking-wider text-white mt-1">SEO & Speed</div>
                <div className="text-[11px] text-gray-500 mt-0.5">100/100 Optimization</div>
              </div>
            </div>

          </div>

          {/* Right Visual Tech Card / Developer Code Spec */}
          <div className="lg:col-span-5 relative">
            <div className="p-6 bg-white/5 border border-white/20 space-y-6">
              
              {/* Profile Card Header */}
              <div className="flex items-center space-x-4 border-b border-white/10 pb-4">
                <div className="w-14 h-14 bg-blue-600 text-white font-black text-2xl flex items-center justify-center border border-blue-400 uppercase">
                  RS
                </div>
                <div>
                  <h2 className="text-lg font-black uppercase tracking-wider text-white flex items-center space-x-2">
                    <span>RAJVEER SAINI</span>
                    <ShieldCheck className="w-4 h-4 text-blue-500" />
                  </h2>
                  <p className="text-xs text-blue-400 font-mono">@rs.tech3d • Tech Creator</p>
                  <p className="text-[11px] text-gray-400 uppercase tracking-widest mt-0.5">Jaipur, India & Global</p>
                </div>
              </div>

              {/* Developer Spec Box */}
              <div className="bg-[#050505] border border-white/10 p-4 font-mono text-xs text-gray-300 space-y-2">
                <div className="flex items-center justify-between pb-2 border-b border-white/10 text-[11px] text-gray-500 uppercase tracking-widest">
                  <span>developer_spec.ts</span>
                  <span className="text-blue-500">v2.0</span>
                </div>
                <div><span className="text-blue-400">const</span> developer = &#123;</div>
                <div className="pl-4">name: <span className="text-emerald-400">'Rajveer Saini'</span>,</div>
                <div className="pl-4">phone: <span className="text-emerald-400">'7014895683'</span>,</div>
                <div className="pl-4">services: [<span className="text-yellow-400">'Portfolio'</span>, <span className="text-yellow-400">'3D WebGL'</span>, <span className="text-yellow-400">'Business App'</span>],</div>
                <div className="pl-4">guarantee: <span className="text-blue-400">'100% Satisfaction & Fast Speed'</span></div>
                <div>&#125;;</div>
              </div>

              {/* Key Stats */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-white/5 border border-white/10 text-center">
                  <span className="block text-3xl font-black text-white">50+</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold">Projects Done</span>
                </div>
                <div className="p-4 bg-white/5 border border-white/10 text-center">
                  <span className="block text-3xl font-black text-blue-500">99.8%</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold">Satisfaction</span>
                </div>
              </div>

              {/* Instagram Creator Link */}
              <div className="p-3 bg-white/5 border border-white/10 flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-gray-300 font-bold">Instagram Creator</span>
                <a
                  href={PERSONAL_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-blue-400 font-bold uppercase tracking-widest hover:underline"
                >
                  @rs.tech3d →
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
