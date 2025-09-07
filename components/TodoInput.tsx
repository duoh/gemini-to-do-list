import React, { useState } from 'react';
import { MagicWandIcon } from './icons';

interface TodoInputProps {
  onGenerate: (goal: string) => void;
  isLoading: boolean;
}

const TodoInput: React.FC<TodoInputProps> = ({ onGenerate, isLoading }) => {
  const [goal, setGoal] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(goal);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="goal-input" className="block text-sm font-medium text-slate-300 mb-2">
        What do you want to accomplish?
      </label>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          id="goal-input"
          type="text"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="e.g., Learn to bake sourdough bread"
          className="flex-grow w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-shadow duration-200"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading}
          className="flex items-center justify-center gap-2 px-6 py-3 font-semibold text-white bg-purple-600 rounded-lg shadow-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 focus:ring-offset-slate-900 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors duration-200"
        >
          {isLoading ? (
            'Generating...'
          ) : (
            <>
              <MagicWandIcon className="w-5 h-5" />
              <span>Generate Plan</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default TodoInput;
