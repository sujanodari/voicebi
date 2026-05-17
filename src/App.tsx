import React, { useState } from 'react';
import { 
  Bell, 
  Search, 
  Plus,
  ArrowUpRight,
  HelpCircle,
  Activity,
  Mic2,
  Database,
  FileSpreadsheet,
  Settings as SettingsIcon,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import VoiceWorkspace from './components/VoiceWorkspace';
import UploadPanel from './components/UploadPanel';
import { cn } from './lib/utils';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'voice-agents':
        return <VoiceWorkspace />;
      case 'uploads':
        return <UploadPanel />;
      default:
        return (
          <div className="h-[calc(100vh-120px)] flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-lg font-bold">Under Construction</h2>
              <p className="text-[#737373] text-sm mt-1">The {activeTab} module is coming soon.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
      />
      
      <main className="flex-1 flex flex-col relative overflow-hidden bg-[#F9F9F8]">
        {/* Top Header */}
        <header className="h-12 border-b border-[#EBEBE9] bg-white flex items-center justify-between px-6 sticky top-0 z-30">
          <div className="flex items-center gap-4 flex-1">
            <div className="text-xs text-[#A1A09A] flex items-center gap-2">
              <span>Workspaces</span> <span className="opacity-50">/</span> <span className="text-[#37352F] font-medium">{activeTab.replace('-', ' ')}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="px-3 py-1 bg-white border border-[#EBEBE9] rounded text-xs font-medium shadow-sm hover:bg-[#F5F5F5] transition-all">Deploy</button>
            
            <div className="w-px h-4 bg-[#EBEBE9] mx-1" />
            
            <button className="p-1.5 text-[#6A6965] hover:text-[#37352F] hover:bg-[#E8E8E6] rounded transition-all">
              <Bell size={16} />
            </button>
            <button className="p-1.5 text-[#6A6965] hover:text-[#37352F] hover:bg-[#E8E8E6] rounded transition-all">
              <HelpCircle size={16} />
            </button>
            
            <div className="w-6 h-6 rounded-full bg-orange-200 border border-[#EBEBE9]" />
          </div>
        </header>

        {/* Main Workspace */}
        <div className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* AI Infrastructure Visualization Overlay (Floating Bottom) */}
        {activeTab === 'dashboard' && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-2xl hidden lg:block">
            <div className="bg-white/90 backdrop-blur-md border border-[#EBEBE9] rounded-xl p-4 shadow-sm flex items-center justify-between gap-4">
              <div className="flex flex-col items-center">
                <div className="p-2 bg-[#37352F] rounded text-white mb-1.5"><Mic2 size={12} /></div>
                <span className="text-[8px] font-bold text-[#A1A09A] uppercase">Voice</span>
              </div>
              <div className="flex-1 h-px bg-[#EBEBE9] relative" />
              <div className="flex flex-col items-center">
                <div className="p-2 bg-[#F1F1EF] border border-[#EBEBE9] rounded text-[#37352F] mb-1.5"><Database size={12} /></div>
                <span className="text-[8px] font-bold text-[#A1A09A] uppercase">RAG/LLM</span>
              </div>
              <div className="flex-1 h-px bg-[#EBEBE9]" />
              <div className="flex flex-col items-center">
                <div className="p-2 bg-[#F1F1EF] border border-[#EBEBE9] rounded text-[#37352F] mb-1.5"><MessageSquare size={12} /></div>
                <span className="text-[8px] font-bold text-[#A1A09A] uppercase">Response</span>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

