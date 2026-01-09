
import React from 'react';
import { Milestone } from '../types';
import { CATEGORY_ICONS } from '../constants';
import { CheckCircle2, ChevronRight } from 'lucide-react';

interface RoadmapCardProps {
  milestone: Milestone;
  index: number;
}

const RoadmapCard: React.FC<RoadmapCardProps> = ({ milestone, index }) => {
  return (
    <div className={`relative flex items-start gap-8 mb-12 group transition-all duration-500 opacity-0 translate-y-4`}
         style={{ animation: `fadeIn 0.5s ease-out ${index * 0.15}s forwards` }}>
      
      {/* Timeline connector */}
      <div className="absolute left-6 top-12 bottom-[-48px] w-0.5 bg-gradient-to-b from-indigo-500 to-transparent opacity-30 group-last:hidden" />
      
      {/* Icon Node */}
      <div className="relative z-10 flex-shrink-0 w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-indigo-400 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-lg group-hover:shadow-indigo-500/20">
        {CATEGORY_ICONS[milestone.category]}
      </div>

      {/* Content */}
      <div className="flex-grow bg-slate-800/50 hover:bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-indigo-500/50 transition-all shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="px-3 py-1 rounded-full bg-slate-900 text-indigo-400 text-xs font-bold uppercase tracking-widest border border-indigo-400/20">
            Semester {milestone.semester}
          </span>
          <span className={`text-xs px-2 py-0.5 rounded-md ${
            milestone.difficulty === 'Beginner' ? 'bg-green-500/10 text-green-400' :
            milestone.difficulty === 'Intermediate' ? 'bg-orange-500/10 text-orange-400' :
            'bg-red-500/10 text-red-400'
          }`}>
            {milestone.difficulty}
          </span>
        </div>
        
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
          {milestone.title}
        </h3>
        
        <p className="text-slate-400 text-sm leading-relaxed mb-4">
          {milestone.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {milestone.topics.map((topic, i) => (
            <span key={i} className="flex items-center gap-1.5 px-3 py-1 bg-slate-900 rounded-lg text-xs text-slate-300 border border-slate-700">
              <CheckCircle2 className="w-3 h-3 text-indigo-500" />
              {topic}
            </span>
          ))}
        </div>

        <button className="mt-4 flex items-center gap-1 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">
          View Resources <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      
      <style>{`
        @keyframes fadeIn {
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default RoadmapCard;
