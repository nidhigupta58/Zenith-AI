import React, { useState, useRef, useEffect } from 'react';
import { Send, Plus, Sparkles, Wand2, RefreshCw, Check, Edit2 } from 'lucide-react';
import { Message, Ticket } from '../../types';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { geminiService } from '../../services/geminiService';

interface ChatViewProps {
  ticket: Ticket;
  messages: Message[];
  onSendMessage: (text: string, role: 'agent'|'ai') => void;
}

export default function ChatView({ ticket, messages, onSendMessage }: ChatViewProps) {
  const [inputText, setInputText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, aiSuggestion]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    onSendMessage(inputText, 'agent');
    setInputText('');
    setAiSuggestion(null);
  };

  const handleGenerateAi = async () => {
    setIsGenerating(true);
    const lastCustomerMessage = [...messages].reverse().find(m => m.role === 'customer')?.text || "";
    const reply = await geminiService.generateReply(lastCustomerMessage, "This is Zenit support. Help the customer with technical issues.");
    setAiSuggestion(reply);
    setIsGenerating(false);
  };

  return (
    <div id="chat-view" className="flex-1 flex flex-col bg-white overflow-hidden">
      {/* Header */}
      <div className="h-[56px] px-6 border-b border-border flex items-center justify-between shrink-0 bg-white">
        <div>
          <h2 className="text-base font-semibold text-text-primary">Billing discrepancy issue</h2>
          <p className="text-[12px] text-text-secondary font-medium uppercase tracking-tight">Ticket #8842 &bull; {ticket.plan} Plan</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-3 py-1.5 text-[12px] font-medium border border-border bg-white text-text-primary rounded-lg hover:bg-gray-50 transition-colors">
            Assign to me
          </button>
        </div>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-4 scroll-smooth"
      >
        {messages.map((msg) => (
          <div 
            key={msg.id}
            className={cn(
              "p-3 px-4 rounded-xl text-sm leading-relaxed max-w-[80%]",
              msg.role === 'agent' 
                ? "bg-primary text-white self-end rounded-br-[2px]" 
                : "bg-[#f3f4f6] text-text-primary self-start rounded-bl-[2px]"
            )}
          >
            {msg.text}
          </div>
        ))}

        <AnimatePresence>
          {aiSuggestion && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="ai-suggestion-card bg-[#f0f7ff] border border-[#bfdbfe] rounded-[12px] p-4 space-y-3 mt-3"
            >
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-primary uppercase tracking-widest">
                <span>✨ AI SUGGESTED REPLY</span>
              </div>
              <p className="text-sm text-[#1e40af] leading-relaxed">
                "{aiSuggestion}"
              </p>
              <div className="flex items-center gap-2 pt-2">
                <button 
                  onClick={() => {
                    onSendMessage(aiSuggestion, 'ai');
                    setAiSuggestion(null);
                  }}
                  className="px-3 py-1.5 bg-primary text-white rounded-lg text-xs font-medium hover:opacity-90 transition-all"
                >
                  Accept & Send
                </button>
                <button 
                  onClick={() => {
                    setInputText(aiSuggestion);
                    setAiSuggestion(null);
                  }}
                  className="px-3 py-1.5 border border-border bg-white text-text-primary rounded-lg text-xs font-medium hover:bg-gray-50 transition-all"
                >
                  Edit
                </button>
                <button 
                  onClick={handleGenerateAi}
                  className="px-3 py-1.5 border border-border bg-white text-text-primary rounded-lg text-xs font-medium hover:bg-gray-50 transition-all"
                >
                  Regenerate
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input */}
      <div className="p-6 border-t border-border bg-white">
        <div className="bg-[#f9fafb] border border-border rounded-lg p-3 flex items-center gap-3">
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Type a message..."
            className="flex-1 bg-transparent border-none focus:ring-0 text-[13px] text-text-primary py-1 outline-none resize-none"
            rows={1}
          />
          <div className="flex items-center gap-2 shrink-0">
             {!aiSuggestion && (
                <button 
                  onClick={handleGenerateAi}
                  disabled={isGenerating}
                  className="p-1.5 text-primary hover:bg-primary/5 rounded transition-all"
                  title="AI Suggestion"
                >
                  <Sparkles size={18} className={isGenerating ? "animate-spin" : ""} />
                </button>
             )}
             <button className="p-1.5 text-text-secondary hover:text-text-primary transition-colors">
                <Plus size={18} />
             </button>
             <button 
               onClick={handleSend}
               disabled={!inputText.trim()}
               className="px-4 py-1.5 bg-primary text-white rounded-md text-xs font-medium hover:opacity-90 transition-all disabled:opacity-50"
             >
               Send
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
