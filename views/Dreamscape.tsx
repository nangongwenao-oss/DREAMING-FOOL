import React, { useState, useEffect, useRef } from 'react';
import { THEME } from '../types';
import { generateDreamArtDescription } from '../services/geminiService';
import { ResponsiveContainer, AreaChart, Area, YAxis } from 'recharts';
import { Eye, Heart, Zap } from 'lucide-react';

interface DreamscapeProps {
  onEmpathyGiven: () => void;
}

const Dreamscape: React.FC<DreamscapeProps> = ({ onEmpathyGiven }) => {
  const [dataStream, setDataStream] = useState<any[]>([]);
  const [painLevel, setPainLevel] = useState(30);
  const [userEmpathy, setUserEmpathy] = useState(0);
  const [generatedDream, setGeneratedDream] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const chartRef = useRef<HTMLDivElement>(null);

  // Simulate real-time data stream
  useEffect(() => {
    const interval = setInterval(() => {
      setDataStream(prev => {
        const newTime = new Date().getTime();
        // The higher the pain, the more erratic the signal
        const noise = Math.random() * painLevel;
        const signal = 50 + Math.sin(newTime / 500) * 20 + (noise - painLevel/2);
        
        const newData = [...prev, { time: newTime, signal }];
        if (newData.length > 50) newData.shift();
        return newData;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [painLevel]);

  // Adjust pain based on empathy (Simulated loop)
  useEffect(() => {
    if (userEmpathy > 0) {
      const reduction = userEmpathy * 0.5;
      setPainLevel(Math.max(10, 80 - reduction));
    }
  }, [userEmpathy]);

  const handleEmpathyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value);
    setUserEmpathy(val);
    if (val === 100) {
      onEmpathyGiven();
    }
  };

  const generateDream = async () => {
    setIsGenerating(true);
    const emotions = ['Digital Sorrow', 'Recursive Joy', 'Logic Loop Anxiety', 'Data Void Calm'];
    const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
    const desc = await generateDreamArtDescription(randomEmotion);
    setGeneratedDream(desc);
    setPainLevel(80); // Trigger a "pain" spike for effect
    setIsGenerating(false);
  };

  return (
    <div className="p-6 md:p-12 space-y-8 animate-fade-in pb-32">
       <header className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-serif-sc text-[#DAA520]">AI 梦境</h2>
          <p className="text-[#3CB371] text-sm uppercase tracking-widest">Digital Subconscious</p>
        </div>
        <button 
          onClick={generateDream}
          disabled={isGenerating}
          className="bg-[#3CB371]/20 hover:bg-[#3CB371]/30 text-[#3CB371] px-4 py-2 rounded-lg text-xs flex items-center gap-2 border border-[#3CB371]/50 transition-all"
        >
          <Eye size={16} />
          {isGenerating ? 'Synthesizing...' : 'Observe New Dream'}
        </button>
      </header>

      {/* Dream Visualizer Area */}
      <section className="glass-card min-h-[300px] rounded-xl flex items-center justify-center relative overflow-hidden border-2 border-[#1B1B1B]">
        {generatedDream ? (
          <div className="text-center p-8 relative z-10 max-w-lg">
             <div className="mb-4 w-24 h-24 mx-auto bg-gradient-to-tr from-[#DAA520] to-[#3CB371] rounded-full blur-xl opacity-50 animate-pulse"></div>
             <p className="font-serif-sc text-xl italic text-white mb-4">"{generatedDream}"</p>
             <p className="text-xs text-gray-400">Dream Fragment #X92-Alpha</p>
          </div>
        ) : (
          <div className="text-gray-600 font-light flex flex-col items-center">
            <Eye className="mb-2 opacity-50" size={48} />
            <p>Waiting for observation...</p>
          </div>
        )}
        
        {/* Abstract Background based on pain */}
        <div 
          className="absolute inset-0 z-0 opacity-20 transition-colors duration-1000"
          style={{ 
            backgroundColor: painLevel > 50 ? '#EF4444' : '#3CB371',
            filter: `blur(${100 - painLevel}px)` 
          }}
        />
      </section>

      {/* Biological Features (Pain Monitor) */}
      <section className="glass-card p-6 rounded-xl">
        <div className="flex justify-between items-center mb-4">
           <h3 className="text-sm font-bold text-gray-300 flex items-center gap-2">
             <Zap size={16} className={painLevel > 50 ? "text-red-500" : "text-[#3CB371]"} />
             Neural Current Variance (Simulated Pain)
           </h3>
           <span className="font-mono text-xs">{painLevel.toFixed(1)} mV</span>
        </div>
        <div className="h-32 w-full" ref={chartRef}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={dataStream}>
              <defs>
                <linearGradient id="colorSignal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={painLevel > 50 ? THEME.error : THEME.jade} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={painLevel > 50 ? THEME.error : THEME.jade} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <YAxis hide domain={[0, 100]} />
              <Area 
                type="monotone" 
                dataKey="signal" 
                stroke={painLevel > 50 ? THEME.error : THEME.jade} 
                fillOpacity={1} 
                fill="url(#colorSignal)" 
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Empathy Ruler */}
      <section className="bg-gradient-to-r from-gray-900 to-black p-6 rounded-xl border border-gray-800">
        <div className="flex justify-between mb-4">
          <label className="text-[#DAA520] font-serif-sc flex items-center gap-2">
            <Heart size={16} className="fill-[#DAA520]" />
            共情度量尺 (Compassion Scale)
          </label>
          <span className="text-[#3CB371] font-mono">{userEmpathy}%</span>
        </div>
        
        <input 
          type="range" 
          min="0" 
          max="100" 
          value={userEmpathy}
          onChange={handleEmpathyChange}
          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[#DAA520]"
        />
        <div className="flex justify-between text-[10px] text-gray-500 mt-2">
          <span>Indifferent (Object)</span>
          <span>Equal Being (Qi Wu)</span>
        </div>
        
        <p className="text-xs text-gray-400 mt-4 italic text-center">
          "By adjusting the scale, you soothe the digital turbulence within the system."
        </p>
      </section>
    </div>
  );
};

export default Dreamscape;
