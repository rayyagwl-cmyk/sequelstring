import React from 'react';
import { ShieldCheck, Cpu, Headphones, Award, Check } from 'lucide-react';

const REASONS = [
  {
    title: 'Government-Recognized',
    description: 'Make in India certified, 100% Indian company built for the global stage.',
    icon: Award,
    // New Make in India 3D visual provided by user
    image: 'https://i.postimg.cc/Dy2B9N5m/make-in-india-dream.webp', 
    details: 'Make in India certified, 100% Indian',
    isLogo: false // Switched to false to allow object-cover filling for the new visual
  },
  {
    title: 'Bank-Grade Security',
    description: 'Your data is protected by the highest enterprise security standards.',
    icon: ShieldCheck,
    image: 'https://images.unsplash.com/photo-1633265486064-086b219458ec?q=80&w=1200&auto=format&fit=crop',
    details: 'ISO 27001, SOC 2, GDPR compliant'
  },
  {
    title: 'Templateless AI Engine',
    description: 'Autonomous extraction that learns from context, not rigid templates.',
    icon: Cpu,
    // Premium AI-first visual representing liquid intelligence and neural flexibility
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop',
    details: '95%+ accuracy across 80+ languages'
  },
  {
    title: '24/7 India Support',
    description: 'Round-the-clock expert assistance from our local specialized teams.',
    icon: Headphones,
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop',
    details: 'Local team in Mumbai & Delhi'
  }
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-us" className="py-32 bg-white dark:bg-slate-900 relative z-10 border-t border-slate-200 dark:border-slate-800 transition-colors duration-500">
      <div className="container mx-auto px-8 lg:px-32 max-w-[2000px]">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <h2 className="text-ss-deep dark:text-ss-teal text-sm font-bold tracking-[0.3em] uppercase mb-6">
            The SequelString Advantage
          </h2>
          <h3 className="text-4xl lg:text-6xl font-light text-slate-900 dark:text-white leading-tight">
            Why Choose <span className="font-semibold">SequelString AI?</span>
          </h3>
        </div>

        {/* 4-Box Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {REASONS.map((reason, index) => (
            <div 
              key={index}
              className="group relative flex flex-col h-full rounded-2xl overflow-hidden bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              
              {/* Image Section (Top) */}
              <div className={`relative w-full h-48 overflow-hidden flex items-center justify-center ${reason.isLogo ? 'bg-white' : 'bg-slate-100 dark:bg-slate-900'}`}>
                  <img 
                    src={reason.image} 
                    alt={reason.title}
                    loading="lazy"
                    className={`transition-all duration-700 ease-out ${reason.isLogo ? 'h-full w-full object-contain scale-[1.3] group-hover:scale-[1.4]' : 'w-full h-full object-cover group-hover:scale-110'}`}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop";
                    }}
                  />
                  {!reason.isLogo && <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-40"></div>}
                  
                  {/* Floating Icon */}
                  <div className="absolute bottom-4 left-6 h-10 w-10 bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white rounded-xl shadow-lg group-hover:bg-ss-teal group-hover:text-ss-deep transition-colors duration-300">
                      <reason.icon size={20} strokeWidth={1.5} />
                  </div>
              </div>

              {/* Content Section */}
              <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 leading-tight group-hover:text-ss-deep dark:group-hover:text-ss-teal transition-colors uppercase tracking-wide">
                    {reason.title}
                  </h3>
                  
                  <p className="text-slate-500 dark:text-slate-400 font-light leading-relaxed mb-6 flex-grow text-sm">
                    {reason.description}
                  </p>
                  
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
                      <div className="flex items-center gap-2 text-ss-teal font-bold text-xs uppercase tracking-widest">
                          <Check size={14} className="shrink-0" />
                          <span>{reason.details}</span>
                      </div>
                  </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};