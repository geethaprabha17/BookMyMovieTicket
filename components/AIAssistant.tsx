
import React, { useState } from 'react';
import { Sparkles, Send, Loader2, BrainCircuit } from 'lucide-react';
import { getAIRecommendations } from '../services/geminiService';
import { AIRecommendation } from '../types';

const AIAssistant: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([]);

  const handleSearch = async () => {
    if (!input.trim()) return;
    setLoading(true);
    const results = await getAIRecommendations(input);
    setRecommendations(results);
    setLoading(false);
  };

  return (
    <div className="bg-gradient-to-br from-[#0a0a0a] to-[#151515] rounded-3xl p-8 border border-white/10 relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
        <BrainCircuit className="w-32 h-32 text-red-600" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto text-center space-y-8">
        <div className="inline-flex items-center gap-2 bg-red-600/20 text-red-500 px-4 py-1.5 rounded-full text-xs font-bold border border-red-600/30">
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI POWERED RECOMMENDATIONS</span>
        </div>
        
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
          What are you in the <span className="text-red-600 italic">mood</span> for?
        </h2>

        <div className="relative max-w-xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g. A gripping sci-fi with mind-bending plot twists..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-6 pr-24 focus:outline-none focus:ring-2 focus:ring-red-600/50 transition-all text-lg placeholder:text-gray-600"
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button
            onClick={handleSearch}
            disabled={loading}
            className="absolute right-3 top-3 bottom-3 bg-red-600 hover:bg-red-700 px-6 rounded-xl flex items-center justify-center transition-all disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Send className="w-5 h-5" />}
          </button>
        </div>

        {recommendations.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 animate-in fade-in slide-in-from-bottom-6 duration-700">
            {recommendations.map((rec, i) => (
              <div 
                key={i} 
                className="bg-white/5 border border-white/10 p-5 rounded-2xl text-left hover:border-red-600/30 transition-all cursor-pointer group"
              >
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-bold text-lg leading-tight group-hover:text-red-500 transition-colors">{rec.movieTitle}</h4>
                  <span className="text-[10px] font-bold bg-white/10 px-2 py-0.5 rounded text-gray-400">{rec.matchPercentage}% Match</span>
                </div>
                <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">
                  {rec.reason}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAssistant;
