import React from 'react';
import { ListIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <div className="flex items-center justify-center gap-4">
        <ListIcon className="w-12 h-12 text-purple-400" />
        <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
          Gemini To-Do List
        </h1>
      </div>
      <p className="mt-3 text-lg text-slate-300">
        Describe your goal. Let AI build your plan.
      </p>
    </header>
  );
};

export default Header;
