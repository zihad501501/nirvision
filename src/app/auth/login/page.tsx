import { Auth3DScene } from '@/components/auth/Auth3DScene';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FadeInUp, RevealText } from '@/components/shared/animations/MotionPatterns';
import { MagneticWrapper } from '@/components/shared/animations/MagneticWrapper';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex bg-stone-50 dark:bg-stone-950 transition-colors">
      
      {/* Left side: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 relative z-10">
        <div className="w-full max-w-md space-y-12">
          
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2 mb-8 group">
              <div className="size-8 rounded-md bg-stone-200 dark:bg-white/10 flex items-center justify-center group-hover:bg-gold-500 transition-colors">
                <span className="text-stone-900 dark:text-white font-serif font-bold text-sm group-hover:text-stone-900">N</span>
              </div>
              <span className="text-sm font-medium text-stone-500 dark:text-stone-400 group-hover:text-stone-900 dark:group-hover:text-white transition-colors">Back to Home</span>
            </Link>
            <RevealText text="Welcome Back" className="text-4xl md:text-5xl font-serif text-stone-900 dark:text-white" />
            <FadeInUp delay={0.2}>
              <p className="text-stone-500 dark:text-stone-400">Sign in to your NirVision account to manage your premium estates.</p>
            </FadeInUp>
          </div>

          <FadeInUp delay={0.3} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-stone-700 dark:text-stone-300">Email Address</label>
              <Input 
                type="email" 
                placeholder="name@example.com" 
                className="h-12 bg-white dark:bg-stone-900 border-stone-200 dark:border-white/10 focus-visible:ring-gold-500"
              />
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-stone-700 dark:text-stone-300">Password</label>
                <Link href="/auth/forgot-password" className="text-sm text-gold-600 dark:text-gold-400 hover:text-gold-500 transition-colors font-medium">
                  Forgot password?
                </Link>
              </div>
              <Input 
                type="password" 
                placeholder="••••••••" 
                className="h-12 bg-white dark:bg-stone-900 border-stone-200 dark:border-white/10 focus-visible:ring-gold-500"
              />
            </div>

            <MagneticWrapper className="w-full block pt-4">
              <Button variant="gold" className="w-full h-12 text-lg shadow-[0_0_15px_rgba(246,206,98,0.2)]">
                Sign In
              </Button>
            </MagneticWrapper>
            
            <div className="text-center pt-4">
              <span className="text-stone-500 dark:text-stone-400 text-sm">Don't have an account? </span>
              <Link href="/auth/register" className="text-gold-600 dark:text-gold-400 hover:text-gold-500 font-medium text-sm transition-colors">
                Create one now
              </Link>
            </div>
          </FadeInUp>
          
        </div>
      </div>

      {/* Right side: 3D Scene */}
      <div className="hidden lg:flex w-1/2 relative bg-stone-100 dark:bg-stone-900 items-center justify-center overflow-hidden border-l border-stone-200 dark:border-white/10">
        <div className="absolute inset-0 bg-aurora opacity-30 mix-blend-screen pointer-events-none" />
        <Auth3DScene />
        <div className="absolute bottom-12 left-12 right-12 z-10 p-8 bg-white/40 dark:bg-stone-950/40 backdrop-blur-xl border border-white/40 dark:border-white/10 rounded-2xl shadow-xl">
          <p className="text-stone-800 dark:text-white font-serif text-2xl italic">"NirVision elevates the real estate experience into an art form. Managing properties has never felt this seamless."</p>
          <div className="mt-4 flex items-center gap-3">
            <div className="w-10 h-[1px] bg-gold-500" />
            <span className="text-sm font-medium tracking-widest uppercase text-stone-600 dark:text-stone-300">Executive Member</span>
          </div>
        </div>
      </div>

    </div>
  );
}
