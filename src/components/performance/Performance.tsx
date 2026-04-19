import React from 'react';
import { 
  Users, 
  MessageSquare, 
  Timer, 
  Zap, 
  Star,
  CheckCircle2,
  MoreHorizontal
} from 'lucide-react';
import { cn } from '../../lib/utils';

const AGENTS = [
  { name: 'Nidhi Gupta Support', resolved: 142, time: '3m 12s', aiUsage: '82%', rating: 4.9, avatar: 'NG' },
  { name: 'Sarah Jenkins', resolved: 118, time: '5m 45s', aiUsage: '45%', rating: 4.8, avatar: 'SJ' },
  { name: 'Alex Rivera', resolved: 94, time: '7m 20s', aiUsage: '38%', rating: 4.7, avatar: 'AR' },
  { name: 'Marcus Thorne', resolved: 82, time: '6m 10s', aiUsage: '52%', rating: 4.9, avatar: 'MT' },
];

export default function Performance() {
  return (
    <div className="flex-1 bg-[#FBFBFB] p-8 overflow-y-auto scrollbar-hide">
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Agent Performance</h1>
          <p className="text-sm text-gray-500 font-medium italic">Track resolution times, customer ratings, and AI adoption across the team</p>
        </div>

        {/* Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-primary p-6 rounded-3xl text-white shadow-xl shadow-primary/20 relative overflow-hidden">
            <Zap className="absolute -right-4 -bottom-4 w-32 h-32 text-white/10" />
            <div className="relative z-10">
              <p className="text-xs font-bold text-white/70 uppercase tracking-widest mb-1">Top Performer</p>
              <h3 className="text-2xl font-bold mb-4 italic">Nidhi Gupta Support</h3>
              <div className="flex items-center gap-6">
                 <div>
                    <p className="text-2xl font-bold">142</p>
                    <p className="text-[10px] font-bold text-white/70 uppercase">Resolved</p>
                 </div>
                 <div>
                    <p className="text-2xl font-bold">3m</p>
                    <p className="text-[10px] font-bold text-white/70 uppercase">Avg Time</p>
                 </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-2">
              <Star className="text-amber-400 fill-current" size={20} />
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Team Success Rate</p>
            </div>
            <p className="text-3xl font-bold text-gray-900">98.4%</p>
            <p className="text-xs text-emerald-600 font-bold italic mt-1">+2.4% from last week</p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-2">
              <Timer className="text-indigo-400" size={20} />
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Collective Efficiency</p>
            </div>
            <p className="text-3xl font-bold text-gray-900">4.2m</p>
          </div>
        </div>

        {/* Agents Table */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-bold text-gray-900">Active Agents</h3>
            <button className="text-gray-400 hover:text-gray-600">
               <MoreHorizontal size={20} />
            </button>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50">
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Agent</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider text-center">Tickets Resolved</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider text-center">Avg Response Time</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider text-center">AI Usage %</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider text-center">Performance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {AGENTS.map((agent) => (
                <tr key={agent.name} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-gray-500 font-bold text-xs ring-1 ring-gray-200">
                        {agent.avatar}
                      </div>
                      <span className="font-bold text-sm text-gray-900 italic">{agent.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center font-bold text-sm text-gray-700">{agent.resolved}</td>
                  <td className="px-6 py-4 text-center font-bold text-sm text-gray-700">{agent.time}</td>
                  <td className="px-6 py-4 text-center flex items-center justify-center">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden shrink-0">
                         <div className="h-full bg-primary" style={{ width: agent.aiUsage }} />
                      </div>
                      <span className="text-[10px] font-bold text-primary">{agent.aiUsage}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} className={i < Math.floor(agent.rating) ? "text-amber-400 fill-current" : "text-gray-200"} />
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
