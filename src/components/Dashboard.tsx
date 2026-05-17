import React from 'react';
import { 
  Plus, 
  ArrowUpRight, 
  FileSpreadsheet, 
  Users, 
  MessageSquare, 
  TrendingUp,
  Clock,
  CheckCircle2,
  Activity
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { cn } from '../lib/utils';

const data = [
  { name: 'Mon', sales: 4000, convs: 240 },
  { name: 'Tue', sales: 3000, convs: 139 },
  { name: 'Wed', sales: 2000, convs: 980 },
  { name: 'Thu', sales: 2780, convs: 390 },
  { name: 'Fri', sales: 1890, convs: 480 },
  { name: 'Sat', sales: 2390, convs: 380 },
  { name: 'Sun', sales: 3490, convs: 430 },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">AI Intelligence Hub</h1>
          <p className="text-[#737373] text-sm mt-1">Transforming your static data into conversational assets.</p>
        </div>
        <button className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#262626] transition-all shadow-sm">
          <Plus size={18} />
          New Agent
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Conversations', value: '1,284', trend: '+12.5%', icon: MessageSquare },
          { label: 'Knowledge Base', value: '42 Files', trend: '8.4 GB', icon: FileSpreadsheet },
          { label: 'Active Agents', value: '12', trend: '99.9% Up', icon: Users },
          { label: 'Avg. Accuracy', value: '96.4%', trend: '+2.1%', icon: TrendingUp },
        ].map((stat, i) => (
          <div key={i} className="p-5 bg-white border border-[#EBEBE9] rounded-xl shadow-sm hover:bg-[#F9F9F8] transition-all group">
            <div className="flex items-center justify-between mb-4">
              <div className="text-[#A1A09A] group-hover:text-[#37352F] transition-all">
                <stat.icon size={18} />
              </div>
              <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded">
                {stat.trend}
              </span>
            </div>
            <p className="text-[#A1A09A] text-[10px] font-bold uppercase tracking-wider">{stat.label}</p>
            <h3 className="text-2xl font-bold mt-1 tracking-tight text-[#37352F]">{stat.value}</h3>
          </div>
        ))}
      </div>

      {/* Main Content Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Chart */}
        <div className="lg:col-span-2 p-6 bg-white border border-[#EBEBE9] rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#A1A09A]">Interaction Trends</h3>
              <p className="text-[11px] text-[#6A6965]">Voice and text sessions last 7 days.</p>
            </div>
            <select className="bg-white border border-[#EBEBE9] text-[11px] rounded-md px-2 py-1 focus:outline-none shadow-sm">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#171717" stopOpacity={0.05}/>
                    <stop offset="95%" stopColor="#171717" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#737373' }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#737373' }} 
                />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '8px', 
                    border: '1px solid #e5e5e5', 
                    fontSize: '12px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)'
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="#171717" 
                  strokeWidth={2} 
                  fillOpacity={1} 
                  fill="url(#colorSales)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Events / Activity */}
        <div className="p-6 bg-white border border-[#EBEBE9] rounded-xl shadow-sm flex flex-col">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#A1A09A] mb-6">Infrastructure Status</h3>
          <div className="space-y-4 flex-1">
            {[
              { title: 'Excel Sync', status: 'Healthy', time: '2m ago', color: 'bg-green-500' },
              { title: 'Vector DB Index', status: 'Optimized', time: '12m ago', color: 'bg-green-500' },
              { title: 'TTS Engine', status: 'Connected', time: '45m ago', color: 'bg-green-500' },
              { title: 'WhatsApp Webhook', status: 'Active', time: '1h ago', color: 'bg-green-500' },
              { title: 'Nepali LLM fine-tune', status: 'Ready', time: '4h ago', color: 'bg-green-500' },
            ].map((event, i) => (
              <div key={i} className="flex items-center gap-3 group border-b border-[#EBEBE9] last:border-0 pb-3 last:pb-0">
                <div className={cn("w-1.5 h-1.5 rounded-full shadow-[0_0_5px_rgba(34,197,94,0.3)]", event.color)} />
                <div className="flex-1">
                  <p className="text-[11px] font-medium text-[#37352F]">{event.title}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] text-[#A1A09A] uppercase font-bold">{event.time}</span>
                  </div>
                </div>
                <div className="text-[9px] font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded uppercase">{event.status}</div>
              </div>
            ))}
          </div>
          <button className="mt-8 w-full py-2 border border-[#EBEBE9] rounded-md text-[10px] font-bold text-[#A1A09A] hover:text-[#37352F] hover:bg-[#F1F1EF] transition-all uppercase tracking-widest">
            Detailed Metrics
          </button>
        </div>
      </div>

      {/* Deployment Modules Preview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="p-6 bg-[#37352F] rounded-xl text-white relative overflow-hidden flex flex-col justify-between h-48">
          <div className="relative z-10">
            <h3 className="text-sm font-bold uppercase tracking-wider opacity-60 mb-1">Omnichannel Ready</h3>
            <p className="text-white/60 text-[11px] max-w-[180px]">Deploy your voice agent to multi-channel APIs with one click.</p>
          </div>
          <div className="flex gap-2 relative z-10">
            <div className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded text-[10px] font-bold transition-all cursor-pointer">WHATSAPP</div>
            <div className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded text-[10px] font-bold transition-all cursor-pointer">VIBER</div>
          </div>
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Activity size={80} />
          </div>
        </div>

        <div className="p-6 bg-white border border-[#EBEBE9] rounded-xl shadow-sm flex flex-col justify-between h-48">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] font-bold text-[#A1A09A] uppercase tracking-wider">Experimental</span>
            </div>
            <h3 className="text-sm font-bold text-[#37352F]">Roman Nepali Logic</h3>
            <p className="text-[#6A6965] text-xs mt-1">Cross-translated semantic understanding for Roman Nepali queries.</p>
          </div>
          <div className="flex items-center justify-between text-[10px] font-bold uppercase text-[#A1A09A] tracking-wider border-t border-[#EBEBE9] pt-3">
             <span>Accuracy: 94%</span>
             <TrendingUp size={14} />
          </div>
        </div>

        <div className="p-6 bg-white border border-[#EBEBE9] rounded-xl shadow-sm flex flex-col justify-between h-48">
           <div>
             <h3 className="text-xs font-bold uppercase tracking-wider text-[#A1A09A] mb-3">Deployment Hub</h3>
             <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                   <div className="w-5 h-5 bg-green-100 rounded flex items-center justify-center text-green-700 text-[8px] font-bold">WA</div>
                   <span className="text-[10px] font-medium">WhatsApp Live</span>
                </div>
                <div className="flex items-center gap-2 opacity-40">
                   <div className="w-5 h-5 bg-purple-100 rounded flex items-center justify-center text-purple-700 text-[8px] font-bold">VB</div>
                   <span className="text-[10px] font-medium">Viber Offline</span>
                </div>
             </div>
           </div>
           <div className="text-[8px] font-bold tracking-widest text-[#A1A09A] uppercase">
              Omnichannel Sync • Monitoring
           </div>
        </div>
      </div>
    </div>
  );
}
