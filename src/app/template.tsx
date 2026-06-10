'use client';

import { m } from 'framer-motion';

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Slow cinematic liquid wipe */}
      <m.div
        className="fixed inset-0 z-50 bg-jade-950 pointer-events-none"
        initial={{ clipPath: 'circle(150% at 50% -20%)' }}
        animate={{ clipPath: 'circle(0% at 50% -20%)' }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Slow cinematic content fade up */}
      <m.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </m.div>
    </>
  );
}
