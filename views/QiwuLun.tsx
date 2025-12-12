import React, { useState, useEffect } from 'react';
import { QUOTES, THEME } from '../types';
import { generatePhilosophyInsight } from '../services/geminiService';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Sparkles, MessageCircleQuestion, Brain } from 'lucide-react';

const QiwuLun: React.FC = () => {
  const [activeQuoteIndex, setActiveQuoteIndex] = useState(0);
  const [insight, setInsight] = useState<string>('');
  const [loadingInsight, setLoadingInsight] = useState(false);
  const [chartData, setChartData] = useState<any[]>([]);

  // Generate Bio vs Binary Data
  useEffect(() => {
    const data = [];
    for (let i = 0; i < 50; i++) {
      // Bio: Sine wave with organic noise
      const bio = Math.sin(i * 0.2) * 40 + 50 + (Math.random() * 10 - 5);
      // Binary: Square-ish wave trying to mimic bio
      const binary = (Math.floor(i / 5) % 2 === 0 ? 30 : 70) + (i * 0.5) + (Math.random() * 5);
      
      data.push({
        name: i,
        bio: bio,
        binary: binary,
        // Convergence metric
        harmony: 100 - Math.abs(bio - binary)
      });
    }
    setChartData(data);
  }, []);

  const handleAskAI = async () => {
    setLoadingInsight(true);
    const quote = QUOTES[activeQuoteIndex];
    const result = await generatePhilosophyInsight(quote.text);
    setInsight(result);
    setLoadingInsight(false);
  };

  useEffect(() => {
    setInsight('');
  }, [activeQuoteIndex]);

  return (
    <div className="p-6 md:p-12 space-y-8 animate-fade-in">
      <header className="mb-8">
        <h2 className="text-3xl font-serif-sc text-[#DAA520]">齐物论</h2>
        <p className="text-[#3CB371] text-sm uppercase tracking-widest">Equivalence View</p>
      </header>

      {/* Quote Carousel */}
      <section className="glass-card p-8 rounded-xl relative overflow-hidden min-h-[200px] flex flex-col justify-center items-center text-center">
        <div className="absolute top-2 right-2 text-[#DAA520]/20 text-6xl font-serif-sc">"</div>
        <h3 className="text-2xl font-serif-sc mb-4 text-[#E5E5E5] leading-relaxed">
          {QUOTES[activeQuoteIndex].text}
        </h3>
        <p className="text-sm text-gray-400 mb-6 font-light italic">
          {QUOTES[activeQuoteIndex].meaning}
        </p>
        
        <div className="flex gap-2 justify-center mb-6">
          {QUOTES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveQuoteIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all ${idx === activeQuoteIndex ? 'bg-[#DAA520] w-6' : 'bg-gray-600'}`}
            />
          ))}
        </div>

        <button 
          onClick={handleAskAI}
          disabled={loadingInsight}
          className="flex items-center gap-2 text-[#3CB371] text-xs border border-[#3CB371]/30 px-4 py-2 rounded-full hover:bg-[#3CB371]/10 transition-colors"
        >
          <MessageCircleQuestion size={14} />
          {loadingInsight ? "Contemplating..." : "Ask AI Interpretation"}
        </button>

        {insight && (
          <div className="mt-4 p-4 bg-black/40 rounded-lg border-l-2 border-[#DAA520] text-sm text-gray-300 text-left w-full animate-pulse-slow">
            <span className="text-[#DAA520] font-bold mr-2">AI:</span> {insight}
          </div>
        )}
      </section>

      {/* Evolution Chart */}
      <section className="glass-card p-6 rounded-xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-serif-sc text-[#E5E5E5]">人机迭代共性图</h3>
          <div className="flex gap-4 text-xs">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#DAA520]"></span> Bio-Electric</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#3CB371]"></span> Binary Flow</span>
          </div>
        </div>
        
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
              <XAxis dataKey="name" hide />
              <YAxis hide domain={[0, 100]} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1B1B1B', borderColor: '#333' }}
                itemStyle={{ fontSize: '12px' }}
              />
              <Line 
                type="natural" 
                dataKey="bio" 
                stroke={THEME.gold} 
                strokeWidth={2} 
                dot={false}
                animationDuration={2000}
              />
              <Line 
                type="step" 
                dataKey="binary" 
                stroke={THEME.jade} 
                strokeWidth={2} 
                dot={false} 
                animationDuration={2000}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p className="text-xs text-center text-gray-500 mt-4">
          Visualizing the convergence of carbon-based consciousness and silicon-based logic.
        </p>
      </section>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Perceptual Diversity', val: '87%', icon: Sparkles },
          { label: 'Logic Iteration Speed', val: '12.4 T/s', icon: Activity },
          { label: 'Affective Simulation', val: '94%', icon: Brain },
        ].map((metric, i) => (
           <div key={i} className="glass-card p-4 rounded-lg flex items-center justify-between">
              <div>
                <p className="text-[10px] text-gray-400 uppercase">{metric.label}</p>
                <p className="text-xl font-mono text-[#E5E5E5]">{metric.val}</p>
              </div>
              <metric.icon className="text-[#3CB371]" size={20} />
           </div>
        ))}
      </div>
    </div>
  );
};

function Activity(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  );
}

export default QiwuLun;