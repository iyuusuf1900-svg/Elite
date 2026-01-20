
import React, { useState, useEffect, useCallback } from 'react';
import { getGeminiResponse } from '../services/geminiService';

const FireMax: React.FC = () => {
  const [gameState, setGameState] = useState<'IDLE' | 'PLAYING' | 'FINISHED'>('IDLE');
  const [targets, setTargets] = useState<{ id: number; x: number; y: number }[]>([]);
  const [score, setScore] = useState(0);
  const [startTime, setStartTime] = useState(0);
  const [advice, setAdvice] = useState('');
  const [isLoadingAdvice, setIsLoadingAdvice] = useState(false);

  const spawnTarget = useCallback(() => {
    const id = Date.now();
    const x = Math.random() * 80 + 10;
    const y = Math.random() * 80 + 10;
    setTargets([{ id, x, y }]);
  }, []);

  const startGame = () => {
    setScore(0);
    setGameState('PLAYING');
    setStartTime(Date.now());
    setAdvice('');
    spawnTarget();
  };

  const hitTarget = (id: number) => {
    setScore(prev => prev + 1);
    if (score + 1 >= 10) {
      endGame();
    } else {
      spawnTarget();
    }
  };

  const endGame = async () => {
    const duration = (Date.now() - startTime) / 1000;
    setGameState('FINISHED');
    setTargets([]);
    setIsLoadingAdvice(true);
    
    try {
      const prompt = `A user finished a reaction trainer in ${duration.toFixed(2)} seconds (10 targets). Give them 2-3 sentences of elite tactical advice in the spirit of a high-performance athlete like Ronaldo.`;
      const res = await getGeminiResponse(prompt);
      setAdvice(res || "Consistency is the mother of mastery.");
    } catch (e) {
      setAdvice("Focus. Train harder. Victory is inevitable.");
    } finally {
      setIsLoadingAdvice(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="glass rounded-3xl p-6 md:p-8 flex flex-col items-center justify-center min-h-[500px] relative overflow-hidden border border-white/10">
        <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none" style={{ backgroundImage: `radial-gradient(circle at 50% 50%, rgba(220, 38, 38, 0.2), transparent)` }}></div>
        
        {gameState === 'IDLE' && (
          <div className="text-center space-y-8 z-10">
            <div className="w-24 h-24 rounded-full border-4 border-red-600 flex items-center justify-center mx-auto mb-6">
              <i className="fa-solid fa-crosshairs text-4xl text-red-600"></i>
            </div>
            <h2 className="oswald text-4xl font-bold uppercase gold-text tracking-widest">Fire Max: Focus</h2>
            <p className="text-slate-400 max-w-md mx-auto">Elite performance requires split-second reactions. Hit 10 targets as fast as possible to receive your tactical debrief.</p>
            <button onClick={startGame} className="siuuu-btn crimson-gradient px-12 py-5 rounded-full text-white font-black text-xl uppercase tracking-widest shadow-2xl">
              Ignite Training
            </button>
          </div>
        )}

        {gameState === 'PLAYING' && (
          <div className="w-full h-[400px] relative">
            <div className="absolute top-0 right-0 p-4 text-2xl font-black text-red-500 italic">SCORE: {score}/10</div>
            {targets.map(target => (
              <button
                key={target.id}
                onClick={() => hitTarget(target.id)}
                className="absolute w-12 h-12 bg-red-600 border-4 border-white rounded-full flex items-center justify-center animate-ping-once shadow-[0_0_20px_rgba(220,38,38,0.8)]"
                style={{ left: `${target.x}%`, top: `${target.y}%` }}
              >
                <div className="w-4 h-4 bg-white rounded-full"></div>
              </button>
            ))}
          </div>
        )}

        {gameState === 'FINISHED' && (
          <div className="text-center space-y-6 z-10 p-6">
            <div className="oswald text-6xl font-black text-red-600 italic">MISSION COMPLETE</div>
            <div className="text-2xl font-bold uppercase tracking-widest text-white">
              {(Date.now() - startTime) / 1000}s Total Time
            </div>
            
            <div className="glass bg-slate-900/80 border border-red-900/30 p-8 rounded-3xl max-w-2xl mx-auto shadow-inner">
              <h3 className="text-xs font-black text-red-500 uppercase tracking-[0.3em] mb-4">Tactical Debrief</h3>
              {isLoadingAdvice ? (
                <div className="animate-pulse space-y-2">
                  <div className="h-4 bg-slate-800 rounded w-full"></div>
                  <div className="h-4 bg-slate-800 rounded w-2/3 mx-auto"></div>
                </div>
              ) : (
                <p className="text-lg italic text-slate-100 font-light leading-relaxed">"{advice}"</p>
              )}
            </div>

            <button 
              onClick={() => setGameState('IDLE')} 
              className="px-10 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-sm font-bold uppercase tracking-widest transition-all"
            >
              Reset Protocol
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FireMax;
