
import React from 'react';
import { ArrowRight } from 'lucide-react';

interface CTAProps {
  onGetStarted: () => void;
}

export const CTA: React.FC<CTAProps> = ({ onGetStarted }) => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-indigo-600 rounded-[3rem] p-12 lg:p-20 text-center text-white relative overflow-hidden shadow-2xl">
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-400/20 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Ready to reach your full potential?</h2>
            <p className="text-indigo-100 text-lg mb-10 leading-relaxed">
              Start your 7-day free trial today. No credit card required. Experience personalized learning that actually works.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button 
                onClick={onGetStarted}
                className="w-full sm:w-auto bg-white text-indigo-600 px-10 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all shadow-lg flex items-center justify-center space-x-2"
              >
                <span>Sign Up for Free</span>
                <ArrowRight size={20} />
              </button>
              <button className="w-full sm:w-auto border-2 border-white/30 text-white px-10 py-4 rounded-xl font-bold hover:bg-white/10 transition-all">
                Talk to Sales
              </button>
            </div>
            <p className="mt-8 text-indigo-200 text-sm font-medium">Over 500,000 learning hours delivered this month.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
