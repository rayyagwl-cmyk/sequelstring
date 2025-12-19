import React, { useState } from 'react';
import { 
  Landmark, 
  Factory, 
  ShoppingBag, 
  Stethoscope, 
  Truck, 
  Zap, 
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

const INDUSTRIES = [
  {
    id: 'bfsi',
    title: 'BFSI',
    label: 'Banking & Finance',
    icon: Landmark,
    description: 'Transforming traditional banking into digital-first experiences with intelligent automation and secure data extraction.',
    benefits: [
      'Automated KYC & Onboarding',
      'Intelligent Loan Disbursement',
      'Fraud Detection & Compliance',
      'Automated Claims Processing'
    ],
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing',
    label: 'High-Tech Industry',
    icon: Factory,
    description: 'Optimizing the factory floor and supply chain using Computer Vision and predictive AI analytics.',
    benefits: [
      'Quality Inspection via Vision AI',
      'Supply Chain Visibility',
      'Predictive Maintenance Logs',
      'Automated Vendor Management'
    ],
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce',
    label: 'Digital Retail',
    icon: ShoppingBag,
    description: 'Enabling rapid growth on the ONDC network with automated cataloging and real-time inventory synchronization.',
    benefits: [
      'ONDC Network Integration',
      'AI Catalog Digitization',
      'Real-time Inventory Sync',
      'Automated Order Processing'
    ],
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    label: 'Medical Tech',
    icon: Stethoscope,
    description: 'Digitizing patient records and streamlining insurance workflows to improve care delivery speeds.',
    benefits: [
      'Medical Record Digitization',
      'Insurance Claim Automation',
      'Patient Onboarding Bots',
      'Compliance & Audit Ready'
    ],
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'logistics',
    title: 'Logistics',
    label: 'Supply Chain',
    icon: Truck,
    description: 'Eliminating manual friction in freight and delivery through intelligent routing and document processing.',
    benefits: [
      'Freight Invoice Auditing',
      'Route Optimization AI',
      'Real-time Shipment Tracking',
      'Warehouse Automation'
    ],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'utilities',
    title: 'Utilities',
    label: 'Energy & Power',
    icon: Zap,
    description: 'Modernizing national infrastructure with AI-powered meter reading and billing accuracy.',
    benefits: [
      'Smart Meter Data Extraction',
      'Automated Billing Cycles',
      'Grid Maintenance Tracking',
      'Customer Support NLP Bots'
    ],
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1200&auto=format&fit=crop'
  }
];

export const IndustryInteractive: React.FC = () => {
  const [activeTab, setActiveTab] = useState(INDUSTRIES[0]);

  return (
    <section className="py-32 bg-slate-900 relative overflow-hidden">
      {/* Background Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none"></div>
      <div className="absolute top-1/4 -right-64 w-[500px] h-[500px] bg-ss-teal/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-8 lg:px-32 max-w-[2000px] relative z-10">
        
        {/* Header */}
        <div className="mb-20">
          <h2 className="text-ss-teal text-sm font-bold tracking-[0.3em] uppercase mb-6">Expertise</h2>
          <h3 className="text-4xl lg:text-6xl font-light text-white leading-tight">
            Tailored for your <span className="font-semibold text-ss-teal">Industry</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          
          {/* Sidebar Navigation */}
          <div className="lg:col-span-4 space-y-4">
            {INDUSTRIES.map((industry) => (
              <button
                key={industry.id}
                onClick={() => setActiveTab(industry)}
                className={`w-full group flex items-center gap-6 p-6 rounded-xl transition-all duration-500 text-left border ${
                  activeTab.id === industry.id 
                    ? 'bg-white/10 border-ss-teal shadow-xl translate-x-4' 
                    : 'bg-transparent border-white/5 hover:bg-white/5'
                }`}
              >
                <div className={`p-3 rounded-lg transition-colors duration-500 ${
                  activeTab.id === industry.id ? 'bg-ss-teal text-ss-deep' : 'bg-white/5 text-slate-400 group-hover:text-white'
                }`}>
                  <industry.icon size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className={`text-xl font-bold transition-colors duration-500 ${
                    activeTab.id === industry.id ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'
                  }`}>
                    {industry.title}
                  </h4>
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-medium mt-1">
                    {industry.label}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-8 bg-white/5 backdrop-blur-md rounded-3xl p-8 lg:p-16 border border-white/10 min-h-[600px] animate-in fade-in slide-in-from-right-10 duration-700 key={activeTab.id}">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              
              <div className="space-y-8">
                <div>
                  <h4 className="text-3xl font-bold text-white mb-6 leading-tight">
                    {activeTab.label} <span className="text-ss-teal">Impact</span>
                  </h4>
                  <p className="text-slate-400 text-lg font-light leading-relaxed">
                    {activeTab.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <h5 className="text-ss-teal text-xs font-bold uppercase tracking-widest mb-6">Key Deliverables</h5>
                  {activeTab.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-center gap-4 group">
                      <div className="w-6 h-6 rounded-full bg-ss-teal/20 flex items-center justify-center text-ss-teal group-hover:bg-ss-teal group-hover:text-ss-deep transition-colors">
                        <CheckCircle2 size={14} />
                      </div>
                      <span className="text-white/80 font-light group-hover:text-white transition-colors">{benefit}</span>
                    </div>
                  ))}
                </div>

                <button className="flex items-center gap-3 text-ss-teal font-bold uppercase tracking-widest text-xs hover:gap-5 transition-all mt-8 group">
                  Learn about {activeTab.title} Solutions
                  <ArrowRight size={16} />
                </button>
              </div>

              <div className="relative h-full min-h-[300px] rounded-2xl overflow-hidden group">
                <img 
                  src={activeTab.image} 
                  alt={activeTab.title}
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
                
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg">
                    <p className="text-white text-sm font-medium tracking-wide">
                      Real-world implementation in {activeTab.title} sectors.
                    </p>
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