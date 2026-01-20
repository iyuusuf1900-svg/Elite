
import React, { useState } from 'react';
import { scoutRepository } from '../services/geminiService';

const GitHubScout: React.FC = () => {
  const [url, setUrl] = useState('');
  const [scoutingReport, setScoutingReport] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleScout = async () => {
    if (!url.trim()) return;
    setIsLoading(true);
    setScoutingReport('');
    try {
      const report = await scoutRepository(url);
      setScoutingReport(report || 'Failed to generate report.');
    } catch (e) {
      setScoutingReport("Unable to scout this sector. Ensure the URL is valid.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="glass rounded-3xl p-6 md:p-8 space-y-6">
        <div className="space-y-4">
          <h2 className="oswald text-2xl font-bold uppercase gold-text">Network Scout</h2>
          <p className="text-slate-400 text-sm">Target any GitHub repository for a comprehensive technical scouting report. We analyze the stack, performance patterns, and elite potential.</p>
          <div className="flex flex-col md:flex-row gap-4">
            <input 
              type="text" 
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://github.com/username/repo"
              className="flex-1 bg-slate-900/50 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-red-600 transition-all font-mono"
            />
            <button 
              onClick={handleScout}
              disabled={isLoading}
              className="crimson-gradient px-10 py-4 rounded-2xl text-white font-black uppercase tracking-widest siuuu-btn shadow-xl disabled:opacity-50"
            >
              {isLoading ? 'Scouting...' : 'Deploy Scout'}
            </button>
          </div>
        </div>

        {scoutingReport && (
          <div className="glass bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4 animate-slide-up">
            <div className="flex items-center gap-2 text-red-500 font-bold uppercase text-xs tracking-widest">
              <i className="fa-solid fa-file-contract"></i> Intelligence Brief
            </div>
            <div className="prose prose-invert max-w-none">
              <div className="whitespace-pre-wrap text-slate-200 leading-relaxed font-light">
                {scoutingReport}
              </div>
            </div>
          </div>
        )}

        {isLoading && (
          <div className="py-20 flex flex-col items-center justify-center gap-4 text-slate-500">
            <i className="fa-solid fa-satellite-dish fa-spin text-4xl text-red-600"></i>
            <p className="animate-pulse font-bold uppercase tracking-tighter">Intercepting Repository Data...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GitHubScout;
