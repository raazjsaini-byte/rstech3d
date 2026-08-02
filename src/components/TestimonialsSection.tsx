import React from 'react';
import { TESTIMONIALS } from '../data/portfolioData';
import { Star, Quote, CheckCircle } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12 border-b border-white/10 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="text-xs tracking-[0.3em] font-bold text-blue-500 uppercase mb-2 flex items-center gap-2">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>07 / Client Feedback</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tighter">
              CLIENT <span className="stroke-text">REVIEWS</span>
            </h2>
          </div>
          <p className="text-sm text-gray-400 max-w-md font-light leading-relaxed">
            Read authentic feedback from founders and business owners who elevated their digital presence with Rajveer Saini.
          </p>
        </div>

        {/* Testimonials Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-white/5 p-6 border border-white/10 relative flex flex-col justify-between hover:border-blue-500 transition-all"
            >
              <div>
                {/* Rating stars */}
                <div className="flex items-center space-x-1 mb-4 text-amber-400">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-6 font-light">
                  "{t.content}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 object-cover border border-white/20"
                  />
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-white">{t.name}</h4>
                    <p className="text-[10px] uppercase font-bold text-gray-400">{t.role}, {t.company}</p>
                  </div>
                </div>

                <span className="px-2 py-1 bg-white/10 border border-white/10 text-[9px] font-bold uppercase tracking-wider text-blue-400">
                  {t.projectType}
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
