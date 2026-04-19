import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Clock, 
  CheckCircle, 
  Zap, 
  MessageSquare,
  ChevronDown
} from 'lucide-react';
import { cn } from '../../lib/utils';

const TIME_SERIES_DATA = [
  { name: 'Mon', tickets: 45, ai: 20 },
  { name: 'Tue', tickets: 52, ai: 25 },
  { name: 'Wed', tickets: 38, ai: 18 },
  { name: 'Thu', tickets: 65, ai: 42 },
  { name: 'Fri', tickets: 48, ai: 30 },
  { name: 'Sat', tickets: 24, ai: 15 },
  { name: 'Sun', tickets: 18, ai: 10 },
];

const CATEGORY_DATA = [
  { name: 'Bug Reports', value: 35, color: '#6366f1' },
  { name: 'Billing', value: 25, color: '#f43f5e' },
  { name: 'Feature Req', value: 20, color: '#10b981' },
  { name: 'General', value: 20, color: '#f59e0b' },
];

const METRICS = [
  { label: 'First Response Time', value: '4m 32s', change: '-12%', positive: true, icon: Clock },
  { label: 'Resolution Rate', value: '94.2%', change: '+2.1%', positive: true, icon: CheckCircle },
  { label: 'AI Resolution %', value: '68%', change: '+15.4%', positive: true, icon: Zap },
  { label: 'CSAT Score', value: '4.8/5', change: '-2.4%', positive: false, icon: Smile },
];

function Smile({ className }: { className?: string }) {
  return <MessageSquare className={className} />;
}

export default function Analytics() {
  return (
    <div className="flex-1 bg-[#FBFBFB] p-8 overflow-y-auto scrollbar-hide">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">Analytics</h1>
            <p className="text-sm text-gray-500 font-medium italic">Performance overview for the last 7 days</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-semibold shadow-sm hover:bg-gray-50 transition-colors">
            Last 7 Days <ChevronDown size={14} />
          </button>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {METRICS.map((metric) => (
            <div key={metric.label} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400">
                  <metric.icon size={20} />
                </div>
                <div className={cn(
                  "flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase",
                  metric.positive ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
                )}>
                  {metric.positive ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                  {metric.change}
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</p>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{metric.label}</p>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Chart */}
          <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
              Ticket Volume
              <span className="text-xs font-medium text-gray-400 normal-case italic">— Inbound vs AI Resolution</span>
            </h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={TIME_SERIES_DATA}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: '#9ca3af' }} 
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: '#9ca3af' }} 
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="tickets" 
                    stroke="#6366f1" 
                    strokeWidth={3} 
                    dot={{ fill: '#6366f1', strokeWidth: 2, r: 4 }} 
                    activeDot={{ r: 6 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="ai" 
                    stroke="#10b981" 
                    strokeWidth={3} 
                    dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pie Chart */}
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-6">Inbound Categories</h3>
            <div className="h-[240px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={CATEGORY_DATA}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {CATEGORY_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3 mt-6">
              {CATEGORY_DATA.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-xs font-medium text-gray-600 italic">{item.name}</span>
                  </div>
                  <span className="text-xs font-bold text-gray-900">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
