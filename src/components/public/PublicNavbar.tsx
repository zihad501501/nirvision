'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { GoldenHorizonRule } from '@/components/shared/animations/MotionPatterns';
import { useState, useEffect } from 'react';
import { ThemeToggle } from '@/components/theme-toggle';
import { MagneticWrapper } from '@/components/shared/animations/MagneticWrapper';

export function PublicNavbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-stone-50/80 dark:bg-stone-950/70 backdrop-blur-xl border-b border-stone-200 dark:border-white/5 py-4 shadow-sm dark:shadow-none' 
        : 'bg-transparent py-6'
    }`}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* Logo */}
        <MagneticWrapper>
          <Link href="/" className="group flex items-center">
            {/* Square Logo Container - Increased size for text legibility */}
            <div className="relative size-16 sm:size-20 flex-shrink-0 rounded-md overflow-hidden shadow-sm dark:shadow-[0_0_20px_rgba(0,188,212,0.15)] group-hover:shadow-md dark:group-hover:shadow-[0_0_25px_rgba(0,188,212,0.3)] transition-all">
              {/* Light Mode Logo */}
              <Image 
                src="/logo-light.png" 
                alt="NirVision Logo" 
                fill 
                className="object-contain dark:hidden"
                priority
              />
              {/* Dark Mode Logo */}
              <Image 
                src="/logo-dark.png" 
                alt="NirVision Logo" 
                fill 
                className="object-contain hidden dark:block"
                priority
              />
            </div>
          </Link>
        </MagneticWrapper>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/properties" className={`text-sm font-medium tracking-wide uppercase transition-colors hover:text-gold-500 dark:hover:text-gold-400 ${scrolled ? 'text-stone-600 dark:text-stone-300' : 'text-stone-800 dark:text-stone-300'}`}>Properties</Link>
          <Link href="/services" className={`text-sm font-medium tracking-wide uppercase transition-colors hover:text-gold-500 dark:hover:text-gold-400 ${scrolled ? 'text-stone-600 dark:text-stone-300' : 'text-stone-800 dark:text-stone-300'}`}>Services</Link>
          <Link href="/about" className={`text-sm font-medium tracking-wide uppercase transition-colors hover:text-gold-500 dark:hover:text-gold-400 ${scrolled ? 'text-stone-600 dark:text-stone-300' : 'text-stone-800 dark:text-stone-300'}`}>About</Link>
        </div>

        {/* Auth Buttons & Theme Toggle */}
        <div className="hidden md:flex items-center gap-4">
          <ThemeToggle />
          <MagneticWrapper>
            <Button variant="ghost" asChild className={`transition-colors hover:bg-stone-200 dark:hover:bg-white/5 ${scrolled ? 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white' : 'text-stone-800 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'}`}>
              <Link href="/auth/login">Sign In</Link>
            </Button>
          </MagneticWrapper>
          <MagneticWrapper>
            <Button variant="gold" asChild className="shadow-[0_0_15px_rgba(246,206,98,0.2)] hover:shadow-[0_0_25px_rgba(246,206,98,0.4)] transition-all">
              <Link href="/auth/register">Get Started</Link>
            </Button>
          </MagneticWrapper>
        </div>

      </div>
      <GoldenHorizonRule className={`absolute bottom-0 left-0 right-0 ${scrolled ? 'opacity-20 dark:opacity-50' : 'opacity-0 dark:opacity-30'}`} />
    </nav>
  );
}
