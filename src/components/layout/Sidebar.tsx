import React from 'react';
import { cn } from '../../lib/utils';
import { 
  Inbox, 
  BarChart2, 
  Settings, 
  BookOpen, 
  Zap, 
  Users,
  LogOut,
  HelpCircle
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const NAV_ITEMS = [
  { id: 'inbox', label: 'Inbox', icon: Inbox },
  { id: 'analytics', label: 'Analytics', icon: BarChart2 },
  { id: 'automation', label: 'Automation', icon: Zap },
  { id: 'kb', label: 'Knowledge Base', icon: BookOpen },
  { id: 'performance', label: 'Performance', icon: Users },
];

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  return (
    <aside id="main-sidebar" className="w-[72px] lg:w-[240px] bg-white border-r border-border h-screen flex flex-col transition-all duration-300">
      <div className="h-[56px] px-4 flex items-center gap-3 border-b border-border">
        <div className="w-8 h-8 bg-primary rounded-[4px] flex items-center justify-center text-white">
          <Zap className="w-5 h-5 fill-current" />
        </div>
        <span className="font-bold text-lg tracking-tight text-text-primary hidden lg:block">Zenith AI</span>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group relative",
              activeTab === item.id 
                ? "bg-primary-light text-primary font-semibold" 
                : "text-text-secondary hover:bg-bg-main hover:text-text-primary"
            )}
            title={item.label}
          >
            <item.icon className={cn("w-5 h-5 shadow-sm", activeTab === item.id ? "text-primary" : "text-text-secondary group-hover:text-text-primary")} />
            <span className="hidden lg:block truncate text-[13px]">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-border space-y-2">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-[#e5e7eb] flex items-center justify-center text-text-secondary font-bold text-xs">
            JD
          </div>
          <div className="hidden lg:block overflow-hidden">
            <p className="text-[13px] font-semibold text-text-primary truncate">Nidhi Gupta Support</p>
            <p className="text-[11px] text-text-secondary truncate font-medium">Agent Mode</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
