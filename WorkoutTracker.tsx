
import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, AreaChart, Area } from 'recharts';
import { WorkoutLog } from '../types';

const WorkoutTracker: React.FC = () => {
  const [logs, setLogs] = useState<WorkoutLog[]>([]);
  const [newVolume, setNewVolume] = useState('');
  const [newExercises, setNewExercises] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('elite-workout-logs');
    if (saved) {
      setLogs(JSON.parse(saved));
    } else {
      // Mock data for initial view
      const mock = [
        { date: 'Mon', volume: 12000, exercises: 5 },
        { date: 'Tue', volume: 8500, exercises: 4 },
        { date: 'Wed', volume: 15000, exercises: 6 },
        { date: 'Thu', volume: 0, exercises: 0 },
        { date: 'Fri', volume: 11000, exercises: 5 },
        { date: 'Sat', volume: 18000, exercises: 7 },
        { date: 'Sun', volume: 9000, exercises: 3 },
      ];
      setLogs(mock);
    }
  }, []);

  const addLog = () => {
    if (!newVolume || !newExercises) return;
    const today = new Date().toLocaleDateString('en-US', { weekday: 'short' });
    const newEntry: WorkoutLog = {
      date: today,
      volume: parseInt(newVolume),
      exercises: parseInt(newExercises)
    };
    const updated = [...logs.slice(1), newEntry];
    setLogs(updated);
    localStorage.setItem('elite-workout-logs', JSON.stringify(updated));
    setNewVolume('');
    setNewExercises('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 glass rounded-3xl p-6 md:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="oswald text-2xl font-bold uppercase gold-text">Volume Dominance</h2>
          <div className="flex items-center gap-2 bg-slate-900/50 px-3 py-1.5 rounded-full border border-white/5">
            <span className="w-2 h-2 rounded-full bg-red-600"></span>
            <span className="text-xs font-bold uppercase">Total KGs</span>
          </div>
        </div>

        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={logs}>
              <defs>
                <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#dc2626" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#dc2626" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="date" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                itemStyle={{ color: '#dc2626', fontWeight: 'bold' }}
              />
              <Area type="monotone" dataKey="volume" stroke="#dc2626" strokeWidth={3} fillOpacity={1} fill="url(#colorVolume)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass rounded-3xl p-6 md:p-8 flex flex-col justify-between">
        <div className="space-y-6">
          <h3 className="oswald text-xl font-bold uppercase">Record Progress</h3>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">Volume (KG)</label>
              <input 
                type="number" 
                value={newVolume}
                onChange={(e) => setNewVolume(e.target.value)}
                placeholder="Total Load Moved"
                className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-red-600"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">Exercises</label>
              <input 
                type="number" 
                value={newExercises}
                onChange={(e) => setNewExercises(e.target.value)}
                placeholder="Sets Count"
                className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-red-600"
              />
            </div>
          </div>
        </div>

        <button 
          onClick={addLog}
          className="w-full mt-6 crimson-gradient py-4 rounded-xl text-white font-black uppercase tracking-widest siuuu-btn shadow-xl"
        >
          Push To History
        </button>

        <div className="mt-8 pt-8 border-t border-white/5 grid grid-cols-2 gap-4">
          <div className="text-center">
            <p className="text-slate-500 text-xs uppercase font-bold">Peak</p>
            <p className="text-2xl font-black text-red-500">
              {Math.max(...logs.map(l => l.volume)).toLocaleString()}
            </p>
          </div>
          <div className="text-center">
            <p className="text-slate-500 text-xs uppercase font-bold">Avg</p>
            <p className="text-2xl font-black text-white">
              {(logs.reduce((acc, l) => acc + l.volume, 0) / logs.length).toFixed(0)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkoutTracker;
