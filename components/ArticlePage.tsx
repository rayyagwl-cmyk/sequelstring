import React, { useEffect, useMemo } from 'react';
import { ArrowLeft, ArrowRight, Share2, Clock, Tag } from 'lucide-react';
import { NEWS_ARTICLES } from '../constants';

interface ArticlePageProps {
  onBack: () => void;
  articleId?: string;
  onOpenArticle: (id: string) => void;
}

export const ArticlePage: React.FC<ArticlePageProps> = ({ onBack, articleId, onOpenArticle }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [articleId]);

  const article = useMemo(() => {
    return NEWS_ARTICLES.find(a => a.id === articleId) || NEWS_ARTICLES[0];
  }, [articleId]);

  // Get related articles (exclude current one, limit to 2)
  const relatedArticles = useMemo(() => {
    return NEWS_ARTICLES.filter(a => a.id !== article.id).slice(0, 2);
  }, [article.id]);

  // Helper to parse double asterisks **text** into bold elements
  const formatText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={index} className="text-slate-900 dark:text-white font-bold">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  // Helper to format the markdown-like content into HTML elements
  const renderContent = (content?: string) => {
    if (!content) return null;
    
    return content.split('\n').map((line, index) => {
      const trimmed = line.trim();
      if (!trimmed) return <br key={index} />;
      
      // Header Level 3
      if (trimmed.startsWith('### ')) {
        return (
          <h3 key={index} className="text-2xl font-bold mt-12 mb-6 text-slate-900 dark:text-white">
            {trimmed.replace('### ', '')}
          </h3>
        );
      }
      
      // Bullet Points
      if (trimmed.startsWith('- ')) {
         return (
           <li key={index} className="ml-6 list-disc mb-2 text-slate-600 dark:text-slate-300">
             {formatText(trimmed.replace('- ', ''))}
           </li>
         );
      }
      
      // Numbered Lists
      if (/^\d+\.\s/.test(trimmed)) {
          const numberMatch = trimmed.match(/^(\d+\.)\s/);
          const number = numberMatch ? numberMatch[1] : '';
          const rest = trimmed.replace(/^(\d+\.)\s/, '');

          return (
            <div key={index} className="flex gap-4 mb-4">
                <span className="font-bold text-ss-teal shrink-0">{number}</span>
                <p className="text-slate-600 dark:text-slate-300">
                    {formatText(rest)}
                </p>
            </div>
          );
      }

      // Standard Paragraph
      return (
        <p key={index} className="mb-4 text-lg text-slate-600 dark:text-slate-400 font-light leading-relaxed">
          {formatText(trimmed)}
        </p>
      );
    });
  };

  return (
    <div className="min-h-screen pt-32 bg-slate-50 dark:bg-slate-950 relative animate-in fade-in duration-700">
      
      {/* Hero Image Area with Permanent Image */}
      <div className="absolute top-0 left-0 w-full h-[60vh] z-0 bg-slate-900">
         <div className="w-full h-full opacity-60 mask-image-b overflow-hidden">
             <img 
                src={article.heroImage || article.image}
                alt={article.title}
                className="w-full h-full object-cover"
             />
         </div>
         <div className="absolute inset-0 bg-gradient-to-t from-slate-50 dark:from-slate-950 to-transparent"></div>
      </div>

      <div className="max-w-[1000px] mx-auto px-8 relative z-10 pb-32">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-white/90 hover:text-white mb-12 transition-colors uppercase tracking-widest text-xs font-bold bg-black/20 backdrop-blur-md py-2 px-4 rounded-full inline-flex"
        >
          <ArrowLeft size={16} /> Back to Case Studies
        </button>

        <div className="bg-white dark:bg-slate-900 rounded-3xl p-12 lg:p-20 shadow-2xl border border-slate-100 dark:border-slate-800">
            {/* Header */}
            <div className="mb-12 border-b border-slate-200 dark:border-slate-800 pb-12">
                <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500 mb-6 uppercase tracking-wider font-medium">
                    <span className="flex items-center gap-2 bg-ss-teal/10 text-ss-deep dark:text-ss-teal px-3 py-1 rounded-full text-xs">
                        <Tag size={12} /> {article.category}
                    </span>
                     <span className="flex items-center gap-2 text-xs">
                        <Clock size={12} /> {article.readTime}
                    </span>
                </div>
                <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-8 leading-tight">
                    {article.title}
                </h1>
                <p className="text-xl text-slate-600 dark:text-slate-400 font-light leading-relaxed border-l-4 border-ss-deep pl-6 italic">
                    {article.description}
                </p>
            </div>

            {/* Content Rendered Dynamically */}
            <div className="prose prose-lg dark:prose-invert max-w-none">
                {renderContent(article.fullContent)}
            </div>
            
            {/* Footer of Article */}
            <div className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center">
                <div className="flex gap-4">
                     <span className="font-bold uppercase text-xs tracking-widest text-slate-400">Share this success story</span>
                     <Share2 size={16} className="text-slate-400 cursor-pointer hover:text-ss-deep" />
                </div>
            </div>
        </div>

        {/* Related Posts Section */}
        <div className="mt-32">
           <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-12 border-t border-slate-200 dark:border-slate-800 pt-12">Related Stories</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedArticles.map(related => (
                 <div 
                   key={related.id} 
                   className="group cursor-pointer"
                   onClick={() => onOpenArticle(related.id)}
                 >
                    <div className="aspect-video overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800 mb-6 relative">
                       <img 
                          src={related.image} 
                          alt={related.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                       />
                       <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="text-white font-bold uppercase tracking-widest text-sm border border-white px-4 py-2 rounded-full">Read Story</span>
                       </div>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-ss-teal font-bold uppercase tracking-wider mb-2">
                       <span>{related.category}</span>
                       <span className="w-1 h-1 bg-current rounded-full"></span>
                       <span>{related.readTime}</span>
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-ss-deep dark:group-hover:text-ss-teal transition-colors">
                      {related.title}
                    </h4>
                 </div>
              ))}
           </div>
        </div>

      </div>
    </div>
  );
};