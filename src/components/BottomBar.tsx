import React, { useState, useRef } from 'react';

/**
 * BottomBar - Memory controls (non-functional UI scaffold)
 */
export const BottomBar: React.FC = () => {
  const [tooltip, setTooltip] = useState<string>('');
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleControlClick = (control: string) => {
    // Clear any existing timeout to prevent multiple dismissals
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    setTooltip(`Future control. Not bound in this phase.`);
    
    // Store the new timeout ID
    timeoutRef.current = setTimeout(() => {
      setTooltip('');
      timeoutRef.current = null;
    }, 2000);
  };

  return (
    <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/5">
      <p className="text-slate-500 text-xs">
        Memory mode: <span className="text-slate-400">Ephemeral</span>
      </p>

      <div className="flex items-center gap-2">
        {['Bind', 'Wipe', 'Export'].map((control) => (
          <button
            key={control}
            onClick={() => handleControlClick(control)}
            className="px-3 py-1.5 text-xs text-slate-400 bg-white/5 
                       border border-white/10 rounded-full
                       hover:bg-white/10 hover:text-slate-300 hover:border-white/20
                       transition-all duration-150"
          >
            {control}
          </button>
        ))}
      </div>

      {tooltip && (
        <div className="absolute bottom-16 right-8 px-3 py-2 text-xs text-slate-300 
                        bg-slate-800 border border-white/10 rounded-md shadow-lg
                        animate-fade-in">
          {tooltip}
        </div>
      )}
    </div>
  );
};

