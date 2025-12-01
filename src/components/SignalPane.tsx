import React from 'react';

interface SignalPaneProps {
  input: string;
  onInputChange: (value: string) => void;
  onCommit: () => void;
}

/**
 * SignalPane - Left column for user input
 */
export const SignalPane: React.FC<SignalPaneProps> = ({
  input,
  onInputChange,
  onCommit,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      onCommit();
    }
  };

  return (
    <div className="flex flex-col space-y-4">
      <div className="space-y-2">
        <h2 className="text-slate-100 text-lg font-light tracking-wide">
          Signal
        </h2>
        <p className="text-slate-400 text-sm">
          What is present in you right now?
        </p>
      </div>

      <textarea
        value={input}
        onChange={(e) => onInputChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type a single, honest sentence…"
        className="w-full h-48 bg-transparent text-slate-100 placeholder:text-slate-600 
                   resize-none outline-none border border-white/5 rounded-md p-4
                   focus:border-white/10 transition-colors duration-200"
      />

      <button
        onClick={onCommit}
        disabled={!input.trim()}
        className="self-start px-4 py-2 text-sm text-slate-300 bg-white/5 
                   border border-white/10 rounded-md
                   hover:bg-white/10 hover:text-slate-100 
                   disabled:opacity-30 disabled:cursor-not-allowed
                   transition-all duration-150"
      >
        Commit
      </button>
    </div>
  );
};

