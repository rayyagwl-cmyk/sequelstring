import React from 'react';
import { Landmark, Factory, Building2, Zap, Check } from 'lucide-react';

const INDUSTRIES = [
  {
    id: 'bfsi',
    title: 'Banking & Finance',
    items: ['Invoice automation', 'Compliance tracking', 'Vendor onboarding'],
    icon: Landmark,
    // Modern high-tech banking skyscraper / glass architecture
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing',
    items: ['Procurement', 'Quality docs', 'Vendor management'],
    icon: Factory,
    // Clean, high-tech automated industrial robot arm
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'government',
    title: 'Government & PSU',
    items: ['Digital governance', 'Procurement', 'Tender management'],
    icon: Building2,
    // Clean, majestic Mumbai High Court style architecture
    image: 'https://images.unsplash.com/photo-1566552881560-0be862a7c445?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'utilities',
    title: 'Utilities',
    items: ['Meter reading', 'Billing automation', 'Customer onboarding'],
    icon: Zap,
    // Minimalist, high-energy power infrastructure
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1200&auto=format&fit=crop'
  }
];

export const IndustrySolutions: React.FC = () => {
  return (
    <section id="solutions" className="py-32 bg-slate-50 dark:bg-slate-950 relative z-10 border-t border-slate-200 dark:border-slate-800 transition-colors duration-500">
      <div className="container mx-auto px-8 lg:px-32 max-w-[2000px]">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <h2 className="text-ss-deep dark:text-ss-teal text-sm font-bold tracking-[0.3em] uppercase mb-6">
            Industry Solutions
          </h2>
          <h3 className="text-4xl lg:text-6xl font-light text-slate-900 dark:text-white leading-tight">
            Tailored Automation for <span className="font-semibold">Every Sector</span>
          </h3>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {INDUSTRIES.map((ind, index) => (
            <div 
              key={index}
              className="group relative flex flex-col h-full rounded-2xl overflow-hidden bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer"
            >
              
              {/* Image Section */}
              <div className="relative w-full h-64 overflow-hidden bg-slate-100 dark:bg-slate-900">
                  <img 
                    src={ind.image} 
                    alt={ind.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    onError={(e) => {
                       (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                  
                  {/* Floating Icon */}
                  <div className="absolute bottom-6 left-8 h-12 w-12 bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white rounded-xl shadow-lg group-hover:bg-ss-teal group-hover:text-ss-deep transition-colors duration-300">
                      <ind.icon size={24} strokeWidth={1.5} />
                  </div>
              </div>

              {/* Content Section */}
              <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 leading-tight group-hover:text-ss-deep dark:group-hover:text-ss-teal transition-colors uppercase tracking-wide">
                    {ind.title}
                  </h3>
                  
                  {/* List of Items */}
                  <ul className="space-y-3 mb-8 flex-grow">
                     {ind.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-lg text-slate-600 dark:text-slate-300 font-light">
                           <Check className="w-5 h-5 text-ss-teal mt-1 shrink-0" />
                           <span>{item}</span>
                        </li>
                     ))}
                  </ul>
                  
                  <div className="flex items-center gap-3 text-ss-deep dark:text-ss-teal text-sm font-bold uppercase tracking-wider group/btn">
                      <span>Explore Solutions</span>
                      <div className="w-6 h-[1px] bg-current transition-all duration-300 group-hover/btn:w-12"></div>
                  </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};