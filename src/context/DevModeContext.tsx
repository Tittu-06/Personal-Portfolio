import React, { createContext, useContext, useEffect, useState } from 'react';

interface DevModeContextType {
  isDevModeOpen: boolean;
  toggleDevMode: () => void;
  closeDevMode: () => void;
}

const DevModeContext = createContext<DevModeContextType | undefined>(undefined);

export const DevModeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDevModeOpen, setIsDevModeOpen] = useState(false);

  useEffect(() => {
    let keyBuffer: string[] = [];
    const secretSequence = ['d', 'e', 'v'];

    const handleKeyDown = (e: KeyboardEvent) => {
      // Shortcut 1: Ctrl + Shift + D
      if (e.ctrlKey && e.shiftKey && (e.key === 'D' || e.key === 'd')) {
        e.preventDefault();
        setIsDevModeOpen(prev => !prev);
        return;
      }

      // Shortcut 2: Typing "dev"
      if (e.key.length === 1) {
        keyBuffer.push(e.key.toLowerCase());
        if (keyBuffer.length > 5) keyBuffer.shift();

        if (keyBuffer.slice(-3).join('') === secretSequence.join('')) {
          setIsDevModeOpen(prev => !prev);
          keyBuffer = [];
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleDevMode = () => setIsDevModeOpen(prev => !prev);
  const closeDevMode = () => setIsDevModeOpen(false);

  return (
    <DevModeContext.Provider value={{ isDevModeOpen, toggleDevMode, closeDevMode }}>
      {children}
    </DevModeContext.Provider>
  );
};

export const useDevMode = () => {
  const context = useContext(DevModeContext);
  if (!context) throw new Error('useDevMode must be used within DevModeProvider');
  return context;
};
