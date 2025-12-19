import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, ShoppingBag, Shirt, Cpu, Home, Soup, Sparkles, Car, Landmark, Briefcase, Zap as Charge } from 'lucide-react';
import { Button } from './Button';

interface ONDCPageProps {
  onBack: () => void;
}

const SERVICES = [
  {
    id: 'B1',
    title: 'System Analysis & Integration',
    desc: 'Understanding and working closely with Network Partners to analyze their systems and integration requirements.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'B2',
    title: 'Gap Analysis',
    desc: 'Identifying and addressing any discrepancies for ONDC integration.',
  },
  {
    id: 'B3',
    title: 'Guidance & Recommendations',
    desc: 'Advising on necessary changes and enhancements for compatibility.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'B4',
    title: 'Custom Development',
    desc: 'Creating adapters and extensions for mapping APIs to ONDC standards.',
  },
  {
    id: 'B5',
    title: 'Testing & Validation',
    desc: 'Ensuring thorough testing in sandbox environments for reliable integration.',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'B6',
    title: 'Compliance Assistance',
    desc: 'Aiding in the preparation and submission of compliance documents.',
  },
  {
    id: 'B7',
    title: 'Onboarding Support',
    desc: 'Providing end-to-end support from onboarding to go-live on the ONDC network.',
    image: 'https://images.unsplash.com/photo-1600880212340-02d956bbd85a?q=80&w=800&auto=format&fit=crop'
  }
];

const DOMAINS = [
  {
    title: 'Food and Beverage',
    icon: Soup,
    backContent: 'Streamline menu management, real-time order tracking, and delivery partner integration for local restaurants and food chains.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'Fashion and Footwear',
    icon: Shirt,
    backContent: 'Manage high-SKU catalogs with multi-variant support for size and color, ensuring accurate stock updates across the network.',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'Electronic',
    icon: Cpu,
    backContent: 'Enable technical specification mapping, warranty tracking, and secure high-value logistics for consumer electronics.',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'Home and Kitchen',
    icon: Home,
    backContent: 'Integrate bulky item logistics and installation scheduling services for home appliances and decor sellers.',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'Grocery',
    icon: ShoppingBag,
    backContent: 'Optimize hyperlocal delivery windows and perishable item inventory management for local kirana stores and supermarkets.',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'Beauty and Personal Care',
    icon: Sparkles,
    backContent: 'Detailed ingredient indexing and temperature-sensitive storage logistics for premium cosmetic brands.',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'Mobility',
    icon: Car,
    backContent: 'Unified booking engine for cabs, autos, and metro rail, featuring real-time tracking and dynamic fare calculation.',
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'Financial Services',
    icon: Landmark,
    backContent: 'Secure escrow mechanisms, instant digital lending, and insurance product discovery within the open network.',
    image: 'https://images.unsplash.com/photo-1550565118-3d1428df4a7f?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'Services',
    icon: Briefcase,
    backContent: 'Booking infrastructure for professional services, maintenance, and repair, including professional verification.',
    image: 'https://images.unsplash.com/photo-1454165833767-023078a631f4?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'EV Charging',
    icon: Charge,
    backContent: 'Coming Soon: Real-time availability, slot booking, and integrated payment gateways for national EV charging infrastructure.',
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=600&auto=format&fit=crop'
  }
];

