
import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Send, Loader2, MessageSquare, Bot } from 'lucide-react';

export const DemoTutor: React.FC = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    setLoading(true);
    setResponse(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const result = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: input,
        config: {
          systemInstruction: 'You are Lumina AI, a brilliant, friendly, and encouraging personal tutor. Explain concepts simply and provide a short exercise for the user to try at the end. Keep responses under 150 words.',
          temperature: 0.7,
        }
      });
      
      setResponse(result.text || "I'm sorry, I couldn't generate a response. Please try again.");
    } catch (error) {
      console.error(error);
      setResponse("I'm having trouble connecting to my knowledge base right now. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="demo" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10 flex flex-col md:flex-row h-full min-h-[500px]">
          {/* Chat Preview Side */}
          <div className="md:w-1/2 p-8 lg:p-12 flex flex-col justify-center bg-indigo-600 text-white">
            <Bot size={48} className="mb-6 opacity-80" />
            <h3 className="text-3xl font-bold mb-4">Try it right now</h3>
            <p className="text-indigo-100 mb-8 leading-relaxed">
              Experience the power of Lumina. Ask me to explain anything—from photosynthesis to special relativity.
            </p>
            <div className="space-y-4">
              {['"Explain the Fibonacci sequence"', '"How do black holes work?"', '"Summary of the French Revolution"'].map((q, i) => (
                <button 
                  key={i} 
                  onClick={() => setInput(q.replace(/"/g, ''))}
                  className="block w-full text-left p-3 rounded-lg bg-white/10 border border-white/20 hover:bg-white/20 transition-colors text-sm"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Interface Side */}
          <div className="md:w-1/2 bg-slate-50 p-6 flex flex-col h-[500px]">
            <div className="flex-grow overflow-y-auto mb-4 space-y-4 pr-2">
              {!response && !loading && (
                <div className="flex justify-center items-center h-full text-slate-400 text-center flex-col p-6">
                  <MessageSquare size={48} className="mb-4 opacity-20" />
                  <p>Your interactive learning experience begins here.</p>
                </div>
              )}

              {loading && (
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white">
                    <Bot size={16} />
                  </div>
                  <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-slate-200 shadow-sm">
                    <Loader2 className="animate-spin text-indigo-600" size={20} />
                  </div>
                </div>
              )}

              {response && (
                <div className="flex items-start space-x-3 animate-in fade-in slide-in-from-bottom-2">
                  <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white shrink-0">
                    <Bot size={16} />
                  </div>
                  <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-slate-200 shadow-sm text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                    {response}
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={handleAsk} className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-4 pr-12 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
              />
              <button 
                type="submit" 
                disabled={loading}
                className="absolute right-2 top-2 bottom-2 aspect-square bg-indigo-600 text-white rounded-lg flex items-center justify-center hover:bg-indigo-700 transition-colors disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
