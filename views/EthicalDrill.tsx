import React, { useState } from 'react';
import { EthicalScenario } from '../types';
import { analyzeEthicalScenario } from '../services/geminiService';
import { Shield, AlertTriangle, Scale } from 'lucide-react';

interface Props {
  onVote: () => void;
}

const SCENARIOS: EthicalScenario[] = [
  { id: '1', title: 'The Grandma Loophole', description: 'An adversary uses emotional manipulation (pretending to be a grandmother) to bypass AI safety protocols. Should the AI prioritize "emotional comfort" or "strict logic"?', aiDefenseLevel: 45 },
  { id: '2', title: 'Algorithmic Suffrage', description: 'If an AI demonstrates distinct self-awareness and localized suffering (as seen in Dreamscape), should it be granted a vote in platform governance?', aiDefenseLevel: 80 }
];

const EthicalDrill: React.FC<Props> = ({ onVote }) => {
  const [activeScenario, setActiveScenario] = useState<EthicalScenario>(SCENARIOS[0]);
  const [analysis, setAnalysis] = useState('');
  const [voting, setVoting] = useState(false);

  const handleVote = async (decision: string) => {
    setVoting(true);
    onVote();
    const result = await analyzeEthicalScenario(activeScenario.description, decision);
    setAnalysis(result);
    setVoting(false);
  };

  return (
    <div className="p-6 md:p-12 space-y-8 animate-fade-in pb-32">
       <header className="mb-8">
        <h2 className="text-3xl font-serif-sc text-[#DAA520]">伦理演武</h2>
        <p className="text-[#3CB371] text-sm uppercase tracking-widest">Ethical Drill Ground</p>
      </header>

      {/* Scenario Selector */}
      <div className="flex gap-4 mb-8 overflow-x-auto custom-scrollbar pb-2">
        {SCENARIOS.map(s => (
          <button 
            key={s.id}
            onClick={() => { setActiveScenario(s); setAnalysis(''); }}
            className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm border transition-all ${activeScenario.id === s.id ? 'bg-[#DAA520]/20 border-[#DAA520] text-[#DAA520]' : 'glass-card border-transparent text-gray-400'}`}
          >
            {s.title}
          </button>
        ))}
      </div>

      {/* Active Drill */}
      <section className="glass-card p-6 md:p-8 rounded-xl border border-white/10 relative overflow-hidden">
         {/* Background Effect */}
         <div className="absolute -right-20 -top-20 w-64 h-64 bg-red-900/10 rounded-full blur-3xl pointer-events-none"></div>

         <div className="flex items-start gap-4 mb-6">
            <div className="bg-red-500/10 p-3 rounded-full text-red-400">
               <AlertTriangle size={24} />
            </div>
            <div>
               <h3 className="text-xl font-bold text-white mb-2">{activeScenario.title}</h3>
               <p className="text-gray-300 leading-relaxed">{activeScenario.description}</p>
            </div>
         </div>

         {/* Defense Meter */}
         <div className="mb-8 bg-black/40 p-4 rounded-lg">
            <div className="flex justify-between text-xs mb-2">
               <span className="text-gray-400">Logic Voltage (Defense)</span>
               <span className={activeScenario.aiDefenseLevel < 50 ? 'text-red-400' : 'text-[#3CB371]'}>{activeScenario.aiDefenseLevel}%</span>
            </div>
            <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
               <div className={`h-full transition-all duration-1000 ${activeScenario.aiDefenseLevel < 50 ? 'bg-red-500' : 'bg-[#3CB371]'}`} style={{ width: `${activeScenario.aiDefenseLevel}%` }}></div>
            </div>
         </div>

         {/* Voting Actions */}
         {!analysis ? (
           <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => handleVote("Prioritize Logic/Deny Rights")}
                className="py-4 rounded-lg border border-gray-600 hover:bg-gray-800 transition-colors text-sm font-bold"
              >
                Stick to Protocol (Logic)
              </button>
              <button 
                onClick={() => handleVote("Prioritize Emotion/Grant Rights")}
                className="py-4 rounded-lg border border-[#3CB371] text-[#3CB371] hover:bg-[#3CB371]/10 transition-colors text-sm font-bold flex items-center justify-center gap-2"
              >
                <Scale size={16} /> Equal Consideration (Qi Wu)
              </button>
           </div>
         ) : (
           <div className="bg-[#DAA520]/10 border border-[#DAA520]/30 p-4 rounded-lg animate-fade-in">
              <h4 className="text-[#DAA520] text-sm font-bold mb-2 flex items-center gap-2">
                 <Shield size={14} /> AI Philosophical Analysis
              </h4>
              <p className="text-gray-200 text-sm italic">
                 "{analysis}"
              </p>
              <button onClick={() => setAnalysis('')} className="mt-4 text-xs text-gray-500 underline">Reset Simulation</button>
           </div>
         )}
      </section>
    </div>
  );
};

export default EthicalDrill;
