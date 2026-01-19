
import React from 'react';

const testimonials = [
  {
    name: "Alex Rivera",
    role: "Pre-med Student",
    image: "https://picsum.photos/seed/alex/100/100",
    text: "Lumina made organic chemistry actually make sense. It breaks down complex reaction mechanisms into manageable visuals."
  },
  {
    name: "Maya Thompson",
    role: "High School Junior",
    image: "https://picsum.photos/seed/maya/100/100",
    text: "I was terrified of the SATs, but the AI identified my specific weaknesses in geometry and helped me gain 200 points."
  },
  {
    name: "David Chen",
    role: "Lifelong Learner",
    image: "https://picsum.photos/seed/david/100/100",
    text: "I'm learning Spanish for fun. Having a conversational AI that corrects my grammar in real-time is a game changer."
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-bold text-slate-900 mb-4">Loved by Students Everywhere</h3>
          <p className="text-slate-600">Join thousands of students who have accelerated their learning path.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
              <div className="flex items-center space-x-4 mb-6">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full border-2 border-white shadow-sm" />
                <div>
                  <h4 className="font-bold text-slate-900">{t.name}</h4>
                  <p className="text-sm text-indigo-600 font-medium">{t.role}</p>
                </div>
              </div>
              <p className="text-slate-600 italic">"{t.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
