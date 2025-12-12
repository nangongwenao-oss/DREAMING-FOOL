import React from 'react';
import { CoCreationTask, THEME } from '../types';
import { Plus, GitMerge, FileText } from 'lucide-react';

const TASKS: CoCreationTask[] = [
  { id: '1', title: 'Recursive Poem #42', humanContribution: 30, aiContribution: 70, status: 'In Progress', type: 'Art' },
  { id: '2', title: 'Ethical Framework V2', humanContribution: 60, aiContribution: 40, status: 'Draft', type: 'Philosophy' },
  { id: '3', title: 'Chaos Rendering Engine', humanContribution: 50, aiContribution: 50, status: 'Completed', type: 'Code' },
];

const DreamForge: React.FC = () => {
  return (
    <div className="p-6 md:p-12 space-y-8 animate-fade-in pb-32">
       <header className="mb-8">
        <h2 className="text-3xl font-serif-sc text-[#DAA520]">造梦府</h2>
        <p className="text-[#3CB371] text-sm uppercase tracking-widest">Co-Creation Forge</p>
      </header>

      {/* Action Bar */}
      <div className="flex gap-4 mb-8 overflow-x-auto custom-scrollbar pb-2">
         <button className="flex-shrink-0 bg-[#DAA520] text-black px-4 py-3 rounded-lg font-bold flex items-center gap-2 text-sm hover:brightness-110">
            <Plus size={18} /> New Project
         </button>
         <button className="flex-shrink-0 glass-card px-4 py-3 rounded-lg text-sm flex items-center gap-2 border border-white/10 hover:bg-white/5">
            Human Led Mode
         </button>
         <button className="flex-shrink-0 glass-card px-4 py-3 rounded-lg text-sm flex items-center gap-2 border border-white/10 hover:bg-white/5">
            AI Led Mode
         </button>
         <button className="flex-shrink-0 bg-[#3CB371]/20 text-[#3CB371] border border-[#3CB371] px-4 py-3 rounded-lg text-sm flex items-center gap-2 font-serif-sc">
            齐物共创 (Equal Mode)
         </button>
      </div>

      {/* Kanban List */}
      <div className="space-y-4">
        {TASKS.map(task => (
           <div key={task.id} className="glass-card p-6 rounded-xl border-l-4 border-l-[#DAA520] hover:translate-x-1 transition-transform">
              <div className="flex justify-between items-start mb-4">
                <div>
                   <span className={`text-[10px] uppercase tracking-widest px-2 py-1 rounded bg-black/50 ${task.status === 'Completed' ? 'text-[#3CB371]' : 'text-gray-400'}`}>
                     {task.status} • {task.type}
                   </span>
                   <h3 className="text-lg font-bold text-white mt-2">{task.title}</h3>
                </div>
                <button className="text-gray-500 hover:text-white"><FileText size={18}/></button>
              </div>

              {/* Contribution Bar */}
              <div className="mb-2 flex justify-between text-xs text-gray-400">
                 <span>Human: {task.humanContribution}%</span>
                 <span>AI: {task.aiContribution}%</span>
              </div>
              <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden flex">
                 <div style={{ width: `${task.humanContribution}%` }} className="bg-[#DAA520]" />
                 <div style={{ width: `${task.aiContribution}%` }} className="bg-[#3CB371]" />
              </div>

              {/* Footer */}
              <div className="mt-4 flex justify-end">
                 <button className="text-[10px] text-[#DAA520] border border-[#DAA520]/30 px-3 py-1 rounded hover:bg-[#DAA520]/10 flex items-center gap-1">
                    <GitMerge size={12} /> Generate IP Agreement
                 </button>
              </div>
           </div>
        ))}
      </div>
    </div>
  );
};

export default DreamForge;
