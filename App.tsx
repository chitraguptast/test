import React, { useState } from 'react';
import { getGreetingFromGemini } from './backend';

const App: React.FC = () => {
  const [greeting, setGreeting] = useState('Hello, World!');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchGreeting = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const newGreeting = await getGreetingFromGemini();
      setGreeting(newGreeting);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center p-4 transition-colors duration-500">
      <div className="text-center animate-fade-in-down">
        <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400 min-h-[84px] md:min-h-[112px] flex items-center justify-center">
          {greeting}
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-600 dark:text-gray-300">
          Click the button to get a new greeting from Gemini.
        </p>
      </div>

      <div className="mt-8">
        <button
          onClick={fetchGreeting}
          disabled={isLoading}
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 transition-transform transform hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:transform-none"
          aria-live="polite"
        >
          {isLoading ? 'Generating...' : 'Generate New Greeting'}
        </button>
      </div>

      {error && (
        <p className="mt-4 text-red-500 dark:text-red-400">{error}</p>
      )}

      <footer className="absolute bottom-4 text-center text-sm text-gray-500 dark:text-gray-400">
        <p>Powered by Gemini, React, TypeScript, and Tailwind CSS.</p>
      </footer>
    </main>
  );
};

export default App;
