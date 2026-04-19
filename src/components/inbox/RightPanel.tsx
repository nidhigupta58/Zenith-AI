import React from 'react';
import { 
  User, 
  Mail, 
  MapPin, 
  Calendar, 
  Globe, 
  ExternalLink, 
  FileText, 
  MessageSquare,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Smile,
  Frown,
  Meh
} from 'lucide-react';
import { Ticket } from '../../types';
import { cn } from '../../lib/utils';

interface RightPanelProps {
  ticket: Ticket;
}

export default function RightPanel({ ticket }: RightPanelProps) {
  return (
    <aside id="right-panel" className="w-[300px] h-full bg-white border-l border-border overflow-y-auto scrollbar-hide">
      {/* AI Insights */}
      <div className="p-5 border-b border-border">
        <h3 className="text-[11px] font-bold text-text-secondary uppercase tracking-widest mb-4">AI Insights</h3>
        <div className="bg-[#f9fafb] border border-border rounded-lg p-3 space-y-3">
          <div className="flex justify-between items-center text-[13px]">
            <span className="text-text-secondary">Confidence Score</span>
            <span className="bg-[#dcfce7] text-[#166534] px-1.5 py-0.5 rounded font-bold text-[11px]">94%</span>
          </div>
          <div className="flex justify-between items-center text-[13px]">
            <span className="text-text-secondary">Customer Sentiment</span>
            <span className="text-text-primary">Neutral 😐</span>
          </div>
          <div className="flex justify-between items-center text-[13px]">
            <span className="text-text-secondary">Primary Intent</span>
            <span className="text-text-primary font-bold">Refund</span>
          </div>
        </div>
      </div>

      {/* Customer Info */}
      <div className="p-5 space-y-6">
        <div className="space-y-4">
          <h3 className="text-[11px] font-bold text-text-secondary uppercase tracking-widest">Customer Detail</h3>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-[#e5e7eb] flex items-center justify-center text-text-secondary font-bold text-sm">
              {ticket.customerName.charAt(0)}{ticket.customerName.split(' ')[1]?.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-bold text-text-primary">{ticket.customerName}</p>
              <p className="text-[12px] text-text-secondary">{ticket.email}</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center text-[12px]">
              <span className="text-text-secondary">Plan</span>
              <span className="text-text-primary font-bold">{ticket.plan}</span>
            </div>
            <div className="flex justify-between items-center text-[12px]">
              <span className="text-text-secondary">Joined</span>
              <span className="text-text-primary">Feb 2023</span>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-border space-y-3">
          <h3 className="text-[11px] font-bold text-text-secondary uppercase tracking-widest">Suggested KB Articles</h3>
          <div className="space-y-1">
            {['Refund Policy Overview', 'Stripe Integration Guide', 'Billing Cycle FAQ'].map(article => (
              <a key={article} href="#" className="block text-[13px] text-primary hover:underline py-1">
                {article}
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-border space-y-2">
          <h3 className="text-[11px] font-bold text-text-secondary uppercase tracking-widest">Conversation Summary</h3>
          <p className="text-[12px] text-text-secondary leading-relaxed">
            User is reporting a duplicate billing error for Oct. Agent is investigating. System confirms duplicate charge of $299. Action: Refund pending.
          </p>
        </div>
      </div>
    </aside>
  );
}
