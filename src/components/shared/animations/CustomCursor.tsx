'use client';

import { useEffect, useState } from 'react';
import { m, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      // Offset by half the width of the main ring (24px / 2 = 12)
      cursorX.set(e.clientX - 12);
      cursorY.set(e.clientY - 12);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.tagName.toLowerCase() === 'button' ||
        target.tagName.toLowerCase() === 'a' ||
        target.closest('button') ||
        target.closest('a')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY, isVisible]);

  if (typeof window === 'undefined') return null;

  return (
    <>
      {/* Outer Ring / Icon Container */}
      <m.div
        className="fixed top-0 left-0 w-6 h-6 pointer-events-none z-[9999] mix-blend-difference hidden md:flex items-center justify-center"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
        animate={{
          scale: isHovering ? 1.8 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <m.div 
          className="absolute inset-0 rounded-full border border-white"
          animate={{
            backgroundColor: isHovering ? 'rgba(255,255,255,0)' : 'rgba(255,255,255,0.2)',
            borderWidth: isHovering ? '1px' : '0px',
          }}
        />
        <m.div
          animate={{ opacity: isHovering ? 1 : 0, scale: isHovering ? 1 : 0.5 }}
          className="text-white"
        >
          <ArrowUpRight strokeWidth={2.5} size={12} />
        </m.div>
      </m.div>

      {/* Inner Dot */}
      <m.div
        className="fixed top-0 left-0 w-1.5 h-1.5 pointer-events-none z-[10000] mix-blend-difference hidden md:block"
        style={{
          // Offset by half of 6px (3) + the difference from the 24px ring center (24/2 - 3 = 9) -> 12 - 3 = 9
          x: useSpring(useMotionValue(cursorX.get() + 9), { damping: 40, stiffness: 400 }),
          y: useSpring(useMotionValue(cursorY.get() + 9), { damping: 40, stiffness: 400 }),
        }}
        animate={{
          scale: isHovering ? 0 : 1,
          opacity: isVisible ? 1 : 0,
        }}
      >
        <div className="w-full h-full bg-white rounded-full" />
      </m.div>
    </>
  );
}
