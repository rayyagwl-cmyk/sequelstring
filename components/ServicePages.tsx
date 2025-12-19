import React, { useEffect } from 'react';
import { ArrowLeft, Cpu, Zap, FileText, CheckCircle, ScanLine, Target, Layers } from 'lucide-react';
import { HyperautomationDiagram } from './HyperautomationDiagram';

interface PageProps {
  onBack: () => void;
}

const ServiceLayout: React.FC<{ 
    title: string; 
    subtitle: React.ReactNode; 
    icon: React.ElementType; 
    children: React.ReactNode; 
    onBack: () => void;
    accentColor: string;
}> = ({ title, subtitle, icon: Icon, children, onBack, accentColor }) => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen pt-32 px-8 lg:px-32 bg-slate-50 dark:bg-slate-950 relative animate-in fade-in duration-700">
            <div className="max-w-[1400px] mx-auto pb-32">
                <button 
                    onClick={onBack}
                    className="flex items-center gap-2 text-slate-500 hover:text-ss-deep mb-12 transition-colors uppercase tracking-widest text-xs font-bold"
                >
                    <ArrowLeft size={16} /> Back to Home
                </button>

                <div className="flex items-center gap-4 mb-8">
                    <div className={`p-3 rounded-2xl bg-${accentColor}/10 text-${accentColor}`}>
                         <Icon size={32} />
                    </div>
                    <span className="text-sm font-bold tracking-[0.2em] uppercase text-slate-500">Core Competency</span>
                </div>

                <h1 className="text-5xl lg:text-7xl font-light text-slate-900 dark:text-white mb-12 leading-[1.1]">
                    {title}
                </h1>
                
                <div className="text-xl lg:text-2xl text-slate-600 dark:text-slate-400 font-light leading-relaxed mb-20 max-w-4xl border-l-4 border-slate-200 dark:border-slate-800 pl-8">
                    {subtitle}
                </div>

                {/* Modified Layout: Removed Side Column */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 border-t border-slate-200 dark:border-slate-800 pt-16">
                     <div className="lg:col-span-12 space-y-12">
                         {children}
                     </div>
                </div>
            </div>
        </div>
    );
};

export const HyperautomationPage: React.FC<PageProps> = ({ onBack }) => (
    <ServiceLayout 
        title="Component of Hyperautomation" 
        subtitle={<>Orchestrating <span className="text-ss-deep font-semibold">AI, RPA, and Machine Learning</span> to automate complex business processes end-to-end.</>}
        icon={Cpu}
        onBack={onBack}
        accentColor="ss-deep"
    >
        <div className="mb-16">
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">The Hyperautomation Ecosystem</h3>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-light mb-12">
                True hyperautomation is not just about a single tool. It is a harmonious convergence of multiple technologies—Machine Learning, Vision, Language Processing, and Execution layers—centered around human decision-making.
            </p>
            
            {/* The Diagram Component */}
            <div className="bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-inner">
                <HyperautomationDiagram />
            </div>
        </div>

        <div>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">The Orchestration Layer</h3>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-light mb-6">
                Our architecture ensures that legacy systems communicate seamlessly with modern cloud infrastructure, bridging the gap between "what you have" and "what you need."
            </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="border border-slate-200 dark:border-slate-800 p-6 rounded-xl">
                <h4 className="font-bold text-xl mb-2">Discovery</h4>
                <p className="text-slate-500 text-sm">Automated process mining to identify bottlenecks before writing a single line of code.</p>
            </div>
            <div className="border border-slate-200 dark:border-slate-800 p-6 rounded-xl">
                <h4 className="font-bold text-xl mb-2">Analysis</h4>
                <p className="text-slate-500 text-sm">Real-time heuristics and ML models that predict workflow failures.</p>
            </div>
            <div className="border border-slate-200 dark:border-slate-800 p-6 rounded-xl">
                <h4 className="font-bold text-xl mb-2">Design</h4>
                <p className="text-slate-500 text-sm">Scalable, modular bot architecture designed for high-availability environments.</p>
            </div>
             <div className="border border-slate-200 dark:border-slate-800 p-6 rounded-xl">
                <h4 className="font-bold text-xl mb-2">Measure</h4>
                <p className="text-slate-500 text-sm">Continuous analytics to prove ROI and identify new automation opportunities.</p>
            </div>
        </div>
    </ServiceLayout>
);

export const ImpactPage: React.FC<PageProps> = ({ onBack }) => (
    <ServiceLayout 
        title="Impact of Hyperautomation" 
        subtitle={<>Delivering exponential ROI through <span className="text-ss-deep font-semibold">reduced operational costs</span>, error elimination, and accelerated throughput.</>}
        icon={Zap}
        onBack={onBack}
        accentColor="ss-teal"
    >
        <div>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Business Velocity</h3>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-light mb-6">
                Speed is the new currency. In traditional models, scaling means hiring. In a hyperautomated model, scaling means spinning up more compute instances. This decouples revenue growth from operational cost, allowing margins to expand exponentially as you grow.
            </p>
            <ul className="space-y-4 list-disc list-inside text-lg text-slate-600 dark:text-slate-400 font-light">
                <li><strong className="text-slate-900 dark:text-white">90% Reduction</strong> in manual data entry errors.</li>
                <li><strong className="text-slate-900 dark:text-white">24/7 Operations</strong> without shift premiums or fatigue.</li>
                <li><strong className="text-slate-900 dark:text-white">Audit Trails</strong> that are mathematically perfect and instantly retrievable.</li>
            </ul>
        </div>
        
        <div className="bg-ss-deep text-white p-8 rounded-2xl relative overflow-hidden">
             <div className="relative z-10">
                 <h4 className="text-2xl font-bold mb-4">The ROI Equation</h4>
                 <p className="font-mono text-ss-teal text-lg">Value = (Time Saved × Cost) + (Risk Avoided) + (New Revenue Opportunities)</p>
                 <p className="mt-4 text-slate-300 font-light text-sm">Most clients see full payback within 4-6 months of deployment.</p>
             </div>
             <div className="absolute top-0 right-0 w-64 h-64 bg-ss-teal opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        </div>
    </ServiceLayout>
);

