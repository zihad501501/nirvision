import type { Metadata } from 'next';
import { Inter, Cormorant_Garamond, Hind_Siliguri, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { NirVisionMotionProvider } from '@/components/shared/NirVisionMotionProvider';
import { SmoothScrollProvider } from '@/components/shared/SmoothScrollProvider';
import { ThemeProvider } from '@/components/theme-provider';
import { Global3DCanvas } from '@/components/shared/animations/Global3DCanvas';
import { InitialLoader } from '@/components/shared/animations/InitialLoader';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-serif',
});

const hindSiliguri = Hind_Siliguri({
  subsets: ['bengali', 'latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-bengali',
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'NirVision | See Beyond Property',
  description: 'Luxury Real Estate Management System with distinctive BD-focused features.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable} ${hindSiliguri.variable} ${jetBrainsMono.variable}`} suppressHydrationWarning>
      <body className="antialiased font-sans text-stone-900 bg-stone-50 selection:bg-gold-500/30 selection:text-gold-900 dark:bg-stone-950 dark:text-stone-100">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <SmoothScrollProvider>
            <NirVisionMotionProvider>
              <InitialLoader />
              <Global3DCanvas />
              {children}
            </NirVisionMotionProvider>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
