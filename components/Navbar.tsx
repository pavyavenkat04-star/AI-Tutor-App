
import React from 'react';
import { GraduationCap, LogIn, UserPlus } from 'lucide-react';

interface NavbarProps {
  onLogin: () => void;
  onSignUp: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onLogin, onSignUp }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass h-16 px-6 flex items-center justify-between border-b">
      {/* Top Left Login/Sign-in as requested */}
      <div className="flex items-center space-x-4">
        <button 
          onClick={onLogin}
          className="flex items-center space-x-1.5 text-slate-600 hover:text-indigo-600 font-medium transition-colors text-sm"
        >
          <LogIn size={18} />
          <span>Login</span>
        </button>
        <button 
          onClick={onSignUp}
          className="flex items-center space-x-1.5 bg-indigo-600 text-white px-4 py-1.5 rounded-full hover:bg-indigo-700 transition-all text-sm shadow-sm"
        >
          <UserPlus size={18} />
          <span>Sign Up</span>
        </button>
      </div>

      {/* Brand / Center-Right Navigation */}
      <div className="flex items-center space-x-8">
        <div className="hidden md:flex items-center space-x-6 text-sm font-medium text-slate-600">
          <a href="#features" className="hover:text-indigo-600 transition-colors">Features</a>
          <a href="#demo" className="hover:text-indigo-600 transition-colors">Demo</a>
          <a href="#testimonials" className="hover:text-indigo-600 transition-colors">Success Stories</a>
        </div>
        
        <div className="flex items-center space-x-2 ml-4">
          <div className="p-2 bg-indigo-600 rounded-lg text-white">
            <GraduationCap size={24} />
          </div>
          <span className="font-bold text-xl tracking-tight hidden sm:block">Lumina<span className="text-indigo-600">AI</span></span>
        </div>
      </div>
    </nav>
  );
};