export const ONDCPage: React.FC<ONDCPageProps> = ({ onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-500 overflow-x-hidden">
      
      {/* 1st Page: Hero Section */}
      <section className="relative h-screen flex items-center bg-white dark:bg-slate-950">
        {/* 2/3rd Background Image */}
        <div className="absolute top-0 right-0 w-2/3 h-full overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2000&auto=format&fit=crop" 
            alt="ONDC Success Launchpad" 
            className="w-full h-full object-cover"
          />
          {/* Blur/Gradient Overlay to transition to white/dark background */}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent dark:from-slate-950 dark:via-slate-950/80 pointer-events-none"></div>
        </div>

        <div className="container mx-auto px-8 lg:px-32 max-w-[2000px] relative z-10">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-slate-500 hover:text-ss-deep mb-12 transition-colors uppercase tracking-widest text-xs font-bold"
          >
            <ArrowLeft size={16} /> Back to Home
          </button>

          <div className="max-w-2xl">
            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 dark:text-white mb-6 leading-[1.1]">
              Your Launch Pad for <br/>
              <span className="text-ss-deep dark:text-ss-teal">ONDC Success.</span>
            </h1>
            <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-400 font-light mb-10">
              Empowering Network Partners for <span className="font-semibold">Seamless ONDC Integration</span>
            </p>
            <Button size="lg" className="rounded-full px-12 py-5 text-lg shadow-2xl">Book a Demo</Button>
          </div>
        </div>
      </section>

      {/* 2nd Page: Our Services */}
      <section className="py-32 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-8 lg:px-32 max-w-[2000px]">
          <div className="text-center mb-20">
            <h2 className="text-ss-deep dark:text-ss-teal text-sm font-bold tracking-[0.3em] uppercase mb-4">Support Stack</h2>
            <h3 className="text-4xl lg:text-6xl font-light text-slate-900 dark:text-white">Our <span className="font-semibold">Services</span></h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, index) => (
              <div 
                key={service.id} 
                className={`group bg-white dark:bg-slate-800 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col ${index === 0 ? 'lg:col-span-2' : ''}`}
              >
                {service.image ? (
                  <div className="h-48 overflow-hidden">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                ) : (
                  <div className="h-48 flex items-center justify-center bg-ss-deep/5 dark:bg-white/5">
                    <CheckCircle2 size={48} className="text-ss-teal opacity-20" />
                  </div>
                )}
                <div className="p-8 flex-grow">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs font-bold text-ss-teal bg-ss-teal/10 px-2 py-1 rounded">{service.id}</span>
                    <h4 className="text-xl font-bold text-slate-900 dark:text-white">{service.title}</h4>
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-light leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3rd Page: Our Domains (Flip Cards) */}
      <section className="py-32 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-8 lg:px-32 max-w-[2000px]">
          <div className="text-center mb-20">
            <h2 className="text-ss-deep dark:text-ss-teal text-sm font-bold tracking-[0.3em] uppercase mb-4">Industry Coverage</h2>
            <h3 className="text-4xl lg:text-6xl font-light text-slate-900 dark:text-white">Our <span className="font-semibold">Domains</span></h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {DOMAINS.map((domain, index) => (
              <div key={index} className="h-96 w-full [perspective:1000px] group">
                <div className="relative h-full w-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                  
                  {/* Front Side */}
                  <div className="absolute inset-0 h-full w-full rounded-2xl overflow-hidden [backface-visibility:hidden]">
                    <img 
                      src={domain.image} 
                      alt={domain.title} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-ss-deep/60 backdrop-blur-[2px]"></div>
                    <div className="absolute inset-0 p-8 flex flex-col justify-end">
                      <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center text-white mb-4">
                        <domain.icon size={24} />
                      </div>
                      <h4 className="text-xl font-bold text-white leading-tight">{domain.title}</h4>
                    </div>
                  </div>

                  {/* Back Side */}
                  <div className="absolute inset-0 h-full w-full rounded-2xl bg-ss-deep p-8 flex flex-col justify-center text-center [transform:rotateY(180deg)] [backface-visibility:hidden] border-2 border-ss-teal/30">
                    <h4 className="text-ss-teal font-bold uppercase tracking-widest text-xs mb-4">{domain.title}</h4>
                    <p className="text-white text-sm font-light leading-relaxed italic">
                      {domain.backContent}
                    </p>
                    <div className="mt-8">
                       <div className="h-1 w-12 bg-ss-teal mx-auto"></div>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>

          <div className="mt-24 text-center">
            <p className="text-slate-400 font-light mb-8 max-w-2xl mx-auto">
              SequelString AI provides the complete technological infrastructure required to participate in these domains on the ONDC network with zero technical debt.
            </p>
            <Button variant="outline" size="lg" className="rounded-full">Request Integration Blueprint</Button>
          </div>
        </div>
      </section>

    </div>
  );
};