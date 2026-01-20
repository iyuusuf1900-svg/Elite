
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import TaskManager from './components/TaskManager';
import WorkoutTracker from './components/WorkoutTracker';
import AIChat from './components/AIChat';
import GitHubScout from './components/GitHubScout';
import VisionStudio from './components/VisionStudio';
import FireMax from './components/FireMax';
import { ToolType } from './types';

const App: React.FC = () => {
  const [activeTool, setActiveTool] = useState<ToolType>('TASKS');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const renderActiveTool = () => {
    switch (activeTool) {
      case 'TASKS': return <TaskManager />;
      case 'WORKOUT': return <WorkoutTracker />;
      case 'CHAT': return <AIChat />;
      case 'GITHUB': return <GitHubScout />;
      case 'VISION': return <VisionStudio />;
      case 'FIREMAX': return <FireMax />;
      default: return <TaskManager />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100 overflow-hidden">
      {/* Sidebar Navigation */}
      <Sidebar 
        activeTool={activeTool} 
        onToolSelect={setActiveTool} 
        isOpen={isSidebarOpen}
        toggleOpen={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {/* Main Content Area */}
      <main className={`flex-1 flex flex-col transition-all duration-300 ${isSidebarOpen ? 'ml-0 md:ml-64' : 'ml-0 md:ml-20'}`}>
        <header className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-slate-900/50 backdrop-blur-xl sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <h1 className="oswald text-2xl font-bold gold-text uppercase tracking-widest">
              Elite {activeTool}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-xs text-slate-400 font-semibold uppercase">Performance Tier</span>
              <span className="text-sm font-bold text-red-500">LEGENDARY (G.O.A.T.)</span>
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-red-600 bg-cover bg-center" style={{ backgroundImage: `url('https://picsum.photos/100/100?athlete=1')` }}></div>
          </div>
        </header>

        <section className="p-4 md:p-8 flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto h-full">
            {/* The key property triggers the animation every time the active tool changes */}
            <div key={activeTool} className="animate-slide-up h-full">
              {renderActiveTool()}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;
