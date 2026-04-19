import React from 'react';
import { Search, Filter, Clock, MoreHorizontal, User } from 'lucide-react';
import { Ticket, TicketStatus } from '../../types';
import { cn } from '../../lib/utils';

interface TicketListProps {
  tickets: Ticket[];
  selectedTicketId: string | null;
  onSelectTicket: (id: string) => void;
  filter: TicketStatus | 'all';
  setFilter: (filter: TicketStatus | 'all') => void;
}

export default function TicketList({ 
  tickets, 
  selectedTicketId, 
  onSelectTicket, 
  filter, 
  setFilter 
}: TicketListProps) {
  const filteredTickets = filter === 'all' 
    ? tickets 
    : tickets.filter(t => t.status === filter);

  return (
    <div id="ticket-sidebar" className="w-[280px] h-full border-r border-border bg-bg-sidebar flex flex-col">
      <div className="p-4 border-b border-border space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold tracking-tight text-text-primary">Inbox</h2>
          <button className="text-text-secondary hover:text-text-primary">
            <MoreHorizontal size={20} />
          </button>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={16} />
          <input 
            type="text" 
            placeholder="Search tickets..." 
            className="w-full bg-[#f3f4f6] border-none rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none"
          />
        </div>

        <div className="flex items-center gap-3 border-b border-border">
          {(['all', 'open', 'pending', 'resolved'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f === 'open' ? 'open' : f)}
              className={cn(
                "pb-1 text-xs font-medium transition-all border-b-2",
                filter === f 
                  ? "border-primary text-primary" 
                  : "border-transparent text-text-secondary hover:text-text-primary"
              )}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)} {f === 'open' ? '(24)' : ''}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto divide-y divide-border">
        {filteredTickets.map((ticket) => (
          <button
            key={ticket.id}
            onClick={() => onSelectTicket(ticket.id)}
            className={cn(
              "w-full p-4 text-left transition-all hover:bg-[#f9fafb] group relative border-l-3 border-transparent",
              selectedTicketId === ticket.id && "bg-primary-light border-primary"
            )}
          >
            <div className="flex justify-between items-start mb-1">
              <span className="font-semibold text-sm text-text-primary truncate pr-2">
                {ticket.customerName}
              </span>
              <span className="text-[11px] text-text-secondary shrink-0 font-medium">
                {ticket.timestamp === '10:24 AM' ? '12m ago' : ticket.timestamp}
              </span>
            </div>
            
            <p className="text-[13px] text-text-secondary truncate mb-2">
              {ticket.lastMessage}
            </p>

            <div className="flex items-center gap-2">
              <div className={cn(
                "w-2 h-2 rounded-full",
                ticket.priority === 'urgent' ? "bg-[#ef4444]" : 
                ticket.priority === 'high' ? "bg-amber-500" : "bg-[#10b981]"
              )} />
              {ticket.tags.map(tag => (
                <span key={tag.id} className={cn(
                  "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                  tag.label === 'urgent' ? "bg-[#fee2e2] text-[#b91c1c]" : "bg-[#e5e7eb] text-text-secondary"
                )}>
                  {tag.label}
                </span>
              ))}
            </div>
          </button>
        ))}
        {filteredTickets.length === 0 && (
          <div className="p-8 text-center space-y-2">
            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mx-auto">
              <Clock className="text-gray-300" size={24} />
            </div>
            <p className="text-sm text-gray-500 font-medium">No tickets found</p>
          </div>
        )}
      </div>
    </div>
  );
}
