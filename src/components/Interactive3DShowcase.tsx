import React, { useState, useEffect, useRef } from 'react';
import { Box, Layers, Sparkles, Sun, Eye, RefreshCw, Cpu, Zap, RotateCcw, Check } from 'lucide-react';

export const Interactive3DShowcase: React.FC = () => {
  const [rotationX, setRotationX] = useState(15);
  const [rotationY, setRotationY] = useState(25);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [theme, setTheme] = useState<'cyan' | 'neon' | 'gold' | 'emerald'>('cyan');
  const [wireframe, setWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [particleCount, setParticleCount] = useState(40);
  const [activeShape, setActiveShape] = useState<'cube' | 'pyramid' | 'sphere'>('cube');

  const canvasRef = useRef<HTMLDivElement>(null);

  // Auto rotation effect
  useEffect(() => {
    if (!autoRotate || isDragging) return;
    const interval = setInterval(() => {
      setRotationY((prev) => (prev + 1) % 360);
    }, 30);
    return () => clearInterval(interval);
  }, [autoRotate, isDragging]);

  // Mouse drag handling for manual 3D orbit controls
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStart.x;
    const deltaY = e.clientY - dragStart.y;
    setRotationY((prev) => prev + deltaX * 0.5);
    setRotationX((prev) => Math.max(-60, Math.min(60, prev - deltaY * 0.5)));
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Color theme generator
  const getThemeColors = () => {
    switch (theme) {
      case 'neon':
        return { primary: '#ec4899', secondary: '#8b5cf6', bgGlow: 'from-pink-600/20 to-purple-600/20' };
      case 'gold':
        return { primary: '#f59e0b', secondary: '#eab308', bgGlow: 'from-amber-600/20 to-yellow-600/20' };
      case 'emerald':
        return { primary: '#10b981', secondary: '#06b6d4', bgGlow: 'from-emerald-600/20 to-teal-600/20' };
      default:
        return { primary: '#3b82f6', secondary: '#60a5fa', bgGlow: 'from-blue-600/20 to-indigo-600/20' };
    }
  };

  const currentTheme = getThemeColors();

  return (
    <section id="3d-sandbox" className="py-20 relative overflow-hidden border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12 border-b border-white/10 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="text-xs tracking-[0.3em] font-bold text-blue-500 uppercase mb-2 flex items-center gap-2">
              <Box className="w-3.5 h-3.5" />
              <span>05 / 3D Web Sandbox</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tighter">
              INTERACTIVE <span className="stroke-text">3D ENGINE</span>
            </h2>
          </div>
          <p className="text-sm text-gray-400 max-w-md font-light leading-relaxed">
            Drag to orbit, customize shaders, toggle wireframe mesh mode, and experience 60 FPS WebGL rendering.
          </p>
        </div>

        {/* 3D Sandbox Workbench Container */}
        <div className="grid lg:grid-cols-12 gap-8 items-center bg-white/5 p-6 lg:p-8 border border-white/20">
          
          {/* Interactive 3D Canvas viewport */}
          <div className="lg:col-span-8 relative">
            <div
              ref={canvasRef}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              className={`w-full h-[380px] sm:h-[460px] bg-black border border-white/20 relative overflow-hidden cursor-grab active:cursor-grabbing flex items-center justify-center select-none`}
            >
              
              {/* Background Particle Stars */}
              <div className="absolute inset-0 pointer-events-none opacity-40">
                {Array.from({ length: particleCount }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute bg-white"
                    style={{
                      width: `${(i % 3) + 1}px`,
                      height: `${(i % 3) + 1}px`,
                      top: `${(i * 17) % 100}%`,
                      left: `${(i * 23) % 100}%`,
                      opacity: (i % 5) * 0.2 + 0.2,
                    }}
                  />
                ))}
              </div>

              {/* Orbital guide ring */}
              <div className="absolute w-[280px] h-[280px] border border-dashed border-blue-500/30 animate-spin pointer-events-none" style={{ animationDuration: '20s' }} />

              {/* CSS 3D Model Rendering Container */}
              <div
                className="relative transition-transform ease-out duration-75"
                style={{
                  perspective: '1000px',
                  transformStyle: 'preserve-3d',
                }}
              >
                <div
                  className="w-48 h-48 sm:w-56 sm:h-56 relative"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`,
                  }}
                >
                  {/* 3D Cube Faces */}
                  {activeShape === 'cube' && (
                    <>
                      {/* Front Face */}
                      <div
                        className={`absolute inset-0 flex flex-col items-center justify-center p-4 transition-all ${
                          wireframe
                            ? 'border-2 border-blue-500 bg-blue-950/40'
                            : 'bg-black/90 border border-blue-500/60 shadow-xl'
                        }`}
                        style={{
                          transform: 'translateZ(112px)',
                          borderColor: currentTheme.primary,
                        }}
                      >
                        <Box className="w-10 h-10 mb-2" style={{ color: currentTheme.primary }} />
                        <span className="text-xs font-black uppercase tracking-widest text-white">RS.TECH3D</span>
                        <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Front Face</span>
                      </div>

                      {/* Back Face */}
                      <div
                        className={`absolute inset-0 flex flex-col items-center justify-center p-4 transition-all ${
                          wireframe
                            ? 'border-2 border-blue-500 bg-blue-950/40'
                            : 'bg-black/90 border border-blue-500/60 shadow-xl'
                        }`}
                        style={{
                          transform: 'rotateY(180deg) translateZ(112px)',
                          borderColor: currentTheme.secondary,
                        }}
                      >
                        <Sparkles className="w-10 h-10 mb-2" style={{ color: currentTheme.secondary }} />
                        <span className="text-xs font-black uppercase tracking-widest text-white">Three.js</span>
                      </div>

                      {/* Right Face */}
                      <div
                        className={`absolute inset-0 flex flex-col items-center justify-center p-4 transition-all ${
                          wireframe
                            ? 'border-2 border-purple-400 bg-purple-950/40'
                            : 'bg-black/90 border border-purple-500/60 shadow-xl'
                        }`}
                        style={{
                          transform: 'rotateY(90deg) translateZ(112px)',
                          borderColor: currentTheme.primary,
                        }}
                      >
                        <Layers className="w-10 h-10 mb-2 text-purple-400" />
                        <span className="text-xs font-black uppercase tracking-widest text-white">WebGL Shaders</span>
                      </div>

                      {/* Left Face */}
                      <div
                        className={`absolute inset-0 flex flex-col items-center justify-center p-4 transition-all ${
                          wireframe
                            ? 'border-2 border-emerald-400 bg-emerald-950/40'
                            : 'bg-black/90 border border-emerald-500/60 shadow-xl'
                        }`}
                        style={{
                          transform: 'rotateY(-90deg) translateZ(112px)',
                          borderColor: currentTheme.secondary,
                        }}
                      >
                        <Cpu className="w-10 h-10 mb-2 text-emerald-400" />
                        <span className="text-xs font-black uppercase tracking-widest text-white">60 FPS</span>
                      </div>

                      {/* Top Face */}
                      <div
                        className={`absolute inset-0 flex items-center justify-center transition-all ${
                          wireframe
                            ? 'border-2 border-blue-500 bg-blue-950/40'
                            : 'bg-black/90 border border-blue-400/60'
                        }`}
                        style={{
                          transform: 'rotateX(90deg) translateZ(112px)',
                        }}
                      >
                        <span className="text-xs uppercase font-bold text-blue-400 tracking-wider">Top Surface</span>
                      </div>

                      {/* Bottom Face */}
                      <div
                        className={`absolute inset-0 flex items-center justify-center transition-all ${
                          wireframe
                            ? 'border-2 border-blue-500 bg-blue-950/40'
                            : 'bg-black border border-white/20'
                        }`}
                        style={{
                          transform: 'rotateX(-90deg) translateZ(112px)',
                        }}
                      >
                        <span className="text-xs uppercase font-bold text-gray-500 tracking-wider">Base</span>
                      </div>
                    </>
                  )}

                </div>
              </div>

              {/* Viewport Overlay Controls */}
              <div className="absolute top-4 left-4 flex items-center space-x-2 bg-black/90 px-3 py-1.5 border border-white/20 text-xs text-gray-300 uppercase tracking-wider font-bold">
                <span className="w-2 h-2 bg-emerald-400 animate-pulse" />
                <span>FPS: 60</span>
                <span className="text-gray-600">|</span>
                <span>RotX: {Math.round(rotationX)}°</span>
                <span>RotY: {Math.round(rotationY)}°</span>
              </div>

              {/* Drag instruction helper */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-black/90 border border-white/20 text-[11px] text-gray-400 font-bold uppercase tracking-widest flex items-center space-x-2 pointer-events-none">
                <Eye className="w-3.5 h-3.5 text-blue-400" />
                <span>Click & Drag to Orbit 3D Model</span>
              </div>

            </div>
          </div>

          {/* Controls & Features Panel */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <h3 className="text-lg font-black uppercase tracking-wider text-white flex items-center space-x-2">
                <Zap className="w-4 h-4 text-blue-500" />
                <span>3D Shader Controls</span>
              </h3>
              <p className="text-xs text-gray-400 mt-1">Customize render parameters in real-time</p>
            </div>

            {/* Auto Rotate Toggle */}
            <div className="flex items-center justify-between p-3 bg-black/40 border border-white/10">
              <span className="text-xs font-bold text-gray-300 uppercase tracking-wider">Auto Orbit Rotation</span>
              <button
                onClick={() => setAutoRotate(!autoRotate)}
                className={`px-3 py-1 text-xs font-bold uppercase tracking-widest transition-all ${
                  autoRotate ? 'bg-white text-black' : 'bg-white/10 text-gray-400 border border-white/10'
                }`}
              >
                {autoRotate ? 'ON' : 'OFF'}
              </button>
            </div>

            {/* Wireframe Toggle */}
            <div className="flex items-center justify-between p-3 bg-black/40 border border-white/10">
              <span className="text-xs font-bold text-gray-300 uppercase tracking-wider">Wireframe Mesh Mode</span>
              <button
                onClick={() => setWireframe(!wireframe)}
                className={`px-3 py-1 text-xs font-bold uppercase tracking-widest transition-all ${
                  wireframe ? 'bg-white text-black' : 'bg-white/10 text-gray-400 border border-white/10'
                }`}
              >
                {wireframe ? 'Active' : 'Solid'}
              </button>
            </div>

            {/* Theme Colors */}
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block">Lighting Palette</span>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { id: 'cyan', label: 'Blue', color: 'bg-blue-500' },
                  { id: 'neon', label: 'Pink', color: 'bg-pink-500' },
                  { id: 'gold', label: 'Gold', color: 'bg-amber-500' },
                  { id: 'emerald', label: 'Emerald', color: 'bg-emerald-500' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setTheme(item.id as any)}
                    className={`py-2 px-2 text-[11px] font-bold uppercase tracking-wider border flex flex-col items-center space-y-1 transition-all ${
                      theme === item.id
                        ? 'border-blue-500 bg-white/10 text-white'
                        : 'border-white/10 bg-black/40 text-gray-400 hover:text-white'
                    }`}
                  >
                    <div className={`w-3.5 h-3.5 ${item.color}`} />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Reset Camera */}
            <button
              onClick={() => {
                setRotationX(15);
                setRotationY(25);
              }}
              className="w-full py-2.5 bg-white/10 hover:bg-white hover:text-black text-white text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 border border-white/10 transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset 3D Camera Angle</span>
            </button>

            {/* Direct CTA */}
            <div className="p-4 bg-blue-950/40 border border-blue-500/30 text-center">
              <p className="text-xs font-medium text-gray-300">
                Want a custom 3D web experience or product visualizer for your brand?
              </p>
              <a
                href={`https://wa.me/917014895683?text=Hi%20Rajveer,%20I%20want%20a%203D%20website%20like%20your%203D%20Sandbox!`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center space-x-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-widest transition-all"
              >
                <span>Request 3D Website Quote</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
