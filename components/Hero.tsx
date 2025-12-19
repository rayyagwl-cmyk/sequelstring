import React from 'react';
import { Calculator } from 'lucide-react';
import { Button } from './Button';
import { ThreeBackground } from './ThreeBackground';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen min-h-[700px] w-full text-slate-900 overflow-hidden bg-slate-50 pt-20"> 
      
      {/* 1. Background Layer - Three.js Animation */}
      <ThreeBackground />
      
      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-transparent pointer-events-none" />

      {/* 2. Content Layer */}
      <div className="relative z-10 h-full w-full px-8 lg:px-32 max-w-[2000px] mx-auto flex items-center pointer-events-none">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-32 w-full items-center -mt-12 lg:-mt-20"> 
          
          {/* Left: Typography */}
          <div className="lg:col-span-8 pt-12 lg:pt-0 pointer-events-auto">
            {/* System Operational Badge Removed */}

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight leading-[1.1] mb-8">
              <span className="block text-slate-900 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
                Human intelligence is
              </span>
              <span className="block text-slate-500 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
                too precious for data entry.
              </span>
            </h1>

            <p className="max-w-2xl text-lg lg:text-2xl text-slate-600 font-light leading-relaxed mb-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 border-l-2 border-ss-teal pl-8">
              We automate the mundane so your team can build the future.
            </p>

            <div className="flex flex-wrap items-center gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
              <button 
                className="bg-[#2DD4BF] text-slate-900 hover:bg-ss-deep hover:text-white rounded-full px-10 py-4 text-lg transition-colors duration-300 shadow-xl font-bold border-none cursor-pointer"
              >
                Book a Demo
              </button>
              
              <button 
                className="group flex items-center gap-3 px-4 py-3 text-slate-900 hover:text-ss-deep transition-colors cursor-pointer"
                onClick={() => window.open('https://www.sequelstring.com/calculator', '_blank')}
              >
                <div className="p-3 rounded-full border border-slate-300 group-hover:border-ss-deep group-hover:bg-ss-deep/5 transition-colors">
                  <Calculator size={16} className="text-ss-deep" />
                </div>
                <span className="uppercase tracking-widest text-sm font-bold">Calculate ROI</span>
              </button>
            </div>
          </div>

          {/* Right: Abstract Tech Image */}
          <div className="lg:col-span-4 hidden lg:block relative pointer-events-auto">
             <div className="relative aspect-[4/5] w-full max-w-sm mx-auto transition-transform duration-1000 hover:scale-[1.02]">
                <div className="absolute -inset-8 bg-ss-teal/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="relative h-full w-full overflow-hidden rounded-lg bg-white border border-slate-200 shadow-2xl">
                   <img 
                     src="https://i.postimg.cc/Pq9SQ1J6/photo-1485627658391-1365e4e0dbfe.avif" 
                     alt="Digital Intelligence Network" 
                     className="w-full h-full object-cover scale-105 transition-transform duration-[3s] ease-out"
                     loading="eager" 
                   />
                   
                   <div className="absolute top-8 right-8 z-20 flex flex-col items-end gap-2">
                      <div className="h-[1px] w-16 bg-white/50"></div>
                      <span className="text-xs text-white font-mono tracking-widest bg-black/40 px-2 py-1 backdrop-blur-md rounded">SYSTEM_CORE</span>
                   </div>

                   <div className="absolute bottom-0 left-0 w-full p-8 bg-white/90 backdrop-blur-md z-20 border-t border-slate-100">
                      <p className="text-slate-900 text-2xl font-light mb-2">Neural Net v2</p>
                      <div className="flex gap-2 h-1.5 w-full max-w-[120px]">
                        <div className="flex-1 bg-ss-teal"></div>
                        <div className="flex-1 bg-slate-200"></div>
                        <div className="flex-1 bg-slate-200"></div>
                      </div>
                   </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};