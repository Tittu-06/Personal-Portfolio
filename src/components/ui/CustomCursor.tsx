import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useCustomCursor } from '../../hooks/useCustomCursor';

export const CustomCursor: React.FC = () => {
  const cursor = useCustomCursor();
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      setIsTouch(true);
    }
  }, []);

  if (isTouch) return null;

  return (
    <>
      {/* Outer Glowing Ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full mix-blend-screen"
        animate={{
          x: cursor.x - (cursor.isHovered ? 24 : 16),
          y: cursor.y - (cursor.isHovered ? 24 : 16),
          scale: cursor.isClicked ? 0.75 : cursor.isHovered ? 1.5 : 1,
          opacity: cursor.x < 0 ? 0 : 1,
        }}
        transition={{
          type: 'spring',
          damping: 28,
          stiffness: 350,
          mass: 0.2,
        }}
        style={{
          width: 32,
          height: 32,
          border: '1px solid rgba(34, 211, 238, 0.6)',
          boxShadow: cursor.isHovered
            ? '0 0 20px rgba(34, 211, 238, 0.6), inset 0 0 10px rgba(34, 211, 238, 0.3)'
            : '0 0 10px rgba(34, 211, 238, 0.3)',
          backgroundColor: cursor.isHovered ? 'rgba(34, 211, 238, 0.1)' : 'transparent',
        }}
      />

      {/* Inner Precision Dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] w-2 h-2 rounded-full bg-[#22D3EE] shadow-[0_0_8px_#22D3EE]"
        animate={{
          x: cursor.x - 4,
          y: cursor.y - 4,
          scale: cursor.isClicked ? 1.5 : cursor.isHovered ? 0.5 : 1,
          opacity: cursor.x < 0 ? 0 : 1,
        }}
        transition={{
          type: 'spring',
          damping: 40,
          stiffness: 600,
        }}
      />
    </>
  );
};
