import React, { useState, useCallback } from 'react';
import type { Todo } from './types';
import { generateTodoList } from './services/geminiService';
import Header from './components/Header';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import Loader from './components/Loader';
import ErrorDisplay from './components/ErrorDisplay';
import { SparklesIcon } from './components/icons';

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateTodos = useCallback(async (goal: string) => {
    if (!goal.trim()) {
      setError("Please enter a goal.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setTodos([]); // Clear previous todos

    try {
      const tasks = await generateTodoList(goal);
      const newTodos: Todo[] = tasks.map((task, index) => ({
        id: `${Date.now()}-${index}`,
        text: task,
        completed: false,
      }));
      setTodos(newTodos);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unknown error occurred. Please check your API key and try again.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const toggleTodo = (id: string) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-4 sm:p-6 lg:p-8 font-sans">
      <div className="w-full max-w-2xl mx-auto">
        <Header />
        <main className="mt-8 bg-slate-800/50 backdrop-blur-sm rounded-xl shadow-2xl p-6 border border-slate-700">
          <TodoInput onGenerate={handleGenerateTodos} isLoading={isLoading} />
          {error && <ErrorDisplay message={error} />}
          
          <div className="mt-6">
            {isLoading && <Loader />}
            
            {!isLoading && todos.length > 0 && (
              <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
            )}

            {!isLoading && todos.length === 0 && !error && (
              <div className="text-center text-slate-400 py-10 px-4">
                 <SparklesIcon className="w-12 h-12 mx-auto mb-4 text-purple-400" />
                <h3 className="text-lg font-semibold text-slate-300">Ready to be productive?</h3>
                <p>Enter your goal above and let AI create your action plan.</p>
              </div>
            )}
          </div>
        </main>
         <footer className="text-center mt-8 text-slate-500 text-sm">
          <p>Powered by Gemini AI</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
