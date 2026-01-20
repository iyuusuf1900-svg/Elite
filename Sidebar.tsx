
import React from 'react';
import { ToolType } from '../types';

interface SidebarProps {
  activeTool: ToolType;
  onToolSelect: (tool: ToolType) => void;
  isOpen: boolean;
  toggleOpen: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTool, onToolSelect, isOpen, toggleOpen }) => {
  const menuItems: { id: ToolType; icon: string; label: string }[] = [
    { id: 'TASKS', icon: 'fa-list-check', label: 'Command Center' },
    { id: 'WORKOUT', icon: 'fa-dumbbell', label: 'Volume Tracker' },
    { id: 'CHAT', icon: 'fa-comments', label: 'Elite Coach' },
    { id: 'GITHUB', icon: 'fa-code-branch', label: 'Scout Network' },
    { id: 'VISION', icon: 'fa-eye', label: 'Vision Studio' },
    { id: 'FIREMAX', icon: 'fa-crosshairs', label: 'Fire Max' },
  ];

  return (
    <aside className={`fixed top-0 left-0 h-full glass border-r border-white/10 z-50 transition-all duration-300 ${isOpen ? 'w-64' : 'w-20'}`}>
      <div className="flex flex-col h-full">
        <div className="p-6 flex items-center justify-between">
          <div className={`flex items-center gap-3 ${!isOpen && 'hidden'}`}>
            <div className="w-8 h-8 rounded bg-red-600 flex items-center justify-center font-black text-white italic">7</div>
            <span className="oswald font-bold text-xl tracking-tighter">ELITE</span>
          </div>
          <button onClick={toggleOpen} className="text-slate-400 hover:text-white transition-colors">
            <i className={`fa-solid ${isOpen ? 'fa-angles-left' : 'fa-angles-right'}`}></i>
          </button>
        </div>

        <nav className="flex-1 px-3 mt-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onToolSelect(item.id)}
              className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all group ${
                activeTool === item.id 
                  ? 'crimson-gradient text-white shadow-lg' 
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className="w-6 flex justify-center">
                <i className={`fa-solid ${item.icon} text-lg`}></i>
              </div>
              {isOpen && <span className="font-semibold text-sm whitespace-nowrap">{item.label}</span>}
              {!isOpen && (
                <div className="absolute left-full ml-4 px-3 py-2 bg-slate-900 border border-white/10 rounded-lg text-xs opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-[100] whitespace-nowrap">
                  {item.label}
                </div>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto">
          {isOpen ? (
            <div className="glass p-4 rounded-2xl bg-gradient-to-br from-red-600/20 to-transparent">
              <p className="text-xs font-bold text-red-500 uppercase mb-2">SIUUU Mode</p>
              <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-red-600 w-[95%]"></div>
              </div>
              <p className="text-[10px] mt-2 text-slate-400 italic">Pushing the limits of human potential.</p>
            </div>
          ) : (
            <div className="flex justify-center">
              <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
