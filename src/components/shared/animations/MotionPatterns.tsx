'use client';

import { m, HTMLMotionProps, useScroll, useTransform, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import { cn } from '@/lib/utils';
import React from 'react';

// Common easing from design tokens
const easeBrand = [0.22, 1, 0.36, 1];

interface MotionProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}

// 1. FadeIn
export const FadeIn = ({ children, className, delay = 0, duration = 0.5, ...props }: MotionProps) => (
  <m.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true, margin: '-50px' }}
    transition={{ duration, delay, ease: easeBrand }}
    className={className}
    {...props}
  >
    {children}
  </m.div>
);

// 2. FadeInUp
export const FadeInUp = ({ children, className, delay = 0, duration = 0.6, ...props }: MotionProps) => (
  <m.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-50px' }}
    transition={{ duration, delay, ease: easeBrand }}
    className={className}
    {...props}
  >
    {children}
  </m.div>
);

// 3. FadeInDown
export const FadeInDown = ({ children, className, delay = 0, duration = 0.6, ...props }: MotionProps) => (
  <m.div
    initial={{ opacity: 0, y: -30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-50px' }}
    transition={{ duration, delay, ease: easeBrand }}
    className={className}
    {...props}
  >
    {children}
  </m.div>
);

// 4. FadeInLeft
export const FadeInLeft = ({ children, className, delay = 0, duration = 0.6, ...props }: MotionProps) => (
  <m.div
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: '-50px' }}
    transition={{ duration, delay, ease: easeBrand }}
    className={className}
    {...props}
  >
    {children}
  </m.div>
);

// 5. FadeInRight
export const FadeInRight = ({ children, className, delay = 0, duration = 0.6, ...props }: MotionProps) => (
  <m.div
    initial={{ opacity: 0, x: 30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: '-50px' }}
    transition={{ duration, delay, ease: easeBrand }}
    className={className}
    {...props}
  >
    {children}
  </m.div>
);

// 6. ScaleIn
export const ScaleIn = ({ children, className, delay = 0, duration = 0.5, ...props }: MotionProps) => (
  <m.div
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true, margin: '-50px' }}
    transition={{ duration, delay, ease: easeBrand }}
    className={className}
    {...props}
  >
    {children}
  </m.div>
);

// 7. StaggerContainer
export const StaggerContainer = ({ children, className, delay = 0, ...props }: MotionProps) => {
  const variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: delay,
      },
    },
  };
  return (
    <m.div
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-50px' }}
      className={className}
      {...props}
    >
      {children}
    </m.div>
  );
};

// 8. StaggerItem
export const StaggerItem = ({ children, className, ...props }: HTMLMotionProps<"div">) => {
  const variants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: easeBrand }
    },
  };
  return (
    <m.div variants={variants} className={className} {...props}>
      {children}
    </m.div>
  );
};

// 9. HoverLift
export const HoverLift = ({ children, className, ...props }: HTMLMotionProps<"div">) => (
  <m.div
    whileHover={{ y: -5, transition: { duration: 0.2, ease: "easeOut" } }}
    className={className}
    {...props}
  >
    {children}
  </m.div>
);

// 10. HoverGlow
export const HoverGlow = ({ children, className, ...props }: HTMLMotionProps<"div">) => (
  <m.div
    whileHover={{ boxShadow: '0 0 20px rgba(237, 184, 46, 0.4)', transition: { duration: 0.2 } }}
    className={className}
    {...props}
  >
    {children}
  </m.div>
);

// 11. PulseSoft
export const PulseSoft = ({ children, className, ...props }: HTMLMotionProps<"div">) => (
  <m.div
    animate={{ opacity: [1, 0.8, 1] }}
    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    className={className}
    {...props}
  >
    {children}
  </m.div>
);

// 12. PulseGold
export const PulseGold = ({ children, className, ...props }: HTMLMotionProps<"div">) => (
  <m.div
    animate={{ boxShadow: ['0 0 0px rgba(212, 160, 23, 0)', '0 0 20px rgba(212, 160, 23, 0.5)', '0 0 0px rgba(212, 160, 23, 0)'] }}
    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    className={cn("rounded-full", className)}
    {...props}
  >
    {children}
  </m.div>
);

// 13. BounceSm
export const BounceSm = ({ children, className, ...props }: HTMLMotionProps<"div">) => (
  <m.div
    animate={{ y: [0, -5, 0] }}
    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    className={className}
    {...props}
  >
    {children}
  </m.div>
);

// 14. PageTransition
export const PageTransition = ({ children, className, ...props }: HTMLMotionProps<"div">) => (
  <m.div
    initial={{ opacity: 0, filter: 'blur(10px)' }}
    animate={{ opacity: 1, filter: 'blur(0px)' }}
    exit={{ opacity: 0, filter: 'blur(10px)' }}
    transition={{ duration: 0.4, ease: easeBrand }}
    className={className}
    {...props}
  >
    {children}
  </m.div>
);

// 15. RevealText
export const RevealText = ({ text, className, delay = 0 }: { text: string, className?: string, delay?: number }) => {
  return (
    <div className={cn("overflow-hidden", className)}>
      <m.div
        initial={{ y: "100%" }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay, ease: easeBrand }}
      >
        {text}
      </m.div>
    </div>
  );
};

// 16. DrawLine (The Golden Horizon Rule)
export const GoldenHorizonRule = ({ className, delay = 0 }: { className?: string, delay?: number }) => (
  <m.div
    initial={{ scaleX: 0 }}
    whileInView={{ scaleX: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay, ease: easeBrand }}
    style={{ originX: 0 }}
    className={cn("h-0.5 w-full bg-gradient-to-r from-gold-600 via-gold-400 to-transparent rounded-full", className)}
  />
);

// 17. ParallaxImage (Scroll-Triggered Parallax)
export const ParallaxImage = ({ src, alt, className, speed = 0.5 }: { src: string, alt: string, className?: string, speed?: number }) => {
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  // Transform scroll progress (0 to 1) into a Y offset
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <div ref={ref} className={cn("overflow-hidden relative", className)}>
      <m.img
        src={src}
        alt={alt}
        className="w-full h-[140%] object-cover absolute top-[-20%] left-0"
        style={{ y }}
      />
    </div>
  );
};

// 18. Advanced TiltCard (3D Hover Effect with Glare)
export const TiltCard = ({ children, className }: { children: React.ReactNode, className?: string }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Track raw mouse coordinates for the glare effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  // Increase the tilt intensity
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);

  // Dynamic glare that tracks the mouse
  const background = useMotionTemplate`radial-gradient(
    400px circle at ${mouseX}px ${mouseY}px,
    rgba(255, 255, 255, 0.15),
    transparent 80%
  )`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const clientX = e.clientX - rect.left;
    const clientY = e.clientY - rect.top;
    
    mouseX.set(clientX);
    mouseY.set(clientY);
    
    const xPct = clientX / width - 0.5;
    const yPct = clientY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    // Move glare off-screen
    mouseX.set(-1000);
    mouseY.set(-1000);
  };

  return (
    <m.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      className={cn("relative rounded-xl", className)}
    >
      {/* Glare overlay */}
      <m.div 
        className="pointer-events-none absolute inset-0 z-50 rounded-xl mix-blend-overlay transition-opacity duration-300"
        style={{ background }}
      />
      <div style={{ transform: "translateZ(40px)" }} className="h-full">
        {children}
      </div>
    </m.div>
  );
};
