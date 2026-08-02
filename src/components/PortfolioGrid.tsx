import React, { useState } from 'react';
import { PROJECTS, PERSONAL_INFO } from '../data/portfolioData';
import { Project } from '../types';
import { ExternalLink, Eye, Github, MessageSquare, Sparkles, X, ArrowUpRight } from 'lucide-react';

export const PortfolioGrid: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ['All', '3D Web', 'Full Stack', 'Portfolio', 'E-Commerce', 'AI App'];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="portfolio" className="py-20 relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12 border-b border-white/10 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="text-xs tracking-[0.3em] font-bold text-blue-500 uppercase mb-2 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>03 / Selected Works</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tighter">
              PORTFOLIO & <span className="stroke-text">CASES</span>
            </h2>
          </div>
          <p className="text-sm text-gray-400 max-w-md font-light leading-relaxed">
            3D websites, high-converting portfolios, corporate lead portals, and custom web applications delivered for clients worldwide.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-widest transition-all ${
                selectedCategory === cat
                  ? 'bg-white text-black'
                  : 'bg-white/5 text-gray-400 border border-white/10 hover:text-white hover:border-white/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-white/5 border border-white/10 hover:border-blue-500 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image Container with Hover Overlay */}
                <div className="relative h-56 overflow-hidden bg-black border-b border-white/10">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                  />
                  
                  {/* Category Pill */}
                  <div className="absolute top-3 left-3 px-3 py-1 bg-black/90 border border-white/20 text-[10px] font-bold uppercase tracking-widest text-blue-400">
                    {project.category}
                  </div>

                  {/* Metrics Badge if present */}
                  {project.metrics && (
                    <div className="absolute top-3 right-3 px-2.5 py-1 bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-widest">
                      {project.metrics}
                    </div>
                  )}

                  {/* Overlay button */}
                  <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="px-5 py-2.5 bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all flex items-center gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      <span>View Details</span>
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-black uppercase tracking-wider text-white group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 bg-white/5 border border-white/10 text-[10px] uppercase tracking-wider font-bold text-gray-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="p-6 pt-0 flex items-center justify-between border-t border-white/10 mt-4 pt-4">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-widest flex items-center space-x-1 transition-all"
                  >
                    <span>Visit Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="text-xs font-bold uppercase tracking-widest text-blue-400 hover:underline flex items-center space-x-1"
                  >
                    <span>Case Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}

                <a
                  href={`https://wa.me/917014895683?text=Hi%20Rajveer,%20I%20loved%20your%20${encodeURIComponent(project.title)}%20project!%20I%20want%20a%20similar%20website.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-emerald-400 font-bold uppercase tracking-widest hover:underline flex items-center space-x-1"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Request Similar</span>
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* Modal for Project Detail */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-[#0A0A0A] border border-white/20 max-w-2xl w-full p-6 sm:p-8 relative overflow-hidden">
              
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 bg-white/10 text-white hover:bg-white hover:text-black transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-4">
                <div className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-bold uppercase tracking-widest">
                  {selectedProject.category}
                </div>

                <h3 className="text-2xl font-black uppercase tracking-wider text-white">{selectedProject.title}</h3>

                <div className="overflow-hidden h-64 bg-black border border-white/10">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <p className="text-xs text-gray-300 leading-relaxed">
                  {selectedProject.description}
                </p>

                {selectedProject.metrics && (
                  <div className="p-3 bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                    💡 Result: {selectedProject.metrics}
                  </div>
                )}

                <div className="flex flex-wrap gap-2 pt-2">
                  {selectedProject.tags.map((t, idx) => (
                    <span key={idx} className="px-3 py-1 bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-wider text-blue-400">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 px-4 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center space-x-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Open Live Website</span>
                    </a>
                  )}
                  <a
                    href={`https://wa.me/917014895683?text=Hi%20Rajveer,%20let's%20build%20a%20project%20like%20${encodeURIComponent(selectedProject.title)}!`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center space-x-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Order Similar Project on WhatsApp</span>
                  </a>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="py-3 px-4 bg-white/10 hover:bg-white hover:text-black text-white font-bold text-xs uppercase tracking-widest"
                  >
                    Close
                  </button>
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
