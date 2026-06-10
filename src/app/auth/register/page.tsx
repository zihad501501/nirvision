import { Auth3DScene } from '@/components/auth/Auth3DScene';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FadeInUp, RevealText } from '@/components/shared/animations/MotionPatterns';
import { MagneticWrapper } from '@/components/shared/animations/MagneticWrapper';
import Link from 'next/link';
import Image from 'next/image';

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex bg-stone-50 dark:bg-stone-950 transition-colors">
      
      {/* Left side: 3D Scene */}
      <div className="hidden lg:flex w-1/2 relative bg-stone-100 dark:bg-stone-900 items-center justify-center overflow-hidden border-r border-stone-200 dark:border-white/10">
        <div className="absolute inset-0 bg-aurora opacity-30 mix-blend-screen pointer-events-none" />
        <Auth3DScene />
        <div className="absolute bottom-12 left-12 right-12 z-10 p-8 bg-white/40 dark:bg-stone-950/40 backdrop-blur-xl border border-white/40 dark:border-white/10 rounded-2xl shadow-xl">
          <h3 className="text-stone-900 dark:text-white font-serif text-3xl mb-2">Join the Elite</h3>
          <p className="text-stone-600 dark:text-stone-300 font-medium">Gain access to Bangladesh's most exclusive portfolio of luxury real estate. Verified listings, premium support, and seamless management.</p>
        </div>
      </div>

      {/* Right side: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 relative z-10">
        <div className="w-full max-w-md space-y-10">
          
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2 mb-4 group">
              <div className="relative size-8 rounded-md overflow-hidden group-hover:ring-2 ring-gold-500 transition-all">
                <Image src="/logo-light.png" alt="Nirvision" fill className="object-cover dark:hidden" />
                <Image src="/logo-dark.png" alt="Nirvision" fill className="object-cover hidden dark:block" />
              </div>
              <span className="text-sm font-medium text-stone-500 dark:text-stone-400 group-hover:text-stone-900 dark:group-hover:text-white transition-colors">Back to Home</span>
            </Link>
            <RevealText text="Create Account" className="text-4xl md:text-5xl font-serif text-stone-900 dark:text-white" />
            <FadeInUp delay={0.2}>
              <p className="text-stone-500 dark:text-stone-400">Step into the future of luxury real estate management.</p>
            </FadeInUp>
          </div>

          <FadeInUp delay={0.3} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-stone-700 dark:text-stone-300">First Name</label>
                <Input 
                  placeholder="John" 
                  className="h-11 bg-white dark:bg-stone-900 border-stone-200 dark:border-white/10 focus-visible:ring-gold-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-stone-700 dark:text-stone-300">Last Name</label>
                <Input 
                  placeholder="Doe" 
                  className="h-11 bg-white dark:bg-stone-900 border-stone-200 dark:border-white/10 focus-visible:ring-gold-500"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-stone-700 dark:text-stone-300">Email Address</label>
              <Input 
                type="email" 
                placeholder="name@example.com" 
                className="h-11 bg-white dark:bg-stone-900 border-stone-200 dark:border-white/10 focus-visible:ring-gold-500"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-stone-700 dark:text-stone-300">Password</label>
              <Input 
                type="password" 
                placeholder="••••••••" 
                className="h-11 bg-white dark:bg-stone-900 border-stone-200 dark:border-white/10 focus-visible:ring-gold-500"
              />
            </div>

            <MagneticWrapper className="w-full block pt-6">
              <Button variant="gold" className="w-full h-12 text-lg shadow-[0_0_15px_rgba(246,206,98,0.2)]">
                Register Now
              </Button>
            </MagneticWrapper>
            
            <div className="text-center pt-4">
              <span className="text-stone-500 dark:text-stone-400 text-sm">Already have an account? </span>
              <Link href="/auth/login" className="text-gold-600 dark:text-gold-400 hover:text-gold-500 font-medium text-sm transition-colors">
                Sign in
              </Link>
            </div>
          </FadeInUp>
          
        </div>
      </div>

    </div>
  );
}
