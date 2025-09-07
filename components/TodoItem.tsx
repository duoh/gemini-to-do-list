import React from 'react';
import type { Todo } from '../types';
import { TrashIcon, CheckIcon } from './icons';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete }) => {
  return (
    <li className="flex items-center justify-between p-3 transition-colors duration-200 hover:bg-slate-800 rounded-md group">
      <div className="flex items-center gap-3">
        <button
          onClick={() => onToggle(todo.id)}
          className={`w-6 h-6 flex-shrink-0 border-2 rounded-md flex items-center justify-center transition-all duration-200 ${
            todo.completed
              ? 'bg-green-500 border-green-500'
              : 'border-slate-500 group-hover:border-purple-400'
          }`}
          aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
        >
          {todo.completed && <CheckIcon className="w-4 h-4 text-white" />}
        </button>
        <span
          className={`text-slate-300 transition-all duration-200 ${
            todo.completed ? 'line-through text-slate-500' : ''
          }`}
        >
          {todo.text}
        </span>
      </div>
      <button
        onClick={() => onDelete(todo.id)}
        className="text-slate-500 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        aria-label="Delete todo"
      >
        <TrashIcon className="w-5 h-5" />
      </button>
    </li>
  );
};

export default TodoItem;
