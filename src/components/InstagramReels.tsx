import React, { useState } from 'react';
import { INSTAGRAM_REELS, PERSONAL_INFO } from '../data/portfolioData';
import { ReelPost } from '../types';
import { Instagram, Play, Heart, Eye, MessageCircle, ExternalLink, Sparkles, X } from 'lucide-react';

export const InstagramReels: React.FC = () => {
  const [activeReel, setActiveReel] = useState<ReelPost | null>(null);

  return (
    <section id="reels" className="py-20 relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12 border-b border-white/10 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="text-xs tracking-[0.3em] font-bold text-blue-500 uppercase mb-2 flex items-center gap-2">
              <Instagram className="w-3.5 h-3.5" />
              <span>06 / Instagram Reels</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tighter">
              VIRAL TECH & <span className="stroke-text">REELS</span>
            </h2>
          </div>
          <p className="text-sm text-gray-400 max-w-md font-light leading-relaxed">
            Follow <strong className="text-white">@rs.tech3d</strong> for daily 3D web tutorials, freelance client tips, and behind-the-scenes web development!
          </p>
        </div>

        {/* Reels Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INSTAGRAM_REELS.map((reel) => (
            <div
              key={reel.id}
              onClick={() => setActiveReel(reel)}
              className="group relative bg-white/5 border border-white/10 hover:border-blue-500 transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              {/* Thumbnail Area */}
              <div className="relative aspect-[9/14] overflow-hidden bg-black border-b border-white/10">
                <img
                  src={reel.thumbnail}
                  alt={reel.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-95"
                />

                {/* Reel Badge */}
                <div className="absolute top-3 left-3 px-2.5 py-1 bg-black/90 border border-white/20 text-[10px] font-bold uppercase tracking-widest text-blue-400 flex items-center space-x-1">
                  <Instagram className="w-3 h-3" />
                  <span>{reel.type}</span>
                </div>

                {/* Play Button Center Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 bg-white text-black flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </div>
                </div>

                {/* Title & Stats Overlay */}
                <div className="absolute bottom-3 left-3 right-3 space-y-2">
                  <h3 className="text-xs font-black uppercase tracking-wider text-white line-clamp-2">
                    {reel.title}
                  </h3>

                  <div className="flex items-center justify-between text-[10px] uppercase font-bold tracking-widest text-gray-300">
                    <span className="flex items-center space-x-1">
                      <Eye className="w-3 h-3 text-blue-400" />
                      <span>{reel.views}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Heart className="w-3 h-3 text-red-500 fill-red-500" />
                      <span>{reel.likes}</span>
                    </span>
                  </div>
                </div>

              </div>

              {/* Reel Caption Snippet */}
              <div className="p-3 bg-black text-[11px] text-gray-400 border-t border-white/10 flex items-center justify-between">
                <span className="truncate">{reel.caption}</span>
                <ExternalLink className="w-3.5 h-3.5 text-blue-400 shrink-0 ml-1" />
              </div>

            </div>
          ))}
        </div>

        {/* Follow CTA Bar */}
        <div className="mt-12 p-6 bg-white/5 border border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h3 className="text-lg font-black uppercase tracking-wider text-white flex items-center justify-center sm:justify-start space-x-2">
              <Instagram className="w-5 h-5 text-blue-400" />
              <span>Join Rajveer Saini (@rs.tech3d) on Instagram</span>
            </h3>
            <p className="text-xs text-gray-400 mt-1">
              5,000+ tech creators and web developers learning 3D Web & client acquisition strategies!
            </p>
          </div>
          <a
            href={PERSONAL_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-white hover:bg-blue-500 hover:text-white text-black font-bold text-xs uppercase tracking-widest flex items-center space-x-2 shrink-0 transition-all"
          >
            <span>Follow @rs.tech3d</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Reel Video Player Modal Simulation */}
        {activeReel && (
          <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-[#0A0A0A] border border-white/20 max-w-sm w-full p-6 relative overflow-hidden space-y-4">
              
              <button
                onClick={() => setActiveReel(null)}
                className="absolute top-4 right-4 p-2 bg-white/10 text-white hover:bg-white hover:text-black transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center space-x-3 pb-2 border-b border-white/10">
                <div className="w-9 h-9 border border-white/20 bg-blue-600 flex items-center justify-center font-bold text-white text-xs">
                  RS
                </div>
                <div>
                  <span className="text-xs font-bold text-white block">@rs.tech3d</span>
                  <span className="text-[10px] text-gray-400 block">{activeReel.date}</span>
                </div>
              </div>

              {/* Video Player Card */}
              <div className="relative aspect-[9/16] overflow-hidden bg-black border border-white/10 flex items-center justify-center">
                <img
                  src={activeReel.thumbnail}
                  alt={activeReel.title}
                  className="w-full h-full object-cover opacity-80"
                />
                
                <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center p-4 text-center">
                  <div className="w-14 h-14 bg-white text-black flex items-center justify-center mb-3">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </div>
                  <h4 className="text-sm font-black uppercase tracking-wider text-white mb-2">{activeReel.title}</h4>
                  <p className="text-xs text-gray-300 line-clamp-3">{activeReel.caption}</p>
                </div>
              </div>

              <a
                href={PERSONAL_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2"
              >
                <Instagram className="w-4 h-4" />
                <span>Watch Reel on Instagram</span>
              </a>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
