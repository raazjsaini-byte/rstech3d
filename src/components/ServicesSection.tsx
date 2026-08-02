import React, { useState } from 'react';
import { SERVICES, PERSONAL_INFO } from '../data/portfolioData';
import { UserCheck, Box, Building2, Sparkles, Check, Clock, MessageSquare, ArrowRight, Shield } from 'lucide-react';
import { Service } from '../types';

interface ServicesSectionProps {
  onSelectServiceForEstimate: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForEstimate,
}) => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'UserCheck':
        return <UserCheck className="w-5 h-5 text-blue-500" />;
      case 'Box':
        return <Box className="w-5 h-5 text-blue-500" />;
      case 'Building2':
        return <Building2 className="w-5 h-5 text-blue-500" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-blue-500" />;
      default:
        return <UserCheck className="w-5 h-5 text-blue-500" />;
    }
  };

  return (
    <section id="services" className="py-20 border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16 border-b border-white/10 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="text-xs tracking-[0.3em] font-bold text-blue-500 uppercase mb-2 flex items-center gap-2">
              <Shield className="w-3 h-3" />
              <span>01 / Services Offered</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tighter">
              PORTFOLIO & BUSINESS <span className="stroke-text">SOLUTIONS</span>
            </h2>
          </div>
          <p className="text-gray-400 text-sm max-w-md font-light leading-relaxed">
            From sleek professional portfolios to 3D WebGL experiences and full custom business architectures engineered for conversion.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => (
            <div
              key={service.id}
              className={`p-6 transition-all duration-300 relative flex flex-col justify-between border ${
                service.popular
                  ? 'bg-white/10 border-blue-500/80 shadow-2xl'
                  : 'bg-white/5 border-white/10 hover:border-white/30'
              }`}
            >
              {service.popular && (
                <div className="absolute -top-3 right-4 px-3 py-0.5 bg-blue-600 text-white text-[9px] font-black uppercase tracking-[0.2em]">
                  Most Popular
                </div>
              )}

              <div>
                {/* Number & Icon */}
                <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-3">
                  <div className="text-[36px] font-black text-blue-500 leading-none">
                    0{index + 1}
                  </div>
                  <div className="p-2 bg-white/5 border border-white/10">
                    {getIcon(service.iconName)}
                  </div>
                </div>

                <h3 className="text-lg font-bold text-white uppercase tracking-wide mb-2">{service.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed mb-4">{service.shortDesc}</p>

                {/* Key Features List */}
                <div className="space-y-2 mb-6 pt-3 border-t border-white/10">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs text-gray-300">
                      <Check className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                {/* Pricing & Timeline footer */}
                <div className="p-3 bg-black/50 border border-white/10 mb-4 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] text-gray-500 uppercase tracking-widest block font-bold">Starts At</span>
                    <span className="text-xs font-bold text-white">{service.priceStarting}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] text-gray-500 uppercase tracking-widest block font-bold">Delivery</span>
                    <span className="text-xs font-bold text-blue-400">{service.deliveryTime}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onSelectServiceForEstimate(service.id)}
                    className="py-2.5 px-3 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all text-center flex items-center justify-center"
                  >
                    <span>Get Quote</span>
                  </button>

                  <a
                    href={`https://wa.me/917014895683?text=Hi%20Rajveer,%20I%20am%20interested%20in%20your%20${encodeURIComponent(service.title)}%20service!`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-widest transition-all text-center flex items-center justify-center space-x-1"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Custom Solution Banner */}
        <div className="mt-12 p-8 bg-white/5 border border-white/20 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-xl font-black uppercase tracking-wider text-white">Need a Custom Software Architecture?</h3>
            <p className="text-xs sm:text-sm text-gray-400 font-light">
              Tailored web applications, multi-user portals, and custom APIs built to handle scale.
            </p>
          </div>
          <a
            href={`tel:${PERSONAL_INFO.phone}`}
            className="px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-widest flex items-center space-x-2 shrink-0 transition-all"
          >
            <span>Call Direct: 7014895683</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
