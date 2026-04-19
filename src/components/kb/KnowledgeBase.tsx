import React from 'react';
import { 
  Plus, 
  Search, 
  Book, 
  ChevronRight, 
  Clock, 
  Eye, 
  MessageSquare,
  Edit3,
  Globe
} from 'lucide-react';
import { cn } from '../../lib/utils';

const ARTICLES = [
  { id: '1', title: 'Getting Started with Zenith', views: '1.2k', updated: '2 days ago', status: 'published' },
  { id: '2', title: 'Configuring AI Auto-replies', views: '840', updated: '5 hours ago', status: 'published' },
  { id: '3', title: 'SSO & Identity Management', views: '420', updated: '1 week ago', status: 'draft' },
  { id: '4', title: 'Using the Automation Builder', views: '2.1k', updated: '3 days ago', status: 'published' },
];

export default function KnowledgeBase() {
  return (
    <div className="flex-1 bg-[#FBFBFB] p-8 overflow-y-auto scrollbar-hide">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">Knowledge Base</h1>
            <p className="text-sm text-gray-500 font-medium italic">Manage articles and sync with the AI Assistant</p>
          </div>
          <div className="flex items-center gap-3">
             <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-bold uppercase border border-emerald-100 italic">
               <Globe size={12} /> Live Sync
             </div>
             <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-semibold shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all">
               <Plus size={16} /> New Article
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Categories Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="text" 
                placeholder="Search articles..." 
                className="w-full bg-white border border-gray-200 rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/10 transition-all outline-none"
              />
            </div>
            
            <div className="space-y-1">
              {['Getting Started', 'Advanced Guides', 'Account & Billing', 'API Reference', 'Security'].map((cat, idx) => (
                <button 
                  key={cat} 
                  className={cn(
                    "w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                    idx === 0 ? "bg-primary/5 text-primary" : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                  )}
                >
                  <span className="italic">{cat}</span>
                  <ChevronRight size={14} className={idx === 0 ? "opacity-100" : "opacity-0 group-hover:opacity-100"} />
                </button>
              ))}
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-white border border-indigo-100 rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-indigo-700">
                <Book size={16} />
                <span className="text-xs font-bold uppercase">AI Training</span>
              </div>
              <p className="text-xs text-indigo-600 leading-relaxed italic">
                The AI is currently trained on <strong>42 articles</strong>. Last sync was 2 hours ago.
              </p>
              <button className="w-full py-2 bg-indigo-600 text-white rounded-lg text-[10px] font-bold uppercase tracking-wider hover:bg-indigo-700 transition-all">
                Retrain AI
              </button>
            </div>
          </div>

          {/* Article List */}
          <div className="lg:col-span-3 space-y-4">
            {ARTICLES.map((article) => (
              <div key={article.id} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all group flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400">
                     <Edit3 size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">{article.title}</h4>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5 text-xs text-gray-400 font-medium italic">
                        <Clock size={12} /> {article.updated}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-gray-400 font-medium italic">
                        <Eye size={12} /> {article.views} views
                      </div>
                      <span className={cn(
                        "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase",
                        article.status === 'published' ? "bg-emerald-50 text-emerald-600" : "bg-gray-100 text-gray-500"
                      )}>
                        {article.status}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 text-gray-400 hover:text-gray-900 border border-gray-100 rounded-lg hover:bg-gray-50 uppercase text-[10px] font-bold">Edit</button>
                  <button className="p-2 text-gray-400 hover:text-gray-900 border border-gray-100 rounded-lg hover:bg-gray-50"><Eye size={16} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
