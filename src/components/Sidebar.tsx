import React from 'react';
import { 
  LayoutDashboard, 
  Mic2, 
  Database, 
  FileSpreadsheet, 
  MessageSquare, 
  BarChart3, 
  Share2, 
  Rocket, 
  Settings,
  Menu,
  ChevronLeft
} from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'voice-agents', label: 'Voice Agents', icon: Mic2 },
  { id: 'knowledge-base', label: 'Knowledge Base', icon: Database },
  { id: 'uploads', label: 'Excel Uploads', icon: FileSpreadsheet },
  { id: 'conversations', label: 'Conversations', icon: MessageSquare },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'integrations', label: 'Integrations', icon: Share2 },
  { id: 'deployments', label: 'Deployments', icon: Rocket },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ activeTab, setActiveTab, isCollapsed, setIsCollapsed }: SidebarProps) {
  return (
    <aside className={cn(
      "h-screen border-r border-[#EBEBE9] bg-[#F1F1EF] transition-all duration-300 flex flex-col p-5 gap-6",
      isCollapsed ? "w-16" : "w-64"
    )}>
      <div className="flex items-center justify-between">
        {!isCollapsed && (
          <div className="flex items-center gap-2 px-2">
            <div className="w-6 h-6 bg-black rounded-md flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full" />
            </div>
            <span className="font-semibold tracking-tight text-[#37352F]">Voice BI</span>
          </div>
        )}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 hover:bg-[#E8E8E6] rounded-md transition-colors text-[#6A6965]"
        >
          {isCollapsed ? <Menu size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      <nav className="flex-1 flex flex-col gap-1 px-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-2 py-1.5 rounded-md transition-all text-sm font-medium cursor-pointer",
              activeTab === item.id 
                ? "bg-[#E8E8E6] text-[#37352F]" 
                : "text-[#6A6965] hover:bg-[#E8E8E6] hover:text-[#37352F]"
            )}
          >
            <item.icon size={16} className={cn(
              activeTab === item.id ? "text-[#37352F]" : "text-[#6A6965]"
            )} />
            {!isCollapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="border-t border-[#EBEBE9] pt-4 px-1">
        {!isCollapsed && (
          <div className="flex flex-col gap-3">
            <div className="text-[10px] font-bold text-[#A1A09A] uppercase tracking-wider mb-1 px-2">Infrastructure</div>
            <div className="flex items-center gap-2 px-2">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full shadow-[0_0_5px_rgba(34,197,94,0.5)]" />
              <span className="text-xs text-[#6A6965]">LLM Engine Active</span>
            </div>
            <div className="flex items-center gap-2 px-2">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full shadow-[0_0_5px_rgba(34,197,94,0.5)]" />
              <span className="text-xs text-[#6A6965]">RAG Pipeline Ready</span>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
