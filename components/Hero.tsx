
import React from 'react';
import { ArrowRight, Play, Star } from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-white">
      {/* Background blobs for visual interest */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 opacity-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-indigo-400 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 animate-in fade-in slide-in-from-left duration-1000">
          <div className="inline-flex items-center space-x-2 bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-sm font-semibold">
            <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-pulse"></span>
            <span>Next-Gen Personal Learning</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1]">
            Master Any Subject with Your <span className="gradient-text">AI Companion</span>
          </h1>
          
          <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
            Lumina AI uses advanced neural networks to understand your learning style, 
            identifying gaps in your knowledge and providing 24/7 personalized tutoring 
            that evolves with you.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button 
              onClick={onGetStarted}
              className="w-full sm:w-auto bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all flex items-center justify-center space-x-2 shadow-xl shadow-indigo-200 group"
            >
              <span>Start Learning Free</span>
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-slate-700 hover:bg-slate-50 transition-all flex items-center justify-center space-x-2">
              <div className="w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center text-indigo-600">
                <Play size={18} fill="currentColor" />
              </div>
              <span>Watch Demo</span>
            </button>
          </div>

          <div className="flex items-center space-x-6 pt-4 border-t border-slate-100">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <img 
                  key={i}
                  src={`https://picsum.photos/seed/user${i}/100/100`} 
                  className="w-10 h-10 rounded-full border-2 border-white shadow-sm"
                  alt="User"
                />
              ))}
            </div>
            <div>
              <div className="flex text-amber-400">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
              </div>
              <p className="text-sm text-slate-500 font-medium">Trusted by 50k+ students</p>
            </div>
          </div>
        </div>

        <div className="relative animate-in fade-in slide-in-from-right duration-1000">
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl transform lg:rotate-2 hover:rotate-0 transition-transform duration-500">
            <img 
              src="https://picsum.photos/seed/learning/800/1000" 
              alt="Student learning with AI" 
              className="w-full aspect-[4/5] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <div className="glass p-4 rounded-2xl border-white/20">
                <p className="text-sm font-medium italic">"The AI tutor identified I was struggling with calculus logic, not the formulas. My grades went from C to A+ in 3 weeks!"</p>
                <p className="mt-2 font-bold text-xs uppercase tracking-wider">— Sarah Jenkins, CS Student</p>
              </div>
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-indigo-100 rounded-2xl -z-10 rotate-12"></div>
          <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-purple-100 rounded-full -z-10"></div>
        </div>
      </div>
    </section>
  );
};
