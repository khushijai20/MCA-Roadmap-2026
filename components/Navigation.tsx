
import React from 'react';
import { Terminal } from 'lucide-react';

const Navigation: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="p-2 bg-indigo-600 rounded-lg">
          <Terminal className="text-white w-6 h-6" />
        </div>
        <span className="text-xl font-bold tracking-tight text-white">
          MCA <span className="text-indigo-400">Roadmap</span> 2026
        </span>
      </div>
      <div className="hidden md:flex gap-8">
        <a href="#roadmap" className="text-slate-300 hover:text-indigo-400 transition-colors">Roadmap</a>
        <a href="#skills" className="text-slate-300 hover:text-indigo-400 transition-colors">Skills</a>
        <a href="#assistant" className="text-slate-300 hover:text-indigo-400 transition-colors">AI Mentor</a>
      </div>
      <div className="flex items-center gap-4">
        <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-full text-sm font-semibold transition-all">
          Join Community
        </button>
      </div>
    </nav>
  );
};

export default Navigation;
