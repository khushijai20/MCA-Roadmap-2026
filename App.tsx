
import React from 'react';
import Navigation from './components/Navigation';
import RoadmapCard from './components/RoadmapCard';
import SkillChart from './components/SkillChart';
import CareerAssistant from './components/CareerAssistant';
import { ROADMAP_DATA, INITIAL_SKILLS } from './constants';
import { 
  ArrowDownCircle, 
  Sparkles, 
  Code, 
  GraduationCap, 
  Target,
  TrendingUp,
  Globe,
  Zap
} from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-24 pb-32 px-6 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-6xl -z-10">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/20 blur-[120px] rounded-full" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/20 blur-[120px] rounded-full" />
          </div>

          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-full mb-8 animate-float">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span className="text-sm font-medium text-slate-300 tracking-wide">Revised for the 2026 Curriculum</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-extrabold mb-8 tracking-tighter leading-none">
              Master MCA <br />
              <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-violet-500 bg-clip-text text-transparent">
                Specialization in ML
              </span>
            </h1>
            
            <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
              The ultimate guided path for aspiring Machine Learning engineers. From academic core to generative AI mastery.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#roadmap" className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl transition-all shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2">
                Start Learning <ArrowDownCircle className="w-5 h-5" />
              </a>
              <a href="#assistant" className="w-full sm:w-auto px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-2xl transition-all border border-slate-700 flex items-center justify-center gap-2">
                Talk to AI Mentor <Globe className="w-5 h-5" />
              </a>
            </div>
          </div>
        </section>

        {/* Quick Stats */}
        <section className="py-12 px-6 border-y border-slate-800 bg-slate-900/50">
          <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">4</div>
              <div className="text-xs uppercase tracking-widest text-slate-500 font-bold">Semesters</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">12+</div>
              <div className="text-xs uppercase tracking-widest text-slate-500 font-bold">Industry Tools</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">5</div>
              <div className="text-xs uppercase tracking-widest text-slate-500 font-bold">Major Projects</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">2026</div>
              <div className="text-xs uppercase tracking-widest text-slate-500 font-bold">Ready</div>
            </div>
          </div>
        </section>

        {/* Roadmap & Skills Section */}
        <section id="roadmap" className="py-24 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-12">
              <div className="p-3 bg-indigo-600/10 rounded-2xl border border-indigo-500/20">
                <Target className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-white">The Journey</h2>
                <p className="text-slate-500">Curated milestones for 2024-2026</p>
              </div>
            </div>
            
            <div className="space-y-4">
              {ROADMAP_DATA.map((milestone, idx) => (
                <RoadmapCard key={milestone.id} milestone={milestone} index={idx} />
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-32 h-fit space-y-8">
            <div id="skills">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-cyan-600/10 rounded-2xl border border-cyan-500/20">
                  <TrendingUp className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">Skill Analysis</h2>
                  <p className="text-slate-500">Benchmark your progress</p>
                </div>
              </div>
              <SkillChart skills={INITIAL_SKILLS} />
            </div>

            <div className="p-8 bg-gradient-to-br from-indigo-900/40 to-slate-900 border border-indigo-500/20 rounded-3xl">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                2026 Industry Pulse
              </h3>
              <ul className="space-y-4">
                <li className="flex gap-3 text-sm text-slate-300">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0" />
                  Demand for Agentic Workflows is projected to increase by 400%.
                </li>
                <li className="flex gap-3 text-sm text-slate-300">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0" />
                  Small Language Models (SLMs) are replacing edge compute deployments.
                </li>
                <li className="flex gap-3 text-sm text-slate-300">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0" />
                  Ethical AI compliance becomes a mandatory legal requirement.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* AI Assistant Section */}
        <section id="assistant" className="py-24 px-6 bg-slate-950 border-t border-slate-900">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">Stuck? Ask your Mentor.</h2>
              <p className="text-slate-400">Our Gemini-powered AI understands the 2026 MCA curriculum inside out.</p>
            </div>
            <CareerAssistant />
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 border-t border-slate-800 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-indigo-600 rounded-lg">
              <Code className="text-white w-5 h-5" />
            </div>
            <span className="text-lg font-bold text-white">MCA Roadmap</span>
          </div>
          <div className="flex gap-8 text-sm text-slate-400">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Github</a>
            <a href="#" className="hover:text-white transition-colors">Newsletter</a>
          </div>
          <p className="text-sm text-slate-500">© 2026 NextGen Careers. Built for the future of AI.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
