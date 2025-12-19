import React from 'react';
import { FileStack, Clock, Coins } from 'lucide-react';

export const ProblemStatement: React.FC = () => {
  return (
    <section className="py-32 bg-white dark:bg-slate-950 relative z-10 border-t border-slate-100 dark:border-slate-900 transition-colors duration-500">
      <div className="container mx-auto px-8 lg:px-32 max-w-[2000px]">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-24">
          <h2 className="text-ss-deep dark:text-ss-teal text-sm font-bold tracking-[0.3em] uppercase mb-6">
            The Challenge
          </h2>
          <h3 className="text-4xl lg:text-6xl font-light text-slate-900 dark:text-white leading-tight">
            Solving Enterprise <span className="font-semibold">Automation Challenges</span>
          </h3>
        </div>

        {/* 3 Boxes - Styled exactly like Page 2 (Services) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 mb-24">
          
          {/* Box 1: Document Processing */}
          <div className="group relative flex flex-col h-full rounded-2xl overflow-hidden bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer">
             
             {/* Image Section (Top) - h-64 to match Services page */}
             <div className="relative w-full h-64 overflow-hidden bg-slate-100 dark:bg-slate-900">
                <img 
                  src="https://images.unsplash.com/photo-1618044733300-9472054094ee?q=80&w=1000&auto=format&fit=crop" 
                  alt="Manual Document Stacks"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                
                {/* Floating Icon */}
                <div className="absolute bottom-6 left-8 h-12 w-12 bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white rounded-xl shadow-lg group-hover:bg-ss-teal group-hover:text-ss-deep transition-colors duration-300">
                    <FileStack size={24} strokeWidth={1.5} />
                </div>
             </div>

             {/* Content Section - Structure matches Services.tsx exactly */}
             <div className="p-8 flex flex-col flex-grow">
                 <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 leading-tight group-hover:text-ss-deep dark:group-hover:text-ss-teal transition-colors">
                    Manual Errors
                 </h3>
                 
                 <p className="text-slate-500 dark:text-slate-400 font-light leading-relaxed mb-8 flex-grow">
                    Manual, error-prone document processing. Traditional OCR has 30-40% error rates with templates.
                 </p>
             </div>
          </div>

          {/* Box 2: Delays */}
          <div className="group relative flex flex-col h-full rounded-2xl overflow-hidden bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer">
             
             {/* Image Section (Top) */}
             <div className="relative w-full h-64 overflow-hidden bg-slate-100 dark:bg-slate-900">
                <img 
                  src="https://images.unsplash.com/photo-1508962914676-134849a727f0?q=80&w=1000&auto=format&fit=crop" 
                  alt="Time Delays Clock"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                
                {/* Floating Icon */}
                <div className="absolute bottom-6 left-8 h-12 w-12 bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white rounded-xl shadow-lg group-hover:bg-ss-teal group-hover:text-ss-deep transition-colors duration-300">
                    <Clock size={24} strokeWidth={1.5} />
                </div>
             </div>

             {/* Content Section */}
             <div className="p-8 flex flex-col flex-grow">
                 <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 leading-tight group-hover:text-ss-deep dark:group-hover:text-ss-teal transition-colors">
                    Operational Delays
                 </h3>
                 
                 <p className="text-slate-500 dark:text-slate-400 font-light leading-relaxed mb-8 flex-grow">
                    Delayed processing & bottlenecks. Workflow delays and manual validations slow business ops significantly.
                 </p>
             </div>
          </div>

          {/* Box 3: Costs */}
          <div className="group relative flex flex-col h-full rounded-2xl overflow-hidden bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer">
             
             {/* Image Section (Top) */}
             <div className="relative w-full h-64 overflow-hidden bg-slate-100 dark:bg-slate-900">
                <img 
                  src="https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=1000&auto=format&fit=crop" 
                  alt="High Operational Costs"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                
                {/* Floating Icon */}
                <div className="absolute bottom-6 left-8 h-12 w-12 bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white rounded-xl shadow-lg group-hover:bg-ss-teal group-hover:text-ss-deep transition-colors duration-300">
                    <Coins size={24} strokeWidth={1.5} />
                </div>
             </div>

             {/* Content Section */}
             <div className="p-8 flex flex-col flex-grow">
                 <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 leading-tight group-hover:text-ss-deep dark:group-hover:text-ss-teal transition-colors">
                    High Costs
                 </h3>
                 
                 <p className="text-slate-500 dark:text-slate-400 font-light leading-relaxed mb-8 flex-grow">
                    High Operational Costs. Manual Labour consumes 60%+ of the budget, automating it reduces the cost exponentially.
                 </p>
             </div>
          </div>

        </div>

        {/* Footer Statement */}
        <div className="max-w-6xl mx-auto text-center border-t border-slate-100 dark:border-slate-900 pt-16">
           <p className="text-xl md:text-3xl font-bold text-ss-deep dark:text-white tracking-widest uppercase leading-snug">
             OUR AI-POWERED PLATFORM DELIVERS <span className="text-ss-teal">95%+ ACCURACY</span> WITH ZERO TEMPLATES ACROSS <span className="text-ss-teal">80+ LANGUAGES</span>
           </p>
        </div>

      </div>
    </section>
  );
};