import React from 'react';
import { 
  ScanText, 
  FileSpreadsheet, 
  Users, 
  Workflow, 
  Receipt, 
  ShieldCheck, 
  IdCard, 
  Gauge,
  ArrowRight
} from 'lucide-react';

interface SolutionsGridProps {
  onNavigate?: (view: any) => void;
}

const PRODUCTS = [
  {
    title: 'SequelExtract',
    description: 'Template-less AI data extraction with 90%+',
    icon: ScanText,
    color: 'text-blue-500',
    bg: 'bg-blue-50',
    shadow: 'hover:shadow-blue-500/20'
  },
  {
    title: 'SequelInvoice',
    description: 'End-to-end invoice automation with SAP integration and compliance',
    icon: FileSpreadsheet,
    color: 'text-ss-deep',
    bg: 'bg-ss-mint',
    shadow: 'hover:shadow-ss-deep/20'
  },
  {
    title: 'SequelVendor',
    description: 'Self-service vendor management with lifecycle tracking and compliance',
    icon: Users,
    color: 'text-ss-teal',
    bg: 'bg-ss-teal/10',
    shadow: 'hover:shadow-ss-teal/30'
  },
  {
    title: 'SequelFlow',
    description: 'Customizable workflow automation for approvals and business processes',
    icon: Workflow,
    color: 'text-purple-500',
    bg: 'bg-purple-50',
    shadow: 'hover:shadow-purple-500/20'
  },
  {
    title: 'SequelExpense',
    description: 'Automated expense management with policy enforcement and analytics',
    icon: Receipt,
    color: 'text-orange-500',
    bg: 'bg-orange-50',
    shadow: 'hover:shadow-orange-500/20'
  },
  {
    title: 'SequelComply',
    description: 'Continuous compliance monitoring and audit readiness automation',
    icon: ShieldCheck,
    color: 'text-green-500',
    bg: 'bg-green-50',
    shadow: 'hover:shadow-green-500/20'
  },
  {
    title: 'SequelCard',
    description: 'AI-powered visiting card scanner with CRM integration',
    icon: IdCard,
    color: 'text-indigo-500',
    bg: 'bg-indigo-50',
    shadow: 'hover:shadow-indigo-500/20'
  },
  {
    title: 'SequelMeter',
    description: 'Automated utility meter reading with GPS tagging and real-time data',
    icon: Gauge,
    color: 'text-rose-500',
    bg: 'bg-rose-50',
    shadow: 'hover:shadow-rose-500/20'
  }
];

export const SolutionsGrid: React.FC<SolutionsGridProps> = ({ onNavigate }) => {
  const handleLearnMore = () => {
    if (onNavigate) {
      onNavigate('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section id="products" className="py-32 bg-white dark:bg-slate-900 transition-colors duration-500 relative overflow-hidden">
      <div className="container mx-auto px-8 lg:px-32 max-w-[2000px] relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <h2 className="text-ss-deep dark:text-ss-teal text-sm font-bold tracking-[0.3em] uppercase mb-6">
            Our Ecosystem
          </h2>
          <h3 className="text-4xl lg:text-6xl font-light text-slate-900 dark:text-white leading-tight">
            Comprehensive <span className="font-semibold">AI Solutions</span>
          </h3>
          <p className="mt-6 text-slate-500 dark:text-slate-400 text-lg font-light">
            A specialized suite of products designed to eliminate operational friction across your entire enterprise.
          </p>
        </div>

        {/* 4x2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {PRODUCTS.map((product, index) => (
            <div 
              key={index}
              className={`group p-8 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col ${product.shadow}`}
            >
              <div className={`w-14 h-14 ${product.bg} ${product.color} rounded-xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                <product.icon size={28} strokeWidth={1.5} />
              </div>
              
              <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-ss-deep dark:group-hover:text-ss-teal transition-colors">
                {product.title}
              </h4>
              
              <p className="text-slate-500 dark:text-slate-400 font-light leading-relaxed text-sm flex-grow">
                {product.description}
              </p>
              
              <button 
                onClick={handleLearnMore}
                className={`mt-8 flex items-center gap-2 text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0 transition-all duration-500 cursor-pointer w-fit ${product.color === 'text-ss-deep' ? 'text-ss-deep dark:text-ss-teal' : product.color}`}
              >
                <span>Learn More</span>
                <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};