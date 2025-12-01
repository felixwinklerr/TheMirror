import React from 'react';

interface ReflectionPaneProps {
  reflected: string;
  history: string[];
}

/**
 * ReflectionPane - Right column displaying mirrored text and history traces
 */
export const ReflectionPane: React.FC<ReflectionPaneProps> = ({
  reflected,
  history,
}) => {
  const isEmpty = !reflected && history.length === 0;

  return (
    <div className="flex flex-col space-y-4">
      <div className="space-y-2">
        <h2 className="text-slate-100 text-lg font-light tracking-wide">
          Reflection
        </h2>
        <p className="text-slate-400 text-sm">
          The system does not answer. It only returns what you give it.
        </p>
      </div>

      <div className="min-h-48 p-4 border border-white/5 rounded-md">
        {isEmpty ? (
          <p className="text-slate-500 text-sm italic text-center py-12">
            The Mirror is quiet until you are not.
          </p>
        ) : (
          <div className="space-y-6">
            {reflected && (
              <p className="text-slate-300 text-base leading-relaxed tracking-wide 
                            opacity-80 transition-opacity duration-200">
                {reflected}
              </p>
            )}

            {history.length > 0 && (
              <div className="space-y-3 pt-4 border-t border-white/5">
                {history.slice(0, 3).map((item, index) => (
                  <p
                    key={index}
                    className="text-slate-500 text-sm leading-relaxed tracking-wide
                               transition-all duration-150"
                    style={{
                      opacity: 0.5 - index * 0.15,
                    }}
                  >
                    {item}
                  </p>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

