import React from 'react';
import { UploadCloud, BrainCircuit, FileCheck, ArrowRight, Zap, Globe, ShieldCheck } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-32 bg-white dark:bg-slate-900 relative z-10 border-t border-slate-100 dark:border-slate-800 transition-colors duration-500">
      <div className="container mx-auto px-8 lg:px-32 max-w-[2000px]">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-24">
          <h2 className="text-ss-deep dark:text-ss-teal text-sm font-bold tracking-[0.3em] uppercase mb-6">
            How SequelString AI Works
          </h2>
          <h3 className="text-4xl lg:text-6xl font-light text-slate-900 dark:text-white leading-tight">
            Simple. Smart. <span className="font-semibold text-ss-deep dark:text-ss-teal">Scalable.</span>
          </h3>
        </div>

        {/* 3-Step Flow */}
        <div className="flex flex-col lg:flex-row items-stretch justify-between gap-8 lg:gap-4 mb-24">
          
          {/* Step 1 */}
          <div className="flex-1 flex flex-col items-center">
             <span className="text-6xl font-light text-slate-100 dark:text-slate-800 mb-8 select-none">1</span>
             <div className="w-full h-full bg-slate-50 dark:bg-slate-800/50 rounded-3xl p-10 border border-slate-100 dark:border-slate-700 flex flex-col items-center text-center group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                <div className="w-24 h-24 bg-white dark:bg-slate-700 rounded-2xl shadow-sm flex items-center justify-center text-ss-deep dark:text-ss-teal mb-10 group-hover:bg-ss-deep group-hover:text-white transition-all duration-500">
                    <UploadCloud size={48} strokeWidth={1.5} />
                </div>
                <h4 className="text-2xl font-bold uppercase tracking-[0.2em] text-slate-900 dark:text-white mb-6">Capture</h4>
                <p className="text-slate-500 dark:text-slate-400 font-light text-lg leading-relaxed">
                    Upload any document in <span className="font-semibold text-ss-deep dark:text-ss-teal">80+ languages</span>.
                </p>
             </div>
          </div>

          {/* Arrow Desktop */}
          <div className="hidden lg:flex items-center pt-24 text-slate-200 dark:text-slate-800">
             <ArrowRight size={40} />
          </div>

          {/* Step 2 */}
          <div className="flex-1 flex flex-col items-center">
             <span className="text-6xl font-light text-slate-100 dark:text-slate-800 mb-8 select-none">2</span>
             <div className="w-full h-full bg-slate-50 dark:bg-slate-800/50 rounded-3xl p-10 border border-slate-100 dark:border-slate-700 flex flex-col items-center text-center group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                <div className="w-24 h-24 bg-white dark:bg-slate-700 rounded-2xl shadow-sm flex items-center justify-center text-ss-deep dark:text-ss-teal mb-10 group-hover:bg-ss-teal group-hover:text-ss-deep transition-all duration-500">
                    <BrainCircuit size={48} strokeWidth={1.5} />
                </div>
                <h4 className="text-2xl font-bold uppercase tracking-[0.2em] text-slate-900 dark:text-white mb-6">Process</h4>
                <p className="text-slate-500 dark:text-slate-400 font-light text-lg leading-relaxed">
                    AI extracts & validates with <span className="font-semibold text-ss-deep dark:text-ss-teal">95%+ accuracy</span>.
                </p>
             </div>
          </div>

          {/* Arrow Desktop */}
          <div className="hidden lg:flex items-center pt-24 text-slate-200 dark:text-slate-800">
             <ArrowRight size={40} />
          </div>

          {/* Step 3 */}
          <div className="flex-1 flex flex-col items-center">
             <span className="text-6xl font-light text-slate-100 dark:text-slate-800 mb-8 select-none">3</span>
             <div className="w-full h-full bg-slate-50 dark:bg-slate-800/50 rounded-3xl p-10 border border-slate-100 dark:border-slate-700 flex flex-col items-center text-center group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                <div className="w-24 h-24 bg-white dark:bg-slate-700 rounded-2xl shadow-sm flex items-center justify-center text-ss-deep dark:text-ss-teal mb-10 group-hover:bg-slate-900 group-hover:text-ss-teal transition-all duration-500">
                    <FileCheck size={48} strokeWidth={1.5} />
                </div>
                <h4 className="text-2xl font-bold uppercase tracking-[0.2em] text-slate-900 dark:text-white mb-6">Deliver</h4>
                <p className="text-slate-500 dark:text-slate-400 font-light text-lg leading-relaxed">
                    Structured data ready for <span className="font-semibold text-ss-deep dark:text-ss-teal">ERP integration</span>.
                </p>
             </div>
          </div>

        </div>

        {/* High-Level Feature Highlights */}
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 lg:gap-8 border-t border-slate-100 dark:border-slate-800 pt-20">
            <div className="flex items-center gap-6 group">
                <div className="p-4 bg-orange-50 dark:bg-orange-900/20 text-orange-500 rounded-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    <Zap size={28} />
                </div>
                <span className="text-xl font-medium text-slate-700 dark:text-slate-300 leading-tight">Process in seconds, <br className="hidden lg:block" /> not hours</span>
            </div>

            <div className="flex items-center gap-6 group">
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 text-blue-500 rounded-2xl group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300">
                    <Globe size={28} />
                </div>
                <span className="text-xl font-medium text-slate-700 dark:text-slate-300 leading-tight">80+ languages, <br className="hidden lg:block" /> zero templates</span>
            </div>

            <div className="flex items-center gap-6 group">
                <div className="p-4 bg-ss-teal/10 text-ss-teal rounded-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    <ShieldCheck size={28} />
                </div>
                <span className="text-xl font-medium text-slate-700 dark:text-slate-300 leading-tight">Bank-grade security <br className="hidden lg:block" /> & compliance</span>
            </div>
        </div>

      </div>
    </section>
  );
};
