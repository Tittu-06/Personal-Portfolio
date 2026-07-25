import { useEffect, useState } from 'react';

export interface CursorState {
  x: number;
  y: number;
  isHovered: boolean;
  isClicked: boolean;
  isMagnetic: boolean;
  targetText?: string;
}

export const useCustomCursor = () => {
  const [cursor, setCursor] = useState<CursorState>({
    x: -100,
    y: -100,
    isHovered: false,
    isClicked: false,
    isMagnetic: false,
  });

  useEffect(() => {
    let mouseX = -100;
    let mouseY = -100;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      const target = e.target as HTMLElement | null;
      const isInteractive = !!target?.closest('a, button, [role="button"], input, textarea, select, .cursor-hover');
      const magneticEl = target?.closest('.magnetic-btn') as HTMLElement | null;

      let finalX = mouseX;
      let finalY = mouseY;
      let isMag = false;

      if (magneticEl) {
        const rect = magneticEl.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dist = Math.hypot(mouseX - centerX, mouseY - centerY);

        if (dist < 60) {
          finalX = centerX + (mouseX - centerX) * 0.35;
          finalY = centerY + (mouseY - centerY) * 0.35;
          isMag = true;
        }
      }

      setCursor(prev => ({
        ...prev,
        x: finalX,
        y: finalY,
        isHovered: isInteractive,
        isMagnetic: isMag,
      }));
    };

    const onMouseDown = () => {
      setCursor(prev => ({ ...prev, isClicked: true }));
    };

    const onMouseUp = () => {
      setCursor(prev => ({ ...prev, isClicked: false }));
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, []);

  return cursor;
};
