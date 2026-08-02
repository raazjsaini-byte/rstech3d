import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Phone, MessageSquare, Mail, MapPin, Send, CheckCircle2, Sparkles, Clock } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phoneOrEmail: '',
    service: 'Professional Portfolio',
    budget: '₹5,000 - ₹15,000',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    // Format WhatsApp message to Rajveer
    const msg = `Hi Rajveer (@rs.tech3d), new portfolio/website inquiry!%0A%0A👤 Name: ${encodeURIComponent(formData.name)}%0A📞 Contact: ${encodeURIComponent(formData.phoneOrEmail)}%0A🎯 Service Needed: ${encodeURIComponent(formData.service)}%0A💰 Budget Range: ${encodeURIComponent(formData.budget)}%0A💬 Message: ${encodeURIComponent(formData.message)}`;

    setTimeout(() => {
      window.open(`https://wa.me/917014895683?text=${msg}`, '_blank');
    }, 600);
  };

  return (
    <section id="contact" className="py-20 relative border-b border-white/10">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="mb-12 border-b border-white/10 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="text-xs tracking-[0.3em] font-bold text-blue-500 uppercase mb-2 flex items-center gap-2">
              <Phone className="w-3.5 h-3.5" />
              <span>08 / Direct Contact</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tighter">
              START YOUR <span className="stroke-text">PROJECT</span>
            </h2>
          </div>
          <p className="text-sm text-gray-400 max-w-md font-light leading-relaxed">
            Have a project in mind or need a custom web solution? Reach out directly via phone, WhatsApp, or the form below!
          </p>
        </div>

        {/* Contact Cards & Form Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Highlight Call Banner */}
            <div className="p-6 bg-white/5 border border-emerald-500/50 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-emerald-500 text-black font-bold">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest block">Call Directly Anytime</span>
                  <a
                    id="contact-call-link"
                    href={`tel:${PERSONAL_INFO.phone}`}
                    className="text-2xl font-black text-white hover:text-emerald-400 transition-colors"
                  >
                    {PERSONAL_INFO.phoneFormatted}
                  </a>
                </div>
              </div>

              <p className="text-xs text-gray-300">
                Direct mobile line for Rajveer Saini. Available for instant project discussions and custom website consultations.
              </p>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <a
                  id="contact-call-btn"
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className="py-2.5 px-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-widest text-center transition-all"
                >
                  Call Now
                </a>
                <a
                  id="contact-whatsapp-btn"
                  href={PERSONAL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 bg-white/10 hover:bg-white hover:text-black border border-white/20 text-white font-bold text-xs uppercase tracking-widest text-center transition-all"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Email Card */}
            <div className="p-5 bg-white/5 border border-white/10 flex items-center space-x-4">
              <div className="p-3 bg-black border border-white/20 text-blue-400">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold block">Email Address</span>
                <a href={`mailto:${PERSONAL_INFO.email}`} className="text-xs font-bold text-white hover:underline">
                  {PERSONAL_INFO.email}
                </a>
              </div>
            </div>

            {/* Location Card */}
            <div className="p-5 bg-white/5 border border-white/10 flex items-center space-x-4">
              <div className="p-3 bg-black border border-white/20 text-purple-400">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold block">Location & Service Reach</span>
                <span className="text-xs font-bold text-white block uppercase tracking-wider">{PERSONAL_INFO.location}</span>
              </div>
            </div>

            {/* Turnaround Guarantee */}
            <div className="p-4 bg-black border border-white/10 space-y-2">
              <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-blue-400">
                <Clock className="w-4 h-4" />
                <span>Fast Response Guarantee</span>
              </div>
              <p className="text-[11px] text-gray-400">
                All inquiries received via WhatsApp or Phone are answered within 1 hour during business times.
              </p>
            </div>

          </div>

          {/* Right Inquiry Form */}
          <div className="lg:col-span-7 bg-white/5 p-6 sm:p-8 border border-white/20">
            
            <div className="mb-6">
              <h3 className="text-xl font-black uppercase tracking-wider text-white flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-blue-500" />
                <span>Send Project Inquiry</span>
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                Fill out your details below to send a formatted inquiry directly to Rajveer's WhatsApp & email.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 text-center space-y-4 bg-black border border-emerald-500">
                <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/50">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-black uppercase tracking-wider text-white">Inquiry Sent!</h4>
                <p className="text-xs text-gray-300">
                  Opening WhatsApp to finalize your inquiry details with Rajveer Saini (7014895683)...
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 bg-white/10 text-xs font-bold uppercase tracking-widest text-white hover:bg-white hover:text-black"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-300 block mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-4 py-2.5 bg-black border border-white/20 text-white text-xs focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-300 block mb-1">Mobile No. or Email *</label>
                    <input
                      type="text"
                      required
                      value={formData.phoneOrEmail}
                      onChange={(e) => setFormData({ ...formData, phoneOrEmail: e.target.value })}
                      placeholder="e.g. 7014895683"
                      className="w-full px-4 py-2.5 bg-black border border-white/20 text-white text-xs focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-300 block mb-1">Service Needed</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-2.5 bg-black border border-white/20 text-white text-xs focus:outline-none focus:border-blue-500"
                    >
                      <option>Developer / Creator Portfolio</option>
                      <option>3D Web Experience / WebGL</option>
                      <option>Business Website & Lead Funnel</option>
                      <option>AI Chatbot & Automation</option>
                      <option>E-Commerce Store</option>
                      <option>Custom SaaS Software</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-300 block mb-1">Approx. Budget</label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-4 py-2.5 bg-black border border-white/20 text-white text-xs focus:outline-none focus:border-blue-500"
                    >
                      <option>₹5,000 - ₹10,000</option>
                      <option>₹10,000 - ₹25,000</option>
                      <option>₹25,000 - ₹50,000</option>
                      <option>₹50,000+ / Custom</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-300 block mb-1">Project Details / Message</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Briefly describe what you want on your website, special features, design style, or target launch date..."
                    className="w-full px-4 py-2.5 bg-black border border-white/20 text-white text-xs focus:outline-none focus:border-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  id="btn-submit-inquiry"
                  className="w-full py-3.5 px-6 bg-white hover:bg-blue-500 hover:text-white text-black text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Inquiry to Rajveer Saini</span>
                </button>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
