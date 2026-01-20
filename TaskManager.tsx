
import React, { useState, useEffect } from 'react';
import { Task } from '../types';

const TaskManager: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [activeCategory, setActiveCategory] = useState<Task['category']>('Elite');

  useEffect(() => {
    const saved = localStorage.getItem('elite-tasks');
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('elite-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!inputValue.trim()) return;
    const newTask: Task = {
      id: Date.now().toString(),
      title: inputValue,
      category: activeCategory,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks([newTask, ...tasks]);
    setInputValue('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const removeTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const categories: Task['category'][] = ['Elite', 'Work', 'Web', 'Urgent', 'Health'];

  return (
    <div className="space-y-6">
      <div className="glass rounded-3xl p-6 md:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end gap-4">
          <div className="flex-1 space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">New Mission</label>
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addTask()}
              placeholder="What needs G.O.A.T. level attention?"
              className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-red-600 transition-all text-lg font-medium"
            />
          </div>
          <div className="w-full md:w-auto space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Priority Class</label>
            <div className="flex gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-3 rounded-2xl text-sm font-bold transition-all border ${
                    activeCategory === cat 
                      ? 'border-red-600 bg-red-600/10 text-red-500' 
                      : 'border-white/5 bg-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
              <button 
                onClick={addTask}
                className="siuuu-btn crimson-gradient px-6 py-4 rounded-2xl text-white font-bold uppercase tracking-tighter"
              >
                SIUUU!
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {tasks.length === 0 ? (
            <div className="text-center py-20 text-slate-500 italic">
              No active missions. Are you resting like a champion?
            </div>
          ) : (
            tasks.map(task => (
              <div 
                key={task.id} 
                className="group flex items-center justify-between glass hover:bg-white/5 p-4 rounded-2xl border-l-4 border-l-transparent hover:border-l-red-600 transition-all"
              >
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => toggleTask(task.id)}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      task.completed ? 'bg-red-600 border-red-600' : 'border-slate-600 hover:border-red-500'
                    }`}
                  >
                    {task.completed && <i className="fa-solid fa-check text-[10px] text-white"></i>}
                  </button>
                  <div>
                    <h3 className={`font-semibold text-lg transition-all ${task.completed ? 'text-slate-500 line-through' : 'text-slate-100'}`}>
                      {task.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] uppercase font-bold text-red-500 bg-red-500/10 px-2 py-0.5 rounded">
                        {task.category}
                      </span>
                      <span className="text-[10px] text-slate-600">
                        {new Date(task.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => removeTask(task.id)}
                  className="p-2 text-slate-600 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                >
                  <i className="fa-solid fa-trash-can"></i>
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskManager;
