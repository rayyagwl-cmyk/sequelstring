import React from 'react';
import { Search, PenTool, Rocket, BarChart3, ArrowRight } from 'lucide-react';

export const ProcessStrip: React.FC = () => {
  const steps = [
    {
      title: 'Discovery',
      desc: 'Process mining & audit',
      icon: Search,
    },
    {
      title: 'Design',
      desc: 'Architecture & Logic',
      icon: PenTool,
    },
    {
      title: 'Deploy',
      desc: 'Agile Implementation',
      icon: Rocket,
    },
    {
      title: 'Optimize',
      desc: 'Continuous Learning',
      icon: BarChart3,
    }
  ];

  return (
    // Changed bg-ss-deep to bg-slate-900 to match Page 3 (About.tsx)
    <section className="py-24 bg-slate-900 relative z-10 overflow-hidden text-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}>
      </div>

      <div className="container mx-auto px-8 lg:px-32 max-w-[2000px] relative z-20">
        
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
           
           {/* Text Side */}
           <div className="lg:w-1/3">
              <h2 className="text-ss-teal text-sm font-bold tracking-[0.3em] uppercase mb-6">Our Methodology</h2>
              <h3 className="text-3xl lg:text-4xl font-light leading-tight mb-6">
                From Chaos to <span className="font-semibold">Orchestration.</span>
              </h3>
              <p className="text-slate-300 font-light leading-relaxed">
                We don't just patch problems. We re-engineer the entire workflow using a proven 4-stage scientific method to ensure maximum ROI and minimum disruption.
              </p>
           </div>

           {/* Steps Flow Side - No Boxes, just clean icons and text */}
           <div className="lg:w-2/3 w-full">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative">
                 {/* Connection Line (Hidden on mobile) */}
                 <div className="hidden md:block absolute top-8 left-0 w-full h-[1px] bg-white/20 -z-10"></div>
                 
                 {steps.map((step, idx) => (
                    <div key={idx} className="flex flex-col items-center text-center group">
                        <div className="w-16 h-16 rounded-full bg-slate-800 border border-white/20 flex items-center justify-center mb-6 group-hover:bg-ss-teal group-hover:text-ss-deep transition-all duration-300 shadow-2xl relative">
                           <step.icon size={24} strokeWidth={1.5} />
                           {/* Pulse Effect */}
                           <div className="absolute inset-0 rounded-full border border-ss-teal opacity-0 group-hover:animate-ping"></div>
                        </div>
                        <h4 className="text-xl font-bold mb-2">{step.title}</h4>
                        <p className="text-xs text-slate-400 uppercase tracking-wider">{step.desc}</p>
                    </div>
                 ))}
              </div>
           </div>

        </div>

      </div>
    </section>
  );
};