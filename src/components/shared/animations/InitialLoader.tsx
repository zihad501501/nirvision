'use client';

import { m, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import Image from 'next/image';

export function InitialLoader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Hide the loader after 2 seconds
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <m.div 
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-stone-50 dark:bg-stone-950 overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Subtle Aurora Glow in background - Dark Mode Only */}
          <div className="absolute inset-0 hidden dark:block bg-aurora opacity-40 mix-blend-screen pointer-events-none" />
          {/* Light Mode subtle gradient */}
          <div className="absolute inset-0 dark:hidden bg-gradient-to-br from-stone-100 via-stone-50 to-stone-100 pointer-events-none" />
          
          <div className="relative z-10 flex flex-col items-center">
            {/* Spinning Golden Rings */}
            <div className="relative size-32 mb-12 flex items-center justify-center">
              <m.div 
                className="absolute inset-0 rounded-full border border-gold-500/20 dark:border-[rgba(0,188,212,0.2)] border-t-gold-500 dark:border-t-[rgba(0,188,212,0.8)]"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, ease: "linear", repeat: Infinity }}
              />
              <m.div 
                className="absolute inset-2 rounded-full border border-jade-500/20 dark:border-[rgba(0,105,217,0.2)] border-b-jade-500 dark:border-b-[rgba(0,105,217,0.8)]"
                animate={{ rotate: -360 }}
                transition={{ duration: 3, ease: "linear", repeat: Infinity }}
              />
              {/* Logo Center */}
              <m.div 
                className="relative size-20 rounded-xl overflow-hidden shadow-[0_0_20px_rgba(246,206,98,0.2)] dark:shadow-[0_0_30px_rgba(0,188,212,0.3)]"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
              >
                <img 
                  src="/logo-light.png" 
                  alt="NirVision Logo" 
                  className="absolute inset-0 w-full h-full object-contain dark:hidden"
                />
                <img 
                  src="/logo-dark.png" 
                  alt="NirVision Logo" 
                  className="absolute inset-0 w-full h-full object-contain hidden dark:block"
                />
              </m.div>
            </div>

            {/* Text Fade In */}
            <m.div 
              className="text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <h2 className="text-3xl font-serif tracking-[0.4em] text-stone-900 dark:text-white mb-4 uppercase drop-shadow-sm dark:drop-shadow-2xl transition-colors">
                NirVision
              </h2>
              <div className="flex items-center justify-center gap-3">
                <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-gold-500/40 dark:to-gold-500/50" />
                <p className="text-xs text-gold-700 dark:text-gold-300/70 tracking-[0.3em] font-medium dark:font-light uppercase transition-colors">
                  Loading Experience
                </p>
                <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-gold-500/40 dark:to-gold-500/50" />
              </div>
            </m.div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