export const IDPPage: React.FC<PageProps> = ({ onBack }) => (
    <ServiceLayout 
        title="Intelligent Document Processing" 
        subtitle={<>Transforming <span className="text-ss-deep font-semibold">unstructured data</span> from documents into structured, actionable insights using advanced OCR and NLP.</>}
        icon={FileText}
        onBack={onBack}
        accentColor="ss-mid"
    >
        {/* Intro */}
        <div>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Beyond OCR</h3>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-light mb-6">
                Traditional OCR reads characters. Intelligent Document Processing (IDP) reads context. Our models understand that a date at the top right is likely an invoice date, while a date in a table is a line item. It handles skewed scans, handwriting, and noisy backgrounds with ease.
            </p>
        </div>

        {/* Benefits Section */}
        <div className="mb-12">
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 bg-ss-teal/10 inline-block px-4 py-2 rounded-lg text-ss-deep">Benefits of IDP</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-start gap-4">
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-full text-blue-600">
                        <Zap size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-lg mb-1">Faster Data Processing</h4>
                        <p className="text-sm text-slate-500">Accelerate document turnaround time from days to seconds.</p>
                    </div>
                </div>
                
                <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-start gap-4">
                    <div className="p-3 bg-green-50 dark:bg-green-900/30 rounded-full text-green-600">
                        <CheckCircle size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-lg mb-1">Enhanced Accuracy</h4>
                        <p className="text-sm text-slate-500">Eliminate manual data entry errors with AI-driven validation.</p>
                    </div>
                </div>

                <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-start gap-4">
                    <div className="p-3 bg-purple-50 dark:bg-purple-900/30 rounded-full text-purple-600">
                        <Layers size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-lg mb-1">Reduced Processing Cost</h4>
                        <p className="text-sm text-slate-500">Significantly lower operational costs by automating manual labor.</p>
                    </div>
                </div>

                <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-start gap-4">
                    <div className="p-3 bg-orange-50 dark:bg-orange-900/30 rounded-full text-orange-600">
                        <Target size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-lg mb-1">Improved Process Efficiency</h4>
                        <p className="text-sm text-slate-500">Streamline workflows and remove bottlenecks.</p>
                    </div>
                </div>

                <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-start gap-4">
                    <div className="p-3 bg-teal-50 dark:bg-teal-900/30 rounded-full text-teal-600">
                        <Cpu size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-lg mb-1">Higher STP</h4>
                        <p className="text-sm text-slate-500">Achieve higher Straight Through Processing rates automatically.</p>
                    </div>
                </div>

                <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-start gap-4">
                    <div className="p-3 bg-indigo-50 dark:bg-indigo-900/30 rounded-full text-indigo-600">
                        <Zap size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-lg mb-1">Enterprise-Grade Automation</h4>
                        <p className="text-sm text-slate-500">Scalable solutions ready for high-volume enterprise needs.</p>
                    </div>
                </div>
            </div>
        </div>

        {/* Applications Section */}
        <div>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 bg-ss-teal/10 inline-block px-4 py-2 rounded-lg text-ss-deep">Applications of IDP</h3>
            <div className="space-y-6">
                <div className="flex flex-col md:flex-row gap-6 items-start bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl border-l-4 border-ss-deep">
                    <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm shrink-0">
                        <ScanLine size={32} className="text-ss-deep" />
                    </div>
                    <div>
                        <h4 className="text-xl font-bold mb-2">Digitizing Paper Documents</h4>
                        <p className="text-slate-600 dark:text-slate-400 font-light">Scan paper-based documents and convert them into machine-readable file formats, preserving legacy data and making it instantly searchable.</p>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row gap-6 items-start bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl border-l-4 border-ss-mid">
                    <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm shrink-0">
                        <Cpu size={32} className="text-ss-mid" />
                    </div>
                    <div>
                        <h4 className="text-xl font-bold mb-2">Avoiding Manual Data Entry</h4>
                        <p className="text-slate-600 dark:text-slate-400 font-light">Eliminate manual data entry into data systems by combining IDP solutions with RPA and BPM. Free up your workforce for higher-value tasks.</p>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row gap-6 items-start bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl border-l-4 border-ss-teal">
                    <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm shrink-0">
                        <Target size={32} className="text-ss-teal" />
                    </div>
                    <div>
                        <h4 className="text-xl font-bold mb-2">Capturing Right Information</h4>
                        <p className="text-slate-600 dark:text-slate-400 font-light">Intelligent data extraction pulls the right data you want from various document formats, ignoring noise and irrelevant information to ensure clean data pipelines.</p>
                    </div>
                </div>
            </div>
        </div>
    </ServiceLayout>
);