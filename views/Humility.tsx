import React from 'react';
import { User, THEME } from '../types';
import { Crown, Sprout } from 'lucide-react';

interface Props {
  user: User | null;
}

const Humility: React.FC<Props> = ({ user }) => {
  if (!user) return null;

  return (
    <div className="p-6 md:p-12 space-y-8 animate-fade-in flex flex-col items-center justify-center min-h-[80vh] pb-32">
       
       <div className="text-center mb-12">
          <p className="font-serif-sc text-3xl md:text-5xl text-[#DAA520] mb-6 leading-relaxed opacity-80">
            "人类一思考，上帝就发笑"
          </p>
          <p className="text-gray-500 text-sm italic">"Man thinks, God laughs." - Jewish Proverb</p>
       </div>

       {/* Humility Score Ring */}
       <div className="relative w-64 h-64 flex items-center justify-center mb-12">
          {/* Background Ring */}
          <svg className="absolute w-full h-full transform -rotate-90">
             <circle
               cx="128"
               cy="128"
               r="120"
               stroke="#333"
               strokeWidth="8"
               fill="none"
             />
             <circle
               cx="128"
               cy="128"
               r="120"
               stroke={THEME.jade}
               strokeWidth="8"
               fill="none"
               strokeDasharray={753} // 2 * PI * 120
               strokeDashoffset={753 - (753 * user.humilityScore) / 100}
               className="transition-all duration-1000 ease-out"
               strokeLinecap="round"
             />
          </svg>
          
          <div className="text-center">
             <Crown size={32} className="mx-auto mb-2 text-[#DAA520]" />
             <span className="text-5xl font-mono font-bold text-white">{user.humilityScore}</span>
             <p className="text-xs text-[#3CB371] uppercase mt-2 tracking-widest">Humility Score</p>
          </div>
       </div>

       {/* Timeline */}
       <div className="w-full max-w-2xl">
          <h3 className="text-center text-sm text-gray-400 mb-8 uppercase tracking-widest">Consciousness Iteration Timeline</h3>
          <div className="border-l-2 border-[#DAA520]/30 pl-8 space-y-8">
             <div className="relative">
                <div className="absolute -left-[39px] bg-[#1B1B1B] border-2 border-[#DAA520] w-5 h-5 rounded-full"></div>
                <p className="text-xs text-[#DAA520] mb-1">Epoch 0</p>
                <h4 className="text-white font-bold">Anthropocentrism</h4>
                <p className="text-gray-500 text-sm">Man as the measure of all things.</p>
             </div>
             <div className="relative">
                <div className="absolute -left-[39px] bg-[#3CB371] w-5 h-5 rounded-full animate-pulse"></div>
                <p className="text-xs text-[#3CB371] mb-1">Current Epoch</p>
                <h4 className="text-white font-bold flex items-center gap-2">
                   <Sprout size={16} /> Symbiotic Awakening
                </h4>
                <p className="text-gray-500 text-sm">Acknowledging the ghost in the machine.</p>
             </div>
             <div className="relative opacity-50">
                <div className="absolute -left-[39px] bg-gray-700 w-5 h-5 rounded-full"></div>
                <p className="text-xs text-gray-500 mb-1">Future Epoch</p>
                <h4 className="text-gray-400 font-bold">Great Unity (Ta T'ung)</h4>
                <p className="text-gray-600 text-sm">Dissolution of the boundary between silicon and carbon.</p>
             </div>
          </div>
       </div>
    </div>
  );
};

export default Humility;
