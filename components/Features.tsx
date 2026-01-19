
import React from 'react';
import { Zap, Clock, Target, BookOpen, Brain, Shield } from 'lucide-react';

const features = [
  {
    icon: <Brain className="text-indigo-600" />,
    title: "Adaptive Learning",
    description: "Our AI adjusts the difficulty and teaching style in real-time based on your progress and comprehension."
  },
  {
    icon: <Clock className="text-purple-600" />,
    title: "24/7 Availability",
    description: "Late night study session? Our AI tutor never sleeps and is always ready to explain complex concepts."
  },
  {
    icon: <Zap className="text-amber-500" />,
    title: "Instant Feedback",
    description: "Don't wait for grading. Get immediate, detailed explanations on where you went wrong and how to fix it."
  },
  {
    icon: <Target className="text-emerald-500" />,
    title: "Goal Oriented",
    description: "Set your academic goals and let the AI create a personalized roadmap to help you achieve them."
  },
  {
    icon: <BookOpen className="text-blue-500" />,
    title: "All Subjects",
    description: "From Quantum Physics to Renaissance Art, our comprehensive database covers thousands of topics."
  },
  {
    icon: <Shield className="text-rose-500" />,
    title: "Safe Environment",
    description: "A judgment-free space to ask 'silly' questions as many times as you need to finally get it."
  }
];

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-indigo-600 font-bold tracking-wider uppercase text-sm mb-3">Why Lumina?</h2>
          <h3 className="text-4xl font-bold text-slate-900 mb-6">Designed for the Modern Student</h3>
          <p className="text-lg text-slate-600">Traditional tutoring is expensive and limited. We've democratized elite education through advanced artificial intelligence.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">{feature.title}</h4>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
