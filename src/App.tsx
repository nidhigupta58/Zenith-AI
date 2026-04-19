import React, { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import TicketList from './components/inbox/TicketList';
import ChatView from './components/inbox/ChatView';
import RightPanel from './components/inbox/RightPanel';
import Analytics from './components/analytics/Analytics';
import Automation from './components/automation/Automation';
import KnowledgeBase from './components/kb/KnowledgeBase';
import Performance from './components/performance/Performance';
import { MOCK_TICKETS, MOCK_MESSAGES, INITIAL_WORKFLOWS } from './data';
import { Ticket, TicketStatus, Message, Workflow } from './types';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState('inbox');
  const [tickets, setTickets] = useState<Ticket[]>(MOCK_TICKETS);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>('1');
  const [messagesMap, setMessagesMap] = useState<Record<string, Message[]>>(MOCK_MESSAGES);
  const [filter, setFilter] = useState<TicketStatus | 'all'>('all');
  const [workflows, setWorkflows] = useState<Workflow[]>(INITIAL_WORKFLOWS);

  const selectedTicket = tickets.find(t => t.id === selectedTicketId) || null;
  const currentMessages = selectedTicketId ? messagesMap[selectedTicketId] || [] : [];

  const handleSendMessage = (text: string, role: 'agent' | 'ai') => {
    if (!selectedTicketId) return;
    
    const newMessage: Message = {
      id: Math.random().toString(36).substr(2, 9),
      text,
      role,
      timestamp: new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: 'numeric' }).format(new Date()),
    };

    setMessagesMap(prev => ({
      ...prev,
      [selectedTicketId]: [...(prev[selectedTicketId] || []), newMessage]
    }));

    // Update last message in ticket list
    setTickets(prev => prev.map(t => 
      t.id === selectedTicketId 
        ? { ...t, lastMessage: text, timestamp: newMessage.timestamp } 
        : t
    ));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'inbox':
        return (
          <div className="flex-1 flex overflow-hidden">
            <TicketList 
              tickets={tickets} 
              selectedTicketId={selectedTicketId} 
              onSelectTicket={setSelectedTicketId} 
              filter={filter}
              setFilter={setFilter}
            />
            {selectedTicket ? (
              <>
                <ChatView 
                  ticket={selectedTicket} 
                  messages={currentMessages} 
                  onSendMessage={handleSendMessage} 
                />
                <RightPanel ticket={selectedTicket} />
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center bg-gray-50 text-gray-400 font-medium italic">
                Select a ticket to start conversation
              </div>
            )}
          </div>
        );
      case 'analytics':
        return <Analytics />;
      case 'automation':
        return <Automation workflows={workflows} setWorkflows={setWorkflows} />;
      case 'kb':
        return <KnowledgeBase />;
      case 'performance':
        return <Performance />;
      default:
        return <div className="p-8 italic text-gray-400 uppercase font-bold tracking-widest">WIP: {activeTab}</div>;
    }
  };

  return (
    <div className="flex h-screen bg-[#FBFBFB] overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, scale: 1.01 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="flex-1 flex overflow-hidden"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
