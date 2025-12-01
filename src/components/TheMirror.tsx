import React, { useState, useEffect } from 'react';
import { TopBar } from './TopBar';
import { SignalPane } from './SignalPane';
import { ReflectionPane } from './ReflectionPane';
import { BottomBar } from './BottomBar';

/**
 * TheMirror - Main component
 * 
 * A minimal, reflective interface that mirrors user input with a debounced delay.
 * Maintains ephemeral memory of committed reflections.
 */
export const TheMirror: React.FC = () => {
  const [input, setInput] = useState<string>('');
  const [reflected, setReflected] = useState<string>('');
  const [history, setHistory] = useState<string[]>([]);

  // Debounced reflection effect (~600ms)
  useEffect(() => {
    if (!input.trim()) {
      return;
    }

    const timeoutId = setTimeout(() => {
      setReflected(input);
    }, 600);

    return () => clearTimeout(timeoutId);
  }, [input]);

  const handleCommit = () => {
    if (!input.trim()) {
      return;
    }

    // Push current input to history (latest first)
    setHistory((prev) => [input, ...prev]);
    setReflected(input);
    setInput('');
  };

  return (
    <div className="min-h-screen bg-[#050608] text-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Top bar */}
        <TopBar />

        {/* Main card with two columns */}
        <div className="bg-[#0b0f14] border border-white/5 rounded-lg p-8 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
            {/* Signal pane (left) */}
            <SignalPane
              input={input}
              onInputChange={setInput}
              onCommit={handleCommit}
            />

            {/* Vertical divider */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px 
                            bg-gradient-to-b from-transparent via-white/20 to-transparent
                            -translate-x-1/2" 
                 style={{
                   boxShadow: '0 0 20px 2px rgba(255, 255, 255, 0.1)',
                 }}
            />

            {/* Reflection pane (right) */}
            <ReflectionPane reflected={reflected} history={history} />
          </div>

          {/* Bottom bar with memory controls */}
          <BottomBar />
        </div>
      </div>
    </div>
  );
};

