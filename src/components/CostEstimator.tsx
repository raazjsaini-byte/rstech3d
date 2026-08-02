import React, { useState } from 'react';
import { Calculator, Sparkles, MessageSquare, Phone, Check, Clock, Layers, ShieldCheck, ArrowRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const CostEstimator: React.FC = () => {
  const [projectType, setProjectType] = useState<'portfolio' | 'business' | '3d_web' | 'ecommerce' | 'custom_app'>('portfolio');
  const [pages, setPages] = useState<number>(1);
  const [include3D, setInclude3D] = useState<boolean>(false);
  const [includeAI, setIncludeAI] = useState<boolean>(false);
  const [includeSEO, setIncludeSEO] = useState<boolean>(true);
  const [urgency, setUrgency] = useState<'normal' | 'express' | 'urgent'>('normal');

  // Calculate pricing based on selections
  const calculateEstimate = () => {
    let base = 3999; // base portfolio price in INR
    let days = 3;

    switch (projectType) {
      case 'portfolio':
        base = 4999;
        days = 3;
        break;
      case 'business':
        base = 8999;
        days = 5;
        break;
      case '3d_web':
        base = 14999;
        days = 7;
        break;
      case 'ecommerce':
        base = 12999;
        days = 6;
        break;
      case 'custom_app':
        base = 18999;
        days = 10;
        break;
    }

    // Additional pages multiplier
    if (pages > 1) {
      base += (pages - 1) * 1200;
      days += Math.min(3, pages - 1);
    }

    // Addons
    if (include3D && projectType !== '3d_web') {
      base += 4000;
      days += 2;
    }

    if (includeAI) {
      base += 3500;
      days += 1;
    }

    if (includeSEO) {
      base += 1500;
    }

    // Urgency
    if (urgency === 'express') {
      base *= 1.2;
      days = Math.max(2, Math.floor(days * 0.7));
    } else if (urgency === 'urgent') {
      base *= 1.4;
      days = Math.max(1, Math.floor(days * 0.5));
    }

    const priceINR = Math.round(base);
    const priceUSD = Math.round(priceINR / 83);

    return { priceINR, priceUSD, days };
  };

  const estimate = calculateEstimate();

  const generateWhatsAppMessage = () => {
    const typeLabel = {
      portfolio: 'Personal Developer/Creator Portfolio',
      business: 'Business Website & Lead Funnel',
      '3d_web': '3D Web Experience / WebGL Site',
      ecommerce: 'E-Commerce Online Store',
      custom_app: 'Custom SaaS / Web Application',
    }[projectType];

    const msg = `Hi Rajveer (@rs.tech3d), I configured a website project on your portfolio estimator!%0A%0A📌 *Project Details:*%0A- Type: ${typeLabel}%0A- Pages: ${pages}%0A- Include 3D WebGL: ${include3D ? 'Yes' : 'No'}%0A- Include AI Chatbot/Integration: ${includeAI ? 'Yes' : 'No'}%0A- SEO Optimization: ${includeSEO ? 'Yes' : 'No'}%0A- Urgency: ${urgency.toUpperCase()}%0A%0A💰 *Estimated Budget:* ₹${estimate.priceINR.toLocaleString()} (~$${estimate.priceUSD})%0A⏱️ *Estimated Delivery:* ${estimate.days} Days%0A%0ACan we discuss and finalize this project?`;

    return `https://wa.me/917014895683?text=${msg}`;
  };

  return (
    <section id="estimator" className="py-20 relative overflow-hidden border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12 border-b border-white/10 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="text-xs tracking-[0.3em] font-bold text-blue-500 uppercase mb-2 flex items-center gap-2">
              <Calculator className="w-3.5 h-3.5" />
              <span>04 / Cost Estimator</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tighter">
              CALCULATE YOUR <span className="stroke-text">PROJECT</span>
            </h2>
          </div>
          <p className="text-sm text-gray-400 max-w-md font-light leading-relaxed">
            Select your exact spec to calculate an instant budget and timeline estimation.
          </p>
        </div>

        {/* Interactive Estimator Layout */}
        <div className="grid lg:grid-cols-12 gap-8 items-start bg-white/5 p-6 lg:p-8 border border-white/20">
          
          {/* Options Selection Form */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* 1. Project Type */}
            <div>
              <label className="text-xs font-bold text-white uppercase tracking-widest block mb-3">
                1. Select Project Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'portfolio', label: 'Developer / Portfolio', desc: 'Sleek personal branding' },
                  { id: 'business', label: 'Business & Corporate', desc: 'Lead generation funnel' },
                  { id: '3d_web', label: 'Interactive 3D Web', desc: 'WebGL & Three.js graphics' },
                  { id: 'ecommerce', label: 'E-Commerce Store', desc: 'Product showcase & checkout' },
                  { id: 'custom_app', label: 'Custom Web Application', desc: 'Tailored SaaS functionality' },
                ].map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setProjectType(type.id as any)}
                    className={`p-3.5 border text-left transition-all ${
                      projectType === type.id
                        ? 'border-blue-500 bg-blue-600/20 text-white'
                        : 'border-white/10 bg-black/40 text-gray-300 hover:border-white/30'
                    }`}
                  >
                    <span className="text-xs font-bold uppercase tracking-wider block">{type.label}</span>
                    <span className="text-[11px] text-gray-400 block mt-0.5">{type.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Page Count Slider */}
            <div className="p-4 bg-black/40 border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-white uppercase tracking-widest">
                  2. Number of Pages
                </label>
                <span className="text-xs font-bold text-blue-400 font-mono bg-white/10 px-3 py-1 border border-white/10">
                  {pages} {pages === 1 ? 'Page' : 'Pages'}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={pages}
                onChange={(e) => setPages(parseInt(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-500 mt-1 uppercase tracking-wider font-bold">
                <span>1 Page</span>
                <span>5 Pages</span>
                <span>10+ Pages</span>
              </div>
            </div>

            {/* 3. Add-on Features Toggles */}
            <div>
              <label className="text-xs font-bold text-white uppercase tracking-widest block mb-3">
                3. Feature Add-ons
              </label>
              <div className="space-y-2.5">
                <div
                  onClick={() => setInclude3D(!include3D)}
                  className={`p-3 border flex items-center justify-between cursor-pointer transition-all ${
                    include3D
                      ? 'border-blue-500 bg-blue-600/20 text-white'
                      : 'border-white/10 bg-black/40 text-gray-400'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-1.5 ${include3D ? 'bg-blue-500 text-white' : 'bg-white/10 text-gray-400'}`}>
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider block text-white">3D Interactive Graphics & WebGL Shaders</span>
                      <span className="text-[11px] text-gray-400">Custom rotating models and 3D camera controls</span>
                    </div>
                  </div>
                  <input type="checkbox" checked={include3D} readOnly className="accent-blue-500" />
                </div>

                <div
                  onClick={() => setIncludeAI(!includeAI)}
                  className={`p-3 border flex items-center justify-between cursor-pointer transition-all ${
                    includeAI
                      ? 'border-blue-500 bg-blue-600/20 text-white'
                      : 'border-white/10 bg-black/40 text-gray-400'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-1.5 ${includeAI ? 'bg-blue-500 text-white' : 'bg-white/10 text-gray-400'}`}>
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider block text-white">AI Support Bot & Gemini Integration</span>
                      <span className="text-[11px] text-gray-400">Smart customer assistance & automated responses</span>
                    </div>
                  </div>
                  <input type="checkbox" checked={includeAI} readOnly className="accent-blue-500" />
                </div>

                <div
                  onClick={() => setIncludeSEO(!includeSEO)}
                  className={`p-3 border flex items-center justify-between cursor-pointer transition-all ${
                    includeSEO
                      ? 'border-emerald-500 bg-emerald-950/40 text-white'
                      : 'border-white/10 bg-black/40 text-gray-400'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-1.5 ${includeSEO ? 'bg-emerald-500 text-white' : 'bg-white/10 text-gray-400'}`}>
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider block text-white">Google Search SEO & Speed Optimization</span>
                      <span className="text-[11px] text-gray-400">Schema markup, meta tags, and 95+ PageSpeed guarantee</span>
                    </div>
                  </div>
                  <input type="checkbox" checked={includeSEO} readOnly className="accent-emerald-500" />
                </div>
              </div>
            </div>

            {/* 4. Timeline Urgency */}
            <div>
              <label className="text-xs font-bold text-white uppercase tracking-widest block mb-2">
                4. Delivery Urgency
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'normal', label: 'Standard Delivery', time: 'Normal Pace' },
                  { id: 'express', label: 'Express Delivery', time: '30% Faster' },
                  { id: 'urgent', label: 'Urgent Rush', time: '50% Faster' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setUrgency(item.id as any)}
                    className={`p-2.5 border text-center text-xs font-bold transition-all uppercase tracking-wider ${
                      urgency === item.id
                        ? 'border-blue-500 bg-blue-600/30 text-white'
                        : 'border-white/10 bg-black/40 text-gray-400'
                    }`}
                  >
                    <span className="block">{item.label}</span>
                    <span className="text-[10px] text-gray-500 block mt-0.5">{item.time}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Summary Card */}
          <div className="lg:col-span-5 bg-[#050505] p-6 border border-white/20 space-y-6">
            <div className="border-b border-white/10 pb-4">
              <span className="text-xs font-bold text-blue-500 uppercase tracking-[0.2em] block mb-1">
                Spec Summary
              </span>
              <h3 className="text-xl font-black uppercase tracking-wider text-white">Estimated Cost & Time</h3>
            </div>

            {/* Price Display */}
            <div className="p-4 bg-white/5 border border-white/10">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block">Estimated Budget Starting At</span>
              <div className="flex items-baseline space-x-2 mt-1">
                <span className="text-3xl font-black text-white">
                  ₹{estimate.priceINR.toLocaleString()}
                </span>
                <span className="text-xs text-gray-400 font-bold">
                  (~${estimate.priceUSD} USD)
                </span>
              </div>
              <p className="text-[11px] text-gray-400 mt-2 flex items-center space-x-1 font-bold uppercase tracking-wider">
                <Clock className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                <span>Estimated Turnaround: <strong className="text-white">{estimate.days} Days</strong></span>
              </p>
            </div>

            {/* Inclusions checklist */}
            <div className="space-y-2 text-xs text-gray-300 font-medium">
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>100% Mobile & Desktop Responsive</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Direct WhatsApp & Call Triggers Installed</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Source Code & Deployment Assistance Included</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Direct Support by Rajveer Saini</span>
              </div>
            </div>

            {/* WhatsApp Send Action */}
            <div className="space-y-2 pt-2">
              <a
                id="btn-estimator-send-whatsapp"
                href={generateWhatsAppMessage()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center space-x-2 transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send Specification on WhatsApp</span>
              </a>

              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="w-full py-2.5 px-4 bg-white/10 hover:bg-white hover:text-black text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center space-x-2 border border-white/20 transition-all"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span>Call Directly: {PERSONAL_INFO.phoneFormatted}</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
