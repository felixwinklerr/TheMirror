import React from 'react';

/**
 * TopBar - Minimal header with app title and metadata
 */
export const TopBar: React.FC = () => {
  return (
    <div className="flex items-center justify-between mb-12">
      <h1 className="text-slate-100 text-sm tracking-widest uppercase font-light">
        The Mirror
      </h1>
      <p className="text-slate-500 text-xs opacity-60">
        Local Vessel · Single Bearer
      </p>
    </div>
  );
};

