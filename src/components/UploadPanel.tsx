import React, { useState } from 'react';
import { 
  FileSpreadsheet, 
  Upload, 
  CheckCircle2, 
  Loader2, 
  Database, 
  Network, 
  Zap,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export default function UploadPanel() {
  const [status, setStatus] = useState<'idle' | 'uploading' | 'parsing' | 'indexing' | 'complete'>('idle');
  const [progress, setProgress] = useState(0);

  const startUpload = () => {
    setStatus('uploading');
    let p = 0;
    const interval = setInterval(() => {
      p += 5;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setStatus('parsing');
        setTimeout(() => {
          setStatus('indexing');
          setTimeout(() => setStatus('complete'), 2000);
        }, 1500);
      }
    }, 100);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#37352F]">Excel to Intelligence</h1>
          <p className="text-[#6A6965] text-sm mt-1">Transform business data into conversational maps.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upload Zone */}
        <div className={cn(
          "bg-white border border-[#EBEBE9] rounded-xl p-12 transition-all flex flex-col items-center justify-center text-center shadow-sm",
          status === 'idle' ? "hover:bg-[#F9F9F8] cursor-pointer" : "bg-[#F9F9F8]"
        )}>
          {status === 'idle' && (
            <>
              <div className="w-12 h-12 bg-[#F1F1EF] rounded-lg flex items-center justify-center mb-4">
                <FileSpreadsheet className="text-[#A1A09A]" size={24} />
              </div>
              <h3 className="text-sm font-bold text-[#37352F]">Drop CSV or Excel</h3>
              <p className="text-[#A1A09A] text-xs mt-2 mb-8 max-w-[200px]">Sync with RAG Pipeline automated indexing.</p>
              <button 
                onClick={startUpload}
                className="bg-[#37352F] text-white px-6 py-2 rounded-md text-xs font-bold hover:bg-black transition-all shadow-sm"
              >
                Upload File
              </button>
            </>
          )}

          {status !== 'idle' && status !== 'complete' && (
            <div className="w-full max-w-xs transition-all">
              <div className="w-12 h-12 bg-[#37352F] rounded-lg flex items-center justify-center mx-auto mb-6">
                {status === 'uploading' ? <Loader2 className="text-white animate-spin" size={24} /> : <Zap className="text-white" size={24} />}
              </div>
              <h3 className="text-sm font-bold text-[#37352F] uppercase tracking-widest">{status}...</h3>
              <p className="text-[#A1A09A] text-[10px] uppercase font-bold mt-2 mb-8 tracking-wider">
                {status === 'uploading' && `Syncing: ${progress}%`}
                {status === 'parsing' && "Extracting Entities..."}
                {status === 'indexing' && "Building Vector Map..."}
              </p>
              <div className="w-full h-1 bg-[#EBEBE9] rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: status === 'uploading' ? `${progress}%` : status === 'parsing' ? '70%' : '100%' }}
                  className="h-full bg-[#37352F]"
                />
              </div>
            </div>
          )}

          {status === 'complete' && (
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
              <div className="w-12 h-12 bg-green-50 text-green-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={24} />
              </div>
              <h3 className="text-sm font-bold text-[#37352F]">Pipeline Synced</h3>
              <p className="text-[#6A6965] text-xs mt-2 mb-8">Metadata successfully mapped to vector space.</p>
              <button 
                onClick={() => setStatus('idle')}
                className="text-[10px] font-bold text-[#37352F] border-b border-[#37352F] pb-0.5 hover:opacity-70 transition-all uppercase tracking-widest"
              >
                Upload Another
              </button>
            </motion.div>
          )}
        </div>

        {/* Intelligence Visualization */}
        <div className="bg-white border border-[#EBEBE9] rounded-xl p-8 text-[#37352F] flex flex-col relative overflow-hidden shadow-sm">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#A1A09A] mb-8 flex items-center gap-2">
            <Network size={14} /> Knowledge Graph Status
          </h3>
          
          <div className="flex-1 relative">
            {/* Simple simulated nodes and connections */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ 
                  opacity: status === 'indexing' || status === 'complete' ? 1 : 0.2,
                  scale: status === 'indexing' ? [1, 1.05, 1] : 1
                }}
                className={cn(
                  "absolute px-3 py-1 bg-[#F1F1EF] border border-[#EBEBE9] rounded text-[10px] font-bold text-[#6A6965] flex items-center gap-2",
                  i === 0 && "top-0 left-0",
                  i === 1 && "top-20 left-40",
                  i === 2 && "top-40 left-10",
                  i === 3 && "top-10 right-10",
                  i === 4 && "bottom-10 left-20",
                  i === 5 && "bottom-5 right-5"
                )}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[#37352F]" />
                {['Inventory', 'Pricing', 'Sizes', 'Locations', 'Category', 'Stock'][i]}
              </motion.div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-[#F1F1EF] flex items-center justify-between">
            <div>
              <p className="text-[9px] text-[#A1A09A] uppercase font-bold tracking-wider">Indexed Content</p>
              <p className="text-xs font-semibold mt-1">Cross-lingual Map 2.1</p>
            </div>
            <div className="flex items-center gap-1 text-[#A1A09A]">
              <span className="text-[9px] font-bold uppercase">Ready</span>
              <ArrowRight size={14} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
